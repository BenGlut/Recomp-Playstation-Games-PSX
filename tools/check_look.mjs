// LOOK=2/3 in front: the second of three parts, for three computers at once (.github/workflows/deploy.yml). Without it: everything.
// Opens the built site in a real Chrome and measures what the eye sees, on every game. Run before each deploy.
//   node tools/check_look.mjs public        or        node tools/check_look.mjs https://…/Recomp-Playstation-Games-PSX/
// 1. the two sides of each line show the same picture at the same place (2026-12-27: Myst's console side was 1.5 times too tall)
// 2. nothing is wider than the page, no label is cut or on another one, the handle is on the line, at three widths, and in the ten languages on a phone
// 3. the game's languages are written, and the games come in the order of their downloads
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process';
const target = process.argv[2] || 'public', BASE = '/Recomp-Playstation-Games-PSX/', bad = [], sleep = ms => new Promise(r => setTimeout(r, ms));
let site = target, server;
if (!/^http/.test(target)) {
  const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', mp4: 'video/mp4', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', json: 'application/json', woff2: 'font/woff2' };
  server = http.createServer((q, a) => {
    let p = path.join(target, path.normalize(decodeURIComponent(q.url.split('?')[0]).replace(BASE, '/'))); if (p.endsWith(path.sep)) p += 'index.html';
    let s; try { s = fs.statSync(p); if (!s.isFile()) throw 0; } catch { a.writeHead(404); return a.end(); }
    const h = { 'content-type': T[p.split('.').pop()] || 'application/octet-stream', 'accept-ranges': 'bytes' }, r = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
    const from = r ? +r[1] : 0, to = r && r[2] ? Math.min(+r[2], s.size - 1) : s.size - 1;
    if (r) h['content-range'] = `bytes ${from}-${to}/${s.size}`; h['content-length'] = to - from + 1;
    a.writeHead(r ? 206 : 200, h); fs.createReadStream(p, { start: from, end: to }).on('error', () => a.destroy()).pipe(a);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); site = `http://127.0.0.1:${server.address().port}${BASE}`;
}
const chrome = process.env.CHROME || ['/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => fs.existsSync(p));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'look-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling', ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const url = await new Promise((ok, no) => { let s = ''; proc.stderr.on('data', d => { s += d; const m = /ws:\/\/\S+/.exec(s); if (m) ok(m[0]); }); setTimeout(() => no(new Error('Chrome did not start: ' + s)), 90000).unref(); });
const ws = new WebSocket(url); await new Promise(r => ws.onopen = r);
let n = 0; const wait = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const w = wait.get(m.id); wait.delete(m.id); m.error ? w[1](new Error(m.error.message)) : w[0](m.result); } };
const cdp = (method, params = {}, sessionId) => new Promise((a, b) => { wait.set(++n, [a, b]); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });

// runs in the page
const LIB = `(() => { const zz = m => new Promise(r => setTimeout(r, m));
  const grey = im => { const c = document.createElement('canvas'); c.width = 160; c.height = 90; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 160, 90); const d = g.getImageData(0, 0, 160, 90).data, o = new Float32Array(14400); for (let i = 0; i < 14400; i++) o[i] = (d[i*4] + d[i*4+1] + d[i*4+2]) / 3; return o; };
  // the mean difference of the two pictures, in place and with one of them moved or stretched: in place must be the best
  const same = (A, B) => { const a = grey(A), b = grey(B); if (Math.max(...a) - Math.min(...a) < 8 || Math.max(...b) - Math.min(...b) < 8) return { err: 'one side is empty' }; const f = (dx, dy, k) => { let s = 0, m = 0; for (let y = 8; y < 82; y++) for (let x = 8; x < 152; x++) { const Y = Math.round(y * k) + dy; if (Y < 0 || Y > 89) continue; s += Math.abs(a[Y*160+x+dx] - b[y*160+x]); m++; } return s / m; };
    let best = ['in place', f(0,0,1)], here = best[1]; for (const [w, ...q] of [['4 left',-4,0,1],['4 right',4,0,1],['4 up',0,-4,1],['4 down',0,4,1],['stretched',0,0,.75],['stretched',0,0,.667],['flattened',0,0,1.25]]) { const v = f(...q); if (v < best[1] - .5) best = [w, v]; } return { here: +here.toFixed(1), best: best[0] }; };
  const ready = async v => { for (let i = 0; i < 150 && !(v.readyState > 2 && v.currentTime > .3); i++) await zz(100); if (v.readyState < 3 || !v.currentTime) return false;
    v.play = () => Promise.resolve(); v.pause(); await new Promise(r => { v.addEventListener('seeked', r, { once: true }); v.currentTime = 1; setTimeout(r, 4000); }); await zz(300); delete v.play; return true; };   // one still picture, or a slow computer compares two instants
  const layout = () => { const W = document.documentElement.clientWidth, o = []; if (document.documentElement.scrollWidth > W) o.push('page wider than the window: ' + document.documentElement.scrollWidth + ' > ' + W);
    for (const s of document.querySelectorAll('.screen')) { const b = s.getBoundingClientRect(); if (!b.width || s.classList.contains('flat')) continue; const caps = [...s.querySelectorAll('.cap')].map(c => c.getBoundingClientRect()).filter(r => r.width);
      for (const r of caps) if (r.left < Math.max(0, b.left) - 1 || r.right > Math.min(W, b.right) + 1) o.push('a label is cut');
      const h1 = document.querySelector('.over h1')?.getBoundingClientRect();     // 2026-12-28: Crash Bandicoot 2's long title touched the label
      if (h1) for (const r of caps) if (r.width && h1.top < r.bottom + 4 && h1.bottom > r.top && h1.left < r.right && h1.right > r.left) o.push('the title is on a label');
      if (caps.length > 1 && caps[0].right > caps[1].left && caps[0].bottom > caps[1].top) o.push('the two labels are on each other');
      const i = s.querySelector('input'); if (i && !i.hidden) { const r = i.getBoundingClientRect(), t = r.left + 22 + (r.width - 44) * (i.value - i.min) / (i.max - i.min), x = b.left + parseFloat(getComputedStyle(s).getPropertyValue('--x')) / 100 * b.width; if (Math.abs(t - x) > 2) o.push('the handle is ' + Math.round(t - x) + ' points from the line'); } }
    return o; };
  // the console side is painted a little after the clip stops: ask for the next picture and look again, for 4 s (2026-12-29, three false alarms: a paused clip is not painted again by itself). A side really out of place stays out of place
  const settled = async (A, B) => { let r; for (let i = 0; i < 10; i++) { r = same(A, B); if (!r.err && r.best === 'in place' && r.here <= 20) break; if (A.pause) { A.pause(); A.currentTime = 1 + (i + 1) * .04; } await zz(400); } return r; };
  window.__look = { zz, same, settled, ready, layout }; })()`;
