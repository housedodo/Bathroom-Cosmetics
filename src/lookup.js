// Product details from Open Beauty Facts, a free database kept up by volunteers.
// Only the barcode or the search words are sent there, never who is asking.
const SITE = 'https://world.openbeautyfacts.org', IMAGES = 'https://images.openbeautyfacts.org';
const FIELDS = 'code,product_name,product_name_sv,product_name_en,brands,quantity,image_front_url,image_front_small_url,categories_tags,periods_after_opening';
const HEADERS = { 'User-Agent': 'Badrumsskapet/1.0 (private household app)' };
const MAX_IMAGE = 5_000_000;

const get = url => fetch(url, { headers: HEADERS, redirect: 'follow', signal: AbortSignal.timeout(10_000) });
const text = (v, n) => typeof v === 'string' ? v.trim().slice(0, n) : '';

function clean(p) {
  const months = text(p.periods_after_opening, 40).match(/(\d{1,2})\s*(m|$)/i);
  return {
    code: text(String(p.code ?? ''), 14),
    name: (text(p.product_name_sv, 80) || text(p.product_name, 80) || text(p.product_name_en, 80)),
    brand: text(Array.isArray(p.brands) ? p.brands[0] : p.brands, 200).split(',')[0].trim().slice(0, 60),
    size: text(p.quantity, 20),
    pao: months ? +months[1] : 0,
    tags: Array.isArray(p.categories_tags) ? p.categories_tags.filter(t => typeof t === 'string').slice(0, 30).join(' ').slice(0, 1000) : '',
    image: text(p.image_front_url, 500) || text(p.image_front_small_url, 500),
  };
}

export async function lookup(url, env, json, reply) {
  // The two addresses can be pointed elsewhere when testing locally
  const site = env.LOOKUP_SITE || SITE, images = env.LOOKUP_IMAGES || IMAGES;
  const down = () => json({ error: 'lookup unavailable' }, 502);
  try {
    if (url.pathname === '/api/lookup/barcode') {
      const code = url.searchParams.get('code') || '';
      if (!/^\d{8,14}$/.test(code)) return json({ error: 'bad code' }, 400);
      const r = await get(`${site}/api/v3/product/${code}?fields=${FIELDS}`);
      if (r.status === 404) return json({ products: [] });
      if (!r.ok) return down();
      const p = (await r.json()).product, c = p && clean({ code, ...p });
      return json({ products: c && (c.name || c.brand) ? [c] : [] });
    }
    if (url.pathname === '/api/lookup/search') {
      const q = (url.searchParams.get('q') || '').trim();
      if (q.length < 2 || q.length > 80) return json({ error: 'bad search' }, 400);
      const r = await get(`${site}/cgi/search.pl?action=process&json=1&search_simple=1&page_size=15&search_terms=${encodeURIComponent(q)}&fields=${FIELDS}`);
      if (!r.ok) return down();
      const list = (await r.json()).products;
      return json({ products: (Array.isArray(list) ? list : []).map(clean).filter(p => p.name) });
    }
    if (url.pathname === '/api/lookup/image') {
      let u; try { u = new URL(url.searchParams.get('u')); } catch {}
      if (!u || u.origin !== images) return json({ error: 'bad image' }, 400);
      const r = await fetch(u, { headers: HEADERS, redirect: 'manual', signal: AbortSignal.timeout(10_000) });
      const type = (r.headers.get('Content-Type') || '').split(';')[0];
      if (!r.ok || !['image/jpeg', 'image/png', 'image/webp'].includes(type) || +r.headers.get('Content-Length') > MAX_IMAGE) return down();
      const b = await r.arrayBuffer();
      return b.byteLength > MAX_IMAGE ? down() : reply(b, 200, { 'Content-Type': type });
    }
  } catch (e) { console.error('lookup', e.message); return down(); }
  return json({ error: 'not found' }, 404);
}
