/* node _dev/tests/jalankan.cjs   Runs every test that needs no browser. Exit code 1 when one fails.
   Compared against v154 (commit f2e8d4b), taken from git, so "the scoring is unchanged" is checked and not assumed. */
const { execSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const muat = require('./muat.cjs'), persona = require('./persona.cjs'), cari = require('./larangan.js');
const ROOT = path.resolve(__dirname, '../..');
let ok = 0; const gagal = [];
const uji = (nama, f) => { try { const r = f(); if (r === false) throw new Error('salah'); ok++; console.log('  lulus  ' + nama + (typeof r === 'string' ? '  (' + r + ')' : '')); } catch (e) { gagal.push(nama); console.log('  GAGAL  ' + nama + '  ' + String(e.message).slice(0, 300)); } };
const pas = (a, b, m = '') => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m} ${JSON.stringify(a)} != ${JSON.stringify(b)}`); };
const m = muat(), { DH, DHE, F, QS, QS2 } = m, P = persona(m);
const bio = (g = '12') => ({ name: 'Uji Coba', school: 'Sekolah Uji', grade: g, level: +g <= 9 ? 'SMP' : 'SMA', dream: 'Rahasia Cita', consent: true });
/* the bank students get: the v1 questions the funnel still uses, plus bank v2 */
const BAKU = ['q01', 'q02', 'q03', 'q04', 'q05', 'q10'];

console.log('\nBank soal');
/* seven fields got six new questions in v122; their first three questions stay in the file so that older links still open, but are never asked */
const ARSIP = QS2.filter(q => q.stage === 'small' && /-[123]$/.test(q.id) && QS2.some(x => x.id === q.id.replace(/\d$/, '4'))).map(q => q.id);
const semua = [...BAKU.map(id => DH.q(id)), ...QS2.filter(q => !ARSIP.includes(q.id))];
uji('21 soal arsip tidak pernah ditanyakan', () => { pas(ARSIP.length, 21); for (let i = 1; i <= 400; i++) m.jalan(P.acak(i * 13), bio()).order.forEach(id => { if (ARSIP.includes(id)) throw new Error(id); }); });
uji('173 soal aktif, 1.384 jawaban (kartu C00 dan P00 disusun saat tes berjalan)', () => { pas([semua.length, semua.length * 8], [173, 1384]); });
uji('setiap soal punya 8 pilihan', () => { semua.forEach(q => pas(q.opts.length, 8, q.id)); });
uji('nomor soal tidak kembar', () => { const a = semua.map(q => q.id); pas(new Set(a).size, a.length); });
uji('teks Indonesia dan Inggris terisi', () => { semua.forEach(q => { [q.q, ...q.opts.map(o => o.t)].forEach(t => { if (!t || !t.id || !t.en) throw new Error(q.id); }); }); });
uji('tidak ada dua pilihan bertulisan sama dalam satu soal', () => { semua.forEach(q => { const a = q.opts.map(o => o.t.id.trim().toLowerCase()); if (new Set(a).size !== 8) throw new Error(q.id); }); });
uji('setiap jurusan di soal ada di katalog', () => { const c = new Set(DHE.INDONESIAN_MAJORS_CATALOG.map(x => x.id)); Object.keys(F.to).forEach(q => F.to[q].forEach(o => Object.keys(o.majors || {}).forEach(k => { if (!c.has(k)) throw new Error(q + ' ' + k); }))); });
uji('setiap kartu soal bank v2 mengarah ke sesuatu', () => { QS2.forEach(q => F.to[q.id].forEach((o, i) => { if (!Object.keys({ ...o.rumpun, ...o.bidang, ...o.majors }).length) throw new Error(q.id + ' ' + i); })); });
uji('8 rumpun, 35 bidang, 169 jurusan', () => { pas([F.rumpun.length, Object.keys(F.bname).length, DHE.INDONESIAN_MAJORS_CATALOG.length], [8, 35, 169]); });

console.log('\nPenghitungan');
const lama = path.join(os.tmpdir(), 'dh-v154-' + process.pid); fs.mkdirSync(lama, { recursive: true });
const isi = f => execSync(`git show f2e8d4b:${f}`, { cwd: ROOT, maxBuffer: 1 << 28 });
const daftar = ['assets/app/config.js', 'assets/data/questions.js', 'assets/app/core.js', 'assets/app/qr.js', 'assets/data/engine.js', 'assets/data/questions-v2.js', 'assets/app/corong.js'];
daftar.forEach(f => { const p = path.join(lama, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, isi(f)); });
const m0 = muat({ files: daftar.map(f => path.relative(ROOT, path.join(lama, f))) });
const inti = r => ({ s: Object.values(r.scores).map(s => [s.id, s.normalizedScore]), j: r.allIndonesianMajorMatches.map(x => [x.majorId, x.matchScore]), k: ['primaryFit', 'alternativePathway', 'exploratoryPathway'].map(k => r.curatedPathways[k].majorId), b: r.badge && r.badge.id, c: r.careerPathways.map(c => c.id) });
uji('skor, urutan, dan tiga jurusan sama persis dengan v154', () => { let n = 0; for (let i = 1; i <= 300; i++) { const R = m.jalan(P.acak(i * 7919), bio(['9', '10', '11', '12'][i % 4])); m0.store.dh_run = JSON.stringify(R); pas(inti(DH.compute(R)), inti(m0.DH.compute(R)), 'acak ' + i); n++; } return n + ' siswa buatan'; });
uji('jawaban yang sama selalu memberi hasil yang sama', () => { const R = m.jalan(P.acak(5), bio()); pas(inti(DH.compute(R)), inti(muat().DH.compute(R))); });
uji('jurusan yang tidak ditanyakan tidak ikut dihitung', () => { const R = m.jalan(P.acak(9), bio()), r = DH.compute(R); const a = new Set(r.allIndonesianMajorMatches.map(x => x.majorId)); (r.laterMajorMatches || []).forEach(x => { if (a.has(x.majorId)) throw new Error(x.majorId); }); });

console.log('\nUrutan soal');
for (const [nama, f] of Object.entries(P.orang)) uji(nama, () => {
  const R = m.jalan(f, bio()), r = DH.compute(R); pas(R.order.length, 30); pas(new Set(R.order).size, 30, 'kembar');
  pas(R.order.slice(0, 12), ['q01', 'B01', 'q02', 'B02', 'q03', 'B03', 'q04', 'B04', 'q05', 'B05', 'q10', 'B06']); pas([R.order[12], R.order[29]], ['C00', 'P00']);
  return 'rumpun ' + [r.funnel.chosen.p, r.funnel.chosen.s].filter(Boolean).join(' dan ');
});
uji('pilihan realistis dan idealis: ke-169 jurusan terdaftar, urut dari minat siswa', () => { const g = {}; new Function('window', 'with (window) {' + fs.readFileSync(path.join(__dirname, '../../assets/data/jalur-kerja.js'), 'utf8') + '}')(g); const J = g.DH_JALUR;
  const semua = Object.values(J.groups).flatMap(x => x.m.split(' ')), kat = DHE.INDONESIAN_MAJORS_CATALOG.map(x => x.id); pas([semua.length, new Set(semua).size, kat.filter(i => !J.of[i]).length], [169, 169, 0]);
  const c = [0, 0, 0, 0], d = [0, 0, 0, 0]; for (let i = 1; i <= 300; i++) { const r = J.pick(DH.compute(m.jalan(P.acak(i * 43), bio())).allIndonesianMajorMatches); c[r.realistis.length]++; d[r.idealis.length]++; [r.realistis, r.idealis].forEach(l => l.forEach((x, j) => { if (j && l[j - 1].matchScoreExact < x.matchScoreExact) throw new Error('urutan'); if (!J.of[x.majorId].awal || !J.of[x.majorId].siap) throw new Error(x.majorId); })); r.idealis.forEach(x => { if (!J.of[x.majorId].jembatan) throw new Error(x.majorId); }); }
  return `jumlah 0-1-2-3 kartu, realistis ${c.join('/')}, idealis ${d.join('/')}`; });
uji('300 siswa acak selalu mendapat tepat 30 soal tanpa pengulangan', () => { for (let i = 1; i <= 300; i++) { const o = m.jalan(P.acak(i * 31), bio()).order; if (o.length !== 30 || new Set(o).size !== 30) throw new Error('acak ' + i); } });

console.log('\nHasil');
/* these four belong to the seven-section report, which is on hold: the results page keeps the v154 format */
const tunda = n => console.log('  ditunda ' + n);
tunda('nomor versi ikut tersimpan', () => { const v = DH.compute(m.jalan(P.acak(3), bio())).versions; pas([v.skor, v.adaptif, v.bahasa], ['v2', 'v2', 'v2.1']); });
tunda('tanpa jawaban soal cara belajar, hasilnya "belum cukup informasi"', () => { const R = m.jalan(P.acak(3), bio()); const S = { ...R, order: R.order.filter(x => x !== 'q10'), answers: { ...R.answers } }; delete S.answers.q10; const l = DH.compute(S).learningPreference; pas([l.optionId, l.title], ['', 'Belum cukup informasi']); });
tunda('label jalur pekerjaan mengikuti bidang, bukan jawaban siswa', () => { const T = {}; for (let i = 1; i <= 120; i++) DH.compute(m.jalan(P.acak(i * 57), bio())).careerPathways.forEach(c => c.supportingMajors.forEach(x => { const k = c.id + x.majorName; if (T[k] && T[k] !== x.relevanceTier) throw new Error(k); T[k] = x.relevanceTier; })); return Object.keys(T).length + ' pasangan'; });
tunda('uraian kegiatan, lencana, cara belajar, dan pekerjaan bebas klaim', () => {
  const t = []; const X = o => { for (const k in o) if (/^(everydayName|dailyHabit|parentPhrase|title|description|criteria|subtitle|shortDescription|reflectiveNote|exploratoryReason|relevanceReason)(_en|_id)?$/.test(k)) t.push(String(o[k])); };
  Object.values(DHE.EVERYDAY_COMPETENCY_TRANSLATIONS).forEach(X); DHE.ALL_NAVIGATION_BADGES.forEach(X);
  for (let i = 1; i <= 60; i++) { const r = DH.compute(m.jalan(P.acak(i * 101), bio())); X(r.learningPreference); r.careerPathways.forEach(c => { X(c); (c.supportingMajors || []).forEach(X); }); }
  const h = [...new Set(t)].flatMap(cari); if (h.length) throw new Error(h.slice(0, 4).join(' | ')); return new Set(t).size + ' teks';
});
uji('ringkasan untuk AI tidak memuat nama, sekolah, cita-cita, atau angka', () => { const s = JSON.stringify(DH.brief(DH.compute(m.jalan(P.acak(3), bio())))); if (/Uji|Rahasia|\d+%|matchScore|dna/.test(s)) throw new Error(s); });

console.log('\nPrivasi');
const R1 = { ...m.jalan(P.acak(77), bio()), cert: 'DH/EKS/2026/12/0001' }, buka = u => Buffer.from(u.split('#h=')[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString();
uji('tautan berbagi tidak memuat nama, sekolah, cita-cita, atau nomor sertifikat', () => { const s = buka(DH.shareLink(R1)); if (/Uji|Rahasia|DH\/EKS/.test(s)) throw new Error(s); });
uji('tautan berbagi memberi jawaban dan jurusan yang sama', () => { const r = DH.unpackResult(DH.shareLink(R1).split('#h=')[1]); pas(r.answers, R1.answers); pas(inti(DH.compute(r)).k, inti(DH.compute(R1)).k); });
uji('tautan untuk catatan tim tetap lengkap', () => { const r = DH.unpackResult(DH.resultLink(R1).split('#h=')[1]); pas([r.bio.name, r.bio.school, r.cert], ['Uji Coba', 'Sekolah Uji', R1.cert]); });
uji('tautan lama (v154) masih bisa dibuka', () => { const r = DH.unpackResult(m0.DH.resultLink(R1).split('#h=')[1]); pas(r.answers, R1.answers); });
uji('tautan muat di kode QR', () => { const n = DH.shareLink(R1).length; if (n > 660) throw new Error(n); return n + ' huruf'; });
uji('tidak ada yang terkirim selama menghitung', () => { pas(m.sent.length, 0); });
uji('baris untuk spreadsheet masih berbentuk sama dengan v154', () => {
  const baris = x => { x.sent.length = 0; x.DH.sendToSheet(R1, x.DH.compute(R1)); return JSON.parse(x.sent[0][1].body); };
  const a = baris(m), b = baris(m0); pas(Object.keys(a), Object.keys(b)); pas([a.major, a.field, a.badge, a.learning, a.answers.length, a.answers.map(x => x[0])], [b.major, b.field, b.badge, b.learning, b.answers.length, b.answers.map(x => x[0])]);
  /* v155 rewrote the wording of the options, so only the ids and the shape of each row must match v154 */
  pas(a.answers.map(x => x.map(y => typeof y)), b.answers.map(x => x.map(y => typeof y)));
});
uji('alamat pengiriman hanya yang terdaftar di config.js', () => { const js = fs.readdirSync(path.join(ROOT, 'assets/app')).filter(f => f.endsWith('.js') && f !== 'config.js'); js.forEach(f => { const t = fs.readFileSync(path.join(ROOT, 'assets/app', f), 'utf8'); const u = t.match(/(fetch|sendBeacon)\(\s*['"`]https?:/); if (u) throw new Error(f + ' ' + u[0]); }); });
const SW = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), ambilDaftar = n => JSON.parse(SW.match(new RegExp('const ' + n + ' = ([\\[{][\\s\\S]*?[\\]}]);'))[1]);
uji('kunjungan pertama hanya menyimpan inti yang kecil, tanpa gambar soal', () => { const I = ambilDaftar('ISI'), P = ambilDaftar('INTI'); const kb = P.reduce((n, p) => n + +I[p].split(' ')[1], 0); if (kb > 500 || P.some(p => /art\/q\//.test(p))) throw new Error(kb + ' KB'); });
uji('paket tes memuat bank soal, mesin, dan halaman hasil', () => { const T = ambilDaftar('TES'); for (const p of ['tes.html', 'hasil.html', 'assets/data/questions-v2.js', 'assets/data/engine.js', 'assets/app/report.js']) if (!T.includes(p)) throw new Error(p); });
uji('sidik berkas di sw.js cocok dengan berkasnya', () => { const I = ambilDaftar('ISI'), h = f => require('crypto').createHash('sha1').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8); for (const p in I) if (h(p) !== I[p].split(' ')[0]) throw new Error(p); });
uji('setiap gambar soal punya versi ringan dan versi HP', () => { for (const f of fs.readdirSync(path.join(ROOT, 'assets/art/q')).filter(f => f.endsWith('.jpg'))) for (const x of ['.avif', '-hp.avif']) if (!fs.existsSync(path.join(ROOT, 'assets/art/q', f.replace('.jpg', x)))) throw new Error(f + x); });
uji('dokumen audit tidak ikut diunduh ke perangkat siswa', () => { const t = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'); const h = t.match(/["'](?:\.?\/)?(docs|_dev|research_notes|reports|presentasi)\/[^"']*/); if (h) throw new Error(h[0]); });

fs.rmSync(lama, { recursive: true, force: true });
console.log(`\n${ok} lulus, ${gagal.length} gagal`); process.exit(gagal.length ? 1 : 0);
