import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { makeServer } from '../server.mjs';
import { openDatabase } from '../db/setup.mjs';
import { prepareCatalog } from '../db/catalog.mjs';
import { pageCount } from '../public/app.js';
let s, url;
before(async () => {
  s = makeServer(':memory:');
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  url = 'http://127.0.0.1:' + s.address().port;
});
after(() => new Promise((r) => s.close(r)));
async function call(path, method = 'GET', data, cookie, extra = {}) {
  const headers = { ...extra };
  if (data !== undefined) headers['Content-Type'] = 'application/json';
  if (cookie) headers.Cookie = cookie;
  const r = await fetch(url + path, {
    method,
    headers,
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  return {
    r,
    d:
      r.headers.get('content-type')?.includes('json') && r.status !== 204
        ? await r.json()
        : null,
    c: r.headers.get('set-cookie')?.split(';')[0],
  };
}
test('pagination rounding and empty result', () => {
  assert.equal(pageCount(0, 2), 1);
  assert.equal(pageCount(3, 2), 2);
});
test('server sorts and filters before pagination, with stable case-insensitive Russian search', async () => {
  const titles = (await call('/api/media?sort=title&pageSize=3')).d;
  assert.deepEqual(
    titles.items.map((x) => x.id),
    [3, 1, 2],
  );
  const shortest = (await call('/api/media?sort=duration&pageSize=2')).d;
  assert.deepEqual(
    shortest.items.map((x) => x.durationSeconds),
    [30, 145],
  );
  assert.equal(shortest.total, 3);
  const next = (await call('/api/media?sort=duration&pageSize=2&page=2')).d;
  assert.deepEqual(
    next.items.map((x) => x.durationSeconds),
    [187],
  );
  const filtered = (
    await call(
      '/api/media?kind=audio&q=' + encodeURIComponent('КЕВИН МАКЛАУД') + '&pageSize=1&page=2',
    )
  ).d;
  assert.equal(filtered.total, 2);
  assert.equal(filtered.items.length, 1);
  assert.equal((await call('/api/media?q=' + encodeURIComponent('%_'))).d.total, 0);
  for (const params of ['sort=unknown', 'pageSize=0', 'pageSize=51']) {
    assert.equal((await call('/api/media?' + params)).r.status, 400);
  }
});
test('SPA entry and catalog filters', async () => {
  assert.equal((await call('/')).r.status, 200);
  assert.equal((await call('/api/media')).d.items.length, 2);
  assert.equal((await call('/api/media?page=2')).d.items[0].kind, 'video');
  assert.equal(
    (await call('/api/media?kind=audio&q=' + encodeURIComponent('ГИМНОПЕДИЯ № 3'))).d.total,
    1,
  );
  assert.equal((await call('/api/media?page=-1')).r.status, 400);
});
test('published catalog assets support HTTP Range and include credits', async () => {
  const { d } = await call('/api/media?pageSize=3');
  for (const item of d.items) {
    const { r } = await call(item.url, 'GET', undefined, null, { Range: 'bytes=0-31' });
    assert.equal(r.status, 206);
    assert.equal(
      r.headers.get('content-type'),
      item.kind === 'video' ? 'video/mp4' : 'audio/mpeg',
    );
    assert.match(r.headers.get('content-range'), /^bytes 0-31\//);
    assert.equal((await r.arrayBuffer()).byteLength, 32);
  }
  assert.equal(
    (await call(d.items[0].url, 'GET', undefined, null, { Range: 'bytes=99999999-' })).r
      .status,
    416,
  );
  assert.equal(
    (await call('/art/bunny.jpg', 'HEAD')).r.headers.get('content-type'),
    'image/jpeg',
  );
  const credits = await call('/credits.html');
  assert.equal(credits.r.status, 200);
  assert.match(await credits.r.text(), /Kevin MacLeod[\s\S]+Blender Foundation/);
});
test('registration, sign-in, CRUD, ownership and session invalidation', async () => {
  const credentials = { email: 'student@example.test', password: 'VolnaTest-91' },
    second = { email: 'second@example.test', password: 'VolnaTest-24' };
  assert.equal((await call('/api/playlists')).r.status, 401);
  assert.equal(
    (await call('/api/register', 'POST', { ...credentials, password: 'a' })).r.status,
    400,
  );
  assert.equal(
    (await call('/api/register', 'POST', { ...credentials, email: 'extra@@example.test' })).r
      .status,
    400,
  );
  const reg = await call('/api/register', 'POST', credentials);
  assert.equal(reg.r.status, 201);
  assert.equal(reg.d.user.email, credentials.email);
  assert.match(reg.r.headers.get('set-cookie'), /HttpOnly; SameSite=Lax/);
  assert.equal((await call('/api/register', 'POST', credentials)).r.status, 409);
  assert.equal(
    (await call('/api/login', 'POST', { ...credentials, password: 'incorrect123' })).r.status,
    401,
  );
  const login = await call('/api/login', 'POST', credentials, reg.c);
  assert.equal(login.r.status, 200);
  const a = login.c;
  assert.equal((await call('/api/me', 'GET', undefined, reg.c)).d.user, null);
  assert.equal(
    (
      await call('/api/playlists', 'POST', { name: 'не пройдёт' }, a, {
        Origin: 'https://bad.example',
      })
    ).r.status,
    403,
  );
  const b = (await call('/api/register', 'POST', second)).c;
  const created = await call('/api/playlists', 'POST', { name: "  Мой плейлист '  " }, a);
  assert.equal(created.r.status, 201);
  const p = '/api/playlists/' + created.d.id;
  assert.equal((await call('/api/playlists', 'GET', undefined, a)).d.items.length, 1);
  for (const method of ['GET', 'PUT', 'DELETE'])
    assert.equal(
      (
        await call(
          p,
          method,
          method === 'PUT' ? { name: 'Чужой', mediaIds: [] } : undefined,
          b,
        )
      ).r.status,
      404,
    );
  assert.equal((await call(p, 'PUT', { name: 'Музыка', mediaIds: [1, 1] }, a)).r.status, 400);
  assert.equal((await call(p, 'PUT', { name: 'Музыка', mediaIds: [3, 1] }, a)).r.status, 200);
  const data = (await call(p, 'GET', undefined, a)).d;
  assert.equal(data.name, 'Музыка');
  assert.deepEqual(
    data.tracks.map((i) => i.id),
    [3, 1],
  );
  assert.equal((await call(p, 'DELETE', undefined, a)).r.status, 204);
  assert.equal((await call(p, 'GET', undefined, a)).r.status, 404);
  assert.equal((await call('/api/logout', 'POST', {}, a)).r.status, 204);
  assert.equal((await call('/api/me', 'GET', undefined, a)).d.user, null);
});
test('simultaneous edits with the same playlist revision keep exactly one change', async () => {
  const user = await call('/api/register', 'POST', {
    email: 'revision@example.test',
    password: 'VolnaTest-29',
  });
  const playlist = (await call('/api/playlists', 'POST', { name: 'Начало' }, user.c)).d;
  const path = '/api/playlists/' + playlist.id;
  assert.match(playlist.revision, /^[a-f0-9]{64}$/);
  const changes = [
    { name: 'Первая версия', mediaIds: [1], revision: playlist.revision },
    { name: 'Вторая версия', mediaIds: [2, 3], revision: playlist.revision },
  ];
  const result = await Promise.all(changes.map((change) => call(path, 'PUT', change, user.c)));
  assert.deepEqual(result.map((x) => x.r.status).sort(), [200, 409]);
  const winner = result.findIndex((x) => x.r.status === 200);
  const saved = (await call(path, 'GET', undefined, user.c)).d;
  assert.notEqual(saved.revision, playlist.revision);
  assert.equal(saved.name, changes[winner].name);
  assert.deepEqual(
    saved.tracks.map((x) => x.id),
    changes[winner].mediaIds,
  );
  assert.equal(
    (await call(path, 'PUT', { ...changes[winner], revision: 'invalid' }, user.c)).r.status,
    400,
  );
});
for (const version of [1, 2])
  test(`migration from SQLite v${version} preserves accounts and playlist tracks`, () => {
    const dir = mkdtempSync(join(tmpdir(), 'vitok-legacy-'));
    const file = join(dir, 'legacy.sqlite');
    try {
      const legacy = new DatabaseSync(file);
      try {
        for (const name of ['001.sql', 'seed.sql'])
          legacy.exec(readFileSync(new URL('../db/' + name, import.meta.url), 'utf8'));
        legacy.exec(`
    INSERT INTO users VALUES(1,'legacy@example.test','legacy-hash');
    INSERT INTO sessions VALUES('legacy-session',1,1);
    INSERT INTO playlists VALUES(1,1,'Старая подборка');
    INSERT INTO playlist_items VALUES(1,2,0);
    INSERT INTO media VALUES(4,'Неизвестная длина','Тест','audio','custom.mp3');
   `);
        if (version === 2)
          legacy.exec(readFileSync(new URL('../db/002.sql', import.meta.url), 'utf8'));
      } finally {
        legacy.close();
      }
      for (let open = 0; open < 2; open++) {
        const db = openDatabase(file);
        try {
          assert.equal(db.prepare('PRAGMA user_version').get().user_version, 3);
          assert.equal(
            db.prepare('SELECT name FROM playlists WHERE id=1').get().name,
            'Старая подборка',
          );
          assert.equal(
            db.prepare('SELECT token_hash FROM sessions WHERE user_id=1').get().token_hash,
            'legacy-session',
          );
          const catalog = prepareCatalog(db);
          const [track] = catalog.tracks(1);
          assert.equal(track.id, 2);
          assert.equal(track.durationSeconds, 145);
          assert.equal(track.url, '/media/gymnopedie-3.mp3');
          const result = catalog.page({
            kind: 'all',
            q: '',
            sort: 'duration',
            page: 1,
            pageSize: 10,
          });
          assert.deepEqual(
            result.items.map((x) => x.durationSeconds),
            [30, 145, 187, null],
          );
        } finally {
          db.close();
        }
      }
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
