// API de Entel Precios: Netlify Function + MongoDB Atlas.
// Cada petición exige un ID token de Firebase (login con Google) de un correo autorizado.
const crypto = require('crypto');
const { MongoClient } = require('mongodb');
const { createRemoteJWKSet, jwtVerify } = require('jose');

const PROJECT_ID = () => process.env.FIREBASE_PROJECT_ID || 'precios-equipos';
const ALLOWED = () => (process.env.ALLOWED_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

let _client, _jwks;
async function defaultGetDb() {
  if (!process.env.MONGODB_URI) throw new HttpError(500, 'Falta la variable MONGODB_URI en Netlify');
  if (!_client) _client = new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 5 }).connect();
  return (await _client).db(process.env.MONGODB_DB || 'entel');
}
async function defaultVerify(token) {
  _jwks = _jwks || createRemoteJWKSet(new URL(JWKS_URL));
  const { payload } = await jwtVerify(token, _jwks, {
    issuer: 'https://securetoken.google.com/' + PROJECT_ID(),
    audience: PROJECT_ID(),
  });
  return payload;
}


// ----- Cloudinary (firmas en el servidor: el API secret nunca llega al navegador) -----
function cldEnv() {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME, apiKey = process.env.CLOUDINARY_API_KEY, secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !apiKey || !secret) throw new HttpError(500, 'Faltan las variables de Cloudinary en Netlify');
  return { cloud, apiKey, secret };
}
function cldSign(params, secret) {
  const base = Object.keys(params).filter(k => params[k] !== '' && params[k] != null).sort().map(k => k + '=' + params[k]).join('&');
  return crypto.createHash('sha1').update(base + secret).digest('hex');
}
const slug = s => key(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 100) || 'equipo';

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const key = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = v => (typeof v === 'number' && isFinite(v) ? v : null);
const json = (status, body) => ({ statusCode: status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });

function cleanSpeech(s) {
  if (!s || typeof s !== 'object') return null;
  const out = {};
  out.introCon = str(s.introCon, 300); out.introSin = str(s.introSin, 300);
  if (!out.introCon.includes('{equipo}') || !out.introSin.includes('{equipo}')) throw new HttpError(400, 'Las introducciones deben incluir {equipo}');
  for (const k of ['inicial', 'cuota1', 'cuotas', 'contado', 'regular']) {
    const r = s[k] || {};
    out[k] = { e: str(r.e, 8), l: str(r.l, 80).trim() };
    if (!out[k].l) throw new HttpError(400, 'Ninguna etiqueta puede quedar vacía');
    if (k === 'cuotas') out[k].s = str(r.s, 16);
  }
  return out;
}
function cleanHidden(h) {
  if (!h || typeof h !== 'object') return null;
  const out = {};
  for (const k of ['p', 'c', 'f']) {
    const a = Array.isArray(h[k]) ? h[k] : [];
    out[k] = [...new Set(a.filter(x => typeof x === 'string').map(x => key(x).slice(0, 200)))].slice(0, 5000);
  }
  return out;
}
function cleanEquipo(x) {
  const modelo = str(x && x.modelo, 200).trim();
  const contado = num(x && x.contado), csi = num(x && x.csi);
  if (!modelo || contado == null || csi == null) return null;
  return {
    modelo, marca: str(x.marca, 40) || 'Otros', gama: str(x.gama, 40),
    contado, csi, regular: num(x.regular) != null ? x.regular : csi,
    cuota1: num(x.cuota1) || 0, cuota2_12: num(x.cuota2_12) || 0, total: num(x.total) || 0,
  };
}

// ----- Fotos: hasta 3 por equipo (ranuras 1 a 3) -----
const MAX_FOTOS = 3;
function parseSlot(v) {
  const s = Number(v);
  if (!Number.isInteger(s) || s < 1 || s > MAX_FOTOS) throw new HttpError(400, 'Ranura de foto inválida');
  return s;
}
// Un equipo guarda { fotos: { "1": {url, public_id}, "2": ..., "3": ... } }.
// Los registros viejos (una sola url) cuentan como la ranura 1.
function fotosDe(doc) {
  if (!doc) return {};
  if (doc.fotos) return { ...doc.fotos };
  return doc.url ? { 1: { url: doc.url, public_id: doc.public_id } } : {};
}
function listaFotos(doc) {
  const obj = fotosDe(doc);
  return Object.keys(obj).map(Number).sort((a, b) => a - b).map(s => ({ slot: s, url: obj[s].url }));
}

