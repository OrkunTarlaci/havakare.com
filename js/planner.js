// ==========================================================================
// HAVAKARE — planner.js
// Çekim planlayıcı: üç kısa soru (ne, nerede, ne zaman) → hazır WhatsApp mesajı.
// [data-plan] taşıyan her bağlantı açar; data-plan-drone varsa mesaja dron adı eklenir.
// Hiçbir bilgi saklanmaz ya da sunucuya gitmez. <dialog> desteklemeyen eski tarayıcıda
// bağlantı kendi adresine (#contact) gider.
// ==========================================================================

import { buildWhatsAppUrl } from './utils.js';

const WHAT = ['Tanıtım filmi', 'Gayrimenkul', 'Otel', 'Etkinlik', 'Otomotiv', 'İnşaat takibi', 'Sosyal medya', 'Başka bir şey'];
const WHEN = ['Bu hafta', 'Bu ay', 'Daha sonra', 'Tarih belli değil'];

const chips = (name, list) => list
  .map((v) => `<label class="chip"><input type="radio" name="${name}" value="${v}"><span>${v}</span></label>`).join('');

export function initPlanner({ contacts }) {
  if (typeof HTMLDialogElement !== 'function') return;
  let dialog = null;
  let drone = '';

  function build() {
    dialog = document.createElement('dialog');
    dialog.id = 'planner';
    dialog.setAttribute('aria-labelledby', 'plan-title');
    dialog.innerHTML = `
      <form method="dialog" novalidate>
        <button type="button" class="plan-x" aria-label="Kapat"></button>
        <h2 id="plan-title" tabindex="-1">Çekiminizi anlatın</h2>
        <p class="plan-drone" hidden></p>
        <fieldset><legend>Ne çekeceğiz?</legend><div class="chips">${chips('ne', WHAT)}</div></fieldset>
        <label class="plan-label" for="plan-yer">Nerede?</label>
        <input id="plan-yer" name="yer" type="text" maxlength="80" autocomplete="off" enterkeyhint="done" placeholder="İlçe veya mekân adı">
        <fieldset><legend>Ne zaman?</legend><div class="chips">${chips('zaman', WHEN)}</div></fieldset>
        <div class="plan-send">${contacts.map((c, i) => `<a class="${i ? 'btn-secondary' : 'btn-primary'}" data-kisi="${i}" target="_blank" rel="noopener noreferrer" href="#">${c.to} yaz</a>`).join('')}</div>
        <p class="plan-note">WhatsApp açılır. Mesajı göndermeden önce değiştirebilirsiniz.</p>
      </form>`;
    document.body.appendChild(dialog);
    const form = dialog.querySelector('form');

    const link = (c) => {
      const f = new FormData(form);
      const yer = (f.get('yer') || '').trim();
      const lines = [
        `Merhaba ${c.hello}, drone çekimi için teklif almak istiyorum.`,
        f.get('ne') && `Çekim: ${f.get('ne')}`,
        yer && `Yer: ${yer}`,
        f.get('zaman') && `Zaman: ${f.get('zaman')}`,
        drone && `Drone: ${drone}`,
      ];
      return buildWhatsAppUrl(c.phone, lines.filter(Boolean).join('\n'));
    };
    const refresh = () => dialog.querySelectorAll('[data-kisi]').forEach((a) => { a.href = link(contacts[a.dataset.kisi]); });
    form.addEventListener('input', refresh);
    form.addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('.plan-x')) dialog.close(); // boşluğa dokununca kapanır
      else if (e.target.closest('[data-kisi]')) setTimeout(() => dialog.close(), 200);
    });
    dialog.addEventListener('close', () => document.body.classList.remove('wa-picker-open'));
    dialog.refresh = refresh;
  }

  // Yakalama evresinde: sayfa içi yumuşak kaydırma (#contact) devreye girmesin.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-plan]');
    if (!trigger || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (!dialog) build();
    drone = trigger.dataset.planDrone || '';
    const tag = dialog.querySelector('.plan-drone');
    tag.hidden = !drone;
    tag.textContent = drone;
    dialog.refresh();
    document.body.classList.add('wa-picker-open');
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector('#plan-title').focus({ preventScroll: true });
  }, true);
}
