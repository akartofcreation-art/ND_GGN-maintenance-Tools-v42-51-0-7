/* ===== OPTUM · Alpha NextGen Eclipse · NDB COSMOS RATE EXTRACT AND MAINTENANCE TOOLS HUB V42.51.0.7 · page =====
   Sign in (MSID or EMP ID) → live tools → download a protected 8-hour Excel copy.
   Everything the Admin changes is done in Control Room V7.7.7. */
(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: (k) => { try { sessionStorage.removeItem(k); } catch (e) {} } };
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: (k) => { try { localStorage.removeItem(k); } catch (e) {} } };
let T = ls.get('nmt_t') || '', ME = null, IDLE = 120, LAST = Date.now(), TICK = null;

/* this PC's own key (one user · one PC) */
function dev() { let d = ls.get('nmt_dev'); if (!d || d.length < 20) { const a = new Uint8Array(16); crypto.getRandomValues(a); d = 'pc-' + [...a].map(b => b.toString(16).padStart(2, '0')).join(''); ls.set('nmt_dev', d); } return d; }

async function api(a, p) {
  let r; try { r = await fetch('/api/x', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a, p: p || {} }), cache: 'no-store' }); } catch (e) { throw new Error('Server not reachable. Check your connection and try again.'); }
  let j; try { j = await r.json(); } catch (e) { throw new Error('Server answer was not readable (' + r.status + '). Please try again.'); }
  if (!j.ok) { const e = new Error(j.err || 'Error'); e.code = j.code; throw e; }
  return j.r;
}
function toast(m, bad) { const t = $('#toast'); t.textContent = m; t.className = 'toast' + (bad ? ' bad' : ''); t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => { t.hidden = true; }, 3800); }
function pop(o) {
  $('#popI').textContent = o.icon || '✔'; $('#popI').className = 'pic' + (o.bad ? ' bad' : '');
  $('#popH').textContent = o.h || ''; $('#popP').innerHTML = o.html || '';
  $('#popA').innerHTML = (o.btns || [{ t: 'OK', k: 'ok' }]).map(b => '<button class="cap' + (b.gh ? ' gh' : '') + '" data-pk="' + b.k + '"><span>' + esc(b.t) + '</span></button>').join('');
  $('#pop').hidden = false;
  return new Promise(res => { $('#popA').onclick = (e) => { const b = e.target.closest('[data-pk]'); if (!b) return; if (o.check && b.dataset.pk === 'ok') { const er = o.check(); if (er) { const pe = $('#popP .perr'); if (pe) pe.textContent = er; return; } } $('#pop').hidden = true; res(b.dataset.pk); }; });
}
function busy(btn, on) { btn.disabled = on; btn.classList.toggle('busy', on); }

/* ---------- loudspeaker: thin strip, text moving right → left ---------- */
function spk(ann) {
  const on = ann && ann.on && ann.text;
  $('#spk').hidden = !on; if (on) $('#spkT').textContent = ann.text;
}

/* ---------- no copy / no dev tools ---------- */
document.addEventListener('contextmenu', (e) => { if (!e.target.closest('input')) e.preventDefault(); });
document.addEventListener('copy', (e) => { if (!e.target.closest || !e.target.closest('input')) e.preventDefault(); });
document.addEventListener('keydown', (e) => {
  const k = (e.key || '').toLowerCase();
  if (k === 'f12' || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k)) || (e.ctrlKey && ['u', 's', 'p'].includes(k))) { e.preventDefault(); e.stopPropagation(); }
}, true);

