'use strict';
// Verifies structural properties with a mock and exports deterministic SVG fallbacks.
// Never invokes Figma desktop, the network, or writes outside this design directory.
const vm = require('node:vm'),
  fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
let nextId = 0,
  done,
  completed,
  scrollTarget;
const reactions = [];
const fontSet = new Set();
const paintStyles = [];
const textStyles = [];
function n(type, extras = {}) {
  const node = {
    id: String(++nextId),
    type,
    children: [],
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    strokeWeight: 1,
    cornerRadius: 0,
    ...extras,
  };
  node.appendChild = (c) => {
    if (c.parent) {
      const i = c.parent.children.indexOf(c);
      if (i >= 0) c.parent.children.splice(i, 1);
    }
    node.children.push(c);
    c.parent = node;
  };
  node.resize = (x, y) => {
    assert.ok(x > 0 && y > 0);
    node.width = x;
    node.height = y;
  };
  node.setReactionsAsync = async (r) => {
    node.reactions = r;
    reactions.push(node);
  };
  if (type === 'TEXT') {
    Object.defineProperty(node, 'characters', {
      set(t) {
        this.string = t;
        this.width =
          [...t].reduce(
            (s, a) => s + (a === ' ' ? 0.27 : 'MWШЩЮ'.includes(a) ? 0.9 : 0.58),
            0,
          ) * this.fontSize;
        this.height = this.lineHeight.value;
      },
      get() {
        return this.string;
      },
    });
  }
  return node;
}
const page = n('PAGE');
function make(t, extras = {}) {
  const x = n(t, extras);
  page.appendChild(x);
  return x;
}
const figma = {
  currentPage: page,
  createFrame: () => make('FRAME'),
  createRectangle: () => make('RECTANGLE'),
  createEllipse: () => make('ELLIPSE'),
  createText: () => make('TEXT'),
  createComponent: () => make('COMPONENT'),
  createPaintStyle: () => {
    const s = {};
    paintStyles.push(s);
    return s;
  },
  createTextStyle: () => {
    const s = {};
    textStyles.push(s);
    return s;
  },
  createNodeFromSvg: (svg) =>
    make('ICON', {
      svg,
      width: Number(svg.match(/width="(\d+)"/)[1]),
      height: Number(svg.match(/height="(\d+)"/)[1]),
    }),
  loadFontAsync: async (f) => {
    fontSet.add(f.style);
  },
  viewport: {
    scrollAndZoomIntoView: (v) => {
      scrollTarget = v;
    },
  },
  closePlugin: (msg) => {
    done(msg);
  },
};
const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
const hex = (paint) =>
  '#' +
  ['r', 'g', 'b']
    .map((k) =>
      Math.round(paint.color[k] * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
const col = (paint) => (paint?.length ? hex(paint[0]) : 'none');
const attrs = (x) => ' data-layer="' + esc(x.name || '') + '"';
const clip = (x) =>
  x.clipsContent
    ? '<defs><clipPath id="c' +
      x.id +
      '"><rect width="' +
      x.width +
      '" height="' +
      x.height +
      '" rx="' +
      x.cornerRadius +
      '"/></clipPath></defs>'
    : '';
function svgNode(n, root = false) {
  const xy = root ? '' : 'translate(' + n.x + ' ' + n.y + ') ';
  const rotation = n.rotation
    ? 'rotate(' + -n.rotation + ' ' + n.width / 2 + ' ' + n.height / 2 + ')'
    : '';
  const start =
    '<g' +
    attrs(n) +
    (xy || rotation ? ' transform="' + xy + rotation + '"' : '') +
    (n.opacity ? ' opacity="' + n.opacity + '"' : '') +
    '>';
  const x = 0,
    y = 0,
    w = n.width,
    h = n.height;
  const stroke = n.strokes?.length
    ? ' stroke="' + col(n.strokes) + '" stroke-width="' + n.strokeWeight + '"'
    : '';
  let body = '';
  if (n.type === 'TEXT') {
    const style = n.fontName.style,
      fw = style === 'Regular' ? 400 : style === 'Semi Bold' ? 600 : 700;
    const f = 'Inter, Arial, DejaVu Sans, sans-serif';
    body =
      '<text x="' +
      x +
      '" y="' +
      (n.lineHeight.value / 2 + n.fontSize * 0.345) +
      '" fill="' +
      col(n.fills) +
      '" font-family="' +
      f +
      '" font-size="' +
      n.fontSize +
      '" font-weight="' +
      fw +
      '">' +
      esc(n.characters) +
      '</text>';
  } else if (n.type === 'ELLIPSE') {
    body =
      '<ellipse cx="' +
      w / 2 +
      '" cy="' +
      h / 2 +
      '" rx="' +
      w / 2 +
      '" ry="' +
      h / 2 +
      '" fill="' +
      col(n.fills) +
      '"' +
      stroke +
      '/>';
  } else if (n.type === 'ICON') {
    body = n.svg;
  } else {
    body =
      n.fills?.length || n.strokes?.length
        ? '<rect width="' +
          w +
          '" height="' +
          h +
          '" rx="' +
          n.cornerRadius +
          '" fill="' +
          col(n.fills) +
          '"' +
          stroke +
          '/>'
        : '';
    const kids = n.children.map((z) => svgNode(z)).join('');
    body +=
      clip(n) +
      (n.clipsContent ? '<g clip-path="url(#c' + n.id + ')">' + kids + '</g>' : kids);
  }
  return start + body + '</g>';
}
function flatten(n) {
  return [n, ...n.children.flatMap(flatten)];
}
(async () => {
  completed = new Promise((r) => {
    done = r;
  });
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'code.js'), 'utf8'), {
    figma,
    console,
  });
  const msg = await completed;
  assert.match(msg, /готовы/);
  assert.equal(page.children.length, 13);
  assert.equal(scrollTarget[0], page.children[0]);
  const nodes = page.children.flatMap(flatten);
  assert.equal(nodes.filter((n) => n.type === 'COMPONENT').length, 10);
  assert.equal(page.children.filter((n) => n.width === 390 && n.height === 844).length, 2);
  assert.equal(page.children.filter((n) => n.width === 1440 && n.height === 920).length, 11);
  assert.deepEqual([...fontSet].sort(), ['Bold', 'Regular', 'Semi Bold'].sort());
  assert.equal(paintStyles.length, 14);
  assert.equal(textStyles.length, 4);
  const ids = new Set(page.children.map((n) => n.id));
  for (const n of reactions) assert.ok(ids.has(n.reactions[0].actions[0].destinationId));
  assert.ok(reactions.length >= 36);
  const names = [
    '01-catalog',
    '02-playing',
    '03-video',
    '04-login',
    '05-register',
    '06-playlists',
    '07-editor',
    '08-queue',
    '09-mobile',
    '10-mobile-playing',
    '11-ui-kit',
    '12-music',
    '13-video-catalog',
  ];
  const dir = path.join(__dirname, 'SVG');
  fs.mkdirSync(dir, { recursive: true });
  page.children.forEach((n, i) => {
    const data =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      n.width +
      '" height="' +
      n.height +
      '" viewBox="0 0 ' +
      n.width +
      ' ' +
      n.height +
      '" role="img"><title>' +
      esc(n.name) +
      '</title>' +
      svgNode(n, true) +
      '</svg>';
    fs.writeFileSync(path.join(dir, names[i] + '.svg'), data);
  });
  console.log(
    'Verified: ' +
      page.children.length +
      ' frames; ' +
      nodes.length +
      ' editable nodes; ' +
      reactions.length +
      ' prototype interactions; ' +
      paintStyles.length +
      ' paint styles, ' +
      textStyles.length +
      ' type styles; exported 13 SVGs.',
  );
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
