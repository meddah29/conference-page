import { createHmac, timingSafeEqual } from 'node:crypto';
const b64 = (s) => Buffer.from(s).toString('base64url');
const sign = (p, k) => createHmac('sha256', k).update(p).digest('base64url');
const eq = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const { ADMIN_USER, ADMIN_PASSWORD, TOKEN_SECRET } = process.env;
  if (!ADMIN_USER || !ADMIN_PASSWORD || !TOKEN_SECRET) return json({ error: 'not configured' }, 500);
  let d; try { d = await req.json(); } catch { return json({ error: 'bad request' }, 400); }

  if (d.action === 'login') {
    if (eq(String(d.user || ''), ADMIN_USER) && eq(String(d.password || ''), ADMIN_PASSWORD)) {
      const p = b64(JSON.stringify({ u: ADMIN_USER, exp: Date.now() + 8 * 3600e3 }));
      return json({ token: p + '.' + sign(p, TOKEN_SECRET) });
    }
    return json({ error: 'invalid' }, 401);
  }
  if (d.action === 'verify') {
    const [p, s] = String(d.token || '').split('.');
    if (p && s && eq(s, sign(p, TOKEN_SECRET))) {
      try { if (JSON.parse(Buffer.from(p, 'base64url').toString()).exp > Date.now()) return json({ ok: true }); } catch {}
    }
    return json({ ok: false }, 401);
  }
  return json({ error: 'bad request' }, 400);
};
