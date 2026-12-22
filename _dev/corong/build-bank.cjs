/* Builds assets/data/questions-v2.js from the bank v2 files in _dev/corong/bank/.
   node _dev/corong/build-bank.cjs <lucide-static icons folder>
   Output: window.DH_QS2 (site format), the v2 chapters, the funnel tables (DH_FUNNEL), the engine
   chapter (DH_FUNNEL_CHAPTER, registered with DHE.setFunnelBank) and the icons the new cards use. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const ICONS = process.argv[2];
if (!ICONS || !fs.existsSync(ICONS)) { console.error('usage: node build-bank.cjs <lucide-static/icons>'); process.exit(1); }
const B = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'bank', f + '.json'), 'utf8'));
const RUMPUN = ['S', 'T', 'K', 'P', 'E', 'H', 'D', 'A'];
const router = B('router'), v1map = B('router_v1map');
const byR = Object.fromEntries(RUMPUN.map(r => [r, B(r)]));
/* the 43 questions that bring every run to 30 (tulis.cjs). Kept at the end: a result link stores a question's number, so the first 124 must not move */
const extra = B('tambahan'), PEN = JSON.parse(fs.readFileSync(path.join(__dirname, 'penentu.json'), 'utf8'));

/* the tree: which bidang every catalog major lives in (taksonomi note, section "Tree") */
/* _dev/corong/pohon.json holds it; it is rebuilt from the research note when that note is present */
const POHON = path.join(__dirname, 'pohon.json'), NOTE = path.join(ROOT, 'research_notes/Bank soal corong rumpun jurusan/taksonomi_rumpun.md');
let majorBidang = {}, bidangName = {};
if (fs.existsSync(NOTE)) {
  const tax = fs.readFileSync(NOTE, 'utf8');
  const tree = tax.slice(tax.indexOf('### Tree'), tax.indexOf('### Cited Findings (support'));
  for (const line of tree.split('\n')) {
    const m = line.match(/^- \*\*([STKPEHDA][1-5]) ([^*]+)\*\*:(.*)$/); if (!m) continue;
    bidangName[m[1]] = m[2].trim();
    for (const id of [...m[3].split('[')[0].matchAll(/`([a-z0-9_]+)`/g)].map(x => x[1])) majorBidang[id] = m[1];
  }
  fs.writeFileSync(POHON, JSON.stringify({ bidangName, majorBidang }, null, 1));
} else ({ bidangName, majorBidang } = JSON.parse(fs.readFileSync(POHON, 'utf8')));
const cat = fs.readFileSync(path.join(ROOT, '_dev/app-source/src/data/indonesianMajorsCatalog.ts'), 'utf8');
const catIds = [...cat.matchAll(/^    "id": "([a-z0-9_]+)"/gm)].map(m => m[1]);
const missing = catIds.filter(id => !majorBidang[id]);
if (missing.length) { console.error('majors without a bidang:', missing); process.exit(1); }

const RNAME = { S: 'Sains & Matematika|Science & Mathematics', T: 'Teknik & Teknologi|Engineering & Technology', K: 'Kesehatan|Health', P: 'Pertanian, Pangan & Hayati|Agriculture, Food & Life', E: 'Ekonomi & Bisnis|Economics & Business', H: 'Sosial, Hukum & Humaniora|Social Sciences, Law & Humanities', D: 'Pendidikan & Keguruan|Education & Teaching', A: 'Seni, Desain & Kreatif|Arts, Design & Creative' };
const BNAME_EN = { S1: 'Mathematics, Statistics & Data', S2: 'Physics, Chemistry & Space', S3: 'Biology & Biotechnology', S4: 'Earth, Sea, Weather & Geography', T1: 'Computing & Informatics', T2: 'Civil, Architecture, Environment & Planning', T3: 'Mechanical, Electrical & Industrial', T4: 'Process, Materials, Energy & Mining', K1: 'Medicine (human, dental, veterinary)', K2: 'Nursing, Therapy & Movement', K3: 'Medicines & Nutrition', K4: 'Public Health & Health Management', P1: 'Crops & Forests', P2: 'Livestock & Fisheries', P3: 'Food & Agricultural Technology', P4: 'Agribusiness & Rural Economy', E1: 'Economics', E2: 'Management, Business, Marketing & Administration', E3: 'Accounting, Tax, Finance & Insurance', E4: 'Tourism & Hospitality', H1: 'Politics, Government & International Relations', H2: 'Law', H3: 'Society & Human Behaviour', H4: 'Communication, Media & Information', H5: 'Language, History, Culture & Religion', D1: 'Early Childhood & Primary Teaching', D2: 'Science, Maths & Computing Teaching', D3: 'Language, Social Studies, Civics & Religion Teaching', D4: 'Arts, Sport & Vocational Teaching', D5: 'Education Studies & Learning Services', A1: 'Fine Art, Craft & Curating', A2: 'Performing Arts', A3: 'Design', A4: 'Film, Animation, Broadcast & Advertising', A5: 'Fashion, Make-up & Culinary Arts' };

/* chapters: 7 = the funnel's middle circle, 8 = the small circle (router questions keep chapter 1) */
const chapters = [
  { n: 7, title: { id: 'RUMPUN MANA YANG PALING MEMANGGILMU?', en: 'WHICH FIELD CALLS YOU MOST?' }, sub: { id: 'Menjelajah Rumpun', en: 'Exploring a field' }, desc: { id: 'Soal di bagian ini mengikuti rumpun yang kamu pilih, untuk melihat bidang mana di dalamnya yang paling cocok.', en: 'These questions follow the field you chose, to see which area inside it suits you best.' } },
  { n: 8, title: { id: 'JURUSAN MANA YANG PALING PAS?', en: 'WHICH MAJOR FITS BEST?' }, sub: { id: 'Mengerucut ke Jurusan', en: 'Narrowing to a major' }, desc: { id: 'Soal terakhir membandingkan jurusan-jurusan di bidang teratasmu.', en: 'The last questions compare the majors in your top areas.' } }
];

