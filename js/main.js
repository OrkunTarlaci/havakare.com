// ==========================================================================
// HAVAKARE — main.js
// Giriş noktası: menü, iletişim bağlantıları, bölüm animasyonları, vizör; videoları
// (video.js) ve 3D dronları (droneStage.js, ayrı paket) başlatır.
// ==========================================================================

import { buildWhatsAppUrl } from './utils.js';
import { initWhatsAppPicker } from './whatsappPicker.js';
import { initVideos } from './video.js';
import { initPlanner } from './planner.js';
import { initActionBar, initFleetRail } from './mobile.js';
import './smoothScroll.js';
import './faq.js';

const PHONE_DISPLAY = '0534 376 88 29';
const PHONE_TEL = 'tel:+905343768829';
const WHATSAPP_PHONE = '905343768829';

// Emre Armağan
const PHONE2_DISPLAY = '0541 523 11 89';
const PHONE2_TEL = 'tel:+905415231189';
const WHATSAPP2_PHONE = '905415231189';
const WHATSAPP2_MESSAGE = 'Merhaba Emre Bey, drone çekimi için sizlere ulaşıyorum.';
const WHATSAPP_MESSAGE = 'Merhaba Mertcan Bey, drone çekimi için sizlere ulaşıyorum.';
const WHATSAPP_URL = buildWhatsAppUrl(WHATSAPP_PHONE, WHATSAPP_MESSAGE);
const WHATSAPP2_URL = buildWhatsAppUrl(WHATSAPP2_PHONE, WHATSAPP2_MESSAGE);

document.addEventListener('DOMContentLoaded', () => {
  bootDrones();
  initVideos();
  injectContactLinks();
  initNavbar();
  initMobileMenu();
  initViewfinder();
  initLateFont();
  initServiceWorker();
  initRevealAnimations();
  initActionBar();
  initFleetRail();
  initPlanner({
    contacts: [
      { to: "Mertcan'a", hello: 'Mertcan Bey', phone: WHATSAPP_PHONE },
      { to: "Emre'ye", hello: 'Emre Bey', phone: WHATSAPP2_PHONE },
    ],
  });
  initWhatsAppPicker({
    contacts: [
      { name: 'Mertcan Armağan', url: WHATSAPP_URL, tel: PHONE_TEL, recommended: true },
      { name: 'Emre Armağan', url: WHATSAPP2_URL, tel: PHONE2_TEL },
    ],
  });
});

function injectContactLinks() {
  document.querySelectorAll('[data-phone-link]').forEach((el) => (el.href = PHONE_TEL));
  document.querySelectorAll('[data-phone-text]').forEach((el) => (el.textContent = PHONE_DISPLAY));
  document.querySelectorAll('[data-whatsapp-link]').forEach((el) => (el.href = WHATSAPP_URL));
  document.querySelectorAll('[data-phone2-link]').forEach((el) => (el.href = PHONE2_TEL));
  document.querySelectorAll('[data-phone2-text]').forEach((el) => (el.textContent = PHONE2_DISPLAY));
  document.querySelectorAll('[data-whatsapp1-link]').forEach((el) => (el.href = WHATSAPP_URL));
  document.querySelectorAll('[data-whatsapp2-link]').forEach((el) => (el.href = WHATSAPP2_URL));
}

// ---------------------------------------------------------------------
// Navbar: transparent at top, frosted after scroll, light text on dark
// section (cinematic) via IntersectionObserver.
// ---------------------------------------------------------------------
function initNavbar() {
  const navbar = document.getElementById('navbar');

  window.addEventListener(
    'scroll',
    () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    },
    { passive: true }
  );

  const cinematic = document.getElementById('cinematic');
  if (cinematic && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          navbar.classList.toggle('on-dark', entry.isIntersecting);
        });
      },
      { rootMargin: `-${getComputedNavHeight()}px 0px -70% 0px` }
    );
    io.observe(cinematic);
  }
}

function getComputedNavHeight() {
  return document.getElementById('navbar').offsetHeight || 76;
}

// ---------------------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------------------
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  function closeMenu() {
    menu.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Menüyü aç');
    document.body.classList.remove('menu-open');
  }
  function openMenu() {
    menu.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Menüyü kapat');
    document.body.classList.add('menu-open');
  }

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

// Smooth scroll artık js/smoothScroll.js içinde (three.js'ten bağımsız).

// ---------------------------------------------------------------------
// Gentle section reveal animations (opacity/translateY), independent of
// the 3D drone stages.
// ---------------------------------------------------------------------
function initRevealAnimations() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || targets.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = `${(i % 4) * 0.08}s`;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((t) => io.observe(t));
}

// ---------------------------------------------------------------------
// 3D dronlar: ayrı bir paket (three.js + sahneler) olarak hemen istenir; sayfa onu beklemez.
// ---------------------------------------------------------------------
async function bootDrones() {
  try {
    const { boot } = await import('./drones.js');
    await boot();
  } catch (err) {
    console.error('Drone stages failed to start:', err);
  }
}

// Vizör: bölüme girince odak çerçevesi drona kilitlenir (is-framed, bir kez) ve zaman kodu
// yalnızca bölüm ekrandayken akar.
function initViewfinder() {
  const section = document.getElementById('cinematic');
  const clock = document.querySelector('[data-vf-clock]');
  if (!section || !clock || !('IntersectionObserver' in window)) return;
  const pad = (n) => String(n).padStart(2, '0');
  let seconds = 0;
  let timer = null;
  new IntersectionObserver((entries) => {
    const inView = entries[entries.length - 1].isIntersecting;
    if (inView) section.classList.add('is-framed');
    if (inView && !timer) {
      timer = setInterval(() => {
        seconds++;
        clock.textContent = `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
      }, 1000);
    } else if (!inView && timer) {
      clearInterval(timer);
      timer = null;
    }
  }, { threshold: 0.35 }).observe(section);
}

// ---------------------------------------------------------------------
// Dron uçmaya hazır olunca ilk ekranda görünmeyen italik yazı tipi istenir: yavaş hatta
// dronla yarışmasın.
// ---------------------------------------------------------------------
function initLateFont() {
  if (!('FontFace' in window)) return;
  const load = once(() => new FontFace('Fraunces', `url(${__ITALIC__})`, { style: 'italic', weight: '400' })
    .load().then((f) => document.fonts.add(f)).catch(() => {}));
  window.addEventListener('havakare:hero-ready', load, { once: true });
  setTimeout(load, 8000);
}

function once(fn) {
  let done = false;
  return () => { if (!done) { done = true; fn(); } };
}

// ---------------------------------------------------------------------
// Servis worker: tekrar ziyarette model/JS/CSS anında gelir. Sayfanın zaten indirdiği
// dosyalar (HTTP önbelleğinden) SW önbelleğine alınır — ek veri harcanmaz.
// ---------------------------------------------------------------------
function initServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then((reg) => {
      const send = () => {
        const urls = performance.getEntriesByType('resource')
          .map((r) => r.name)
          .filter((n) => n.startsWith(location.origin) && /\/dist\/|[?&]h=/.test(n));
        if (reg.active && urls.length) reg.active.postMessage({ type: 'precache', urls });
      };
      // Kritik indirmeler (model, hero videosu) bitmeden SW'ye iş verme.
      window.addEventListener('havakare:video-ready', () => setTimeout(send, 2000), { once: true });
      setTimeout(send, 20000);
    }).catch(() => {});
  }, { once: true });
}
