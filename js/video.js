// ==========================================================================
// HAVAKARE — video.js
// Arka plan videoları. İki kural sayfanın yavaş hatta da hızlı açılmasını sağlar:
//
//   1. Hero dronu hazır olmadan HİÇBİR video inmez (video ~1-5 MB, dron ~0,6 MB).
//   2. İkinci ve üçüncü video, hero videosu akıcı oynayacak kadar inmeden başlamaz —
//      ziyaretçi o bölüme gerçekten kaydırdıysa hemen başlar.
//
// Poster, bölümün CSS arka planıdır (styles.css .has-bg) ve klibin ilk karesiyle aynıdır;
// video oynamaya başlayınca üstünde belirir. Video hiç gelmezse poster kalır.
// ==========================================================================

import { netTier, isWideNet, VIDEO, OS } from './device.js';

const BASE = 'https://res.cloudinary.com/tyrtartu/video/upload/';
// Orijinal çekimin (2560×1440) üst ve alt kenarında ince siyah çizgi var; kırpılır.
const TRIM = 'c_crop,g_center,h_1430,w_2542';
const CLIPS = {
  // masters: yapay zekâyla netleştirilmiş sürümler (video/, bkz. tools/video/).
  //   wide  2560 px, geniş hatlı masaüstü     mid  1920 px, diğer masaüstü
  //   phone 1280 px, telefonda yatay çerçeve  tall 720×1440, telefonda dikey bölüm
  // Yavaş hatta ve takılınca Cloudinary'nin küçük dosyalarına düşülür.
  hero: { id: 'v1793225596/1029_2', masters: { wide: { av1: __HERO_WIDE__ }, mid: { av1: __HERO_MID__, h264: __HERO_MID_H264__ }, phone: { av1: __HERO_PHONE__, h264: __HERO_PHONE_H264__ } }, trim: TRIM, start: 0, ratio: 16 / 9, seconds: { slow: 12, phone: 24, desktop: 0 } },
  manifesto: {
    id: 'v1793226222/Dji_Fpv_Drone_-_Cinematic_Footage_-_Car_Chasing_-_Brask_Productions_818p',
    masters: { wide: { av1: __ROAD_WIDE__ }, mid: { av1: __ROAD_MID__, h264: __ROAD_MID_H264__ }, tall: { av1: __ROAD_TALL__, h264: __ROAD_TALL_H264__ } },
    fps: 'native', // çekim 24 kare/sn; 30'a çevrilirse takılır
    start: 8, ratio: 1920 / 818, seconds: { slow: 12, phone: 24, desktop: 24 }, tall: { slow: 360, phone: 408 },
  },
  cinematic: { id: 'v1793225596/1029_2', masters: { wide: { av1: __KULE_WIDE__ }, mid: { av1: __KULE_MID__, h264: __KULE_MID_H264__ }, tall: { av1: __KULE_TALL__, h264: __KULE_TALL_H264__ } }, trim: TRIM, start: 30, ratio: 16 / 9, seconds: { slow: 15, phone: 15, desktop: 15 }, tall: { slow: 360, phone: 540 } },
};
// tall: telefonda bölüm dikey, çekim yatay. Yatay dosya ~5 kat büyütülüp bulanıklaşırdı; bunun
// yerine 1:2 kırpılmış sürüm istenir (genişlik px) — görünen kısım kaynağın tam çözünürlüğünde.
const WIDTHS = [640, 960, 1280, 1920, 2560];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const once = (type, test = () => true) => new Promise((r) => {
  const on = (e) => { if (test(e)) { window.removeEventListener(type, on); r(); } };
  window.addEventListener(type, on);
});

// Yavaş hatta video ultra modeli bekler (hat bölünmesin). Telefonda normal hatta beklemez;
// masaüstü bekler, çünkü video kalitesi o indirmede ölçülen hıza göre seçilir.
const heroDroneReady = once('havakare:hero-ready');
const heroModelDone = once('havakare:hero-hd');
const heroVideoReady = once('havakare:video-ready', (e) => e.detail === 'hero');

// AV1 aynı görüntüyü H.264'ün yarı boyutunda verir; yalnızca donanım çözüyorsa kullanılır
// (yazılımla çözmek zayıf telefonu kastırır).
async function pickCodec(width) {
  try {
    const info = await navigator.mediaCapabilities.decodingInfo({
      type: 'file',
      video: { contentType: 'video/mp4; codecs="av01.0.08M.08"', width, height: Math.round(width * 0.5625), bitrate: 1500000, framerate: 30 },
    });
    return info.supported && info.smooth && info.powerEfficient ? 'av1' : 'h264';
  } catch (_) {
    return 'h264';
  }
}

/** Videonun ekranda gerçekten kapladığı genişlik (object-fit: cover) × ekran yoğunluğu. */
function pickWidth(video, clip, tier, rich) {
  const box = video.parentElement.getBoundingClientRect();
  const shown = Math.max(box.width, box.height * clip.ratio);
  const floor = rich && OS === 'desktop' ? 1920 : 0;
  const need = shown * Math.min(window.devicePixelRatio || 1, rich ? 2 : VIDEO.maxDpr);
  const allowed = WIDTHS.filter((w) => w <= (tier === 'low' ? (OS === 'desktop' ? 960 : 640) : rich && OS === 'desktop' ? 2560 : VIDEO.maxWidth));
  return allowed.find((w) => w >= Math.max(need * 0.85, floor)) || allowed[allowed.length - 1];
}