const all = [...router, ...RUMPUN.flatMap(r => byR[r]), ...extra];
const ids = new Set(); all.forEach(q => { if (ids.has(q.id)) { console.error('duplicate id', q.id); process.exit(1); } ids.add(q.id); });
const artDir = path.join(ROOT, 'assets/art/q');
const FALLBACK_ART = { router: 'q01', S: 'q28', T: 'q24', K: 'q08', P: 'q21', E: 'q05', H: 'q27', D: 'q17', A: 'q23' };
const site = [], to = {}, opticon = {}, icons = new Set(), engineQs = [];
all.forEach((q, i) => {
  const ch = q.stage === 'router' ? 1 : q.stage === 'mid' ? 7 : 8;
  const art = fs.existsSync(path.join(artDir, q.id + '.jpg')) ? q.id : FALLBACK_ART[q.rumpun || 'router'];
  site.push({ id: q.id, n: 100 + i, ch, stage: q.stage, rumpun: q.rumpun || null, bidang: q.bidang || null, art, q: q.q,
    opts: q.opts.map(o => ({ k: o.k, t: o.t, full: o.full, d: { mean: o.mean, ex: o.ex, note: o.note, calm: o.calm } })) });
  to[q.id] = q.opts.map(o => o.to);
  opticon[q.id] = q.opts.map(o => o.icon); q.opts.forEach(o => icons.add(o.icon));
  engineQs.push({ id: q.id, title: q.q.id, contextPrompt: q.q.id,
    options: q.opts.map((o, j) => ({ id: `${q.id}_opt${j}`, label: o.full.id, label_en: o.full.en, weights: o.w, tags: [] })) });
});
['microscope', 'cog', 'stethoscope', 'sprout', 'chart-line', 'scale', 'graduation-cap', 'palette'].forEach(n => icons.add(n)); /* the C00 cards (corong.js) */
/* the tie-breaker (P00, corong.js): one card per major; its meaning and example come from that major's own cards, the third question first */
const pen = {}, small = all.filter(q => q.stage === 'small').sort((a, b) => b.id.slice(-1) - a.id.slice(-1));
for (const m of Object.keys(majorBidang)) {
  if (!PEN[m]) { console.error('no tie-breaker card for', m); process.exit(1); }
  const own = small.flatMap(q => q.opts).filter(o => (o.to.majors || {})[m]).sort((a, b) => b.to.majors[m] - a.to.majors[m])[0];
  if (!own) { console.error('no question card for', m); process.exit(1); }
  pen[m] = { t: PEN[m].t, full: PEN[m].full, icon: PEN[m].icon, mean: own.mean, ex: own.ex }; icons.add(PEN[m].icon);
}
const svg = {};
for (const n of icons) { const f = path.join(ICONS, n + '.svg'); if (!fs.existsSync(f)) { console.error('missing icon', n); process.exit(1); }
  svg[n] = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '').trim(); }

const funnel = { pen, v1map, to, majorBidang, rumpun: RUMPUN,
  rname: Object.fromEntries(RUMPUN.map(r => { const [id, en] = RNAME[r].split('|'); return [r, { id, en }]; })),
  bname: Object.fromEntries(Object.keys(bidangName).map(b => [b, { id: bidangName[b], en: BNAME_EN[b] || bidangName[b] }])) };
/* careers: many majors meet in one job (_dev/corong/karier.json); majors named from the catalog */
const KAR = JSON.parse(fs.readFileSync(path.join(__dirname, "karier.json"), "utf8"));
const catTxt = fs.readFileSync(path.join(ROOT, "_dev/app-source/src/data/indonesianMajorsCatalog.ts"), "utf8");
const mname = {}; for (const m of catTxt.matchAll(/^    "id": "([a-z0-9_]+)",\n    "name": "([^"]+)",\n    "name_en": "([^"]+)"/gm)) mname[m[1]] = [m[2], m[3]];
const kar = { byB: {}, c: {} }; Object.entries(KAR).forEach(([b, a]) => { kar.byB[b] = a.map(c => c.id); a.forEach(c => { kar.c[c.id] = c; }); });
const out = `/* Dermaga Harapan: bank soal v2 (corong rumpun → bidang → jurusan), ${all.length} soal, ${all.length * 8} pilihan.
   Generated by _dev/corong/build-bank.cjs from _dev/corong/bank/*.json. Icons from Lucide (lucide.dev), ISC licence. */
window.DH_QS2=${JSON.stringify(site)};
window.DH_CHAPTERS2=${JSON.stringify(chapters)};
window.DH_FUNNEL=${JSON.stringify(funnel)};
window.DH_FUNNEL_CHAPTER=${JSON.stringify({ id: 7, title: 'Corong Rumpun', questions: engineQs })};
window.DH_KARIER=${JSON.stringify(kar)};
window.DH_MNAME=${JSON.stringify(mname)};
window.DH_OPT_ICON2=${JSON.stringify(opticon)};
window.DH_ICON_SVG2=${JSON.stringify(svg)};
`;
fs.writeFileSync(path.join(ROOT, 'assets/data/questions-v2.js'), out);
console.log(`questions-v2.js: ${all.length} soal, ${icons.size} ikon, ${Object.keys(majorBidang).length} jurusan, ${(out.length / 1024).toFixed(0)} KB`);