/* ---------- sign in ---------- */
let BOOT = {}, FIRST = null;
const QK = () => { try { return JSON.parse(ls.get('nmt_qk') || 'null'); } catch (e) { return null; } };
function contact(c) { if (!c) return; document.querySelectorAll('.ctN').forEach(x => { x.textContent = c.n || 'Akshay'; }); document.querySelectorAll('.ctM').forEach(x => { x.textContent = c.m || ''; x.href = 'mailto:' + (c.m || ''); x.hidden = !c.m; }); }
function panel(w) { $('#fMain').hidden = w !== 'main'; $('#fFirst').hidden = w !== 'first'; $('#fForgot').hidden = w !== 'forgot'; ['#lgErr', '#ffErr', '#fpErr'].forEach(k => { $(k).textContent = ''; }); }
const saveQK = (r) => ls.set('nmt_qk', JSON.stringify({ qk: r.qk, m: ME.user.msid, n: ME.user.name, a: ME.admin ? 1 : 0 }));
const nice = (n) => String(n || '').toLowerCase().replace(/(^|[\s.'-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
let BYPW = false; /* true = the person asked for the password form */
function quickCard() {
  const q = QK(), has = !!(q && q.qk && BOOT.quick !== 0), on = has && !BYPW;
  $('#lq').hidden = !on; $('#fPw').hidden = on; $('#lgSub').hidden = on; $('#lqB').hidden = !(has && BYPW);
  if (has) { $('#lqN').textContent = nice(q.n || q.m); $('#lqR').textContent = 'This PC'; $('#lqC').textContent = 'Continue as ' + nice(q.n || q.m).split(' ')[0]; }
}
async function boot() {
  dev();
  const rid = ls.get('nmt_id'); if (rid) $('#lgId').value = rid;
  if (T) { let me = null; try { me = await api('me', { t: T }); } catch (e) { if (e.code === 401) { T = ''; ls.del('nmt_t'); } } if (me) { ME = me; return showApp(); } }
  showLogin();
}
/* notice, contact, tool list and server speed for the login page */
async function bootInfo() {
  const t0 = performance.now();
  try { const b = BOOT = await api('boot'); const ms = Math.round(performance.now() - t0); spk(b.ann); contact(b.contact); $('#lgFp').hidden = $('#lqP').hidden = b.selfreset === false; $('#lgJn').hidden = b.join === false; quickCard(); $('#lgLive').textContent = 'Server live'; $('#lgPing').textContent = '· ' + ms + ' ms'; }
  catch (e) { $('#lgLive').textContent = 'Server not reachable'; $('#lgPing').textContent = ''; $('#lgErr').textContent = e.message; }
}
function showLogin(msg) {
  $('#vApp').hidden = true; $('#vLogin').hidden = false; clearInterval(TICK); panel('main');
  BYPW = false; quickCard(); bootInfo(); if (msg) $('#lgErr').textContent = msg;
  setTimeout(() => (!$('#lq').hidden ? $('#lqGo') : $('#lgId').value ? $('#lgPw') : $('#lgId')).focus(), 50);
}
function signedIn(r, id) {
  T = r.t; ls.set('nmt_t', T); if (r.rk) ls.set('nmt_rk', r.rk); ME = r.me; $('#lgPw').value = '';
  if (r.qk) saveQK(r); else if (id) ls.del('nmt_qk'); /* box not ticked: this PC forgets */
  if (id) { if ($('#lgRem').checked) ls.set('nmt_id', id); else ls.del('nmt_id'); }
  showApp();
  if (r.must) changePw(true);
}
$('#lgEye').onclick = () => { const p = $('#lgPw'); p.type = p.type === 'password' ? 'text' : 'password'; };
$('#lgForm').onsubmit = async (e) => {
  e.preventDefault(); if ($('#fMain').hidden) return; if (!$('#lq').hidden) return void $('#lqGo').click(); const b = $('#lgGo'); $('#lgErr').textContent = '';
  const id = $('#lgId').value.trim(), pw = $('#lgPw').value;
  if (!id) { $('#lgErr').textContent = 'Enter your MSID or EMP ID.'; return; }
  busy(b, true);
  try {
    const r = await api('login', { id, pw, dev: dev(), rk: ls.get('nmt_rk') || '', rem: $('#lgRem').checked, oq: (QK() || {}).qk || '' });
    if (r.needPw) { $('#lgErr').textContent = 'Admin ID: type your password once. This PC remembers you after that.'; setTimeout(() => $('#lgPw').focus(), 30); busy(b, false); return; }
    if (r.setpw) { FIRST = { id, msid: r.msid }; panel('first'); $('#ffN').textContent = r.name || r.msid; $('#ffMr').hidden = !r.mc; ['#ffE', '#ffM', '#ffP', '#ffP2'].forEach(k => { $(k).value = ''; }); setTimeout(() => $('#ffE').focus(), 30); busy(b, false); return; }
    signedIn(r, id);
  } catch (er) { $('#lgErr').textContent = er.message; }
  busy(b, false);
};
$('#ffGo').onclick = async () => {
  const b = $('#ffGo'), e = $('#ffErr'); e.textContent = '';
  const emp = $('#ffE').value.trim(), m4 = $('#ffM').value.trim(), np = $('#ffP').value;
  if (!emp) return void (e.textContent = 'Enter your EMP ID.');
  if (!$('#ffMr').hidden && m4.length !== 4) return void (e.textContent = 'Enter the last 4 letters of your machine name.');
  if (np.length < 6) return void (e.textContent = 'Password must have at least 6 characters.');
  if (np !== $('#ffP2').value) return void (e.textContent = 'The two passwords are not the same.');
  busy(b, true);
  try { const r = await api('setpw', { id: FIRST.id, emp, m4, npw: np, dev: dev(), rem: $('#lgRem').checked }); ['#ffP', '#ffP2'].forEach(k => { $(k).value = ''; }); signedIn(r, FIRST.id); pop({ h: 'Password created', html: 'Your password is saved. Use it with your MSID or EMP ID next time.' }); }
  catch (er) { e.textContent = er.message; }
  busy(b, false);
};
$('#lgFp').onclick = (e) => { e.preventDefault(); panel('forgot'); const id = $('#lgId').value.trim(); $('#fpI').value = id; ['#fpE', '#fpP', '#fpP2'].forEach(k => { $(k).value = ''; }); setTimeout(() => ($('#fpI').value ? $('#fpE') : $('#fpI')).focus(), 30); };
$('#fpGo').onclick = async () => {
  const b = $('#fpGo'), e = $('#fpErr'); e.textContent = '';
  const id = $('#fpI').value.trim(), emp = $('#fpE').value.trim(), np = $('#fpP').value;
  if (!id) return void (e.textContent = 'Enter your MSID or user name.');
  if (np.length < 6) return void (e.textContent = 'Password must have at least 6 characters.');
  if (np !== $('#fpP2').value) return void (e.textContent = 'The two passwords are not the same.');
  busy(b, true);
  try { const z = await api('selfReset', { id, emp, npw: np, dev: dev() }), who = (z && z.id) || id; ['#fpP', '#fpP2'].forEach(k => { $(k).value = ''; });
    try { const r = await api('login', { id: who, pw: np, dev: dev(), rem: true, oq: (QK() || {}).qk || '' }); $('#lgRem').checked = true; signedIn(r, who); panel('main'); pop({ h: 'Password saved', html: 'Your new password is saved. Next time one click is enough on this PC.' }); }
    catch (x) { ls.del('nmt_qk'); panel('main'); quickCard(); $('#lgId').value = who; $('#lgPw').value = ''; $('#lgErr').textContent = x.message; } }
  catch (er) { e.textContent = er.message; }
  busy(b, false);
};
document.querySelectorAll('[data-back]').forEach(a => { a.onclick = (e) => { e.preventDefault(); panel('main'); }; });
$('#lqGo').onclick = async () => {
  const q = QK(), b = $('#lqGo'); if (!q) return; busy(b, true); $('#lgErr').textContent = '';
  try { const r = await api('quick', { qk: q.qk, dev: dev() }); signedIn(r, ''); }
  catch (er) { /* only a key that really ended is dropped; a slow network keeps it */
    if (/^Quick sign-in expired/.test(er.message)) { ls.del('nmt_qk'); quickCard(); $('#lgId').value = q.m; $('#lgPw').focus(); }
    $('#lgErr').textContent = er.message; }
  busy(b, false);
};
$('#lqX').onclick = () => { BYPW = true; quickCard(); $('#lgErr').textContent = ''; $('#lgId').value = ''; $('#lgPw').value = ''; $('#lgId').focus(); };
$('#lqP').onclick = () => { $('#lgId').value = (QK() || {}).m || ''; $('#lgFp').onclick(new Event('x')); };
$('#lqC').onclick = (e) => { e.preventDefault(); BYPW = false; quickCard(); $('#lgErr').textContent = ''; $('#lqGo').focus(); };
$('#lqF').onclick = async () => { const q = QK(); ls.del('nmt_qk'); ls.del('nmt_id'); $('#lgId').value = ''; $('#lgErr').textContent = ''; quickCard(); $('#lgId').focus(); toast('This PC does not remember you any more'); if (q) { try { await api('forget', { qk: q.qk }); } catch (e) {} } };
/* manager name, manager mail and business justification: needed on every access request (no hints, the user writes them) */
function mgrFields() {
  return '<div class="g2"><div><label for="rqMg">MANAGER NAME <i class="req">(required)</i></label><input id="rqMg" autocomplete="off"></div><div><label for="rqMm">MANAGER MAIL ID <i class="req">(required)</i></label><input id="rqMm" type="email" autocomplete="off"></div></div>' +
    '<div><label for="rqBj">BUSINESS JUSTIFICATION <i class="req">(required)</i></label><textarea id="rqBj" rows="3" maxlength="500"></textarea></div>';
}
const badBox = (id, m) => { const x = $(id); x.classList.add('miss'); x.oninput = () => x.classList.remove('miss'); x.focus(); return m; };
function mgrCheck() {
  if ($('#rqMg').value.trim().length < 2) return badBox('#rqMg', 'Enter your manager name.');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('#rqMm').value.trim())) return badBox('#rqMm', 'Enter a correct manager mail ID.');
  if ($('#rqBj').value.trim().length < 5) return badBox('#rqBj', 'Write the business justification.');
  return '';
}
const mgrVals = () => ({ mn: $('#rqMg').value.trim(), mm: $('#rqMm').value.trim(), bj: $('#rqBj').value.trim() });
/* request access: full form, tool choice with SELECT ALL */
function toolTicks() {
  const L = (BOOT.tools || []).slice().sort(byVer); if (!L.length) return '';
  return '<label>Which tool? <i>(tick one or more)</i></label><div class="tk">' + (L.length > 1 ? '<label class="all"><input type="checkbox" id="rqAll">Select all</label>' : '') + L.map(t => '<label><input type="checkbox" class="rqT" value="' + esc(t.k) + '">' + esc(t.n) + '</label>').join('') + '</div>';
}
$('#lgJoin').onclick = async (e) => {
  e.preventDefault();
  const f = (id, l, ph, opt, x) => '<div><label for="' + id + '">' + l + (opt ? ' <i>(optional)</i>' : '') + '</label><input id="' + id + '" placeholder="' + ph + '"' + (x || '') + '></div>';
  const html = 'Fill in your details. Your request goes to ' + esc((BOOT.contact || {}).n || 'Akshay') + ' (Admin). You can sign in once you are added.<div class="rqf">' +
    f('rqN', 'FULL NAME', 'e.g. Radhey') + '<div class="g2">' + f('rqM', 'MSID', 'e.g. radhey') + f('rqE', 'EMP ID', 'e.g. 000777777', 1, ' inputmode="numeric"') + f('rqC', 'MACHINE NAME', 'e.g. LHTU05CG2122ABC', 1) + f('rqO', 'OPID', 'e.g. RAD', 1) + '</div>' +
    f('rqP', 'PROCESS / TEAM', 'e.g. PCRL', 1) + f('rqL', 'OUTLOOK MAIL', 'e.g. radhey@uhc.com', 1) + mgrFields() + toolTicks() + '<div class="perr"></div></div>';
  const k = await pop({ icon: '🙋', h: 'Request access', html, btns: [{ t: 'Send request', k: 'ok' }, { t: 'Cancel', k: 'no', gh: 1 }],
    check: () => { if ($('#rqN').value.trim().length < 2) return badBox('#rqN', 'Enter your full name.'); if (!$('#rqM').value.trim() || /^\d+$/.test($('#rqM').value.trim())) return badBox('#rqM', 'Enter your MSID.'); return mgrCheck(); } });
  if (k !== 'ok') return;
  const sh = [...document.querySelectorAll('.rqT:checked')].map(x => x.value);
  try {
    await api('join', { dev: dev(), u: { name: $('#rqN').value, msid: $('#rqM').value, id: $('#rqE').value, mc: $('#rqC').value, op: $('#rqO').value, pr: $('#rqP').value, ml: $('#rqL').value, sh, ...mgrVals() } });
    pop({ h: 'Request sent', html: 'Your request is with the Admin. You will be able to sign in once you are added.' });
  } catch (er) { pop({ bad: true, icon: '!', h: 'Not sent', html: esc(er.message) }); }
};
document.addEventListener('change', (e) => { if (e.target.id === 'rqAll') document.querySelectorAll('.rqT').forEach(x => { x.checked = e.target.checked; }); else if (e.target.classList && e.target.classList.contains('rqT') && $('#rqAll')) { const all = [...document.querySelectorAll('.rqT')]; $('#rqAll').checked = all.every(x => x.checked); } });

/* ---------- inside ---------- */
const pad = (n) => String(n).padStart(2, '0');
const parseT = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime() : 0; };
const fmtT = (s) => { const t = parseT(s); if (!t) return s || ''; const d = new Date(t); return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ' · ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const left = (ms) => { if (ms <= 0) return '00:00:00'; const s = Math.floor(ms / 1000); return pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60); };
const initials = (t) => (t.icon || t.name.replace(/v?\d+(\.\d+)*/gi, '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 3) || 'XL').toUpperCase();

function showApp() {
  $('#vLogin').hidden = true; $('#vApp').hidden = false;
  spk(ME.ann); contact(ME.contact); IDLE = ME.idle || 120; LAST = Date.now();
  try { if (window.ULTRON && ULTRON.user) ULTRON.user({ msid: ME.user.msid, name: ME.user.name, id: ME.user.id || '', tool: 'ND GGN MAINTENANCE TOOLS' }); } catch (e) {}
  $('#bPw').hidden = false;
  const u = ME.user, first = (u.name || u.msid).split(/\s+/)[0];
  const nice = first.charAt(0) + first.slice(1).toLowerCase();
  const h = new Date().getHours();
  $('#hello').innerHTML = (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', <em>' + esc(nice) + '</em>';
  $('#meAv').textContent = nice.charAt(0); $('#meN').textContent = nice;
  $('#meS').textContent = u.msid + (u.id ? ' · ' + u.id : '') + ' · ' + u.role;
  $('#adBadge').hidden = !ME.admin; $('#bCr').hidden = !ME.cr; if (ME.cr) $('#bCr').href = ME.cr;
  document.querySelectorAll('#hHrs,.hh').forEach(x => { x.textContent = ME.hours; });
  document.querySelectorAll('.idm').forEach(x => { x.textContent = IDLE >= 60 && IDLE % 60 === 0 ? (IDLE / 60) + ' h' : IDLE + ' min'; });
  renderTools(); renderMine(); if (!ME.admin) api('mineReq', { t: T }).then(r => { ASKED = new Set(r.sh || []); renderTools(); }).catch(() => {});
  clearInterval(TICK); TICK = setInterval(tick, 1000); tick();
}
let ASKED = new Set();
/* shown in the order of the version number: V42, V43 ... V51 (the place of the tool in Control Room stays the same) */
const byVer = (a, b) => { const n = (t) => +(/\bV(\d+)(?=[.\d]*\s*$)/i.exec(t.name || t.n || '') || [0, 9999])[1]; return n(a) - n(b); };
function renderTools() {
  const tl = (ME.tools || []).slice().sort(byVer);
  const live = tl.filter(t => t.status === 'live' && t.name);
  
  $('#toolsT').textContent = 'Tools';
  const g = $('#tools');
  if (!tl.length) { g.className = 'grid'; g.innerHTML = '<div class="empty">No tools are live yet. Please check again later.</div>'; return; }
  const mineN = tl.filter(t => t.ok !== false && t.status === 'live').length;
  $('#toolsT').textContent = ME.admin ? 'Tools' : 'Tools, ' + mineN + ' of ' + tl.length + ' open for you';
  g.className = 'grid rows' + (tl.length > 5 ? ' two' : '');
  g.innerHTML = tl.map((t, n) => {
    const empty = !t.name;
    const st = t.status === 'live' ? '<span class="lv">● LIVE</span>' : t.status === 'soon' ? '<span class="lv soon">COMING SOON</span>' : '<span class="lv off">' + (empty ? 'EMPTY PLACE' : 'OFF') + '</span>';
    const can = !empty && (t.status === 'live' || ME.admin) && (ME.admin ? !!t.file : true) && t.ok !== false;
    const deny = !empty && t.status === 'live' && t.ok === false, sent = ASKED.has('t' + (t.i + 1));
    const tags = (t.tags ? t.tags.split(/[,·|]/).map(x => x.trim()).filter(Boolean).map(x => '<span>' + esc(x) + '</span>').join('') : '') + (ME.admin && t.file ? '<span title="Excel file in the template folder">📄 ' + esc(t.file) + '</span>' : '');
    return '<div class="tool' + (t.status === 'live' ? '' : ' dim') + (deny ? ' deny' : '') + '"><div class="ico c' + (n % 5 + 1) + '"><b>' + esc(empty ? '+' : initials(t)) + '</b></div>' +
      '<div class="tmain"><div class="tn"><h3>' + esc(empty ? 'Tool ' + (t.i + 1) : t.name) + '</h3>' + (deny ? '<span class="lv deny">🔒 ACCESS DENIED</span>' : st) + '</div><p>' + esc(empty ? 'Free place' : t.desc || '') + '</p></div>' +
      '<div class="tg">' + tags + '</div>' +
      '<div class="act">' + (can ? '<button class="cap or" data-dl="' + t.i + '"><span>⬇ Download</span></button>' : deny ? (sent ? '<button class="cap rq sent" disabled><span>✓ Request sent</span></button>' : '<button class="cap rq" data-ask="' + t.i + '"><span>🔒 Request access</span></button>') : '') + '</div>' +
      '</div>';
  }).join('');
}
function activeCopy() { const now = Date.now(); return (ME.mine || []).find(x => x.lock && parseT(x.till) > now) || null; }
function renderMine() {
  const m = ME.mine || [], now = Date.now(), d = new Date(), td = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  
  if (!$('#dl')) return; /* My downloads removed: logs are in Control Room */
  $('#dl').innerHTML = m.length ? m.slice(0, 6).map(x => { const ok = parseT(x.till) > now; const t = (ME.tools || []).find(y => y.i === x.i) || {};
    return '<div class="d"><span class="x ico c' + ((x.i || 0) % 5 + 1) + '" style="width:34px;height:34px;border-radius:10px;box-shadow:none"><b style="font-size:11px">' + esc(initials({ name: x.n, icon: t.icon })) + '</b></span><span><b>' + esc(x.n) + '</b><small>' + esc(fmtT(x.at)) + '</small></span><span class="pill ' + (!x.lock ? 'lk' : ok ? 'ok' : 'ex') + '">' + (!x.lock ? 'OPEN FILE' : ok ? 'ACTIVE' : 'EXPIRED') + '</span></div>'; }).join('')
    : '<div class="none">No downloads yet.</div>';
}
function tick() {
  /* idle sign-out */
  const idleLeft = IDLE * 60000 - (Date.now() - LAST);
  if (idleLeft <= 0) return signOut('idle');
  const s = Math.ceil(idleLeft / 1000); $('#tmTxt').textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' + pad(Math.floor(s % 3600 / 60)) : pad(Math.floor(s / 60))) + ':' + pad(s % 60);
  const tr = $('#tmRing'); if (tr) tr.style.strokeDashoffset = String(94.2 * (1 - idleLeft / (IDLE * 60000)));
  /* active copy (panel removed) */
  const a = $('#cpTxt') ? activeCopy() : null;
  if (!$('#cpTxt')) return;
  if (a) {
    const ms = parseT(a.till) - Date.now(), full = (ME.hours || 8) * 3600000;
    
    $('#cpTxt').innerHTML = esc(left(ms).slice(0, 5)) + '<small>LEFT</small>';
    $('#cpRing').style.strokeDashoffset = String(264 * (1 - Math.max(0, Math.min(1, ms / full))));
    $('#cpName').textContent = a.n; $('#cpInfo').textContent = 'Your copy from ' + fmtT(a.at) + ' is active. It stops opening on ' + fmtT(a.till) + '.';
  } else {
    
    $('#cpTxt').innerHTML = '—<small>LEFT</small>'; $('#cpRing').style.strokeDashoffset = '264';
    $('#cpName').textContent = 'No active copy'; $('#cpInfo').textContent = 'Download a tool to start. Your copy works for ' + (ME.hours || 8) + ' hours.';
  }
}
['mousemove', 'keydown', 'mousedown', 'wheel', 'touchstart'].forEach(ev => document.addEventListener(ev, () => { LAST = Date.now(); }, { passive: true }));

$('#tools').onclick = async (e) => {
  const ak = e.target.closest('[data-ask]');
  if (ak) { const t = (ME.tools || []).find(x => x.i === +ak.dataset.ask) || {};
    const k = await pop({ icon: '🔒', h: 'Request access', html: 'You do not have access to <b>' + esc(t.name || 'this tool') + '</b> yet. Your request goes to ' + esc((ME.contact || {}).n || 'Akshay') + ' (Admin).<div class="rqf">' + mgrFields() + '<div class="perr"></div></div>', btns: [{ t: 'Send request', k: 'ok' }, { t: 'Cancel', k: 'no', gh: 1 }], check: mgrCheck });
    if (k !== 'ok') return; const mv = mgrVals(); busy(ak, true);
    try { const r = await api('ask', Object.assign({ t: T, tool: +ak.dataset.ask, dev: dev() }, mv)); ASKED.add('t' + (+ak.dataset.ask + 1)); renderTools(); pop({ h: r.has ? 'You already have access' : 'Request sent', html: r.has ? 'Refresh the page to see the Download button.' : 'The Admin will see your request. The Download button appears once access is given.' }); }
    catch (er) { if (er.code === 401) return showLogin(er.message); pop({ bad: true, icon: '!', h: 'Not sent', html: esc(er.message) }); busy(ak, false); }
    return; }
  const b = e.target.closest('[data-dl]'); if (!b) return;
  busy(b, true);
  try {
    const r = await api('download', { t: T, tool: +b.dataset.dl, tz: new Date().getTimezoneOffset(), dev: dev(), origin: location.origin });
    const bin = atob(r.b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([u8], { type: 'application/vnd.ms-excel.sheet.macroEnabled.12' }));
    const a = document.createElement('a'); a.href = url; a.download = r.name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 20000);
    ME.mine = r.mine; renderMine(); tick();
    pop({ h: 'Excel downloaded', html: 'Saved as <b>' + esc(r.name) + '</b>' + (r.till ? '<br>Works till <b>' + esc(fmtT(r.till)) + '</b> on your Windows ID.' : '') });
    /* closes by itself after 3 seconds */
    setTimeout(() => { const ok = document.querySelector('#popA [data-pk="ok"]'); if (!$('#pop').hidden && $('#popH').textContent === 'Excel downloaded' && ok) ok.click(); }, 3000);
  } catch (er) { if (er.code === 401) return showLogin(er.message); pop({ bad: true, icon: '!', h: 'Download stopped', html: esc(er.message) }); }
  busy(b, false);
};

/* ---------- password + sign out ---------- */
async function changePw(must) {
  const html = (must ? 'First Admin sign-in: set your own password now (8+ characters).' : 'Change your password.') +
    '<input id="pwO" type="password" placeholder="Current password"><input id="pwN" type="password" placeholder="New password"><input id="pwN2" type="password" placeholder="New password again"><div class="perr"></div>';
  const k = await pop({ icon: '🔑', h: must ? 'Set your password' : 'Change password', html, btns: [{ t: 'Save', k: 'ok' }].concat(must ? [] : [{ t: 'Cancel', k: 'no', gh: 1 }]),
    check: () => { const n = $('#pwN').value; if (n.length < 6) return 'Use at least 6 characters.'; if (n !== $('#pwN2').value) return 'The two new passwords are not the same.'; return ''; } });
  if (k !== 'ok') return;
  try { const r = await api('changePw', { t: T, dev: dev(), rem: !!QK() || (must && $('#lgRem').checked), old: $('#pwO') ? $('#pwO').value : '', nw: $('#pwN') ? $('#pwN').value : '' }); if (r.qk) saveQK(r); pop({ h: 'Password saved', html: 'Use the new password next time you sign in.' }); }
  catch (er) { pop({ bad: true, icon: '!', h: 'Not saved', html: esc(er.message) }).then(() => { if (must) changePw(true); }); }
}
$('#bPw').onclick = () => changePw(false);
async function signOut(why) {
  const t = T, rk = ls.get('nmt_rk') || ''; T = ''; ls.del('nmt_t'); if (why !== 'idle') ls.del('nmt_rk'); /* the LOGIN card stays; "Forget this PC" on it removes it */ ME = null; clearInterval(TICK);
  try { if (t || rk) await api('logout', { t, rk: why === 'idle' ? '' : rk, why }); } catch (e) {}
  showLogin(why === 'idle' ? 'You were signed out after ' + (IDLE >= 60 && IDLE % 60 === 0 ? IDLE / 60 + ' hours' : IDLE + ' minutes') + ' without activity. Please sign in again.' : '');
}
$('#bOut').onclick = () => signOut('');
/* other tab / PC lock: check the session again when the page comes back */
document.addEventListener('visibilitychange', () => { if (!document.hidden && T && ME && Date.now() - LAST > IDLE * 60000) signOut('idle'); });

boot();
})();
