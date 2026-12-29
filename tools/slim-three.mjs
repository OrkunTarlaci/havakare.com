// three.js'in sitede kullanılmayan gölgelendirici kodunu derleme sırasında ayıklar (esbuild eklentisi).
// Kullanılanlar: MeshStandardMaterial ve MeshBasicMaterial; renk/normal/orm dokusu, köşe rengi,
// yön ışığı, önceden süzülmüş ortam. Gölge, sis, kemik, cam kırılması vb. eklenirse aşağıdaki
// listelerden ilgili satır silinmelidir (yoksa etkisiz kalır). Az kod, telefonda hızlı derlenir de.
import fs from 'node:fs';
import { ShaderChunk } from '../vendor/three/three.module.min.js';

const OFF = new Set(`USE_SHADOWMAP USE_TANGENT USE_ANISOTROPY USE_ANISOTROPYMAP USE_CLEARCOAT USE_CLEARCOATMAP USE_CLEARCOAT_NORMALMAP
USE_CLEARCOAT_ROUGHNESSMAP USE_BUMPMAP FLAT_SHADED USE_ALPHAMAP USE_IRIDESCENCE USE_IRIDESCENCEMAP USE_IRIDESCENCE_THICKNESSMAP USE_SHEEN
USE_SHEEN_COLORMAP USE_SHEEN_ROUGHNESSMAP USE_TRANSMISSION USE_TRANSMISSIONMAP USE_THICKNESSMAP USE_DISPLACEMENTMAP USE_LIGHTMAP USE_BATCHING
USE_EMISSIVEMAP USE_SPECULAR USE_SPECULARMAP USE_SPECULAR_COLORMAP USE_SPECULAR_INTENSITYMAP USE_SKINNING USE_ALPHAHASH ENVMAP_TYPE_CUBE USE_FOG
FOG_EXP2 USE_LOGDEPTHBUF USE_POINTS_UV USE_MORPHTARGETS USE_MORPHNORMALS USE_MORPHCOLORS MORPHTARGETS_TEXTURE USE_INSTANCING USE_INSTANCING_COLOR
USE_INSTANCING_MORPH IOR USE_DISPERSION USE_ALPHATEST ALPHA_TO_COVERAGE PHONG LAMBERT USE_GRADIENTMAP USE_LIGHT_PROBES DECODE_VIDEO_TEXTURE
USE_NORMALMAP_OBJECTSPACE DITHERING SHADOWMAP_TYPE_PCF SHADOWMAP_TYPE_PCF_SOFT SHADOWMAP_TYPE_VSM USE_MATCAP PHYSICAL LEGACY_LIGHTS PREMULTIPLIED_ALPHA`.split(/\s+/));
const ZERO = new Set('NUM_POINT_LIGHTS NUM_SPOT_LIGHTS NUM_RECT_AREA_LIGHTS NUM_HEMI_LIGHTS NUM_DIR_LIGHT_SHADOWS NUM_POINT_LIGHT_SHADOWS NUM_SPOT_LIGHT_SHADOWS NUM_SPOT_LIGHT_COORDS NUM_SPOT_LIGHT_MAPS NUM_CLIPPING_PLANES'.split(' '));
const DROP = /^(background|backgroundCube|cube|equirect|linedashed|meshlambert|meshmatcap|meshnormal|meshphong|meshtoon|points|sprite|shadow|depth|distanceRGBA)_(vert|frag)$|^lights_(toon|phong|lambert)_|^(gradientmap|shadowmap|skinning|map_particle)_/;

/** Koşul her durumda aynı sonucu veriyorsa true/false, yoksa null. */
function decide(expr) {
  const atoms = new Map();
  const js = expr.replace(/\/\/.*$/, '').replace(/defined\s*\(?\s*(\w+)\s*\)?/g, (_, n) => {
    if (OFF.has(n)) return 'false';
    atoms.set('d_' + n, [0, 1]); return `(v.d_${n}>0)`;
  }).replace(/(?<![\w.])[A-Z]\w*/g, (n) => { if (ZERO.has(n)) return '0'; atoms.set(n, [0, 1, 2, 3, 4, 5, 6, 7]); return `v.${n}`; });
  if (atoms.size > 5) return null;
  const f = new Function('v', `return !!(${js})`);
  let seen = null;
  const keys = [...atoms.keys()];
  const go = (i, v) => {
    if (i < keys.length) return atoms.get(keys[i]).every((x) => go(i + 1, { ...v, [keys[i]]: x }));
    const r = f(v); if (seen === null) seen = r; return seen === r;
  };
  return go(0, {}) ? seen : null;
}

export function slim(src) {
  const lines = src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').map((l) => l.replace(/\/\/.*$/, '').trim()).filter(Boolean);
  let at = 0;
  const block = () => {
    const out = [];
    while (at < lines.length) {
      const m = /^#\s*(ifdef|ifndef|if|elif|else|endif)\b\s*(.*)$/.exec(lines[at]);
      if (!m) { out.push(lines[at++]); continue; }
      if (/^(elif|else|endif)$/.test(m[1])) return out;
      const branches = []; let kind = m[1], arg = m[2];
      for (;;) {
        at++;
        const cond = kind === 'ifdef' ? `defined( ${arg} )` : kind === 'ifndef' ? `! defined( ${arg} )` : kind === 'else' ? null : arg;
        branches.push([cond, block()]);
        const n = /^#\s*(elif|else|endif)\b\s*(.*)$/.exec(lines[at]);
        if (!n) throw new Error('eşleşmeyen #if');
        [, kind, arg] = n;
        if (kind === 'endif') { at++; break; }
      }
      const keep = [];
      for (const [c, body] of branches) {
        const r = c === null ? true : decide(c);
        if (r === false) continue;
        keep.push([r === true ? null : c, body]);
        if (r === true) break;
      }
      while (keep.length && !keep[keep.length - 1][1].length) keep.pop(); // sondaki boş dallar
      if (!keep.length) continue;
      if (keep[0][0] === null) { out.push(...keep[0][1]); continue; }
      keep.forEach(([c, body], i) => out.push(c === null ? '#else' : `#${i ? 'elif' : 'if'} ${c}`, ...body));
      out.push('#endif');
    }
    return out;
  };
  return block().join('\n');
}

