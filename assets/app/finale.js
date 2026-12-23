/* Dermaga Harapan: the arrival cinematic. It plays over the results page as soon as the test is finished,
   before the first story slide (Kilas 1), and can be replayed from the end of the full results.
   A short black opening line, then five scenes aboard the ship, one tap each (assets/app/finale-scene.js): the cabin at night, the foot of the stairs, sunrise on deck,
   the walk to the bow, and the harbour of Dermaga Harapan. The last tap looks up into the morning sky,
   which turns into the colour of the page underneath, and the cinematic lifts away. */
(() => {
  const L = (i, e) => (window.DH && DH.lang === 'en' ? e : i);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Every device gets the 3D scene. A weak one, or a slow or metered network, starts with the light version (DH.sceneTier in
     core.js: small textures, no shadows, no bloom). Only a browser with no WebGL at all is shown pictures, taken from the 3D scene itself. */
  const tier = () => (DH.sceneTier ? DH.sceneTier() : 'lite');
  const SHOTS = [1, 2, 3, 4, 5].map(n => `<picture><source media="(orientation: portrait)" srcset="assets/app/finale-shots/${n}-tall.jpg"><img src="assets/app/finale-shots/${n}-wide.jpg" alt=""></picture>`).join('');
  /* how long each walk takes in the 3D scene (finale-scene.js PATHS), so the words come in as it arrives */
  const WALK = [0, 4.6, 5.6, 5.6, 7.5];

  let busy = false;
  window.DH = window.DH || {};
  DH.finale = (opts = {}) => {
    if (busy) return; busy = true;
    const done = typeof opts.onDone === 'function' ? opts.onDone : () => {};
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    const back = document.activeElement;
    const name = String(opts.name || '').trim();
    const lines = [
      [L('Semua pulau sudah kamu singgahi.', 'You have called at every island.'), ''],
      [name ? L(`${esc(name)}, kita sebentar lagi sampai.`, `${esc(name)}, we are almost there.`) : L('Kita sebentar lagi sampai.', 'We are almost there.'), L('Bersiaplah.', 'Get ready.')],
      [L('Terima kasih sudah berlayar bersama kami.', 'Thank you for sailing with us.'), L('Semoga pelayaran ini berkesan untukmu.', 'We hope this voyage stays with you.')],
      [L('Matahari mulai terbit.', 'The sun is rising.'), L('Mimpi dan asamu kini mulai terlihat jelas.', 'Your dreams and hopes are coming clearly into view.')],
      [L('Melangkahlah.', 'Step forward.'), L('Sambut masa depanmu dengan percaya diri.', 'Meet your future with confidence.')],
      [L('Kita sudah tiba di Dermaga Harapan.', 'We have arrived at Dermaga Harapan.'), L('Buka dan baca hasilmu.', 'Open and read your results.')]
    ];
    const el = document.createElement('div');
    el.className = 'finale'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', L('Tiba di Dermaga Harapan', 'Arriving at Dermaga Harapan')); el.tabIndex = -1;
    el.dataset.s = '0';
    el.innerHTML = `<canvas class="finale__gl" aria-hidden="true"></canvas>
      <div class="finale__still" aria-hidden="true"></div>
      <div class="finale__shade" aria-hidden="true"></div>
      <div class="finale__lines" aria-live="polite">${lines.map(([h, p], i) => `<div class="finale__line${i ? '' : ' finale__line--open'}" data-line="${i}">${i ? `<h2>${h}</h2>` : `<p class="finale__open">${h}</p>`}${p ? `<p>${p}</p>` : ''}</div>`).join('')}</div>
      <p class="finale__hint" aria-hidden="true"><span>${L('Ketuk layar untuk melanjutkan', 'Tap anywhere to continue')}</span></p>
      <button type="button" class="finale__skip">${L('Lewati', 'Skip')}</button>
      <button type="button" class="finale__sound" aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="fs-on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="fs-off" d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span></span></button>
      <div class="finale__land" aria-hidden="true"></div>`;
    /* the colour the sky turns into: the page underneath, the first story slide when it is there */
    const under = document.querySelector('.story') || document.body;
    let land = getComputedStyle(under).backgroundColor;
    if (!land || land === 'rgba(0, 0, 0, 0)') land = getComputedStyle(document.documentElement).backgroundColor || '#7cc6ff';
    el.style.setProperty('--land', land);
    document.body.append(el);
    document.documentElement.classList.add('finale-open');
    const hint = el.querySelector('.finale__hint span');
    let scene = null, ready = false, stage = 0, moving = true, ended = false;
    /* the score (assets/app/finale-audio.js): it starts on the first tap, since browsers allow sound only after one */
    let audio = null, muted = false, justWoke = false;
    try { muted = localStorage.getItem('dh_cine_mute') === '1'; } catch (e) { /* private mode */ }
    const sbtn = el.querySelector('.finale__sound'), slabel = sbtn.querySelector('span');
    const paintSound = () => { const on = audio && audio.started && !muted; sbtn.setAttribute('aria-pressed', String(!muted)); sbtn.classList.toggle('is-off', muted); sbtn.classList.toggle('is-wait', !muted && !(audio && audio.started)); slabel.textContent = muted ? L('Suara mati', 'Sound off') : on ? L('Suara', 'Sound') : L('Nyalakan suara', 'Turn on sound'); };
    const wake = () => { if (audio && !muted && !ended && !audio.started) { audio.unlock(); audio.started = true; justWoke = true; setTimeout(() => { justWoke = false; }, 600); paintSound(); } };
    import(new URL('assets/app/finale-audio.js', document.baseURI).href).then(m => {
      if (ended) return; audio = m.createScore(); if (!audio) return;
      audio.setMuted(muted); sbtn.hidden = false;
      if ((navigator.userActivation && navigator.userActivation.isActive) || audio.allowed) wake();
      paintSound();
    }).catch(e => console.warn('finale audio:', e));
    sbtn.addEventListener('click', e => {
      e.stopPropagation(); if (!audio) return;
      if (justWoke) { justWoke = false; return; }
      if (!audio.started && !muted) { wake(); return; }
      muted = !muted; try { localStorage.setItem('dh_cine_mute', muted ? '1' : '0'); } catch (er) { /* private mode */ }
      audio.setMuted(muted); if (!muted) wake(); paintSound();
    });
    el.addEventListener('pointerdown', wake);
    const show = i => { el.querySelectorAll('[data-line]').forEach(n => n.classList.toggle('is-on', +n.dataset.line === i)); };
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('is-in'); show(0); }));
    el.focus({ preventScroll: true });

    /* starts the scene on a fresh canvas. If the graphics card drops it halfway (low memory), the light scene takes over at the same place */
    let lost = null, again = false;
    async function boot(lite) {
      const old = el.querySelector('canvas'), cv = old.cloneNode(false); old.replaceWith(cv);
      const m = await import(new URL('assets/app/finale-scene.js', document.baseURI).href);
      const api = await m.start(cv, { reduced, lite, rich: !lite && !!(DH.sceneRich && DH.sceneRich()), force: new URL(location.href).searchParams.get('3d') === 'max' });
      if (ended) { api.stop(); return; }
      scene = api; el.classList.add('is-3d');
      cv.addEventListener('webglcontextlost', () => {
        if (ended || scene !== api) return;
        const at = stage, go = lost; scene = null; try { api.stop(); } catch (e) { /* already gone */ }
        const back = again ? Promise.reject(new Error('lost twice')) : boot(true); again = true;
        back.then(() => scene && at ? scene.go(at, true) : 0).catch(e => { console.warn('finale:', e); pictures(); }).then(() => { if (go) go(); });
      });
    }
    function pictures() { el.classList.remove('is-3d'); el.querySelector('.finale__still').innerHTML = SHOTS; el.classList.add('is-still'); }
    /* the opening line holds on black until the scene is ready and at least a moment has passed */
    const opened = new Promise(r => setTimeout(r, reduced ? 600 : 2600));
    const loaded = new Promise(r => {
      const kind = tier();
      if (kind === 'none') { pictures(); return r(); }
      boot(kind === 'lite').catch(e => { console.warn('finale, trying the light scene:', e); return boot(true); })
        .catch(e => { console.warn('finale:', e); pictures(); }).then(r);
    });
    const slow = setTimeout(() => { if (ready || ended) return; hint.textContent = L('Menyiapkan pemandangan…', 'Preparing the view…'); el.classList.add('is-hint'); }, 5000);
    Promise.all([opened, loaded]).then(() => {
      if (ended) return;
      ready = true; clearTimeout(slow); el.classList.remove('is-hint'); hint.textContent = L('Ketuk layar untuk melanjutkan', 'Tap anywhere to continue'); el.classList.add('is-ready'); el.dataset.s = '1'; show(-1);
      setTimeout(() => { show(1); moving = false; el.classList.add('is-hint'); }, reduced ? 0 : 1400);
    });

    const finish = (quick = false) => {
      if (ended) return; ended = true; busy = false;
      document.removeEventListener('keydown', onKey);
      if (audio) audio.stop(quick);
      el.classList.add('is-land');
      setTimeout(() => {
        if (scene) scene.stop();
        done();
        el.classList.add('is-out'); document.documentElement.classList.remove('finale-open');
        setTimeout(() => el.remove(), 700);
        const h = document.querySelector('.story h2, main h1, main h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } else if (back && back.focus) back.focus({ preventScroll: true });
      }, quick ? 450 : 1000);
    };
    const next = () => {
      if (!ready || moving || ended) return;
      if (stage < 4) {
        const to = ++stage; moving = true; el.classList.remove('is-hint'); show(-1); el.dataset.s = String(to + 1);
        if (audio) { audio.tap(); audio.stage(to); if (scene && !reduced) audio.walk(WALK[to], to === 2); }
        const walk = scene ? Promise.race([scene.go(to), new Promise(r => { lost = r; })]) : new Promise(r => setTimeout(r, reduced ? 0 : 1600));
        const T = scene && !reduced ? WALK[to] * 1000 : (reduced ? 0 : 1400);
        setTimeout(() => { if (!ended) show(to + 1); }, T * 0.62);
        walk.then(() => setTimeout(() => {
          if (ended) return; show(to + 1); moving = false; el.classList.add('is-hint');
          if (to === 4) hint.textContent = L('Ketuk untuk membuka hasilmu', 'Tap to open your results');
        }, reduced ? 0 : 500));
      } else {
        moving = true; el.classList.remove('is-hint'); show(-1); el.classList.add('is-rise');
        if (audio) audio.rise();
        (scene && !reduced ? Promise.race([scene.rise(), new Promise(r => { lost = r; })]) : new Promise(r => setTimeout(r, reduced ? 0 : 900))).then(() => finish());
      }
    };
    el.addEventListener('click', e => { if (e.target.closest('.finale__skip')) return finish(true); next(); });
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); finish(true); return; }
      const onButton = e.target instanceof Element && e.target.closest('.finale__skip, .finale__sound');
      if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') && !onButton) { e.preventDefault(); wake(); next(); }
      else if (e.key === 'Tab') { e.preventDefault(); const bs = [el.querySelector('.finale__skip'), sbtn].filter(b => !b.hidden); const i = bs.indexOf(document.activeElement); bs[(i + 1) % bs.length].focus(); }
    };
    document.addEventListener('keydown', onKey);
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-finale]'); if (b) { e.preventDefault(); DH.finale({ name: b.dataset.name || '' }); } });
})();
