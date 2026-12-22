/* Dermaga Harapan: the voyage map. A small sea drawn on a 2D canvas above every question: thirty lamps
   along a route, three islands, a ship that sails to the last lamp you lit. The route bends with the
   chapter each answer came from, so no two voyages look the same. One canvas lives for the whole test
   and is moved into each re-rendered question, so the ship keeps sailing instead of jumping.
   DHMap.ok says whether to use it (weak or data-saving devices keep the plain lamp bar),
   DHMap.mount(host, state) shows the live map, DHMap.still(canvas, state) draws one frame. */
(function () {
  const TOTAL0 = 30, ISLES0 = [10, 23, 30];   /* the old 30-question test; a v2 run brings its own count and islands */
  const LIFT = { 1: 0, 2: 0.12, 3: -0.55, 4: 0.55, 5: -0.3, 6: 0.25 };   /* how far each chapter bends the route */
  const AMBER = '255,196,107';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ok = (() => {
    try { if (!document.createElement('canvas').getContext('2d')) return false; } catch { return false; }
    const c = navigator.connection || {};
    if (c.saveData) return false;
    if ((navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4) return false;
    return true;
  })();

  /* ---------- geometry: where lamp k sits for a canvas of W x H ---------- */
  function route(W, H, st) {
    const chs = st.chs, TOTAL = st.total || TOTAL0, ISLES = st.isles || ISLES0;
    const padL = Math.max(34, W * 0.045), padR = Math.max(26, W * 0.03);
    const step = (W - padL - padR) / (TOTAL - 1);
    const mid = H * 0.52, amp = H * 0.24;
    const pts = [{ x: padL - step * 1.1, y: mid }];      /* k = 0: the harbour you leave from */
    let y = 0;
    for (let k = 1; k <= TOTAL; k++) {
      const ch = chs[k - 1];
      const tgt = ch ? LIFT[ch] || 0 : y * 0.55;
      y = y * 0.45 + tgt * 0.55;
      if (ISLES.includes(k)) y *= 0.6;
      pts.push({ x: padL + (k - 1) * step, y: mid + y * amp });
    }
    return pts;
  }
  function at(pts, p) {
    const i = Math.max(0, Math.min(pts.length - 2, Math.floor(p))), f = Math.max(0, Math.min(1, p - i));
    const a = pts[i], b = pts[i + 1];
    /* a soft curve between lamps rather than a straight segment */
    const e = f * f * (3 - 2 * f);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * e, ang: Math.atan2(b.y - a.y, b.x - a.x) * 0.5 };
  }

  /* ---------- drawing ---------- */
  function drawSea(g, W, H, t) {
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#16263a'); bg.addColorStop(1, '#0e1822');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const sun = g.createRadialGradient(W * 0.98, H * 0.45, 0, W * 0.98, H * 0.45, W * 0.32);
    sun.addColorStop(0, 'rgba(255,170,90,0.20)'); sun.addColorStop(1, 'rgba(255,170,90,0)');
    g.fillStyle = sun; g.fillRect(0, 0, W, H);
    g.lineWidth = 1.2; g.lineCap = 'round';
    for (let r = 0; r < 5; r++) {
      const y = H * (0.14 + r * 0.19), sp = 6 + r * 3, gap = 46 + r * 6;
      g.strokeStyle = `rgba(255,255,255,${0.035 + r * 0.012})`;
      g.beginPath();
      for (let x = -gap + ((t * sp + r * 17) % gap); x < W + gap; x += gap) {
        const yy = y + Math.sin(x * 0.02 + t * 0.8 + r) * 2;
        g.moveTo(x, yy); g.quadraticCurveTo(x + 7, yy - 3, x + 14, yy);
      }
      g.stroke();
    }
  }
  function drawIsle(g, x, y, reached, t, s) {
    g.save(); g.translate(x, y + 9 * s);
    g.fillStyle = reached ? 'rgba(255,196,107,0.10)' : 'rgba(0,0,0,0)';
    g.beginPath(); g.ellipse(0, 0, 34 * s, 12 * s, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#b39463';
    g.beginPath(); g.ellipse(0, 0, 25 * s, 7 * s, 0, Math.PI, 0); g.fill();
    g.fillStyle = '#2d4434';
    g.beginPath(); g.moveTo(-19 * s, -1 * s); g.quadraticCurveTo(-6 * s, -20 * s, 6 * s, -10 * s); g.quadraticCurveTo(13 * s, -16 * s, 20 * s, -1 * s); g.closePath(); g.fill();
    /* a flag that is raised once the island is reached */
    g.strokeStyle = '#e8dccb'; g.lineWidth = 1.2 * s;
    g.beginPath(); g.moveTo(9 * s, -13 * s); g.lineTo(9 * s, -27 * s); g.stroke();
    g.fillStyle = reached ? '#ffc46b' : 'rgba(232,220,203,0.35)';
    const w = Math.sin(t * 4) * 1.5 * s;
    g.beginPath(); g.moveTo(9 * s, -27 * s); g.lineTo(19 * s, -24 * s + w); g.lineTo(9 * s, -20 * s); g.fill();
    g.restore();
  }
  function drawLamp(g, x, y, lit, cur, isle, flash, s) {
    const r = (isle ? 4.4 : 3.2) * s;
    if (lit) {
      const glow = g.createRadialGradient(x, y, 0, x, y, r * (4.2 + flash * 5));
      glow.addColorStop(0, `rgba(${AMBER},${0.55 + flash * 0.4})`); glow.addColorStop(1, `rgba(${AMBER},0)`);
      g.fillStyle = glow; g.beginPath(); g.arc(x, y, r * (4.2 + flash * 5), 0, Math.PI * 2); g.fill();
      g.fillStyle = flash > 0.05 ? '#fff4dd' : '#ffd38a';
      g.beginPath(); g.arc(x, y, r * (1 + flash * 0.6), 0, Math.PI * 2); g.fill();
    } else {
      g.fillStyle = '#22323f'; g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 1;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    if (cur) { g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, r + 4 * s, 0, Math.PI * 2); g.stroke(); }
  }
  function drawShip(g, x, y, ang, t, s) {
    g.save(); g.translate(x, y - 10 * s + Math.sin(t * 2.2) * 1.4 * s); g.rotate(ang + Math.sin(t * 1.7) * 0.05); g.scale(s * 1.12, s * 1.12);
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.ellipse(0, 7, 15, 3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#5a3420'; g.strokeStyle = '#c58a3a'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(-14, 0); g.lineTo(15, 0); g.lineTo(10, 7); g.lineTo(-11, 7); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#2a170c'; g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(-3, 0); g.lineTo(-3, -22); g.moveTo(6, 0); g.lineTo(6, -17); g.stroke();
    g.fillStyle = '#efe3cc';
    g.beginPath(); g.moveTo(-3, -20); g.quadraticCurveTo(4, -14, -3, -4); g.lineTo(-11, -5); g.quadraticCurveTo(-7, -13, -11, -19); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(6, -15); g.quadraticCurveTo(12, -10, 6, -3); g.lineTo(0, -3); g.quadraticCurveTo(3, -9, 0, -14); g.closePath(); g.fill();
    g.fillStyle = '#b4440f'; g.beginPath(); g.moveTo(-3, -22); g.lineTo(4, -20); g.lineTo(-3, -18); g.fill();
    g.fillStyle = '#ffc46b'; g.beginPath(); g.arc(-13, -2, 1.8, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  /* ---------- one live map for the page ---------- */
  const live = { canvas: null, g: null, W: 0, H: 0, dpr: 1, st: null, p: 0, raf: 0, inView: true, last: 0, flashes: {}, sparks: [], wake: [] };
  const POOL = Array.from({ length: 140 }, () => ({ on: false }));
  function spark(x, y, n, power) {
    for (let i = 0, made = 0; i < POOL.length && made < n; i++) {
      const s = POOL[i]; if (s.on) continue;
      const a = Math.random() * Math.PI * 2, v = (0.4 + Math.random()) * power;
      Object.assign(s, { on: true, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * 0.6, life: 1, r: 0.8 + Math.random() * 1.6 });
      made++;
    }
  }
  function size() {
    const c = live.canvas, box = c.parentElement; if (!box) return;
    const W = box.clientWidth, H = c.clientHeight || 110, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (W === live.W && H === live.H && dpr === live.dpr) return;
    Object.assign(live, { W, H, dpr }); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  }
  function frame(now) {
    live.raf = 0;
    const dt = Math.min(0.05, (now - (live.last || now)) / 1000); live.last = now;
    const t = now / 1000, st = live.st; if (!st || !live.W) return;
    const g = live.g, W = live.W, H = live.H, s = Math.max(0.72, Math.min(1.1, W / 900));
    g.setTransform(live.dpr, 0, 0, live.dpr, 0, 0);
    const prevP = live.p;
    live.p += (st.target - live.p) * (reduced ? 1 : Math.min(1, dt * 2.6));
    if (Math.abs(st.target - live.p) < 0.002) live.p = st.target;
    paint(g, W, H, st, t, s, live.p, live.flashes);
    /* the wake behind the ship, and the sparks of a lamp that just lit */
    const pts = route(W, H, st), sh = at(pts, live.p);
    if (!reduced && Math.abs(live.p - prevP) > 0.0005) live.wake.push({ x: sh.x - 12 * s, y: sh.y + 3 * s, life: 1 });
    live.wake = live.wake.filter(w => (w.life -= dt * 1.3) > 0);
    live.wake.forEach(w => { g.fillStyle = `rgba(255,255,255,${w.life * 0.35})`; g.beginPath(); g.arc(w.x - (1 - w.life) * 8, w.y + (1 - w.life) * 2, 1.2 + (1 - w.life) * 2, 0, Math.PI * 2); g.fill(); });
    let busy = live.wake.length > 0;
    POOL.forEach(p => {
      if (!p.on) return; busy = true;
      p.vy += 40 * dt; p.x += p.vx * dt * 30; p.y += p.vy * dt * 30 * 0.5; p.life -= dt * 1.4;
      if (p.life <= 0) { p.on = false; return; }
      g.fillStyle = `rgba(${AMBER},${p.life})`; g.beginPath(); g.arc(p.x, p.y, p.r * s, 0, Math.PI * 2); g.fill();
    });
    Object.keys(live.flashes).forEach(k => { live.flashes[k] -= dt * 1.6; if (live.flashes[k] <= 0) delete live.flashes[k]; else busy = true; });
    drawShip(g, sh.x, sh.y, sh.ang, t, s);
    /* keep animating while on screen (the sea moves); stop when hidden or under reduced motion */
    if (!reduced && live.inView && !document.hidden && live.canvas.isConnected) live.raf = requestAnimationFrame(frame);
    else if (busy && !reduced) live.raf = requestAnimationFrame(frame);
  }
  function paint(g, W, H, st, t, s, p, flashes) {
    drawSea(g, W, H, reduced ? 0 : t);
    const pts = route(W, H, st), TOTAL = st.total || TOTAL0, ISLES = st.isles || ISLES0;
    /* the route: sailed in amber, ahead in dashes */
    g.lineWidth = 2; g.lineCap = 'round';
    g.setLineDash([3, 6]); g.strokeStyle = 'rgba(255,255,255,0.20)';
    g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)); g.stroke();
    g.setLineDash([]); g.strokeStyle = `rgba(${AMBER},0.6)`;
    g.beginPath(); g.moveTo(pts[0].x, pts[0].y);
    for (let q = 0.1; q <= p; q += 0.1) { const a = at(pts, q); g.lineTo(a.x, a.y); }
    g.stroke();
    ISLES.forEach(k => drawIsle(g, pts[k].x, pts[k].y, st.lit >= k, reduced ? 0 : t, s));
    for (let k = 1; k <= TOTAL; k++) drawLamp(g, pts[k].x, pts[k].y, k <= st.lit, k === st.cur, ISLES.includes(k), Math.max(0, flashes[k] || 0), s);
  }
  function kick() { if (!live.raf) { live.last = 0; live.raf = requestAnimationFrame(frame); } }

  function mount(host, state) {
    if (!live.canvas) {
      const c = live.canvas = document.createElement('canvas');
      c.className = 'voyage__map'; c.setAttribute('aria-hidden', 'true');
      live.g = c.getContext('2d');
      new ResizeObserver(() => { size(); kick(); }).observe(document.documentElement);
      new IntersectionObserver(es => { live.inView = es[0].isIntersecting; if (live.inView) kick(); }).observe(c);
      document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
      live.p = state.from != null ? state.from : state.target;
    }
    const prev = live.st;
    live.st = state;
    host.appendChild(live.canvas);
    size();
    /* a lamp lit since the last view: flash it and throw a few sparks */
    if (prev && state.lit > prev.lit && !reduced) {
      const pts = route(live.W, live.H, state), ISLES = state.isles || ISLES0;
      for (let k = prev.lit + 1; k <= state.lit; k++) {
        live.flashes[k] = 1;
        spark(pts[k].x, pts[k].y, ISLES.includes(k) ? 34 : 14, ISLES.includes(k) ? 3.2 : 2);
      }
    }
    kick();
  }

  function still(canvas, state, dpr = 1) {
    const W = canvas.width / dpr, H = canvas.height / dpr, g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const s = Math.max(0.72, Math.min(1.4, W / 900));
    paint(g, W, H, state, 0, s, state.target, {});
    const sh = at(route(W, H, state), state.target);
    drawShip(g, sh.x, sh.y, sh.ang, 0, s);
  }

  /* the state for a run: chapter of each question in order, lamps lit, where the ship sails to */
  function stateOf(order, answers, curPos) {
    let total = TOTAL0, isles = ISLES0;
    const c = order.indexOf('C00');
    /* v2: the islands sit where the stages change. A live run asks the funnel from its first question on (its plan may still grow);
       a finished one reads them off its own order: after the rumpun choice, after the last middle question, at the end. */
    const r = window.DH && DH.run && DH.run();
    const live = r && r.bank === 'v2' && DH.isles && r.order && r.order.length === order.length && r.order[0] === order[0];
    if (live) { isles = DH.isles(); total = DH.MAX; }
    else if (c >= 0) { let m = c; order.forEach((id, i) => { if (/^M-/.test(id)) m = i; }); total = order.length; isles = [c + 1, m + 1, total]; }
    if ((live || c >= 0) && total < order.length) total = order.length;
    const chs = order.slice(0, total).map(id => answers[id] && window.DH ? DH.q(id).ch : null);
    const lit = order.filter(id => answers[id]).length;
    return { chs, lit, cur: curPos || 0, target: Math.min(total, lit), total, isles };
  }

  window.DHMap = { ok, mount, still, stateOf };
})();
