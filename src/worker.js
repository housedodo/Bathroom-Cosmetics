import html from '../app/index.html';
import css from '../app/style.css';
import js from '../app/app.js';
import manifest from '../app/manifest.webmanifest';
import icon192 from '../app/icon-192.png';
import icon512 from '../app/icon-512.png';
import iconApple from '../app/icon-apple.png';
import iconMaskable from '../app/icon-maskable.png';
import sw from '../app/sw.js';
import zxing from '../app/zxing.js';
import zxingWasm from '../app/zxing.bin';
import { lookup } from './lookup.js';

const FILES = {
  '/': [html, 'text/html; charset=utf-8'],
  '/style.css': [css, 'text/css; charset=utf-8'],
  '/app.js': [js, 'text/javascript; charset=utf-8'],
  '/sw.js': [sw, 'text/javascript; charset=utf-8'],
  '/manifest.webmanifest': [manifest, 'application/manifest+json'],
  '/icon-192.png': [icon192, 'image/png'],
  '/icon-512.png': [icon512, 'image/png'],
  '/icon-apple.png': [iconApple, 'image/png'],
  '/icon-maskable.png': [iconMaskable, 'image/png'],
  // Barcode reader (zxing-wasm 3.1.9, MIT). The version is in the path, so it can be cached for good.
  '/zxing-3.1.9.js': [zxing, 'text/javascript; charset=utf-8', 'private, max-age=31536000, immutable'],
  '/zxing-3.1.9.wasm': [zxingWasm, 'application/wasm', 'private, max-age=31536000, immutable'],
};
const SAFE = {
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX_PHOTO = 1_000_000, MAX_ITEM = 20_000;

const reply = (body, status, headers = {}) => new Response(body, { status, headers: { ...SAFE, 'Cache-Control': 'no-store', ...headers } });
const json = (body, status = 200) => reply(JSON.stringify(body), status, { 'Content-Type': 'application/json' });
const no = (status, error) => json({ error }, status);

export default {
  async fetch(request, env, ctx) {
    // Cloudflare Access fills in ctx.access. Without it nothing is served, so forgetting to turn Access on shares nothing.
    const email = ctx.access && (await ctx.access.getIdentity())?.email?.toLowerCase();
    if (!email) return reply('Skåpet är låst. Slå på Cloudflare Access för den här Workern (se README).', 403, { 'Content-Type': 'text/plain; charset=utf-8' });

    const url = new URL(request.url), path = url.pathname, method = request.method;
    if (method !== 'GET' && request.headers.get('Origin') !== url.origin) return no(403, 'wrong origin');
    try {
      if (path.startsWith('/api/lookup/') && method === 'GET') return await lookup(url, env, json, reply);
      if (path.startsWith('/api/')) {
        // Lets open pages notice that a newer version of the app is online
        const r = await api(request, env.DB, email, url, path, method);
        r.headers.set('X-Build', env.VERSION.id);
        return r;
      }
    } catch (e) {
      console.error(e);
      return no(500, 'server error');
    }
    const file = method === 'GET' && Object.hasOwn(FILES, path) && FILES[path];
    return file ? reply(path === '/' ? file[0].replace('data-build=""', `data-build="${env.VERSION.id}"`) : file[0], 200, { 'Content-Type': file[1], 'Cache-Control': file[2] || 'no-cache' }) : no(404, 'not found');
  },
};

// Every query below is limited to the signed-in person's own rows. Never drop "owner = ?" from one of them.
async function api(request, db, email, url, path, method) {
  // Whoever Access lets in gets their own shelf. The row is created at the first visit.
  const find = () => db.prepare('SELECT id, name, version FROM members WHERE email = ?').bind(email).first();
  let me = await find();
  if (!me) {
    await db.prepare('INSERT OR IGNORE INTO members (id, email) VALUES (?, ?)').bind(crypto.randomUUID(), email).run();
    me = await find();
  }
  // Goes up by one at every change, so the person's phones can ask cheaply whether anything is new
  const bump = db.prepare('UPDATE members SET version = version + 1 WHERE id = ?').bind(me.id);

  if (path === '/api/state' && method === 'GET') {
    const since = url.searchParams.get('since');
    if (since && +since === me.version) return reply(null, 204);
    const { results } = await db.prepare('SELECT id, data FROM items WHERE owner = ? ORDER BY created_at, id').bind(me.id).all();
    return json({ version: me.version, name: me.name || email.split('@')[0], named: !!me.name, items: results.map(r => ({ id: r.id, data: JSON.parse(r.data) })) });
  }

  if (path === '/api/me' && method === 'PUT') {
    const name = String((await request.json().catch(() => null))?.name ?? '').trim();
    if (!name || name.length > 30) return no(400, 'bad name');
    await db.batch([db.prepare('UPDATE members SET name = ? WHERE id = ?').bind(name, me.id), bump]);
    return json({});
  }

  const [, kind, id] = path.match(/^\/api\/(items|photos)\/([^/]+)$/) || [];
  if (!kind || !UUID.test(id)) return no(404, 'not found');

  if (kind === 'items' && method === 'PUT') {
    const text = await request.text();
    if (text.length > MAX_ITEM) return no(413, 'too large');
    let d; try { d = JSON.parse(text)?.data; } catch {}
    if (!d || typeof d.name !== 'string' || !d.name || !Array.isArray(d.shops)) return no(400, 'bad item');
    const [saved] = await db.batch([
      db.prepare('INSERT INTO items (id, owner, data) VALUES (?1, ?2, ?3) ON CONFLICT (id) DO UPDATE SET data = ?3 WHERE owner = ?2').bind(id, me.id, JSON.stringify(d)),
      bump,
    ]);
    return saved.meta.changes ? json({}) : no(404, 'not found');
  }
  if (kind === 'items' && method === 'DELETE') {
    await db.batch([
      db.prepare("DELETE FROM photos WHERE owner = ?2 AND id = (SELECT json_extract(data, '$.photo') FROM items WHERE id = ?1 AND owner = ?2)").bind(id, me.id),
      db.prepare('DELETE FROM items WHERE id = ? AND owner = ?').bind(id, me.id),
      // Also clears photos that were replaced, once they are too old for Undo
      db.prepare("DELETE FROM photos WHERE owner = ?1 AND created_at < datetime('now', '-1 day') AND id NOT IN (SELECT coalesce(json_extract(data, '$.photo'), '') FROM items WHERE owner = ?1)").bind(me.id),
      bump,
    ]);
    return json({});
  }
  if (kind === 'photos' && method === 'PUT') {
    if (+request.headers.get('Content-Length') > MAX_PHOTO) return no(413, 'too large');
    const b = await request.arrayBuffer(), head = new Uint8Array(b, 0, Math.min(3, b.byteLength));
    if (b.byteLength > MAX_PHOTO) return no(413, 'too large');
    if (head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) return no(400, 'not a jpeg');
    await db.prepare('INSERT INTO photos (id, owner, data) VALUES (?, ?, ?)').bind(id, me.id, b).run();
    return json({});
  }
  if (kind === 'photos' && method === 'GET') {
    const data = await db.prepare('SELECT data FROM photos WHERE id = ? AND owner = ?').bind(id, me.id).first('data');
    return data ? reply(new Uint8Array(data), 200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=31536000, immutable' }) : no(404, 'not found');
  }
  return no(405, 'method not allowed');
}
