/* Dermaga Harapan: the end of the voyage. After the last results card the student can close the trip:
   a full-screen scene opens on a hilltop at night, one lantern lit (assets/app/finale-scene.js, or drawn stills
   where 3D cannot run), Dema beside them. Each tap moves on to the next scene of one continuous shot:
   day breaks over an open world; then the sun goes down over the bay and the goodbye shows; then we look up
   into the evening sky and back down onto the home page's own harbour, settling on its opening frame.
   The home page then opens on that same picture and moment, so the trip loops back to where it began. */
(() => {
  const L = (i, e) => (window.DH && DH.lang === 'en' ? e : i);
  const capable = () => {
    if (new URL(location.href).searchParams.get('3d') === '1') return true;
    const c = navigator.connection || {};
    const phone = matchMedia('(max-width: 639px)').matches;
    if (c.saveData || /2g/.test(c.effectiveType || '') || (phone && c.effectiveType === '3g')) return false;
    if ((navigator.deviceMemory || 8) < 4) return false;
    if ((navigator.hardwareConcurrency || 8) < 4) return false;
    try { const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) return false; } catch { return false; }
    return true;
  };
  /* the drawn still: the same island, used without WebGL */
  /* the drawn stills, used without WebGL: the lantern at night, then the open world by day */
  const STILL = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" focusable="false">
    <rect width="320" height="180" fill="#0d0a08"/><circle cx="214" cy="84" r="70" fill="#2a1a0c"/><circle cx="214" cy="84" r="40" fill="#4a2e10"/><circle cx="214" cy="84" r="18" fill="#a8721f"/>
    <path d="M196 160 V44 Q196 28 214 28 Q230 28 230 44 V60" stroke="#8a6230" stroke-width="2" fill="none"/><rect x="224" y="62" width="12" height="20" rx="2" fill="#ffe2a0"/><path d="M221 62 L230 55 L239 62Z" fill="#8a6230"/>
    <path d="M0 140 Q80 126 160 134 T320 130 V180 H0Z" fill="#241608"/><g fill="#7a5420"><path d="M60 150 l4 -22 l3 22z M90 146 l3 -18 l4 18z M250 148 l3 -20 l3 20z M280 150 l4 -24 l3 24z M170 152 l3 -16 l3 16z M120 156 l3 -20 l3 20z"/></g>
    <ellipse cx="150" cy="150" rx="16" ry="8" fill="#5a4630"/><ellipse cx="276" cy="160" rx="22" ry="10" fill="#5a4630"/><path d="M200 156 h56 l-6 10 h-50z" fill="#f3d9a0"/>
    <g fill="#ffcc66"><circle cx="190" cy="70" r="1.4"/><circle cx="246" cy="96" r="1.4"/><circle cx="252" cy="62" r="1.2"/><circle cx="182" cy="104" r="1.2"/><circle cx="262" cy="80" r="1"/></g></svg>`;
  const STILL_DAY = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" focusable="false">
    <rect width="320" height="180" fill="#7fb6e4"/><rect y="60" width="320" height="40" fill="#a9cdea"/><circle cx="130" cy="40" r="12" fill="#fff6dc"/>
    <path d="M0 86 L40 60 80 76 120 52 160 70 210 46 260 66 320 50 V100 H0Z" fill="#c8d8e6"/><path d="M28 64 L40 60 50 66Z M112 56 L120 52 128 57Z M202 50 L210 46 218 51Z" fill="#fff"/>
    <rect y="98" width="320" height="40" fill="#2f97ba"/><path d="M0 100 Q30 76 70 90 L90 116 0 120Z" fill="#4f8a3a"/><path d="M220 112 Q250 70 320 74 V116Z" fill="#5a9440"/>
    <g fill="#f3ecdc"><rect x="248" y="84" width="6" height="7"/><rect x="258" y="80" width="6" height="8"/><rect x="268" y="86" width="6" height="6"/><rect x="280" y="78" width="6" height="8"/><rect x="292" y="84" width="6" height="7"/><rect x="304" y="80" width="6" height="7"/></g>
    <g fill="#fff"><path d="M120 120 l8 -14 v14z"/><path d="M170 116 l6 -12 v12z"/><path d="M200 126 l7 -13 v13z"/></g><path d="M96 118 h40 l-6 6 h-28z" fill="#e8dcc6"/>
    <path d="M0 180 V140 Q120 118 320 150 V180Z" fill="#6aa83c"/><path d="M60 180 Q100 160 150 156 Q190 152 230 160" stroke="#efe6d2" stroke-width="4" fill="none"/>
    <path d="M118 148 V124" stroke="#6b4a2a" stroke-width="5"/><circle cx="118" cy="112" r="24" fill="#5f9a34"/><circle cx="102" cy="122" r="13" fill="#6fae3e"/><circle cx="134" cy="104" r="12" fill="#86b23e"/>
    <g fill="#e07a4a"><circle cx="160" cy="156" r="2"/><circle cx="180" cy="154" r="2"/><circle cx="96" cy="166" r="2"/></g><path d="M170 60 l5 -7 l5 7 l-5 7z" fill="#f08a4b"/></svg>`;

  let busy = false;
  window.DH = window.DH || {};
  DH.finale = () => {
    if (busy) return; busy = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    const back = document.activeElement;
    const el = document.createElement('div');
    el.className = 'finale'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', L('Penutup pelayaran', 'The end of the voyage')); el.tabIndex = -1;
    el.innerHTML = `<canvas class="finale__gl" aria-hidden="true"></canvas>
      <div class="finale__still" aria-hidden="true">${STILL}<div class="finale__day">${STILL_DAY}</div></div>
      <div class="finale__shade" aria-hidden="true"></div>
      <div class="finale__dema" aria-hidden="true"><span class="finale__say">${L('Kita sudah sampai!', 'We made it!')}</span>${DH.camar ? DH.camar('') : ''}</div>
      <div class="finale__night" aria-hidden="true"><h2>${L('Lenteramu sudah menyala.', 'Your lantern is lit.')}</h2><p>${L('Setiap jawabanmu tadi menambah terangnya.', 'Every answer you gave made it a little brighter.')}</p></div>
      <div class="finale__msg" aria-live="polite"><p class="finale__k">${L('Akhir pelayaran', 'End of the voyage')}</p>
        <h2>${L('Arahmu belum ditentukan.', 'Your direction is not decided yet.')}</h2>
        <p>${L('Kamu yang menentukannya. Kampus-kampus di seberang teluk itu menunggu, dan jalan ke sana dimulai dari minat yang tadi kamu temukan.', 'You decide it. The campuses across the bay are waiting, and the road there starts with the interests you just found.')}</p></div>
      <div class="finale__dusk" aria-live="polite"><h2>${L('Terima kasih sudah berlayar bersama kami.', 'Thank you for sailing with us.')}</h2>
        <p>${L('Bawa petamu dan jaga lenteramu tetap menyala. Kapan pun kamu ingin menengok lagi, dermaga ini selalu terbuka.', 'Take your map and keep your lantern lit. Whenever you want to look again, this harbour is always open.')}</p></div>
      <p class="finale__credit">${L('Gedung rektorat UI, UGM, UB, Unpad, UNM dan IPB digambar ulang secara sederhana sebagai ilustrasi. Dermaga Harapan tidak berafiliasi dengan kampus-kampus ini.', 'The rectorates of UI, UGM, UB, Unpad, UNM and IPB are redrawn in simple form as an illustration. Dermaga Harapan is not affiliated with these universities.')}</p>
      <p class="finale__hint" aria-hidden="true"><span>${L('Ketuk layar untuk melanjutkan', 'Tap anywhere to continue')}</span></p>
      <button type="button" class="finale__close" aria-label="${L('Tutup dan kembali ke hasil', 'Close and return to the results')}">×</button>
      <div class="finale__land" aria-hidden="true"></div>
      <div class="finale__veil" aria-hidden="true"></div>`;
    document.body.append(el);
    const fit = () => el.querySelectorAll('.finale__still svg').forEach(v => v.setAttribute('preserveAspectRatio', innerWidth / innerHeight < 1 ? 'xMaxYMid slice' : 'xMidYMid slice'));
    fit(); addEventListener('resize', fit);
    document.documentElement.classList.add('finale-open');
    const hint = el.querySelector('.finale__hint span');
    const dema = el.querySelector('.dh-camar');
    let scene = null, stage = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    el.focus({ preventScroll: true });

    if (capable()) {
      import(new URL('assets/app/finale-scene.js', document.baseURI).href)
        .then(m => m.start(el.querySelector('canvas'), { reduced }))
        .then(api => { scene = api; if (busy) el.classList.add('is-3d'); else api.stop(); })
        .catch(e => { console.warn('finale:', e); el.classList.add('is-still'); });
    } else el.classList.add('is-still');

    const close = () => {
      if (stage >= 3) return;
      busy = false; if (scene) scene.stop();
      el.classList.remove('is-in'); document.documentElement.classList.remove('finale-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => el.remove(), 500); if (back && back.focus) back.focus({ preventScroll: true });
    };
    const next = () => {
      if (stage === 0) {
        stage = 1; el.classList.add('is-msg');
        if (scene) scene.reveal();
        if (dema) setTimeout(() => dema.classList.add('dh-wave'), reduced ? 0 : 2600);
      } else if (stage === 1) {
        stage = 2; el.classList.add('is-dusk');
        if (scene) scene.dusk();
        hint.textContent = L('Ketuk sekali lagi untuk kembali ke dermaga', 'Tap once more to sail back to the harbour');
      } else if (stage === 2) {
        stage = 3; el.classList.add('is-pan');
        const go = t => {
          try { sessionStorage.setItem('dh_loop', '1'); if (t != null) sessionStorage.setItem('dh_loop_t', String(t)); } catch (e) { /* private mode */ }
          location.href = 'index.html';
        };
        if (scene && !reduced) {
          /* 3D: we look up into the evening sky, the harbour takes the hill's place, and we look down onto the home page's own frame */
          scene.pan().then(() => {
            el.classList.add('is-land');
            setTimeout(() => { const t = scene.harbourTime(); go(t == null ? null : t + 0.5); }, 750);
          });
        } else {
          /* the drawn still, or reduced motion: slide and dissolve into the home page's poster */
          setTimeout(() => el.classList.add('is-veil'), reduced ? 0 : 1600);
          setTimeout(() => go(null), reduced ? 300 : 3200);
        }
      }
    };
    el.addEventListener('click', e => { if (e.target.closest('.finale__close')) return close(); next(); });
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') && !e.target.closest('.finale__close')) { e.preventDefault(); next(); }
      else if (e.key === 'Tab') { e.preventDefault(); el.querySelector('.finale__close').focus(); }
    };
    document.addEventListener('keydown', onKey);
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-finale]'); if (b) { e.preventDefault(); DH.finale(); } });
})();