function makeHandler({ getDb = defaultGetDb, verify = defaultVerify } = {}) {
  return async function handler(event) {
    try {
      const m = event.httpMethod;
      const path = (event.path || '').replace(/^.*\/api(?=\/|$)/, '').replace(/^\/\.netlify\/functions\/api/, '') || '/';
      const h = event.headers || {};
      const auth = h.authorization || h.Authorization || '';
      const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
      if (!token) throw new HttpError(401, 'Falta iniciar sesión');
      let user;
      try { user = await verify(token); } catch (e) { throw new HttpError(401, 'Sesión inválida o vencida'); }
      const email = String(user.email || '').toLowerCase();
      const list = ALLOWED();
      if (!email || user.email_verified === false || !list.includes(email)) throw new HttpError(403, 'Correo no autorizado');
      let body = {};
      if (event.body) { try { body = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString() : event.body); } catch (e) { throw new HttpError(400, 'JSON inválido'); } }
      if (m === 'GET' && path === '/whoami') return json(200, { ok: true, email });
      const db = await getDb();

      if (m === 'GET' && path === '/bootstrap') {
        const [settings, me, skus, equipos, fotos] = await Promise.all([
          db.collection('settings').findOne({ _id: 'global' }),
          db.collection('users').findOne({ _id: email }),
          db.collection('skus').find({}).toArray(),
          db.collection('equipos').find({}).toArray(),
          db.collection('fotos').find({}).toArray(),
        ]);
        const fotoMap = {}; fotos.forEach(f => { fotoMap[f._id] = { fotos: listaFotos(f) }; });
        const skuMap = {}; skus.forEach(s => { skuMap[s._id] = { modelo: s.modelo, texto: s.texto }; });
        return json(200, {
          email,
          settings: { speech: (settings && settings.speech) || null, hidden: (settings && settings.hidden) || null },
          theme: (me && me.theme) || null,
          skus: skuMap,
          fotos: fotoMap,
          equipos: equipos.map(({ _id, updatedAt, ...e }) => e),
        });
      }
      if (m === 'PUT' && path === '/settings') {
        const set = { updatedAt: new Date(), updatedBy: email };
        const sp = body.speech !== undefined ? cleanSpeech(body.speech) : null, hd = body.hidden !== undefined ? cleanHidden(body.hidden) : null;
        if (sp) set.speech = sp; if (hd) set.hidden = hd;
        await db.collection('settings').updateOne({ _id: 'global' }, { $set: set }, { upsert: true });
        return json(200, { ok: true });
      }
      if (m === 'PUT' && path === '/me') {
        const theme = body.theme === 'dark' ? 'dark' : 'light';
        await db.collection('users').updateOne({ _id: email }, { $set: { theme, updatedAt: new Date() } }, { upsert: true });
        return json(200, { ok: true });
      }
      if (m === 'PUT' && path === '/sku') {
        const modelo = str(body.modelo, 200).trim();
        if (!modelo) throw new HttpError(400, 'Falta el equipo');
        if (body.reset) { await db.collection('skus').deleteOne({ _id: key(modelo) }); return json(200, { ok: true }); }
        const texto = str(body.texto, 4000);
        await db.collection('skus').updateOne({ _id: key(modelo) }, { $set: { modelo, texto, updatedAt: new Date(), updatedBy: email } }, { upsert: true });
        return json(200, { ok: true });
      }

      if (m === 'POST' && path === '/foto/sign') {
        const { cloud, apiKey, secret } = cldEnv();
        const modelo = str(body.modelo, 200).trim();
        if (!modelo) throw new HttpError(400, 'Falta el equipo');
        const slot = parseSlot(body.slot);
        const params = { folder: 'entel-equipos', invalidate: 'true', overwrite: 'true', public_id: slug(modelo) + '-' + slot, timestamp: String(Math.floor(Date.now() / 1000)) };
        return json(200, { cloudName: cloud, apiKey, ...params, signature: cldSign(params, secret) });
      }
      if (m === 'PUT' && path === '/foto') {
        const modelo = str(body.modelo, 200).trim();
        if (!modelo) throw new HttpError(400, 'Falta el equipo');
        const slot = parseSlot(body.slot);
        const col = db.collection('fotos');
        const cur = await col.findOne({ _id: key(modelo) });
        const obj = fotosDe(cur);
        const guardar = () => col.updateOne(
          { _id: key(modelo) },
          { $set: { modelo, fotos: obj, updatedAt: new Date(), updatedBy: email }, $unset: { url: '', public_id: '' } },
          { upsert: true }
        );
        if (body.reset) {
          const old = obj[slot];
          delete obj[slot];
          await guardar();
          // borra también el archivo en Cloudinary (si falla, no es grave)
          try {
            if (old && old.public_id) {
              const { cloud, apiKey, secret } = cldEnv();
              const p = { invalidate: 'true', public_id: old.public_id, timestamp: String(Math.floor(Date.now() / 1000)) };
              const form = new URLSearchParams({ ...p, api_key: apiKey, signature: cldSign(p, secret) });
              await fetch('https://api.cloudinary.com/v1_1/' + cloud + '/image/destroy', { method: 'POST', body: form });
            }
          } catch (e) { console.warn('No se pudo borrar en Cloudinary', e.message); }
          return json(200, { ok: true });
        }
        const url = str(body.url, 500), pid = str(body.public_id, 200);
        const cloud = process.env.CLOUDINARY_CLOUD_NAME;
        if (!cloud || !url.startsWith('https://res.cloudinary.com/' + cloud + '/image/upload/') || !pid.startsWith('entel-equipos/')) throw new HttpError(400, 'Foto inválida');
        obj[slot] = { url, public_id: pid };
        await guardar();
        return json(200, { ok: true });
      }
      if (m === 'POST' && path === '/equipos') {
        const items = (Array.isArray(body.items) ? body.items : []).slice(0, 3000).map(cleanEquipo).filter(Boolean);
        if (!items.length) throw new HttpError(400, 'No hay equipos válidos');
        const col = db.collection('equipos');
        const prev = new Set((await col.find({}).toArray()).map(d => d._id));
        // Solo actualiza o agrega por modelo. Nunca borra.
        await col.bulkWrite(items.map(e => ({ updateOne: { filter: { _id: key(e.modelo) }, update: { $set: { ...e, updatedAt: new Date() } }, upsert: true } })));
        const nuevos = items.filter(e => !prev.has(key(e.modelo))).map(e => e.modelo);
        const all = await col.find({}).toArray();
        return json(200, { ok: true, nuevos, equipos: all.map(({ _id, updatedAt, ...e }) => e) });
      }
      throw new HttpError(404, 'Ruta no encontrada');
    } catch (e) {
      if (e instanceof HttpError) return json(e.status, { error: e.message });
      console.error(e);
      return json(500, { error: 'Error del servidor' });
    }
  };
}

exports.handler = makeHandler();
exports.makeHandler = makeHandler;
