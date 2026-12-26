/* Cloudflare Pages: POST /api/x  {a, p}  ·  NDB COSMOS Rate Extract and Maintenance Tools HUB V42.51.0.7 */
import { handle } from './_core.js';
const H = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
export async function onRequest(ctx) {
  const req = ctx.request, env = ctx.env || {};
  if (req.method === 'OPTIONS') return new Response(null, { status: 204 });
  if (req.method !== 'POST') return new Response(JSON.stringify({ ok: 1, r: { ok: 1 } }), { headers: H });
  /* Excel files live in /template (served to the server only, never straight to a browser) */
  const tpl = async (file) => {
    if (!env.ASSETS) return null;
    /* the name in Control Room and the name on GitHub may differ in spaces / underscores: all of them are tried.
       A missing file comes back as the web page itself (status 200), so only a real Excel (starts with PK) is accepted. */
    const f = String(file || '').trim(), names = [...new Set([f, f.replace(/ /g, '_'), f.replace(/_/g, ' ')])];
    for (const n of names) {
      const r = await env.ASSETS.fetch(new Request(new URL('/template/' + encodeURIComponent(n), req.url)));
      if (!r.ok) continue; const u = new Uint8Array(await r.arrayBuffer());
      if (u.length > 1000 && u[0] === 80 && u[1] === 75) return u;
    }
    return null;
  };
  try {
    let b = {}; try { b = await req.json(); } catch (e) { b = {}; }
    const r = await handle(env, b, ctx.waitUntil ? (pr) => ctx.waitUntil(pr) : null, tpl);
    return new Response(JSON.stringify({ ok: 1, r }), { headers: H });
  } catch (e) {
    return new Response(JSON.stringify({ ok: 0, err: e.message || 'error', code: e.code || 400 }), { status: 200, headers: H });
  }
}