const HOME = `(async () => { const L = __look, out = {}; for (const b of document.querySelectorAll('.reel [data-id]')) { b.click(); await L.zz(900); const s = document.querySelector('.hero .screen'), v = s.querySelector('video'); if (!await L.ready(v)) { out[b.dataset.id] = { err: 'the clip does not play' }; continue; }
  out[b.dataset.id] = { flat: s.classList.contains('flat'), ...await L.settled(v, s.querySelector('canvas')) }; } return { games: out, ids: [...document.querySelectorAll('.reel [data-id]')].map(b => b.dataset.id), layout: L.layout() }; })()`;
const GAME = `(async () => { const L = __look, o = { layout: L.layout(), langs: +(document.querySelector('.over .tongue') || { dataset: { n: 0 } }).dataset.n }; const s = document.querySelector('.hero .screen'), v = s.querySelector('video');
  if (v) o.top = await L.ready(v) ? { flat: s.classList.contains('flat'), ...await L.settled(v, s.querySelector('canvas')) } : { err: 'the clip does not play' };
  const c = document.querySelector('.screen.cmp'); if (c) { c.scrollIntoView({ block: 'center' }); await L.zz(2500); const k = c.querySelectorAll('canvas'); o.cmp = L.same(k[0], k[1]); o.layout.push(...L.layout()); } return o; })()`;

const HD = `(async () => { const L = __look, o = { layout: L.layout(), games: {} }, box = document.querySelector('.hdhero .cmp'), k = box.querySelectorAll('canvas'), t = [...document.querySelectorAll('.hdhero .tabs button')], on = () => t.findIndex(b => b.getAttribute('aria-pressed') === 'true');
  const a = on(); box.scrollIntoView({ block: 'center' }); for (let i = 0; i < 160 && on() === a; i++) await L.zz(100); o.turns = on() !== a;
  for (const b of t) { b.click(); await L.zz(1600); o.games[b.dataset.id] = L.same(k[0], k[1]); } o.layout.push(...L.layout()); return o; })()`;

