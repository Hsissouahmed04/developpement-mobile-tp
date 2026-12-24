import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
const port = 3109;
const server = spawn(process.execPath, [fileURLToPath(new URL('./serveur.mjs', import.meta.url))], {
  env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'pipe']
});
const base = `http://127.0.0.1:${port}`;
async function req(path, method = 'GET', data) {
  const r = await fetch(base + path, { method, ...(data === undefined ? {} : {
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  }) });
  return [r.status, r.status === 204 ? await r.text() : await r.json()];
}
const stats = a => [a.length, a.reduce((s, e) => s + e.places, 0)];
try {
  await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'exit').then(() => { throw new Error('Serveur non démarré'); })
  ]);
  let [status, list] = await req('/evenements');
  assert.equal(status, 200); assert.deepEqual(stats(list), [3, 14]);
  assert.equal((await req('/evenements/e2'))[1].titre, 'Design UI');
  assert.equal((await req('/evenements/e99'))[0], 404);
  assert.equal((await req('/evenements?disponible=true'))[1].length, 2);
  let [s, created] = await req('/evenements', 'POST', { titre: 'Atelier API', places: 6 });
  assert.equal(s, 201); assert.equal(created.id, 'e4');
  assert.deepEqual(stats((await req('/evenements'))[1]), [4, 20]);
  assert.equal((await req('/evenements/e2', 'PATCH', { places: 8 }))[0], 200);
  assert.deepEqual(stats((await req('/evenements'))[1]), [4, 19]);
  assert.deepEqual(await req('/evenements/e4', 'DELETE'), [204, '']);
  assert.deepEqual(stats((await req('/evenements'))[1]), [3, 13]);
  assert.equal((await req('/evenements/e4', 'DELETE'))[0], 404);
  for (const data of [{ titre: '', places: 2 }, { titre: 'X', places: -1 }, { titre: 'X', places: 2.5 }, { titre: 'X', places: '6' }, { titre: 'X', places: 1001 }]) {
    assert.equal((await req('/evenements', 'POST', data))[0], 400);
  }
  assert.equal((await req('/evenements/e2', 'PATCH', { places: -1 }))[0], 400);
  assert.equal((await req('/evenements/e2', 'PUT', { places: 8 }))[0], 405);
  for (const id of ['e1','e2','e3']) assert.equal((await req(`/evenements/${id}`, 'DELETE'))[0], 204);
  assert.deepEqual(await req('/evenements'), [200, []]);
  console.log('OK : GET, filtre, 404, POST, PATCH, DELETE 204, validation 400, PUT 405, liste vide. Totaux : 14 -> 20 -> 19 -> 13.');
} finally { server.kill(); }
