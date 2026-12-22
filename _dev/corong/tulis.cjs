/* Turns the writers' text files (_dev/corong/tulis/*.txt) into the bank's JSON.
   node _dev/corong/tulis.cjs  ->  bank/tambahan.json (the 43 questions that bring a run to 30) and penentu.json.
   A question: "# ID", "stem id|stem en", "scene id|picture prompt en", then 8 cards:
   label|label en|card|card en|meaning|en|example|en|difference|en|reassurance|en|icon|competency weights|target.
   Order matters: result links store a question's number, so new questions only ever go at the end. */
const fs = require('fs'), path = require('path'), D = f => path.join(__dirname, f);
const L = (a, i) => ({ id: a[i].trim(), en: a[i + 1].trim() });
const W = s => Object.fromEntries(s.split(',').map(x => { const m = x.trim().match(/^([a-z_]+)(\d)$/); if (!m) throw new Error('weight ' + x); return [m[1], +m[2]]; }));
const TO = s => { const o = {}; s.split(',').forEach(x => { const [k, v] = x.trim().split(':'); const g = /^[A-Z]$/.test(k) ? 'rumpun' : /^[A-Z]\d$/.test(k) ? 'bidang' : 'majors'; (o[g] = o[g] || {})[k] = +v; }); return o; };
const out = [];
for (const r of ['S', 'T', 'K', 'P', 'E', 'H', 'D', 'A']) {
  const txt = fs.readFileSync(D(`tulis/${r}.txt`), 'utf8');
  for (const b of txt.split(/^# /m).slice(1)) {
    const l = b.trim().split('\n'), id = l[0].trim(), small = id[0] === 'J', bid = small ? id.split('-')[1] : null;
    const [q, img] = [l[1].split('|'), l[2].split('|')];
    if (q.length !== 2 || img.length !== 2 || l.length !== 11) throw new Error(`${id}: ${l.length} baris, ${q.length}/${img.length} kolom`);
    out.push({ id, stage: small ? 'small' : 'mid', rumpun: r, bidang: bid, q: L(q, 0), img: { scene: img[0], prompt: img[1] },
      opts: l.slice(3).map((x, i) => { const a = x.split('|'); if (a.length !== 15) throw new Error(`${id}/${'ABCDEFGH'[i]}: ${a.length} kolom`);
        return { k: 'ABCDEFGH'[i], t: L(a, 0), full: L(a, 2), mean: L(a, 4), ex: L(a, 6), note: L(a, 8), calm: L(a, 10), icon: a[12].trim(), w: W(a[13]), to: TO(a[14]) }; }) });
  }
  if (r === 'T') out.push(...JSON.parse(fs.readFileSync(D('tulis/T-jurusan.json'), 'utf8')));
}
fs.writeFileSync(D('bank/tambahan.json'), JSON.stringify(out, null, 1));
/* second versions of a bidang's three questions (tulis/versi.txt): "# NEW < OLD", then only the cards that change:
   "H|..." a new card, "B>major:3,major:1" the same card with another target. The old questions stay for old results. */
const base = Object.fromEntries(['S', 'T', 'K', 'P', 'E', 'H', 'D', 'A'].flatMap(r => JSON.parse(fs.readFileSync(D(`bank/${r}.json`), 'utf8'))).concat(out).map(q => [q.id, q]));
const versi = [];
for (const b of fs.readFileSync(D('tulis/versi.txt'), 'utf8').split(/^# /m).slice(1)) {
  const l = b.trim().split('\n'), [id, dari] = l[0].split(' < ').map(s => s.trim()), q = JSON.parse(JSON.stringify(base[dari])); q.id = id; q.dari = dari; q.ganti = [];
  for (const x of l.slice(1)) { const i = 'ABCDEFGH'.indexOf(x[0]); q.ganti.push(x[0]);
    if (x[1] === '>') { q.opts[i].to = TO(x.slice(2)); continue; }
    const a = x.slice(2).split('|'); if (a.length !== 15) throw new Error(`${id}/${x[0]}: ${a.length} kolom`);
    q.opts[i] = { k: x[0], t: L(a, 0), full: L(a, 2), mean: L(a, 4), ex: L(a, 6), note: L(a, 8), calm: L(a, 10), icon: a[12].trim(), w: W(a[13]), to: TO(a[14]) }; }
  versi.push(q);
}
fs.writeFileSync(D('bank/versi.json'), JSON.stringify(versi, null, 1));
const pen = {};
for (const l of fs.readFileSync(D('tulis/penentu.txt'), 'utf8').trim().split('\n')) { const a = l.split('|'); if (a.length !== 6) throw new Error('penentu ' + l); pen[a[0]] = { t: L(a, 1), full: L(a, 3), icon: a[5].trim() }; }
fs.writeFileSync(D('penentu.json'), JSON.stringify(pen, null, 1));
const maj = Object.keys(JSON.parse(fs.readFileSync(D('pohon.json'), 'utf8')).majorBidang), icons = new Set(fs.readFileSync(D('lucide-names.txt'), 'utf8').trim().split('\n'));
maj.filter(m => !pen[m]).forEach(m => console.log('penentu tanpa', m));
Object.entries(pen).forEach(([m, p]) => { if (!maj.includes(m)) console.log('penentu asing', m); if (!icons.has(p.icon)) console.log('penentu ikon', m, p.icon); if (p.t.id.length > 34) console.log('penentu label', m, p.t.id.length); });
console.log(out.length, 'soal,', Object.keys(pen).length, 'kartu penentu');
