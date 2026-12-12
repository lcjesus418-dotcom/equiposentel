// Prueba local sin MongoDB real: node netlify/functions/api.test.js
const assert = require('assert');
process.env.ALLOWED_EMAILS = 'ok@x.com';
process.env.CLOUDINARY_CLOUD_NAME = 'demo'; process.env.CLOUDINARY_API_KEY = 'k123'; process.env.CLOUDINARY_API_SECRET = 'sec';
const { makeHandler } = require('../netlify/functions/api');
function fakeDb() {
  const cols = {};
  const col = n => cols[n] = cols[n] || new Map();
  return { collection: n => ({
    findOne: async q => col(n).get(q._id) || null,
    find: () => ({ toArray: async () => [...col(n).values()] }),
    updateOne: async (f, u) => { const o = col(n).get(f._id) || { _id: f._id }; col(n).set(f._id, { ...o, ...u.$set }); },
    deleteOne: async f => { col(n).delete(f._id); },
    bulkWrite: async ops => ops.forEach(op => { const { filter, update } = op.updateOne; const o = col(n).get(filter._id) || { _id: filter._id }; col(n).set(filter._id, { ...o, ...update.$set }); }),
  }) };
}
const db = fakeDb();
const verify = async t => { if (t === 'good') return { email: 'ok@x.com', email_verified: true }; if (t === 'other') return { email: 'no@x.com', email_verified: true }; throw new Error('bad'); };
const h = makeHandler({ getDb: async () => db, verify });
const call = (method, path, body, tok = 'good') => h({ httpMethod: method, path: '/.netlify/functions/api' + path, headers: tok ? { authorization: 'Bearer ' + tok } : {}, body: body ? JSON.stringify(body) : null }).then(r => ({ s: r.statusCode, b: JSON.parse(r.body) }));
(async () => {
  assert.equal((await call('GET', '/bootstrap', null, null)).s, 401);
  assert.equal((await call('GET', '/bootstrap', null, 'bad')).s, 401);
  assert.equal((await call('GET', '/bootstrap', null, 'other')).s, 403);
  assert.equal((await call('GET', '/whoami')).s, 200);
  assert.equal((await call('GET', '/whoami', null, 'other')).s, 403);
  let r = await call('GET', '/bootstrap'); assert.equal(r.s, 200); assert.equal(r.b.equipos.length, 0);
  const sp = { introCon: 'Hola {equipo}', introSin: 'Hola {equipo}', inicial: { e: '📌', l: 'Inicial' }, cuota1: { e: '💳', l: 'Cuota 1' }, cuotas: { e: '', l: 'Cuotas', s: 'c/u' }, contado: { e: '', l: 'Contado' }, regular: { e: '', l: 'Regular' } };
  assert.equal((await call('PUT', '/settings', { speech: sp, hidden: { p: ['A b'], c: [], f: [] } })).s, 200);
  assert.equal((await call('PUT', '/settings', { speech: { ...sp, introCon: 'sin token' } })).s, 400);
  assert.equal((await call('PUT', '/me', { theme: 'dark' })).s, 200);
  assert.equal((await call('PUT', '/sku', { modelo: 'Apple Iphone 16', texto: 'AAA - negro' })).s, 200);
  const e1 = { modelo: 'Equipo A', marca: 'X', gama: 'Mid', contado: 100, csi: 120, regular: 130, cuota1: 1, cuota2_12: 2, total: 3 };
  r = await call('POST', '/equipos', { items: [e1] }); assert.deepEqual(r.b.nuevos, ['Equipo A']);
  r = await call('POST', '/equipos', { items: [{ ...e1, contado: 90 }, { ...e1, modelo: 'Equipo B' }] });
  assert.deepEqual(r.b.nuevos, ['Equipo B']); assert.equal(r.b.equipos.length, 2);
  r = await call('POST', '/equipos', { items: [{ ...e1, modelo: 'Equipo C' }] }); assert.equal(r.b.equipos.length, 3, 'no debe borrar');
  r = await call('GET', '/bootstrap');
  assert.equal(r.b.theme, 'dark'); assert.deepEqual(r.b.settings.hidden.p, ['a b']); assert.equal(r.b.skus['apple iphone 16'].texto, 'AAA - negro');
  assert.equal(r.b.equipos.find(e => e.modelo === 'Equipo A').contado, 90);
  assert.equal((await call('PUT', '/sku', { modelo: 'Apple Iphone 16', reset: true })).s, 200);
  assert.equal(Object.keys((await call('GET', '/bootstrap')).b.skus).length, 0);
  r = await call('POST', '/foto/sign', { modelo: 'Apple Iphone 16 128GB 5G' });
  assert.equal(r.s, 200); assert.equal(r.b.public_id, 'apple-iphone-16-128gb-5g-1'); assert.equal(r.b.cloudName, 'demo'); assert.ok(!JSON.stringify(r.b).includes('sec"'));
  const crypto = require('crypto');
  const esperado = crypto.createHash('sha1').update('folder=entel-equipos&invalidate=true&overwrite=true&public_id=' + r.b.public_id + '&timestamp=' + r.b.timestamp + 'sec').digest('hex');
  assert.equal(r.b.signature, esperado);
  assert.equal((await call('POST', '/foto/sign', { modelo: 'X', slot: 4 })).s, 400);
  assert.equal((await call('PUT', '/foto', { modelo: 'X', slot: 1, url: 'https://evil.com/a.jpg', public_id: 'entel-equipos/x' })).s, 400);
  assert.equal((await call('PUT', '/foto', { modelo: 'Equipo A', slot: 1, url: 'https://res.cloudinary.com/demo/image/upload/v1/entel-equipos/equipo-a-1.jpg', public_id: 'entel-equipos/equipo-a-1' })).s, 200);
  assert.equal((await call('PUT', '/foto', { modelo: 'Equipo A', slot: 2, url: 'https://res.cloudinary.com/demo/image/upload/v1/entel-equipos/equipo-a-2.jpg', public_id: 'entel-equipos/equipo-a-2' })).s, 200);
  const fa = (await call('GET', '/bootstrap')).b.fotos['equipo a'].fotos;
  assert.equal(fa.length, 2); assert.equal(fa[1].url.includes('equipo-a-2'), true);
  assert.equal((await call('PUT', '/foto', { modelo: 'Equipo A', slot: 1, reset: true })).s, 200);
  assert.equal((await call('GET', '/bootstrap')).b.fotos['equipo a'].fotos.length, 1);
  assert.equal((await call('GET', '/nada')).s, 404);
  console.log('API OK');
})().catch(e => { console.error('FALLÓ', e); process.exit(1); });