// ---- kullanılmayan sınıflar ----------------------------------------------------------
/** `at`ten başlayıp derinlik sıfırdayken `stop` karakterine kadar ilerler (dizgileri atlar). */
function skip(js, at, stop) {
  for (let depth = 0; at < js.length; at++) {
    const c = js[at];
    if (c === '"' || c === "'" || c === '`') { const q = c; for (at++; at < js.length && js[at] !== q; at++) if (js[at] === '\\') at++; continue; }
    if (depth === 0 && c === stop) return at;
    if ('({['.includes(c)) depth++;
    if (')}]'.includes(c)) { depth--; if (depth === 0 && stop === '}') return at; }
  }
  throw new Error('kapanış bulunamadı');
}
function once(js, re) {
  const m = js.match(new RegExp(re.source, 'g'));
  if (!m || m.length !== 1) throw new Error(`three.js beklenen biçimde değil: ${re} (${m ? m.length : 0})`);
  return re.exec(js);
}
function trimClasses(js) {
  const cut = (a, b, put = '') => { js = js.slice(0, a) + put + js.slice(b); };
  // Dosyadan sahne yükleyicinin geometri ve eğri listeleri → listelenen her sınıfı pakette tutuyordu
  for (const re of [/Object\.freeze\(\{__proto__:null,ArcCurve:/, /Object\.freeze\(\{__proto__:null,BoxGeometry:/]) { const m = once(js, re); cut(m.index, skip(js, js.indexOf('{', m.index), '}') + 2, '{}'); }
  // Renk adları ("aliceblue"): sitede yalnızca sayı kullanılır
  { const m = once(js, /=\{aliceblue:/); cut(m.index + 1, skip(js, m.index + 1, '}') + 1, '{}'); }
  // Ortam haritası süzücü: ortam önceden süzülmüş gelir (tools/bake-env.mjs)
  { const m = once(js, /\{constructor\(\w\)\{this\._renderer=\w,this\._pingPongRenderTarget=/); cut(m.index, skip(js, m.index, '}') + 1, '{dispose(){}}'); }
  // Sanal gerçeklik
  { const name = once(js, /this\.xr=(\w+)/)[1], m = once(js, new RegExp(`\\b${name}=new \\w+\\(`)), from = m.index + name.length + 1; cut(from, js.indexOf(')', from) + 1, '{enabled:!1,isPresenting:!1,cameraAutoUpdate:!0,addEventListener(){},removeEventListener(){},setAnimationLoop(){},dispose(){},hasDepthSensing(){return!1},getEnvironmentBlendMode(){}}'); }
  // Animasyon izleri (pervaneleri site kendisi döndürür)
  js = js.replace(/\b\w+\.prototype\.(TimeBufferType|ValueTypeName)=[^;{}]*;?/g, '');
  { const m = once(js, /\b(\w+)\.Composite=class\{/); cut(m.index, skip(js, m.index, ';') + 1); }
  return js;
}

/** Çıktıda tanımından başka hiçbir yerde adı geçmeyen sınıf yöntemleri (metin içinde geçen de "kullanılıyor" sayılır). */
const METHOD = /(?<=[};{])(?:static )?([a-zA-Z_]\w{3,})\([^()]*\)\{/g;
export function deadMethods(outputs) {
  const code = outputs.join('\n'), defs = new Map(), words = new Map();
  for (const m of code.matchAll(METHOD)) defs.set(m[1], (defs.get(m[1]) || 0) + 1);
  for (const [w] of code.matchAll(/[A-Za-z_$][\w$]*/g)) if (defs.has(w)) words.set(w, (words.get(w) || 0) + 1);
  return [...defs].filter(([n, c]) => n !== 'constructor' && words.get(n) === c).map(([n]) => n);
}
function dropMethods(js, names) {
  const out = []; let from = 0;
  for (const m of js.matchAll(METHOD)) {
    if (m.index < from || !names.has(m[1])) continue;
    out.push(js.slice(from, m.index));
    from = skip(js, m.index + m[0].length - 1, '}') + 1;
  }
  return out.join('') + js.slice(from);
}

export const slimThree = (dead) => ({
  name: 'slim-three',
  setup(build) {
    build.onLoad({ filter: /three\.module\.min\.js$/ }, (args) => {
      let js = fs.readFileSync(args.path, 'utf8');
      let before = 0, after = 0;
      for (const [name, src] of Object.entries(ShaderChunk)) {
        const out = DROP.test(name) ? '' : slim(src);
        let hit = 0;
        js = js.replace(new RegExp(`([{,]${name}:)("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)`), (_, k) => { hit++; return k + JSON.stringify(out); });
        if (!hit) throw new Error('gölgelendirici bulunamadı: ' + name);
        before += src.length; after += out.length;
      }
      js = trimClasses(js);
      js = dropMethods(js, dead);
      js = js.replace(/"THREE\.[^"\\]*"/g, '"THREE"'); // uyarı metinleri
      console.log(`three.js gölgelendiricileri ${Math.round(before / 1024)} → ${Math.round(after / 1024)} KB`);
      return { contents: js, loader: 'js' };
    });
  },
});
