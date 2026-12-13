/* Dermaga Harapan: light for the big moments. DHSparks.burst(host, { kind }) lays a canvas over host,
   plays once and removes itself. 'isle': lamp fireworks and sky lanterns when an island is reached.
   'chest': gold motes, coins and rays thrown up from the chest as it opens (pass x, y in host pixels).
   Particles come from one fixed pool; nothing runs under reduced motion. */
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const POOL = Array.from({ length: 420 }, () => ({ on: false }));
  const COLS = ['255,196,107', '255,226,176', '255,150,80', '255,255,255'];
  function take() { for (const p of POOL) if (!p.on) { p.on = true; return p; } return null; }

  function burst(host, opt = {}) {
    if (reduced || !host) return;
    const kind = opt.kind || 'isle';
    const c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2';
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.appendChild(c);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = host.clientWidth, H = host.clientHeight;
    c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const mine = [], rockets = [], lanterns = [];
    const add = o => { const p = take(); if (!p) return null; Object.assign(p, { kind: 'spark', life: 1, decay: 0.9, r: 1.6, g: 60, col: COLS[0], spin: 0 }, o); mine.push(p); return p; };

    if (kind === 'isle') {
      const n = W < 600 ? 4 : 6;
      for (let i = 0; i < n; i++) rockets.push({ x: W * (0.12 + 0.76 * (i + 0.5) / n) + (Math.random() - 0.5) * 40, y: H + 10, vy: -(H * (0.9 + Math.random() * 0.35)), at: 0.15 + i * 0.28 + Math.random() * 0.1, top: H * (0.12 + Math.random() * 0.22), live: true, started: false });
      for (let i = 0; i < 9; i++) lanterns.push({ x: W * (0.06 + Math.random() * 0.88), y: H + 20 + Math.random() * 80, v: 22 + Math.random() * 26, sway: Math.random() * 6.28, s: 0.7 + Math.random() * 0.6, a: 0 });
    } else {
      const x = opt.x != null ? opt.x : W / 2, y = opt.y != null ? opt.y : H * 0.6;
      for (let i = 0; i < 90; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, v = 160 + Math.random() * 340;
        add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 420, decay: 0.55 + Math.random() * 0.4, r: 1.2 + Math.random() * 2.2, col: COLS[Math.floor(Math.random() * 3)] });
      }
      for (let i = 0; i < 18; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.3, v = 220 + Math.random() * 260;
        add({ kind: 'coin', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 520, decay: 0.45, r: 4 + Math.random() * 2.5, spin: Math.random() * 6.28 });
      }
      rockets.push({ rays: true, x, y, t: 0 });
    }

    let last = performance.now(), T = 0;
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
      g.clearRect(0, 0, W, H);
      g.globalCompositeOperation = 'lighter';
      rockets.forEach(r => {
        if (r.rays) { /* light rays fanning out of the open chest */
          r.t += dt; const a = Math.max(0, 1 - r.t / 1.8);
          if (!a) return;
          for (let i = 0; i < 9; i++) {
            const ang = -Math.PI / 2 + (i - 4) * 0.17 + Math.sin(T * 1.5 + i) * 0.03, len = Math.min(H, 520) * (0.6 + 0.4 * Math.min(1, r.t * 3));
            const gr = g.createLinearGradient(r.x, r.y, r.x + Math.cos(ang) * len, r.y + Math.sin(ang) * len);
            gr.addColorStop(0, `rgba(255,210,140,${0.22 * a})`); gr.addColorStop(1, 'rgba(255,210,140,0)');
            g.fillStyle = gr; g.beginPath(); g.moveTo(r.x, r.y);
            g.lineTo(r.x + Math.cos(ang - 0.05) * len, r.y + Math.sin(ang - 0.05) * len);
            g.lineTo(r.x + Math.cos(ang + 0.05) * len, r.y + Math.sin(ang + 0.05) * len); g.fill();
          }
          return;
        }
        if (!r.live || T < r.at) return;
        r.started = true;
        r.y += r.vy * dt; r.vy *= 0.985;
        g.fillStyle = 'rgba(255,220,160,0.9)'; g.beginPath(); g.arc(r.x, r.y, 2, 0, Math.PI * 2); g.fill();
        add({ x: r.x, y: r.y + 4, vx: (Math.random() - 0.5) * 20, vy: 30, g: 10, decay: 2.2, r: 1.1, col: COLS[2] });
        if (r.y <= r.top || r.vy > -80) {
          r.live = false;
          const col = COLS[Math.floor(Math.random() * 3)], n = 60 + Math.floor(Math.random() * 30);
          for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, v = 90 + Math.random() * 110; add({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 70, decay: 0.7 + Math.random() * 0.35, r: 1.3 + Math.random() * 1.3, col }); }
        }
      });
      g.globalCompositeOperation = 'source-over';
      lanterns.forEach(l => { /* sky lanterns drifting up */
        l.a = Math.min(1, l.a + dt * 0.8) * (T > 3.6 ? Math.max(0, 1 - (T - 3.6) * 0.8) : 1);
        l.y -= l.v * dt; l.sway += dt;
        const x = l.x + Math.sin(l.sway) * 6, s = l.s;
        const glow = g.createRadialGradient(x, l.y, 0, x, l.y, 26 * s);
        glow.addColorStop(0, `rgba(255,180,90,${0.35 * l.a})`); glow.addColorStop(1, 'rgba(255,180,90,0)');
        g.fillStyle = glow; g.beginPath(); g.arc(x, l.y, 26 * s, 0, Math.PI * 2); g.fill();
        g.fillStyle = `rgba(255,${190 + Math.floor(Math.sin(T * 9 + l.sway) * 20)},120,${0.9 * l.a})`;
        g.beginPath(); g.moveTo(x - 6 * s, l.y - 8 * s); g.lineTo(x + 6 * s, l.y - 8 * s); g.lineTo(x + 4.5 * s, l.y + 7 * s); g.lineTo(x - 4.5 * s, l.y + 7 * s); g.fill();
      });
      g.globalCompositeOperation = 'lighter';
      for (let i = mine.length - 1; i >= 0; i--) {
        const p = mine[i];
        p.vy += p.g * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.decay * dt; p.spin += dt * 9;
        if (p.life <= 0 || p.y > H + 20) { p.on = false; mine.splice(i, 1); continue; }
        if (p.kind === 'coin') {
          g.globalCompositeOperation = 'source-over';
          g.fillStyle = `rgba(232,170,60,${p.life})`; g.strokeStyle = `rgba(140,90,20,${p.life})`; g.lineWidth = 1;
          g.beginPath(); g.ellipse(p.x, p.y, p.r * Math.abs(Math.cos(p.spin)) + 0.6, p.r, 0, 0, Math.PI * 2); g.fill(); g.stroke();
          g.globalCompositeOperation = 'lighter';
        } else {
          g.fillStyle = `rgba(${p.col},${p.life})`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
        }
      }
      g.globalCompositeOperation = 'source-over';
      const busy = mine.length || rockets.some(r => r.live) || (lanterns.length && T < 5) || (rockets[0] && rockets[0].rays && T < 1.8);
      if (busy && c.isConnected) requestAnimationFrame(tick);
      else { mine.forEach(p => p.on = false); c.remove(); }
    }
    requestAnimationFrame(tick);
  }
  window.DHSparks = { burst };
})();
