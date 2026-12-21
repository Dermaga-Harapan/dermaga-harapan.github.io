/* Dermaga Harapan landing: the departure as one sequence.
   The letterbox opens on the dusk harbour, blocks rise once as their scene arrives, the route draws itself
   while its scene scrolls past (26 lamps light, one per question at most, the islands are reached), and the ticket's button plays a
   short departure before the test. Only transform, opacity and SVG dash offsets move; reduced motion and
   the motion switch show everything at rest and the departure as a quick fade. */
(function () {
  const root = document.documentElement;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.dataset.motion === 'off';
  const L = (id, en) => (root.lang === 'en' ? en : id);

  /* rises: once, when the block is a fifth into the screen */
  function rises() {
    const els = [...document.querySelectorAll('[data-rise]')];
    if (still() || !('IntersectionObserver' in window)) return;
    root.classList.add('js-rise');
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    els.forEach((el, i) => { el.style.transitionDelay = (el.closest('.slate, h2') ? 0 : Math.min(3, i % 4) * 70) + 'ms'; io.observe(el); });
    /* a block already on screen at load rises with the page */
    requestAnimationFrame(() => els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .9) el.classList.add('is-in'); }));
  }

  /* the opening: the letterbox bars draw back once the page has painted */
  function opening() {
    const hero = document.querySelector('.dhero'); if (!hero) return;
    if (still()) { hero.classList.add('is-open'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-open')));
  }

  /* the route: progress through the scene draws the line, moves the ship, lights lamps and islands */
  function route() {
    const sec = document.querySelector('[data-route]'); if (!sec) return;
    const svgs = [...sec.querySelectorAll('.chart__svg')].map(svg => {
      const path = svg.querySelector('[data-path]'), len = path.getTotalLength();
      const lamps = svg.querySelector('[data-lamps]'), ship = svg.querySelector('[data-ship]');
      const ns = 'http://www.w3.org/2000/svg', dots = [];
      for (let i = 1; i <= 26; i++) { const p = path.getPointAtLength(len * (i / 27)); const c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1)); c.setAttribute('r', '4'); lamps.appendChild(c); dots.push(c); }
      path.style.strokeDasharray = `${len}`;
      return { svg, path, len, ship, dots, isles: [...svg.querySelectorAll('.isle')] };
    });
    const legs = [...sec.querySelectorAll('[data-leg]')];
    let last = -1, raf = 0;
    const paint = t => {
      if (Math.abs(t - last) < 0.002) return; last = t;
      svgs.forEach(s => {
        s.path.style.strokeDashoffset = String(s.len * (1 - t));
        const p = s.path.getPointAtLength(s.len * Math.max(0.001, t)), q = s.path.getPointAtLength(Math.min(s.len, s.len * t + 2));
        const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
        s.ship.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y - 4).toFixed(1)}) rotate(${Math.max(-18, Math.min(18, ang * .25)).toFixed(1)})`);
        s.dots.forEach((d, i) => d.classList.toggle('is-lit', (i + 1) / 31 <= t + 0.001));
        s.isles.forEach(g => g.classList.toggle('is-reached', +g.dataset.at <= t + 0.02));
      });
      legs.forEach(li => li.classList.toggle('is-reached', +li.dataset.leg <= t + 0.02));
    };
    if (still()) { paint(1); return; }
    const measure = () => {
      raf = 0;
      const chart = sec.querySelector('.chart').getBoundingClientRect();
      /* the voyage runs from the chart's top entering the lower screen to its foot passing the upper third */
      const start = innerHeight * 0.85, end = innerHeight * 0.35 - chart.height;
      const t = Math.max(0, Math.min(1, (start - chart.top) / (start - end)));
      paint(t);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(measure); };
    let watching = false;
    new IntersectionObserver(es => {
      const vis = es[0].isIntersecting;
      if (vis && !watching) { addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); watching = true; on(); }
      if (!vis && watching) { removeEventListener('scroll', on); removeEventListener('resize', on); watching = false; on(); }
    }).observe(sec);
    paint(0); on();
  }

  /* the departure: the ticket is accepted, the ship sails across the sea, then the test opens */
  window.DHDepart = function (bio, go) {
    const ov = document.querySelector('[data-depart]');
    const btn = document.querySelector('[data-board]');
    if (!ov) { go(); return; }
    const first = (bio && bio.name || '').split(' ')[0];
    ov.querySelector('[data-depart-text]').textContent = L(`Kapal berangkat${first ? ', ' + first : ''}! Pos pertama: Pulau Minat.`, `The ship sets sail${first ? ', ' + first : ''}! First stop: Interest Island.`);
    if (btn) { btn.classList.add('is-going'); btn.disabled = true; }
    const show = () => { ov.hidden = false; ov.removeAttribute('aria-hidden'); ov.setAttribute('role', 'status'); };
    if (still()) { show(); requestAnimationFrame(() => ov.classList.add('is-on')); setTimeout(go, 450); return; }
    /* the ship in the button slides off first (0.6 s, animasi.css), then the sea opens */
    setTimeout(() => { show(); requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('is-on'))); }, 600);
    setTimeout(go, 2900);
  };
  /* coming back to the page (the browser's back button) shows the ticket again, not the overlay */
  addEventListener('pageshow', e => { if (e.persisted) { const ov = document.querySelector('[data-depart]'); if (ov) { ov.hidden = true; ov.className = 'depart'; } const b = document.querySelector('[data-board]'); if (b) { b.disabled = false; b.classList.remove('is-going'); } } });

  document.addEventListener('DOMContentLoaded', () => { opening(); rises(); route(); });
})();