async function visit(p, w, h, js, still) {
  const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' }), { sessionId: s } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  await cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 }, s); await cdp('Page.enable', {}, s); if (still) { await cdp('Network.enable', {}, s); await cdp('Network.setBlockedURLs', { urls: ['*.mp4'] }, s); } await cdp('Page.navigate', { url: site + p }, s);
  const run = async x => { const r = await cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error(p + ': ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text)); return r.result.value; };
  for (let i = 0; i < 100; i++) { await sleep(100); if (await run(`location.href !== 'about:blank' && document.readyState === 'complete'`).catch(() => 0)) break; }
  await run(LIB); const r = await run(js); await cdp('Target.closeTarget', { targetId }); return r;
}
const judge = (bad, where, r) => { if (!r) return; if (r.err) bad.push(`${where}: ${r.err}`); else if (!r.flat && (r.best !== 'in place' || r.here > 20)) bad.push(`${where}: the two sides are not on each other (difference ${r.here}, better ${r.best})`); };
const WIDTHS = [[390, 844], [820, 1100], [1728, 940]], seen = new Set(), say = (...x) => console.log(x[0].padEnd(8), x[1].padEnd(26), ...x.slice(2).map(y => JSON.stringify(y)));
try {
  const G = (await (await fetch(site + 'data/games.json')).json()).games, jobs = [], quick = [];   // quick: the layout alone, without the clips
  jobs.push(async bad => { const r = await visit('', 1440, 900, HOME); r.layout.forEach(x => bad.push('home: ' + x)); for (const [i, x] of Object.entries(r.games)) { judge(bad, 'home, ' + i, x); seen.add('home ' + i); say('home', i, x); }
    const d = r.ids.map(i => G[i].live.downloads || 0); if (d.some((x, i) => i && x > d[i - 1])) bad.push('home: the games are not in the order of their downloads: ' + d); });
  for (const [w, h] of WIDTHS) quick.push(async bad => (await visit('', w, h, '({ layout: __look.layout() })', true)).layout.forEach(x => bad.push(`home at ${w}: ${x}`)));
  for (const [w, h] of [WIDTHS[0], WIDTHS[2]]) jobs.push(async bad => { const r = await visit('hd-textures/', w, h, HD), want = Object.values(G).filter(g => g.compare || g.soon).map(g => g.id); r.layout.forEach(x => bad.push(`HD page at ${w}: ${x}`));
    for (const i of want) { r.games[i] ? judge(bad, `HD page at ${w}, ${i}`, r.games[i]) : bad.push(`HD page: ${i} is missing`); seen.add('hd ' + i); if (w > 1000) say('HD page', i, r.games[i]); } if (!r.turns) bad.push(`HD page at ${w}: the next game does not come by itself`); });
  const LANGS = ['fr', 'de', 'es', 'it', 'pt', 'ru', 'zh', 'ja', 'pl'], soon = (Object.values(G).find(g => g.soon) || { id: 'gta' }).id;
  for (const l of LANGS) for (const u of [`${l}/`, `${l}/games/${soon}/`, `${l}/hd-textures/`]) quick.push(async bad => (await visit(u, 390, 844, '({ layout: __look.layout() })', true)).layout.forEach(x => bad.push(`${u} at 390: ${x}`)));
  for (const i of Object.keys(G)) for (const l of ['fr/', 'de/']) quick.push(async bad => (await visit(`${l}games/${i}/`, 1280, 760, '({ layout: __look.layout() })', true)).layout.forEach(x => bad.push(`${l}${i} at 1280: ${x}`)));   // long words on a laptop
  for (const i of Object.keys(G)) for (const [w, h] of [WIDTHS[0], WIDTHS[2]]) jobs.push(async bad => {
    const r = await visit(`games/${i}/`, w, h, GAME), at = `${i} at ${w}`; r.layout.forEach(x => bad.push(`${at}: ${x}`)); judge(bad, at, r.top); judge(bad, at + ', comparison', r.cmp); seen.add(at);
    if (r.langs !== G[i].languages.length) bad.push(`${at}: ${r.langs} languages written, the game has ${G[i].languages.length}`);
    if (w > 1000) say('page', i, r.top, r.cmp || null); });
  // every job says which views it must measure; the parts together hold all of them: home | HD page | HD page, then 2, 3 and 3 of every 8 game pages
  const N = Object.keys(G), page = j => jobs.indexOf(j) - 3, part = +(process.env.LOOK || '0').split('/')[0], mine = j => { const i = jobs.indexOf(j); return !part || (i < 3 ? i === part - 1 : [1, 2, 3, 2, 3, 1, 2, 3][page(j) % 8] === part); };
  const views = j => { const i = jobs.indexOf(j); return !i ? N.filter(g => !G[g].off_home).map(g => 'home ' + g) : i < 3 ? Object.values(G).filter(g => g.compare || g.soon).map(g => 'hd ' + g.id) : [`${N[page(j) >> 1]} at ${[WIDTHS[0], WIDTHS[2]][page(j) & 1][0]}`]; };
  const todo = jobs.filter(mine), need = new Set(todo.flatMap(views)), fast = quick.filter((_, i) => !part || i % 3 === part - 1); jobs.splice(0, jobs.length, ...todo); quick.splice(0, quick.length, ...fast);
  const again = [], one = async l => { for (let j; (j = l.shift());) { const b = []; await j(b).catch(e => b.push(String(e))); if (b.length) again.push(j); } }; await Promise.all([one(quick), one(quick), one(quick)]); await one(jobs.splice(0, part > 1 ? 0 : 1)); await Promise.all([one(jobs), one(jobs)]);
  if (again.length > 12) again.length = 12;   // all of it is bad: twelve are enough to say so
  for (const j of again) await j(bad).catch(e => bad.push(String(e)));   // a second look, alone: a busy computer is not a fault of the page
  const not = [...need].filter(x => !seen.has(x)); if (not.length || !need.size) bad.push(`${not.length} views were not measured: ${not.slice(0, 5)}`);
} catch (e) { bad.push(String(e.stack || e)); }
ws.close(); proc.kill(); server?.close(); await sleep(400); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); } catch {}
if (bad.length) { console.log(bad.map(x => (process.env.CI ? '::error::' : 'BAD  ') + x).join('\n')); process.exit(1); }
console.log(`the look of the site: OK (${seen.size} views measured)`); process.exit(0);
