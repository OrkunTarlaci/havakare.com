// Yayın dosyalarını üretir:  node tools/build.mjs     (kaynaklar: src/, js/, css/)
//   dist/        küçültülmüş JS (app.js + ayrı dron paketi)
//   index.html   src/index.html + gömülü CSS + önden yükleme listesi
//   sw.js        src/sw.js + sürüm ve dosya listesi
// esbuild: `npm install` ile gelir; yoksa ESBUILD ortam değişkeniyle yolu verilebilir.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

import { slimThree, deadMethods } from './slim-three.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
process.chdir(root);
let esbuild;
for (const p of ['esbuild', process.env.ESBUILD]) {
  try { if (p) { esbuild = require(p); break; } } catch (_) { /* sıradakini dene */ }
}
if (!esbuild) throw new Error('esbuild bulunamadı: npm install');

const hash = (f) => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
const url = (f) => `./${f}?h=${hash(f)}`;
const videos = { __HERO_WIDE__: 'video/hero-2560.mp4', __HERO_MID__: 'video/hero-1920.mp4', __HERO_MID_H264__: 'video/hero-1920-h264.mp4', __HERO_PHONE__: 'video/hero-1280.mp4', __HERO_PHONE_H264__: 'video/hero-1280-h264.mp4', __ROAD_WIDE__: 'video/road-2560.mp4', __KULE_WIDE__: 'video/kule-2560.mp4', __KULE_MID__: 'video/kule-1920.mp4', __KULE_MID_H264__: 'video/kule-1920-h264.mp4', __KULE_TALL__: 'video/kule-tall.mp4', __KULE_TALL_H264__: 'video/kule-tall-h264.mp4', __ROAD_MID__: 'video/road-1920.mp4', __ROAD_MID_H264__: 'video/road-1920-h264.mp4', __ROAD_TALL__: 'video/road-tall.mp4', __ROAD_TALL_H264__: 'video/road-tall-h264.mp4' };
const models = { __MINI3__: 'models/mini.glb', __MINI3_LITE__: 'models/mini-lite.glb', __MAVIC3__: 'models/mavic.glb', __MAVIC3_LITE__: 'models/mavic-lite.glb', __FPV__: 'models/fpv.glb', __AVATA__: 'models/avata.glb' };

fs.rmSync('dist', { recursive: true, force: true });
const target = ['es2020', 'safari14', 'chrome87', 'firefox78'];
const options = (dead, write) => ({
  write,
  entryPoints: { app: 'js/main.js' }, bundle: true, splitting: true, format: 'esm', minify: !process.env.HK_DEV, target, outdir: 'dist', legalComments: 'none',
  chunkNames: '[name]-[hash]', metafile: true, logLevel: 'warning', supported: { destructuring: true }, // esbuild Safari 14 için hatalı uyarı veriyor
  plugins: [slimThree(dead)],
  alias: { three: './vendor/three/three.module.min.js', 'three/addons': './vendor/three/addons' },
  define: { __DEV__: String(Boolean(process.env.HK_DEV)), ...Object.fromEntries(Object.entries({ ...models, ...videos, __ITALIC__: 'fonts/fraunces-italic.woff2' }).map(([k, f]) => [k, JSON.stringify(url(f))])) },
});
// Hiç çağrılmayan yöntemler deneme derlemesinde bulunur; birini atmak diğerini boşa çıkarabildiği için yinelenir.
// toJSON zinciri (sahneyi dosyaya yazma) yalnızca kendi içinde çağrılır.
const dead = new Set(['toJSON', 'raycast']);
for (let n = -1; n !== dead.size;) {
  n = dead.size;
  const trial = await esbuild.build(options(dead, false));
  deadMethods(trial.outputFiles.map((f) => f.text)).forEach((m) => dead.add(m));
}
console.log('atılan yöntem:', dead.size);
const result = await esbuild.build(options(dead, true));

if (result.warnings.length) throw new Error('Derleme uyarısı var: yayınlanmadı (yukarıya bak)');

