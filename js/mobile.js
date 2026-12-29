// ==========================================================================
// HAVAKARE — mobile.js
// Yalnızca telefonda görünen iki parça:
//   • alt çubuk (Ara / Teklif iste / WhatsApp): ilk ekrandaki düğme görünürken ve iletişim
//     bölümünün kendi düğmeleri ekrandayken gizlenir;
//   • dron envanterinin yana kaydırılan kartları için isim sekmeleri.
// ==========================================================================

export function initActionBar() {
  const bar = document.getElementById('action-bar');
  const own = [document.querySelector('.hero-cta-group'), document.querySelector('.contact-ctas')].filter(Boolean);
  if (!bar || !('IntersectionObserver' in window)) return;
  const inView = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    bar.classList.toggle('is-on', inView.size === 0);
  }, { rootMargin: '0px 0px -40px 0px' });
  own.forEach((el) => io.observe(el));
}

export function initFleetRail() {
  const rail = document.querySelector('.fleet-grid');
  const tabs = [...document.querySelectorAll('.fleet-tabs button')];
  if (!rail || !tabs.length || !('IntersectionObserver' in window)) return;
  const cards = [...rail.children];
  const mark = (i) => tabs.forEach((t, n) => t.setAttribute('aria-current', String(n === i)));
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    rail.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
  }));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) mark(cards.indexOf(e.target)); });
  }, { root: rail, threshold: 0.7 });
  cards.forEach((c) => io.observe(c));
}
