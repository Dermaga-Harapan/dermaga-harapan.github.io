/* Checks bank v2 JSON files: node _dev/corong/cek.cjs <file.json> [...]. Prints problems; exit 1 if any. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const icons = new Set(fs.readFileSync(path.join(__dirname, 'lucide-names.txt'), 'utf8').trim().split('\n'));
const cat = fs.readFileSync(path.join(ROOT, '_dev/app-source/src/data/indonesianMajorsCatalog.ts'), 'utf8');
const majors = new Set([...cat.matchAll(/^    "id": "([a-z0-9_]+)"/gm)].map(m => m[1]));
const COMP = 'analytical quantitative spatial systems scientific creative social communication structured reflective initiative adaptability persistence curiosity problem_solving leadership collaboration'.split(' ');
const RUMPUN = 'S T K P E H D A'.split(' ');
const BIDANG = { S: 4, T: 4, K: 4, P: 4, E: 4, H: 5, D: 5, A: 5 };
const bidangOk = b => /^[STKPEHDA][1-5]$/.test(b) && +b[1] <= BIDANG[b[0]];
let bad = 0; const say = (id, m) => { bad++; console.log(`${id}: ${m}`); };
const T = (o, k, max) => { if (!o || typeof o.id !== 'string' || typeof o.en !== 'string' || !o.id.trim() || !o.en.trim()) return `${k} kosong`; if (max && o.id.length > max) return `${k}.id ${o.id.length} > ${max} huruf`; };
for (const f of process.argv.slice(2)) {
  let arr; try { arr = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { say(f, 'JSON rusak: ' + e.message); continue; }
  if (!Array.isArray(arr)) { if (!/_v1map\.json$/.test(f)) say(f, "bukan array"); continue; }
  for (const q of arr) {
    const id = q.id || '?';
    if (!['router', 'mid', 'small'].includes(q.stage)) say(id, 'stage salah');
    let e = T(q.q, 'q'); if (e) say(id, e);
    if (q.q && q.q.id && q.q.id.split(/\s+/).length > 40) say(id, `batang soal ${q.q.id.split(/\s+/).length} kata`);
    if (!q.img || !q.img.scene || !q.img.prompt) say(id, 'img kosong');
    if (!Array.isArray(q.opts) || q.opts.length !== 8) { say(id, 'opts bukan 8'); continue; }
    q.opts.forEach((o, i) => {
      const oid = `${id}/${o.k}`;
      if (o.k !== 'ABCDEFGH'[i]) say(oid, 'k salah');
      for (const [k, m] of [['t', 34], ['full', 130], ['mean'], ['ex'], ['note'], ['calm']]) { const er = T(o[k], k, m); if (er) say(oid, er); }
      if (!icons.has(o.icon)) say(oid, `ikon tidak ada: ${o.icon}`);
      const ws = Object.entries(o.w || {}); if (!ws.length || ws.length > 3) say(oid, 'w harus 1–3 kompetensi');
      ws.forEach(([c, v]) => { if (!COMP.includes(c)) say(oid, `kompetensi salah: ${c}`); if (!(v >= 1 && v <= 4)) say(oid, `bobot ${c}=${v}`); });
      const to = o.to || {}; const keys = Object.keys(to); if (!keys.length) say(oid, 'to kosong');
      for (const r of Object.keys(to.rumpun || {})) if (!RUMPUN.includes(r)) say(oid, `rumpun salah: ${r}`);
      for (const b of Object.keys(to.bidang || {})) if (!bidangOk(b)) say(oid, `bidang salah: ${b}`);
      for (const m of Object.keys(to.majors || {})) if (!majors.has(m)) say(oid, `jurusan tidak ada di katalog: ${m}`);
      if (q.stage === 'router' && !to.rumpun) say(oid, 'kartu router harus ke rumpun');
      if (q.stage === 'small' && !to.majors && !to.bidang) say(oid, 'kartu small harus ke majors atau bidang');
    });
    if (q.stage === 'router') { const rs = q.opts.map(o => Object.keys(o.to.rumpun || {})[0]).sort().join(''); if (rs !== [...RUMPUN].sort().join('')) say(id, `router harus 8 rumpun berbeda, dapat ${rs}`); }
  }
  console.log(`${path.basename(f)}: ${arr.length} soal diperiksa`);
}
console.log(bad ? `${bad} masalah` : 'semua beres'); process.exit(bad ? 1 : 0);
