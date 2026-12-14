/* Dermaga Harapan: a small QR code maker (byte mode, error correction level M, versions 1 to 20),
   written for the result link and the parent/counsellor report. No outside library.
   DH.qr(text) returns a square array of rows of booleans (true = dark), DH.qrCanvas draws it. */
(function () {
  const DH = window.DH = window.DH || {};
  /* level M: [EC codewords per block, blocks in group 1, data codewords each, blocks in group 2, data codewords each] */
  const M = [null, [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0], [16, 4, 27, 0, 0], [18, 4, 31, 0, 0],
    [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44], [30, 1, 50, 4, 51], [22, 6, 36, 2, 37], [22, 8, 37, 1, 38], [24, 4, 40, 5, 41],
    [24, 5, 41, 5, 42], [28, 7, 45, 3, 46], [28, 10, 46, 1, 47], [26, 9, 43, 4, 44], [26, 3, 44, 11, 45], [26, 3, 41, 13, 42]];
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 0xFF; };
  function divisor(deg) { const r = new Array(deg).fill(0); r[deg - 1] = 1; let root = 1; for (let i = 0; i < deg; i++) { for (let j = 0; j < r.length; j++) { r[j] = mul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function remainder(data, div) { const r = new Array(div.length).fill(0); for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; }
  function alignPos(ver, size) { if (ver === 1) return []; const n = Math.floor(ver / 7) + 2; const step = Math.ceil((ver * 4 + 4) / (n * 2 - 2)) * 2; const r = [6]; for (let p = size - 7; r.length < n; p -= step) r.splice(1, 0, p); return r; }
  const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0,
    (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];

  DH.qr = text => {
    const bytes = Array.from(new TextEncoder().encode(String(text)));
    let ver = 1, t;
    for (; ver <= 20; ver++) { t = M[ver]; const cap = (t[1] * t[2] + t[3] * t[4]) * 8; if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= cap) break; }
    if (ver > 20) throw new Error('QR: text too long');
    const [ecLen, b1, d1, b2, d2] = t; const dataLen = b1 * d1 + b2 * d2;
    /* the bit stream: byte mode, the count, the bytes, a terminator, then the pad bytes */
    const bits = []; const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, dataLen * 8 - bits.length)); while (bits.length % 8) bits.push(0);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
    for (let p = 0xEC; data.length < dataLen; p ^= 0xEC ^ 0x11) data.push(p);
    /* split into blocks, add error correction, interleave */
    const div = divisor(ecLen); const blocks = []; let k = 0;
    for (let i = 0; i < b1 + b2; i++) { const n = i < b1 ? d1 : d2; const d = data.slice(k, k + n); k += n; blocks.push([d, remainder(d, div)]); }
    const words = [];
    for (let i = 0; i < Math.max(d1, d2); i++) blocks.forEach(([d]) => { if (i < d.length) words.push(d[i]); });
    for (let i = 0; i < ecLen; i++) blocks.forEach(([, e]) => words.push(e[i]));
    /* the grid and its function patterns */
    const size = ver * 4 + 17;
    const mod = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, v) => { mod[y][x] = v; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= size || y >= size) continue; const d = Math.max(Math.abs(dx), Math.abs(dy)); set(x, y, d !== 2 && d !== 4); } });
    const ap = alignPos(ver, size); const last = ap.length - 1;
    ap.forEach((ax, i) => ap.forEach((ay, j) => { if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const format = mask => {
      const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412; const bit = i => ((b >>> i) & 1) === 1;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
      set(8, size - 8, true);
    };
    format(0);
    if (ver >= 7) { let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (ver << 12) | r;
      for (let i = 0; i < 18; i++) { const v = ((b >>> i) & 1) === 1; const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, v); set(c, a, v); } }
    /* the data, in the zigzag */
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let v = 0; v < size; v++) for (let j = 0; j < 2; j++) {
        const x = right - j; const up = ((right + 1) & 2) === 0; const y = up ? size - 1 - v : v;
        if (!fn[y][x] && i < words.length * 8) { mod[y][x] = ((words[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; }
      }
    }
    /* try the eight masks, keep the one with the lowest penalty */
    const apply = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[m](x, y)) mod[y][x] = !mod[y][x]; };
    const penalty = () => {
      let p = 0, dark = 0;
      const line = get => { let s = 0, run = 1, prev = get(0); const str = [prev ? 1 : 0];
        for (let n = 1; n < size; n++) { const c = get(n); str.push(c ? 1 : 0); if (c === prev) { run++; if (run === 5) s += 3; else if (run > 5) s++; } else { run = 1; prev = c; } }
        const t2 = str.join(''); for (const pat of ['10111010000', '00001011101']) { let at = t2.indexOf(pat); while (at >= 0) { s += 40; at = t2.indexOf(pat, at + 1); } } return s; };
      for (let n = 0; n < size; n++) { p += line(k2 => mod[n][k2]); p += line(k2 => mod[k2][n]); }
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3; }
      mod.forEach(r => r.forEach(c => { if (c) dark++; }));
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let m = 0; m < 8; m++) { apply(m); format(m); const s = penalty(); if (s < bestP) { bestP = s; best = m; } apply(m); }
    apply(best); format(best);
    return mod;
  };

  /* draw onto a 2D context at (x0, y0), `px` wide, with a 4-module light border */
  DH.qrDraw = (ctx, text, x0, y0, px, dark = '#1d2340', light = '#fff') => {
    const m = DH.qr(text); const n = m.length + 8; const s = px / n;
    ctx.fillStyle = light; ctx.fillRect(x0, y0, px, px); ctx.fillStyle = dark;
    m.forEach((row, y) => row.forEach((c, x) => { if (c) ctx.fillRect(Math.floor(x0 + (x + 4) * s), Math.floor(y0 + (y + 4) * s), Math.ceil(s), Math.ceil(s)); }));
  };
  DH.qrCanvas = (text, px = 240) => { const c = document.createElement('canvas'); c.width = c.height = px; DH.qrDraw(c.getContext('2d'), text, 0, 0, px); return c; };
})();
