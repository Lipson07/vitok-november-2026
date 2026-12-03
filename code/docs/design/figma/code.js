/* Local, deterministic Figma Design generator. No external IO or UI. */
const C = {
  paper: '#F3EFE6',
  white: '#FCF9F1',
  ink: '#202320',
  muted: '#5D6257',
  rail: '#242822',
  railSub: '#373D33',
  lightSub: '#C8CCBE',
  rust: '#A8432E',
  lime: '#DBE5A4',
  line: '#D6CFC1',
  peach: '#E4AE9B',
  yellow: '#DBC985',
  black: '#191C18',
  whiteLine: '#706E60',
};
const ICON = {
  logo: '<path d="M20.5 5.8a10.4 10.4 0 1 0 0 12.4M17.5 8.2a6.6 6.6 0 1 0 0 7.6M14.5 10.4a2.8 2.8 0 1 0 0 3.2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  library: '<path d="M4 4v16m5-16v16m5-15 5 14"/>',
  music:
    '<path d="M9 17V5l11-2v12"/><ellipse cx="6.5" cy="18" rx="2.5" ry="2"/><ellipse cx="17.5" cy="16" rx="2.5" ry="2"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  play: '<path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="2.8"/>',
  prev: '<path d="M6 5v14M18 5l-9 7 9 7z"/>',
  next: '<path d="M18 5v14M6 5l9 7-9 7z"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9c2 1 2 5 0 6m3-8c3 2 3 8 0 10"/>',
  queue: '<path d="M3 6h18M3 12h18M3 18h12"/>',
  user: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  back: '<path d="m10 5-7 7 7 7M3 12h18"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  up: '<path d="m5 13 7-7 7 7M12 6v14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16m-11 0V4h6v3M7 7l1 13h8l1-13M10 10v7m4-7v7"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
};
const COVERS = {
  field: {
    art: '<rect width="400" height="400" fill="#DBE5A4"/><path d="M24 53h352M24 347h352" stroke="#242822" stroke-opacity=".45"/><circle cx="177" cy="201" r="20" fill="none" stroke="#242822" stroke-width="3"/><circle cx="177" cy="201" r="29" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="38" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="47" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="56" fill="none" stroke="#242822" stroke-width="3"/><circle cx="177" cy="201" r="65" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="74" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="83" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="92" fill="none" stroke="#242822" stroke-width="3"/><circle cx="177" cy="201" r="101" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="110" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="119" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="128" fill="none" stroke="#242822" stroke-width="3"/><circle cx="177" cy="201" r="137" fill="none" stroke="#242822" stroke-width="2"/><circle cx="177" cy="201" r="146" fill="none" stroke="#242822" stroke-width="2"/><circle cx="258" cy="175" r="41" fill="#A8432E"/><circle cx="258" cy="175" r="7" fill="#DBE5A4"/><path d="M352 374v-14m-7 7h14" stroke="#242822"/>',
    bg: '#DBE5A4',
    label1: 'VITOK / STUDIO',
    label2: 'ARCHIVE 003',
  },
  signal: {
    art: '<rect width="400" height="400" fill="#DCC9AD"/><path d="M24 53h352M24 347h352" stroke="#2B3935" stroke-opacity=".45"/><path d="M36 90 Q 70 20 200 195 T365 110" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 100 Q 79 40 200 197 T365 120" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 110 Q 88 60 200 199 T365 130" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 120 Q 97 80 200 201 T365 140" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 130 Q 106 100 200 203 T365 150" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 140 Q 115 120 200 205 T365 160" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 150 Q 124 140 200 207 T365 170" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 160 Q 133 160 200 209 T365 180" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 170 Q 142 180 200 211 T365 190" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 180 Q 151 200 200 213 T365 200" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 190 Q 160 220 200 215 T365 210" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 200 Q 169 240 200 217 T365 220" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 210 Q 178 260 200 219 T365 230" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 220 Q 187 280 200 221 T365 240" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 230 Q 196 300 200 223 T365 250" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 240 Q 205 320 200 225 T365 260" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 250 Q 214 340 200 227 T365 270" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 260 Q 223 360 200 229 T365 280" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 270 Q 232 380 200 231 T365 290" fill="none" stroke="#2B3935" stroke-width="2"/><path d="M36 280 Q 241 400 200 233 T365 300" fill="none" stroke="#2B3935" stroke-width="2"/><circle cx="158" cy="276" r="27" fill="#A8432E"/><circle cx="158" cy="276" r="7" fill="#DCC9AD"/><path d="M352 374v-14m-7 7h14" stroke="#2B3935"/>',
    bg: '#DCC9AD',
    label1: 'VITOK / STUDIO',
    label2: 'ARCHIVE 001',
  },
  wave: {
    art: '<rect width="400" height="400" fill="#BAC9C0"/><path d="M24 53h352M24 347h352" stroke="#293530" stroke-opacity=".45"/><ellipse cx="193" cy="201" rx="65" ry="28" transform="rotate(0 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="68" ry="33" transform="rotate(7 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="71" ry="38" transform="rotate(14 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="74" ry="43" transform="rotate(21 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="77" ry="48" transform="rotate(28 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="80" ry="53" transform="rotate(35 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="83" ry="58" transform="rotate(42 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="86" ry="63" transform="rotate(49 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="89" ry="68" transform="rotate(56 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="92" ry="73" transform="rotate(63 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="95" ry="78" transform="rotate(70 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="98" ry="83" transform="rotate(77 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="101" ry="88" transform="rotate(84 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="104" ry="93" transform="rotate(91 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="107" ry="98" transform="rotate(98 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="110" ry="103" transform="rotate(105 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="113" ry="108" transform="rotate(112 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="116" ry="113" transform="rotate(119 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="119" ry="118" transform="rotate(126 193 201)" fill="none" stroke="#293530" stroke-width="2"/><ellipse cx="193" cy="201" rx="122" ry="123" transform="rotate(133 193 201)" fill="none" stroke="#293530" stroke-width="2"/><circle cx="100" cy="180" r="27" fill="#E0AA7F"/><circle cx="100" cy="180" r="7" fill="#BAC9C0"/><path d="M352 374v-14m-7 7h14" stroke="#293530"/>',
    bg: '#BAC9C0',
    label1: 'VITOK / STUDIO',
    label2: 'ARCHIVE 002',
  },
};
const MEDIA = [
  {
    number: '01',
    title: 'Тихий сигнал',
    author: 'Студия Виток',
    type: 'Музыка',
    duration: '0:14',
    art: 'signal',
  },
  {
    number: '02',
    title: 'Мягкая волна',
    author: 'Студия Виток',
    type: 'Музыка',
    duration: '0:18',
    art: 'wave',
  },
  {
    number: '03',
    title: 'Поле цвета',
    author: 'Студия Виток',
    type: 'Видео',
    duration: '0:08',
    art: 'field',
  },
];
const LAB = { regular: 'Regular', semibold: 'Semi Bold', bold: 'Bold' };
const styles = { paint: {}, text: {} };
const deck = {};
const links = [];
function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return { r: (n >> 16) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
function fill(hex) {
  return [{ type: 'SOLID', color: rgb(hex) }];
}
function box(n, p, name, x, y, w, h) {
  p.appendChild(n);
  n.name = name;
  n.x = x;
  n.y = y;
  n.resize(w, h);
  return n;
}
function frame(p, name, x, y, w, h, color = null, rad = 0) {
  const n = box(figma.createFrame(), p, name, x, y, w, h);
  n.fills = color ? fill(color) : [];
  n.cornerRadius = rad;
  return n;
}
function rect(p, name, x, y, w, h, color, rad = 0, stroke) {
  const n = box(figma.createRectangle(), p, name, x, y, w, h);
  n.fills = color ? fill(color) : [];
  n.cornerRadius = rad;
  if (stroke) {
    n.strokes = fill(stroke);
    n.strokeWeight = 1;
    n.strokeAlign = 'INSIDE';
  }
  return n;
}
function oval(p, name, x, y, w, h, color, stroke, weight = 1) {
  const n = box(figma.createEllipse(), p, name, x, y, w, h);
  n.fills = color ? fill(color) : [];
  if (stroke) {
    n.strokes = fill(stroke);
    n.strokeWeight = weight;
    n.strokeAlign = 'INSIDE';
  }
  return n;
}
function tx(p, name, val, x, y, size = 14, color = C.ink, weight = 'regular', width = 0) {
  const n = figma.createText();
  p.appendChild(n);
  n.name = name;
  n.x = x;
  n.y = y;
  n.fontName = { family: 'Inter', style: LAB[weight] };
  n.fontSize = size;
  n.lineHeight = { unit: 'PIXELS', value: Math.round(size * 1.22) };
  n.characters = val;
  n.fills = fill(color);
  n.textAutoResize = width ? 'HEIGHT' : 'WIDTH_AND_HEIGHT';
  if (width) n.resize(width, n.height);
  return n;
}
function ic(p, id, x, y, size = 20, color = C.ink) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24"><g fill="none" stroke="' +
    color +
    '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    ICON[id].replace(/currentColor/g, color) +
    '</g></svg>';
  const n = figma.createNodeFromSvg(svg);
  p.appendChild(n);
  n.name = 'Icon / ' + id;
  n.x = x;
  n.y = y;
  return n;
}
function action(p, title, x, y, w = 138, kind = 'primary', symbol = null, link = null) {
  const n = frame(p, 'Button / ' + title, x, y, w, 42, null, 7);
  const bg =
    kind === 'primary'
      ? C.rust
      : kind === 'lime'
        ? C.lime
        : kind === 'danger'
          ? C.peach
          : C.white;
  const fg = kind === 'primary' ? C.white : kind === 'danger' ? C.rust : C.ink;
  rect(n, 'Background', 0, 0, w, 42, bg, 7, kind === 'secondary' ? C.line : undefined);
  if (symbol) ic(n, symbol, 13, 12, 18, fg);
  const label = tx(n, 'Label', title, symbol ? 39 : 0, 12, 14, fg, 'semibold');
  if (!symbol) label.x = Math.max(8, (w - label.width) / 2);
  if (link) links.push([n, link]);
  return n;
}
function iconAction(p, key, x, y, link = null, active = false, dim = 36) {
  const n = frame(p, 'Control / ' + key, x, y, dim, dim, null, dim / 2);
  if (active) rect(n, 'Background', 0, 0, dim, dim, C.lime, dim / 2);
  ic(n, key, (dim - 20) / 2, (dim - 20) / 2, 20, active ? C.ink : C.white);
  if (link) links.push([n, link]);
  return n;
}
function art(p, type, x, y, w, h = w) {
  const n = frame(p, 'Cover / ' + type, x, y, w, h, null, 5);
  n.clipsContent = true;
  const asset = COVERS[type],
    sz = Math.min(w, h);
  rect(n, 'Cover stock', 0, 0, w, h, asset.bg);
  const file =
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    sz +
    '" height="' +
    sz +
    '" viewBox="0 0 400 400">' +
    asset.art +
    '</svg>';
  const poster = figma.createNodeFromSvg(file);
  n.appendChild(poster);
  poster.name = 'Cover vectors';
  poster.x = (w - sz) / 2;
  poster.y = (h - sz) / 2;
  if (sz >= 90) {
    const z = sz / 400;
    const captionX = (w - sz) / 2 + 25 * z,
      captionY = (h - sz) / 2;
    tx(
      n,
      'Pressing label',
      asset.label1,
      captionX,
      captionY + 24 * z,
      Math.max(4, 12 * z),
      C.ink,
      'semibold',
    );
    tx(
      n,
      'Catalogue number',
      asset.label2,
      captionX,
      captionY + 359 * z,
      Math.max(4, 12 * z),
      C.ink,
      'semibold',
    );
  }
  return n;
}
function sidebar(p, h, selected) {
  const n = frame(p, 'Sidebar', 0, 0, 225, h, C.rail);
  ic(n, 'logo', 25, 26, 30, C.lime);
  tx(n, 'Wordmark', 'Виток.', 64, 24, 27, C.white, 'bold');
  tx(n, 'Nav group title', 'БИБЛИОТЕКА', 26, 108, 10, C.lightSub, 'semibold');
  [
    ['Медиатека', 'grid', 'catalog', 133],
    ['Музыка', 'music', 'music', 178],
    ['Видео', 'video', 'videos', 223],
    ['Мои плейлисты', 'library', 'library', 317],
  ].forEach(([label, ico, d, y]) => {
    const active = d === selected;
    const cell = frame(n, 'Nav / ' + label, 17, y, 191, 39, active ? C.lime : null, 6);
    ic(cell, ico, 13, 10, 18, active ? C.ink : C.lightSub);
    tx(cell, 'Text', label, 41, 10, 14, active ? C.ink : C.lightSub, 'semibold');
    links.push([cell, d]);
  });
  tx(n, 'Nav group title', 'КОЛЛЕКЦИЯ', 26, 290, 10, C.lightSub, 'semibold');
  tx(n, 'Footer label', 'СТУДИЙНЫЙ КАТАЛОГ', 26, h - 130, 10, C.lightSub, 'semibold');
}
function player(p, w, h, mobile, active = MEDIA[0], playing = false) {
  const pl = frame(
    p,
    'Persistent player',
    0,
    h - (mobile ? 92 : 96),
    w,
    mobile ? 92 : 96,
    C.rail,
  );
  const a = active ? active.art : 'wave';
  art(pl, a, mobile ? 14 : 24, mobile ? 13 : 22, mobile ? 41 : 47);
  tx(
    pl,
    'Track',
    active ? active.title : 'Ничего не играет',
    mobile ? 66 : 84,
    mobile ? 13 : 24,
    14,
    C.white,
    'semibold',
  );
  tx(
    pl,
    'Credit',
    active ? active.author : 'Выберите запись',
    mobile ? 66 : 84,
    mobile ? 35 : 47,
    11,
    C.lightSub,
  );
  if (mobile) {
    iconAction(pl, playing ? 'pause' : 'play', w - 110, 13, 'mobilePlaying', true, 38);
    iconAction(pl, 'next', w - 57, 13, null, false, 38);
    rect(pl, 'Seek track', 15, 72, w - 30, 2, C.whiteLine, 1);
    if (playing) rect(pl, 'Seek completed', 15, 72, 96, 2, C.lime, 1);
    return;
  }
  const center = Math.floor(w / 2);
  iconAction(pl, 'prev', center - 74, 10, null, false);
  iconAction(
    pl,
    playing ? 'pause' : 'play',
    center - 20,
    8,
    playing ? 'catalog' : 'playing',
    true,
    40,
  );
  iconAction(pl, 'next', center + 38, 10, null, false);
  tx(pl, 'Elapsed', playing ? '0:06' : '0:00', center - 237, 63, 11, C.lightSub);
  rect(pl, 'Seek track', center - 198, 69, 397, 3, C.whiteLine, 1);
  if (playing) {
    rect(pl, 'Seek completion', center - 198, 69, 134, 3, C.lime, 1);
    oval(pl, 'Seek handle', center - 69, 65, 10, 10, C.lime);
  }
  tx(pl, 'Total', active ? active.duration : '0:00', center + 211, 63, 11, C.lightSub);
  ic(pl, 'volume', w - 173, 36, 20, C.white);
  rect(pl, 'Volume base', w - 144, 44, 66, 3, C.whiteLine, 1);
  rect(pl, 'Volume current', w - 144, 44, 42, 3, C.lime, 1);
  iconAction(pl, 'queue', w - 58, 28, 'queue');
}
function head(p, w, title, sub, target = 'login') {
  tx(p, 'Eyebrow', 'В И Т О К  /  Б И Б Л И О Т Е К А', 267, 37, 10, C.muted, 'semibold');
  tx(p, 'H1', title, 265, 66, 46, C.ink, 'bold');
  tx(p, 'Subtitle', sub, 267, 128, 14, C.muted);
  action(p, 'Войти', w - 134, 52, 92, 'secondary', null, target);
}
function search(p, x, y, w, value = '') {
  const f = frame(p, 'Search', x, y, w, 42, null, 6);
  rect(f, 'Field', 0, 0, w, 42, C.white, 6, C.line);
  ic(f, 'search', 12, 11, 19, C.muted);
  tx(f, 'Text', value || 'Поиск по названию или автору', 42, 12, 14, value ? C.ink : C.muted);
  return f;
}
function chips(p, x, y, selected = 'Все записи') {
  [
    ['Все записи', 'catalog', 110],
    ['Музыка', 'music', 78],
    ['Видео', 'videos', 73],
  ].forEach(([a, b, w]) => {
    const f = frame(p, 'Filter / ' + a, x, y, w, 34, null, 5);
    rect(
      f,
      'Background',
      0,
      0,
      w,
      34,
      a === selected ? C.ink : C.white,
      5,
      a === selected ? null : C.line,
    );
    const t = tx(f, 'Label', a, 0, 9, 12, a === selected ? C.white : C.ink, 'semibold');
    t.x = (w - t.width) / 2;
    links.push([f, b]);
    x += w + 8;
  });
}
function feature(p, x, y, w, h, mobile = false) {
  const f = frame(p, 'Featured / Поле цвета', x, y, w, h, C.lime, 10);
  f.clipsContent = true;
  const pad = mobile ? 16 : 27;
  tx(f, 'Eyebrow', 'ИЗ ВИДЕОКАТАЛОГА', pad, mobile ? 17 : 25, 10, C.muted, 'bold');
  tx(f, 'Title', 'Поле цвета', pad, mobile ? 42 : 50, mobile ? 27 : 55, C.ink, 'bold');
  tx(
    f,
    'Meta',
    mobile ? 'Студия Виток' : 'Короткий этюд о цвете и движении.',
    pad,
    mobile ? 78 : 124,
    mobile ? 12 : 14,
    C.muted,
    'semibold',
  );
  const sz = mobile ? 100 : 190,
    ax = w - sz - (mobile ? 14 : 29),
    ay = mobile ? 22 : 18;
  rect(f, 'Cover shadow', ax + 4, ay + 4, sz, sz, '#A8B16A', 4);
  art(f, 'field', ax, ay, sz);
  rect(f, 'Cover edge', ax, ay, sz, sz, null, 4, '#73794F');
  action(
    f,
    'Смотреть видео',
    pad,
    mobile ? 110 : 157,
    mobile ? 147 : 162,
    'primary',
    'play',
    'video',
  );
  if (!mobile) {
    rect(f, 'Index line', w - 304, 26, 1, 172, C.railSub);
    tx(f, 'Issue', '03 / V', w - 285, 34, 11, C.ink, 'semibold');
  }
}
function mediaRows(p, x, y, w, items, active = false, mobile = false) {
  if (!mobile) {
    rect(p, 'Header rule', x, y + 29, w, 1, C.line);
    tx(p, 'Column — number', '#', x + 7, y + 5, 12, C.muted);
    tx(p, 'Column — title', 'Название', x + 47, y + 5, 12, C.muted, 'semibold');
    tx(p, 'Column — type', 'Тип', x + w - 240, y + 5, 12, C.muted, 'semibold');
    tx(p, 'Column — duration', 'Время', x + w - 102, y + 5, 12, C.muted, 'semibold');
    y += 31;
  }
  items.forEach((m, i) => {
    const hh = mobile ? 57 : 54;
    const f = frame(
      p,
      'Track / ' + m.title,
      x,
      y + i * hh,
      w,
      hh,
      active && i === 0 ? C.white : null,
      5,
    );
    rect(f, 'Row separator', 0, hh - 1, w, 1, C.line);
    if (!mobile) tx(f, 'Index', m.number, 8, 19, 12, C.muted);
    art(f, m.art, mobile ? 0 : 41, 10, mobile ? 36 : 33);
    tx(f, 'Title', m.title, mobile ? 46 : 86, 9, 14, C.ink, 'semibold');
    tx(f, 'Artist', m.author, mobile ? 46 : 86, 28, 11, C.muted);
    if (!mobile) {
      tx(f, 'Media type', m.type, w - 240, 19, 13, C.muted);
      tx(f, 'Duration', m.duration, w - 102, 19, 12, C.muted);
    }
    ic(
      f,
      m.type === 'Видео' ? 'video' : active && i === 0 ? 'pause' : 'play',
      w - 28,
      17,
      18,
      C.ink,
    );
    links.push([f, m.type === 'Видео' ? 'video' : mobile ? 'mobilePlaying' : 'playing']);
  });
}
function desktop(p, name, x, y, key) {
  const f = frame(p, name, x, y, 1440, 920, C.paper);
  f.clipsContent = true;
  deck[key] = f;
  return f;
}
function catalog(p, x, y, playing = false) {
  const f = desktop(
    p,
    playing ? '02 / Медиатека · воспроизведение' : '01 / Медиатека',
    x,
    y,
    playing ? 'playing' : 'catalog',
  );
  sidebar(f, 920, 'catalog');
  head(f, 1440, 'Медиатека', 'Музыка и видео из студийного каталога.');
  feature(f, 267, 168, 1131, 226);
  tx(f, 'Section title', 'Все записи', 267, 430, 27, C.ink, 'bold');
  search(f, 1019, 425, 379);
  chips(f, 267, 479);
  mediaRows(f, 267, 535, 1131, MEDIA.slice(0, 2), playing);
  tx(f, 'Pagination', 'Страница 1 из 2', 1240, 754, 12, C.muted);
  const pg = frame(f, 'Next page', 1363, 744, 35, 34, C.white, 6);
  ic(pg, 'right', 8, 8, 18, C.ink);
  links.push([pg, 'videos']);
  player(f, 1440, 920, false, playing ? MEDIA[0] : null, playing);
  return f;
}
function category(p, x, y, kind) {
  const audio = kind === 'music';
  const f = desktop(p, audio ? '12 / Музыка' : '13 / Видео · каталог', x, y, kind);
  sidebar(f, 920, kind);
  head(
    f,
    1440,
    audio ? 'Музыка' : 'Видео',
    audio ? 'Аудиозаписи студии Виток.' : 'Короткие видеоработы студии Виток.',
  );
  chips(f, 267, 204, audio ? 'Музыка' : 'Видео');
  search(f, 1019, 198, 379);
  mediaRows(f, 267, 281, 1131, audio ? MEDIA.slice(0, 2) : [MEDIA[2]], false);
  tx(f, 'Pagination', 'Страница 1 из 1', 267, 461, 12, C.muted);
  player(f, 1440, 920, false, null);
  return f;
}
function video(p, x, y) {
  const f = desktop(p, '03 / Видео · Поле цвета', x, y, 'video');
  sidebar(f, 920, 'catalog');
  action(f, 'Каталог', 267, 36, 113, 'secondary', 'back', 'catalog');
  tx(f, 'Title', 'Поле цвета', 264, 101, 52, C.ink, 'bold');
  tx(f, 'Meta', 'Студия Виток  /  Видео  ·  0:08', 267, 177, 14, C.muted);
  const stage = frame(f, 'Video stage', 267, 220, 1131, 515, C.black, 10);
  stage.clipsContent = true;
  art(stage, 'field', 238, 24, 660, 464);
  const overlay = frame(stage, 'Video overlay', 532, 211, 60, 60, null, 30);
  oval(overlay, 'Play base', 0, 0, 60, 60, C.lime);
  ic(overlay, 'play', 17, 17, 26, C.ink);
  action(f, 'Все записи', 267, 755, 135, 'secondary', null, 'catalog');
  player(f, 1440, 920, false, MEDIA[2], true);
  return f;
}
function login(p, x, y, signUp = false) {
  const key = signUp ? 'register' : 'login';
  const f = desktop(p, signUp ? '05 / Регистрация' : '04 / Вход', x, y, key);
  sidebar(f, 920, '');
  tx(f, 'Eyebrow', 'В И Т О К  /  А К К А У Н Т', 267, 58, 10, C.muted, 'bold');
  tx(f, 'Title', signUp ? 'Создать аккаунт' : 'Войти в Виток', 266, 89, 50, C.ink, 'bold');
  tx(f, 'Subtitle', 'Сохраняйте музыку и видео в личных плейлистах.', 267, 160, 14, C.muted);
  [
    ['Войти', false],
    ['Зарегистрироваться', true],
  ].forEach(([title, isReg], i) => {
    const card = frame(
      f,
      isReg ? 'Register form' : 'Login form',
      267 + i * 466,
      216,
      448,
      357,
      C.white,
      8,
    );
    rect(card, 'Outline', 0, 0, 448, 357, null, 8, isReg === signUp ? C.rust : C.line);
    tx(card, 'Form title', title, 22, 22, 23, C.ink, 'bold');
    [
      ['Email', 'name@example.com'],
      ['Пароль', isReg ? 'Минимум 8 символов' : 'Введите пароль'],
    ].forEach(([label, value], j) => {
      const yy = 78 + j * 81;
      tx(card, 'Input label', label, 22, yy, 13, C.ink, 'semibold');
      rect(card, 'Input frame / ' + label, 22, yy + 23, 404, 42, C.paper, 6, C.line);
      tx(card, 'Placeholder', value, 36, yy + 36, 14, C.muted);
      if (isReg !== signUp && j === 0) {
        const hit = frame(card, 'Focus ' + title, 22, yy + 23, 404, 42);
        links.push([hit, isReg ? 'register' : 'login']);
      }
    });
    action(card, title, 22, 251, isReg ? 184 : 91, 'primary', null, 'library');
  });
  player(f, 1440, 920, false, null);
  return f;
}
function lists(p, x, y, editing = false) {
  const f = desktop(
    p,
    editing ? '07 / Редактор плейлиста' : '06 / Плейлисты',
    x,
    y,
    editing ? 'editor' : 'library',
  );
  sidebar(f, 920, 'library');
  head(
    f,
    1440,
    editing ? 'Вечерняя подборка' : 'Мои плейлисты',
    editing ? 'Две записи в этой подборке' : 'Ваша коллекция музыки и видео.',
  );
  if (editing) {
    action(f, 'Назад', 267, 168, 102, 'secondary', 'back', 'library');
    action(f, 'Сохранить', 1245, 167, 153, 'primary', null, 'library');
    const form = frame(f, 'Playlist details', 267, 232, 1131, 146, C.white, 9);
    tx(form, 'Label', 'Название', 23, 22, 13, C.muted, 'semibold');
    rect(form, 'Input Name', 23, 46, 534, 46, C.paper, 7, C.line);
    tx(form, 'Input value', 'Вечерняя подборка', 36, 58, 15, C.ink, 'semibold');
    action(form, 'Добавить запись', 23, 100, 169, 'secondary', 'plus');
    tx(f, 'Section', 'Порядок воспроизведения', 267, 409, 26, C.ink, 'bold');
    mediaRows(f, 267, 458, 1030, [MEDIA[2], MEDIA[0]], false);
    for (let i = 0; i < 2; i++) {
      ic(f, 'up', 1340, 509 + i * 54, 17, C.muted);
      ic(f, 'close', 1376, 509 + i * 54, 17, C.rust);
    }
    action(f, 'Удалить плейлист', 267, 660, 193, 'danger', 'trash');
  } else {
    action(f, 'Создать плейлист', 1208, 171, 190, 'primary', 'plus', 'editor');
    const item = frame(
      f,
      'Playlist tile / Вечерняя подборка',
      267,
      245,
      390,
      276,
      C.white,
      10,
    );
    art(item, 'wave', 18, 18, 354, 160);
    tx(item, 'Name', 'Вечерняя подборка', 18, 194, 19, C.ink, 'bold');
    tx(item, 'Tracks', '2 записи', 18, 223, 13, C.muted);
    ic(item, 'right', 348, 228, 20, C.ink);
    links.push([item, 'editor']);
    const empty = frame(f, 'New playlist tile', 679, 245, 390, 276, null, 10);
    rect(empty, 'Card border', 0, 0, 390, 276, null, 10, C.line);
    oval(empty, 'Round icon', 164, 88, 62, 62, C.lime);
    ic(empty, 'plus', 183, 107, 24, C.ink);
    tx(empty, 'Call to action', 'Новый плейлист', 114, 162, 20, C.ink, 'bold');
    links.push([empty, 'editor']);
  }
  player(f, 1440, 920, false, editing ? MEDIA[0] : null);
  return f;
}
function queueScreen(p, x, y) {
  const f = catalog(p, x, y, true);
  deck.playing = deck.actualPlaying;
  deck.queue = f;
  f.name = '08 / Очередь';
  const q = frame(f, 'Queue drawer', 1040, 393, 381, 415, C.white, 9);
  rect(q, 'Drawer separation', 0, 0, 1, 415, C.line);
  tx(q, 'Heading', 'Очередь', 28, 35, 29, C.ink, 'bold');
  const close = frame(q, 'Close', 327, 32, 38, 38, C.paper, 6);
  ic(close, 'close', 9, 9, 20, C.ink);
  links.push([close, 'playing']);
  tx(q, 'Now', 'СЕЙЧАС ИГРАЕТ', 28, 112, 11, C.rust, 'bold');
  mediaRows(q, 28, 137, 325, [MEDIA[0]], true, true);
  tx(q, 'Up next', 'ДАЛЕЕ', 28, 243, 11, C.muted, 'bold');
  mediaRows(q, 28, 269, 325, MEDIA.slice(1), false, true);
  return f;
}
function mobile(p, x, y, playing = false) {
  const key = playing ? 'mobilePlaying' : 'mobile';
  const f = frame(
    p,
    playing ? '10 / Мобильный плеер' : '09 / Мобильная медиатека',
    x,
    y,
    390,
    844,
    C.paper,
  );
  deck[key] = f;
  f.clipsContent = true;
  const bar = frame(f, 'Top navigation', 0, 0, 390, 62, C.rail);
  ic(bar, 'logo', 17, 18, 26, C.lime);
  tx(bar, 'Wordmark', 'Виток.', 49, 17, 22, C.white, 'bold');
  iconAction(bar, 'library', 294, 13, 'library', false, 36);
  iconAction(bar, 'user', 342, 13, 'login', false, 36);
  tx(f, 'Title', 'Медиатека', 15, 79, 33, C.ink, 'bold');
  search(f, 15, 131, 360);
  feature(f, 15, 192, 360, 167, true);
  tx(f, 'Heading', 'Все записи', 15, 382, 22, C.ink, 'bold');
  chips(f, 15, 422);
  mediaRows(f, 15, 477, 360, MEDIA.slice(0, 2), playing, true);
  tx(f, 'Pagination', 'Страница 1 из 2', 15, 673, 12, C.muted);
  action(f, 'Дальше', 285, 657, 90, 'secondary', null, 'videos');
  player(f, 390, 844, true, playing ? MEDIA[0] : null, playing);
  return f;
}
function component(p, name, x, y, w, h, content) {
  const n = box(figma.createComponent(), p, name, x, y, w, h);
  n.fills = [];
  content(n);
  return n;
}
function kit(p, x, y) {
  const f = frame(p, '11 / Библиотека компонентов', x, y, 1440, 920, C.paper);
  f.clipsContent = true;
  tx(f, 'Eyebrow', 'В И Т О К  /  Д И З А Й Н - С И С Т Е М А', 40, 39, 11, C.muted, 'bold');
  tx(f, 'Title', 'Компоненты и стили', 37, 71, 48, C.ink, 'bold');
  rect(f, 'Divider', 40, 145, 1360, 1, C.line);
  tx(f, 'Color heading', '01  Палитра', 40, 174, 22, C.ink, 'bold');
  [
    ['Paper', C.paper],
    ['Ink', C.ink],
    ['Rail', C.rail],
    ['Lime', C.lime],
    ['Rust', C.rust],
    ['Muted', C.muted],
    ['Line', C.line],
  ].forEach(([k, v], i) => {
    const x = 40 + 195 * i;
    rect(f, 'Swatch / ' + k, x, 218, 165, 82, v, 6, C.line);
    tx(f, 'Color token', k + ' / ' + v, x, 312, 13, C.ink, 'semibold');
  });
  tx(f, 'Typography heading', '02  Типографика', 40, 369, 22, C.ink, 'bold');
  tx(f, 'Display', 'Медиатека', 40, 408, 46, C.ink, 'bold');
  tx(f, 'Section', 'Название раздела', 42, 477, 27, C.ink, 'bold');
  tx(f, 'Body', 'Базовый текст · Inter 14 Regular', 44, 526, 14, C.muted);
  tx(f, 'Components heading', '03  Базовые компоненты', 700, 370, 22, C.ink, 'bold');
  component(f, 'Button / Primary', 701, 415, 153, 42, (n) =>
    action(n, 'Воспроизвести', 0, 0, 153, 'primary', 'play'),
  );
  component(f, 'Button / Secondary', 876, 415, 122, 42, (n) =>
    action(n, 'Сохранить', 0, 0, 122, 'secondary'),
  );
  component(f, 'Button / Danger', 1020, 415, 144, 42, (n) =>
    action(n, 'Удалить', 0, 0, 144, 'danger', 'trash'),
  );
  component(f, 'Button / Disabled', 1186, 415, 117, 42, (n) => {
    action(n, 'Дальше', 0, 0, 117, 'secondary');
    n.opacity = 0.52;
  });
  component(f, 'Input / Search', 701, 479, 420, 42, (n) => search(n, 0, 0, 420));
  component(f, 'Input / Focus', 701, 543, 420, 42, (n) => {
    search(n, 0, 0, 420, 'Студия Виток');
    const k = rect(n, 'Focus ring', 0, 0, 420, 42, null, 6, C.rust);
    k.strokeWeight = 2;
  });
  tx(f, 'Assets heading', '04  Знак и обложки', 40, 611, 22, C.ink, 'bold');
  component(f, 'Brand / Lockup', 40, 665, 243, 115, (n) => {
    rect(n, 'Brand plaque', 0, 0, 243, 115, C.rail, 8);
    ic(n, 'logo', 31, 37, 38, C.lime);
    tx(n, 'Wordmark', 'Виток', 83, 34, 34, C.white, 'bold');
  });
  MEDIA.forEach((m, i) =>
    component(f, 'Cover / ' + m.title, 310 + i * 139, 665, 115, 115, (n) =>
      art(n, m.art, 0, 0, 115),
    ),
  );
  const note = frame(f, 'Design constants', 750, 659, 650, 151, C.white, 9);
  tx(note, 'Title', 'Геометрия интерфейса', 19, 19, 17, C.ink, 'bold');
  tx(
    note,
    'Spacing',
    'Шаг отступов 4 px  ·  Иконки 20/24 px  ·  Навигация 225 px',
    19,
    58,
    14,
    C.muted,
  );
  tx(
    note,
    'Accessibility',
    'Кнопки с текстом; о состоянии сообщает не только цвет.',
    19,
    88,
    14,
    C.muted,
  );
  return f;
}
async function setUpStyles() {
  for (const [k, v] of Object.entries(C)) {
    const s = figma.createPaintStyle();
    s.name = 'Виток / Цвет / ' + k;
    s.paints = fill(v);
    styles.paint[k] = s;
  }
  for (const [k, size, weight] of [
    ['Заголовок', 46, 'bold'],
    ['Раздел', 27, 'bold'],
    ['Основной', 14, 'regular'],
    ['Подпись', 11, 'semibold'],
  ]) {
    const s = figma.createTextStyle();
    s.name = 'Виток / Типографика / ' + k;
    s.fontName = { family: 'Inter', style: LAB[weight] };
    s.fontSize = size;
    s.lineHeight = { unit: 'PIXELS', value: Math.round(size * 1.22) };
    styles.text[k] = s;
  }
}
async function wire() {
  for (const [n, target] of links) {
    const dest = deck[target];
    if (!dest) continue;
    await n.setReactionsAsync([
      {
        trigger: { type: 'ON_CLICK' },
        actions: [
          {
            type: 'NODE',
            destinationId: dest.id,
            navigation: 'NAVIGATE',
            transition: null,
            preserveScrollPosition: false,
          },
        ],
      },
    ]);
  }
}
async function main() {
  await Promise.all(
    Object.values(LAB).map((style) => figma.loadFontAsync({ family: 'Inter', style })),
  );
  const page = figma.currentPage;
  const maxX = Math.max(-180, ...page.children.map((n) => n.x + n.width));
  const baseX = Math.max(0, maxX + 180);
  await setUpStyles();
  catalog(page, baseX, 0);
  deck.actualPlaying = catalog(page, baseX + 1510, 0, true);
  video(page, baseX + 3020, 0);
  login(page, baseX, 990);
  login(page, baseX + 1510, 990, true);
  lists(page, baseX + 3020, 990);
  lists(page, baseX, 1980, true);
  queueScreen(page, baseX + 1510, 1980);
  mobile(page, baseX + 3020, 1980);
  mobile(page, baseX + 3450, 1980, true);
  kit(page, baseX, 2970);
  category(page, baseX + 1510, 2970, 'music');
  category(page, baseX + 3020, 2970, 'videos');
  await wire();
  figma.viewport.scrollAndZoomIntoView([deck.catalog]);
  figma.closePlugin('Виток: 12 экранов и библиотека компонентов готовы.');
}
main().catch((e) => {
  console.error(e);
  figma.closePlugin('Ошибка макета «Виток»: ' + String(e));
});
