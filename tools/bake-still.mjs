// Dronun uçuşa başlama anının durağan karesini gerçek sahneden çeker (images/hero-still-*.webp için ham PNG)
// ve ekrandaki yerini ölçer:  HK_DEV=1 node tools/build.mjs, yerel sunucu, sonra
//   node tools/bake-still.mjs <adres> <çıktı klasörü>
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const [, , url, out] = process.argv, sleep = (t) => new Promise((r) => setTimeout(r, t)), port = 9950, dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hkb-'));
spawn(process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--enable-gpu', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
let ws; for (let i = 0; i < 50 && !ws; i++) { try { const t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); if (t) ws = new WebSocket(t.webSocketDebuggerUrl); } catch { /* bekle */ } await sleep(200); }
await new Promise((r) => { if (ws.readyState === 1) r(); else ws.onopen = r; }); let id = 0; const wait = new Map(); ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m.result); wait.delete(m.id); } };
const c = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
await c('Page.enable');
await c('Page.addScriptToEvaluateOnNewDocument', { source: `addEventListener('havakare:hero-ready',()=>{const png=__heroStill();const c=document.querySelector('.hero-drone-stage canvas'),r=c.getBoundingClientRect(),s=c.parentNode.getBoundingClientRect(),h=document.getElementById('hero').getBoundingClientRect();window.__o={png,c:[r.left,r.top,r.width,r.height],s:[s.left,s.top,s.width,s.height],hero:h.top}})` });
for (const [w, h, m] of [[360, 740, 1], [390, 844, 1], [430, 932, 1], [768, 1024, 0], [1280, 720, 0], [1440, 900, 0], [1920, 1080, 0]]) {
  await c('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: m ? 3 : 2, mobile: !!m }); await c('Page.navigate', { url: url + '?hd&' + w });
  let v; for (let i = 0; i < 40 && !v; i++) { await sleep(250); v = (await c('Runtime.evaluate', { expression: 'window.__o&&JSON.stringify(window.__o)' })).result.value; }
  const o = JSON.parse(v); fs.writeFileSync(`${out}/still-${w}.png`, Buffer.from(o.png.split(',')[1], 'base64')); delete o.png; fs.writeFileSync(`${out}/still-${w}.json`, JSON.stringify(o));
}
await c('Browser.close'); await sleep(300); process.exit(0);
