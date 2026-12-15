/* Dermaga Harapan: the end of the voyage. After the last results card the student can close the trip:
   a full-screen scene opens on an island at dusk (assets/app/finale-scene.js, or a drawn still where 3D
   cannot run) with Dema beside them. Tap once: the goodbye. Tap again: the camera turns from right to
   left, the frame becomes the home page's opening picture, and the home page opens on it, so the trip
   loops back to where it began. */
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
  const STILL = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
    <defs><linearGradient id="fn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1424"/><stop offset=".42" stop-color="#3a2a3e"/><stop offset=".62" stop-color="#b9643f"/><stop offset=".7" stop-color="#f2a35f"/></linearGradient>
    <linearGradient id="fn-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5243"/><stop offset=".35" stop-color="#2c3346"/><stop offset="1" stop-color="#101a26"/></linearGradient>
    <linearGradient id="fn-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a44"/><stop offset="1" stop-color="#c99a6a"/></linearGradient>
    <radialGradient id="fn-sun"><stop offset="0" stop-color="#fff3d6"/><stop offset=".25" stop-color="#ffc77d" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a52" stop-opacity="0"/></radialGradient>
    <linearGradient id="fn-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe1a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe1a8" stop-opacity="0"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#fn-sky)"/>
    <circle cx="720" cy="560" r="260" fill="url(#fn-sun)"/><circle cx="720" cy="566" r="34" fill="#fff1d2"/>
    <path d="M0 560 L120 500 260 532 380 470 520 540 640 548 760 552 900 520 1040 470 1180 512 1320 452 1460 506 1600 480 V600 H0Z" fill="#6f4c4f"/>
    <path d="M0 588 L160 530 300 566 460 512 600 578 820 586 980 548 1140 520 1300 562 1460 528 1600 556 V610 H0Z" fill="#2c2f3d"/>
    <rect y="596" width="1600" height="304" fill="url(#fn-sea)"/>
    <path d="M690 600h60l-8 120h-44z" fill="#ffc77d" opacity=".35"/>
    <path d="M1130 612 Q1240 520 1420 540 Q1560 560 1600 600 V700 H1080Z" fill="#1d1f27"/>
    <g class="fn-lh"><path d="M1302 548 h40 l-8 -190 h-24z" fill="#efe3cc"/><path d="M1300 500 h44 l-2 -34 h-40z M1306 430 h32 l-2 -34 h-28z" fill="#b8452c"/>
      <rect x="1296" y="342" width="52" height="8" fill="#1c1f27"/><rect x="1306" y="314" width="32" height="28" fill="#ffd98a"/><path d="M1300 314 L1322 290 1344 314Z" fill="#1c1f27"/>
      <g class="fn-beam"><path d="M1322 328 L-200 240 L-200 420Z" fill="url(#fn-beam)"/></g><circle cx="1322" cy="328" r="16" fill="#fff4d8"/></g>
    <path d="M0 760 Q300 700 640 730 T1180 700 Q1400 690 1600 730 V900 H0Z" fill="url(#fn-sand)"/>
    <path d="M180 742 q60 -22 120 -4 l-8 18 q-56 10 -104 0z" fill="#4a3022"/>
  </svg>`;

  let busy = false;
  window.DH = window.DH || {};
  DH.finale = () => {
    if (busy) return; busy = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    const back = document.activeElement;
    const el = document.createElement('div');
    el.className = 'finale'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', L('Penutup pelayaran', 'The end of the voyage')); el.tabIndex = -1;
    el.innerHTML = `<canvas class="finale__gl" aria-hidden="true"></canvas>
      <div class="finale__still" aria-hidden="true">${STILL}</div>
      <div class="finale__shade" aria-hidden="true"></div>
      <div class="finale__dema" aria-hidden="true"><span class="finale__say">${L('Kita sudah sampai!', 'We made it!')}</span>${DH.camar ? DH.camar('') : ''}</div>
      <div class="finale__msg" aria-live="polite"><p class="finale__k">${L('Akhir pelayaran', 'End of the voyage')}</p>
        <h2>${L('Terima kasih sudah berlayar bersama kami.', 'Thank you for sailing with us.')}</h2>
        <p>${L('Pulau ini baru permulaan. Bawa petamu, jaga lenteramu tetap menyala, dan kapan pun kamu ingin menengok lagi, dermaga ini selalu terbuka.', 'This island is only the beginning. Take your map, keep your lantern lit, and whenever you want to look again, the harbour is always open.')}</p></div>
      <p class="finale__hint" aria-hidden="true"><span>${L('Ketuk layar untuk melanjutkan', 'Tap anywhere to continue')}</span></p>
      <button type="button" class="finale__close" aria-label="${L('Tutup dan kembali ke hasil', 'Close and return to the results')}">×</button>
      <div class="finale__veil" aria-hidden="true"></div>`;
    document.body.append(el);
    const fit = () => el.querySelector('.finale__still svg').setAttribute('preserveAspectRatio', innerWidth / innerHeight < 1 ? 'xMaxYMid slice' : 'xMidYMid slice');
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
      if (stage >= 2) return;
      busy = false; if (scene) scene.stop();
      el.classList.remove('is-in'); document.documentElement.classList.remove('finale-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => el.remove(), 500); if (back && back.focus) back.focus({ preventScroll: true });
    };
    const next = () => {
      if (stage === 0) {
        stage = 1; el.classList.add('is-msg');
        if (dema) dema.classList.add('dh-wave');
        hint.textContent = L('Ketuk sekali lagi untuk kembali ke dermaga', 'Tap once more to sail back to the harbour');
      } else if (stage === 1) {
        stage = 2; el.classList.add('is-pan');
        const turn = scene ? scene.pan(reduced ? 0 : 3400) : new Promise(r => setTimeout(r, reduced ? 0 : 3000));
        setTimeout(() => el.classList.add('is-veil'), reduced ? 0 : 2500);
        turn.then(() => new Promise(r => setTimeout(r, reduced ? 300 : 1100))).then(() => {
          try { sessionStorage.setItem('dh_loop', '1'); } catch (e) { /* private mode */ }
          location.href = 'index.html';
        });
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