function clipUrl(clip, codec, width, seconds, tall, quality) {
  const cut = [clip.start && `so_${clip.start}`, seconds && `du_${seconds}`, clip.trim].filter(Boolean).join(',');
  return `${BASE}${cut ? cut + '/' : ''}f_mp4,vc_${codec},ac_none,${clip.fps === 'native' ? '' : 'fps_30,'}q_auto:${quality},${tall ? `c_fill,ar_1:2,w_${width}` : `w_${width},c_limit`}/${clip.id}.mp4`;
}

function setup(video) {
  const name = video.dataset.clip;
  const clip = CLIPS[name];
  const section = video.closest('section');
  let visible = false;
  let started = false;

  video.muted = true;
  video.defaultMuted = true;

  const play = () => {
    if (!visible || !started || document.hidden) return;
    const p = video.play();
    if (p) p.catch(() => {}); // otomatik oynatma engelliyse poster kalır
  };

  video.addEventListener('playing', () => {
    video.classList.add('is-playing');
    window.dispatchEvent(new CustomEvent('havakare:video-playing', { detail: name }));
  });
  video.addEventListener('canplaythrough', () => window.dispatchEvent(new CustomEvent('havakare:video-ready', { detail: name })), { once: true });

  async function start() {
    if (started) return;
    started = true;
    const tier = netTier();
    if (tier === 'off') return; // veri tasarrufu: yalnızca poster
    const box = video.parentElement.getBoundingClientRect();
    const tall = Boolean(clip.tall) && box.height > box.width * 1.3;
    // Ana ekran videosu geniş hatta en yüksek kalitede (AV1, 2560 px'e kadar).
    const rich = name === 'hero' && isWideNet();
    let width = tall ? clip.tall[tier === 'low' ? 'slow' : 'phone'] : pickWidth(video, clip, tier, rich);
    const codec = await pickCodec(tall ? 960 : width);
    const seconds = clip.seconds[tier === 'low' ? 'slow' : OS === 'desktop' ? 'desktop' : 'phone'];
    const m = clip.masters || {};
    let own = null; // [genişlik, sürüm] — en iyiden aşağı
    if (tier === 'high') {
      if (tall) own = [[width, m.tall]];
      else if (OS !== 'desktop') own = [[1280, m.phone]];
      else if (VIDEO.maxWidth >= 1920) own = [[2560, isWideNet(8) && m.wide], [1920, m.mid]];
    }
    const load = (c) => {
      const pick = own && own.find(([, files]) => files && files[c]);
      if (pick) [width] = pick;
      else if (c === 'h264') width = Math.min(width, 1920); // H.264'te 2560 px iki kat büyük dosya demek
      video.src = (pick && pick[1][c]) || clipUrl(clip, c, width, seconds, tall, rich ? 'best' : 'good');
      play();
    };
    video.addEventListener('error', () => load('h264'), { once: true });

    // Gerçekten takılırsa (3 kez) bir kademe küçük dosyaya geç, kaldığı yerden sürdür.
    let stalls = 0;
    video.addEventListener('waiting', () => {
      if (!visible || document.hidden || video.currentTime < 0.5 || ++stalls !== 3 || (tall ? !own : width === WIDTHS[0])) return;
      const at = video.currentTime;
      if (!tall) width = WIDTHS[WIDTHS.indexOf(width) - 1];
      own = null;
      load(codec);
      video.addEventListener('loadedmetadata', () => { video.currentTime = at; }, { once: true });
    });
    load(codec);
  }

  // Bölüm ekrandayken oynar, çıkınca durur (çözme maliyeti sıfırlanır).
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) play(); else video.pause();
  }).observe(section);
  document.addEventListener('visibilitychange', () => (document.hidden ? video.pause() : play()));
  // iOS düşük güç modu: ilk dokunuş oynatma izni verir.
  ['touchstart', 'pointerdown'].forEach((t) => window.addEventListener(t, play, { once: true, passive: true }));

  return { start, section };
}

export function initVideos() {
  const slow = netTier() !== 'high';
  const droneOrTimeout = Promise.race([slow || OS === 'desktop' ? heroModelDone : heroDroneReady, wait(slow ? 10000 : 5000)]);

  document.querySelectorAll('video[data-clip]').forEach((video) => {
    const { start, section } = setup(video);
    const bg = video.parentElement;
    if (video.dataset.clip === 'hero') {
      droneOrTimeout.then(() => wait(200)).then(start);
      return;
    }
    // Poster: bölüme ~1,5 ekran kala. Video: bölüm yakındaysa ve hero işini bitirdiyse,
    // ya da bölüm gerçekten ekrana girdiyse.
    const near = new Promise((r) => new IntersectionObserver((e, io) => {
      if (e.some((x) => x.isIntersecting)) { io.disconnect(); r(); }
    }, { rootMargin: '150% 0px' }).observe(section));
    const inView = new Promise((r) => new IntersectionObserver((e, io) => {
      if (e.some((x) => x.isIntersecting && x.intersectionRatio > 0.15)) { io.disconnect(); r(); }
    }, { threshold: [0, 0.16] }).observe(section));
    droneOrTimeout.then(() => near).then(() => bg.classList.add('has-bg'));
    Promise.all([droneOrTimeout, near, Promise.race([heroVideoReady, inView])]).then(start);
  });
}
