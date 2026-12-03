import { makeServer } from '../server.mjs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const dir = mkdtempSync(join(tmpdir(), 'volna-check-'));
let s, url;
async function start() {
  s = makeServer(join(dir, 'db'));
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  url = 'http://127.0.0.1:' + s.address().port;
}
const stop = () => new Promise((r) => s.close(r));
async function post(path, data, cookie) {
  return fetch(url + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    body: JSON.stringify(data),
  });
}
await start();
const r = await post('/api/register', {
  email: 'persist@example.test',
  password: 'Volna-Auto-2026',
});
assert.equal(r.status, 201);
const cookie = r.headers.get('set-cookie').split(';')[0];
await r.json();
const list = await post('/api/playlists', { name: 'Проверка перезапуска' }, cookie);
assert.equal(list.status, 201);
await list.json();
await stop();
await start();
const items = await fetch(url + '/api/playlists', { headers: { Cookie: cookie } }).then((r) =>
  r.json(),
);
assert.equal(items.items[0].name, 'Проверка перезапуска');
for (let i = 0; i < 10; i++) await fetch(url + '/api/media').then((r) => r.json());
const v = [];
for (let i = 0; i < 100; i++) {
  const st = performance.now();
  const r = await fetch(url + '/api/media');
  assert.equal(r.status, 200);
  await r.json();
  v.push(performance.now() - st);
}
v.sort((a, b) => a - b);
console.log(
  JSON.stringify({
    n: v.length,
    p95: +v[94].toFixed(2),
    mean: +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2),
    persistent: true,
  }),
);
await stop();
rmSync(dir, { recursive: true, force: true });
