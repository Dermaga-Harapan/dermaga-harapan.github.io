/* Five made-up students for checking the adaptive order. They describe answer patterns only; no real student is copied. */
const KEYS = 'ABCDEFGH';
module.exports = ({ F, DH }) => {
  const rump = (q, i) => { /* how strongly card i of question q points at each rumpun */
    const o = {}; const add = (r, w) => { o[r] = (o[r] || 0) + w; };
    if (q.id === 'C00') { add(q.opts[i].rumpun, 3); return o; }
    if (q.id === 'P00') { add(F.majorBidang[q.opts[i].major][0], 3); return o; }
    if (q.id[0] === 'q') { Object.entries(F.v1map[`${q.id}_opt${i}`] || {}).forEach(([r, w]) => add(r, w)); return o; }
    const t = F.to[q.id][i] || {};
    Object.entries(t.rumpun || {}).forEach(([r, w]) => add(r, w)); Object.entries(t.bidang || {}).forEach(([b, w]) => add(b[0], w));
    Object.entries(t.majors || {}).forEach(([m, w]) => add(F.majorBidang[m][0], w)); return o;
  };
  const suka = (R, alt = 0) => (q, order) => { let best = 0, bs = -1; const want = Array.isArray(R) ? R : [R]; const lead = want[order.length % want.length];
    q.opts.forEach((_, i) => { const v = rump(q, i); const s = (v[lead] || 0) * 10 + want.reduce((a, r) => a + (v[r] || 0), 0) + ((i + order.length) % 8) / 100; if (s > bs) { bs = s; best = i; } }); return KEYS[best]; };
  const acak = seed => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return KEYS[x % 8]; }; };
  return { rump, acak, suka, orang: {
    'Satu minat dominan (Sains)': suka('S'),
    'Beberapa minat kuat (Teknik dan Seni)': suka(['T', 'A']),
    'Minat tersebar (bergantian delapan rumpun)': suka([...F.rumpun]),
    'Banyak ragu (menjawab acak)': acak(20261230),
    'Pengalaman terbatas (selalu memilih kegiatan sekolah dan mengajar)': suka(['D', 'H'])
  } };
};