// app.js'in dinamik istediği dron paketi ve statik bağımlılıkları → sayfa başında önden yüklenir
const outs = result.metafile.outputs;
const entry = Object.keys(outs).find((o) => outs[o].entryPoint === 'js/drones.js');
const preload = new Set();
(function walk(o) { if (preload.has(o)) return; preload.add(o); outs[o].imports.filter((i) => i.kind === 'import-statement').forEach((i) => walk(i.path)); })(entry);
outs['dist/app.js'].imports.filter((i) => i.kind === 'import-statement').forEach((i) => preload.add(i.path));

const stamp = new Date();
const two = (n) => String(n).padStart(2, '0');
const version = `${stamp.getFullYear()}${two(stamp.getMonth() + 1)}${two(stamp.getDate())}-${two(stamp.getHours())}${two(stamp.getMinutes())}`;
const app = url('dist/app.js');
let css = fs.readFileSync('css/styles.css', 'utf8').replace(/url\((['"]?)\.\.\/((?:images|fonts)\/[^'")]+)\1\)/g, (_, q, f) => `url(${url(f)})`);
css = (await esbuild.transform(css, { loader: 'css', minify: true, target })).code.trim();

// Arama motorları için işletme ve soru-cevap bilgisi; sorular sayfadaki metinden okunur.
const page = fs.readFileSync('src/index.html', 'utf8');
const qa = [...page.matchAll(/faq-question-text">([^<]+)<[\s\S]*?<p>([^<]+)<\/p>/g)];
if (qa.length < 5) throw new Error('SSS okunamadı');
const schema = () => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'ProfessionalService', name: 'HAVAKARE Drone Çekimleri', url: 'https://havakare.com/', logo: 'https://havakare.com/favicon/favicon-512.png', image: 'https://havakare.com/images/paylasim.jpg', telephone: ['+905343768829', '+905415231189'], address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' }, areaServed: 'İstanbul', sameAs: ['https://www.instagram.com/havakaredrone', 'https://www.youtube.com/@HavaKareDrone'] },
  { '@type': 'FAQPage', mainEntity: qa.map(([, q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] })}</script>`;

const html = page
  .replace('<!-- build:css -->', () => `<style>${css}</style>`)
  .replace('<!-- build:preload -->', () => [
    `<link rel="modulepreload" href="${app}" />`,
    ...[...preload].map((o) => `<link rel="modulepreload" href="./${o}" />`),
    `<link rel="preload" as="fetch" crossorigin href="${url(models.__MINI3_LITE__)}" />`,
  ].join('\n'))
  .replace('<!-- build:schema -->', schema)
  .replace('<!-- build:app -->', () => `<script type="module" src="${app}"></script>`)
  .replace(/\.\/((?:images|fonts)\/[\w.-]+)(?=")/g, (_, f) => url(f));
fs.writeFileSync('index.html', html.replace('<html lang="tr">', `<html lang="tr">\n<!-- Üretilmiştir: src/index.html dosyasını düzenle, sonra node tools/build.mjs — sürüm ${version} -->`));

const assets = [url('fonts/fraunces-italic.woff2'), ...Object.keys(outs).map((o) => (o === 'dist/app.js' ? app : './' + o)), ...Object.values(models).map(url), ...new Set([...html.matchAll(/\.\/(?:images|fonts)\/[\w.-]+\?h=\w+/g)].map((m) => m[0]))];
fs.writeFileSync('sw.js', fs.readFileSync('src/sw.js', 'utf8').replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(assets)));

// sitemap: lastmod'u her derlemede güncel tut
const iso = `${stamp.getFullYear()}-${two(stamp.getMonth() + 1)}-${two(stamp.getDate())}`;
fs.writeFileSync('sitemap.xml', fs.readFileSync('sitemap.xml', 'utf8').replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${iso}</lastmod>`));

console.log('Sürüm', version);
for (const [o, m] of Object.entries(outs)) console.log(String(Math.round(m.bytes / 1024)).padStart(5) + ' KB', o);
