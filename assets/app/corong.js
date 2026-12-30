/* Dermaga Harapan: bank soal v2, the funnel (rumpun → bidang → jurusan). Loaded after core.js and the
   engine on the test and results pages, only when assets/data/questions-v2.js is on the page.
   A run or a result carries bank: 'v2'; everything without it keeps the v1 path untouched.

   The path of one student (30 answers, the same for everyone):
   1. Lingkaran besar: 12 questions for everyone (q01-q05, q10 from v1, B01-B06 with one card per rumpun).
   2. C00: "Kegiatan seperti apa yang paling ingin kamu perbanyak?" The 8 rumpun as activity cards, without their names, the strongest first.
   3. Lingkaran tengah: 7 questions of the chosen rumpun, or 4 + 3 when a second rumpun is close.
   4. Lingkaran kecil: 3 questions for each of the top 3 bidang, taken in turns.
   5. P00, the tie-breaker: one card for each of the 8 leading majors.
   Results saved before v121 have 22-26 answers and are still read as they were.
   Score per major (0-100): 25% rumpun, 35% bidang, 40% the major's own picks; the engine blends it
   60/40 with the competency profile (scoringEngine.ts, FunnelInput). */
(() => {
  if (!window.DH || !window.DH_QS2 || !window.DH_FUNNEL) return;
  const F = window.DH_FUNNEL, QS2 = window.DH_QS2, R8 = F.rumpun, KEYS = 'ABCDEFGH';
  const byId = Object.fromEntries(QS2.map(q => [q.id, q]));
  const STAGE1 = ['q01', 'B01', 'q02', 'B02', 'q03', 'B03', 'q04', 'B04', 'q05', 'B05', 'q10', 'B06'];
  const L = (id, en) => DH.L(id, en);
  Object.assign(window.DH_OPT_ICON = window.DH_OPT_ICON || {}, window.DH_OPT_ICON2 || {});
  Object.assign(window.DH_ICON_SVG = window.DH_ICON_SVG || {}, window.DH_ICON_SVG2 || {});
  if (window.DHE && DHE.setFunnelBank) DHE.setFunnelBank(window.DH_FUNNEL_CHAPTER);
  (window.DH_CHAPTERS || []).push(...(window.DH_CHAPTERS2 || []));
  DH.CH_SHORT[7] = { id: 'Menjelajah Rumpun', en: 'Exploring a field' };
  DH.CH_SHORT[8] = { id: 'Mengerucut ke Jurusan', en: 'Narrowing to a major' };

  /* which bank: ?bank=v2 or ?bank=v1 on the test page, else DH_CONFIG.bank (default v1) */
  DH.bankWanted = () => { const p = new URLSearchParams(location.search).get('bank'); return p === 'v2' || p === 'v1' ? p : (window.DH_CONFIG && DH_CONFIG.bank) || 'v1'; };
  const isV2 = o => !!o && o.bank === 'v2';
  const liveV2 = () => isV2(DH.run());

  /* ---------- stage 1: rumpun shares ---------- */
  const optIdx = k => KEYS.indexOf(k);
  const V1MAX = {}; R8.forEach(r => { V1MAX[r] = 0; });
  ['q01', 'q02', 'q03', 'q04', 'q05', 'q10'].forEach(q => R8.forEach(r => { let m = 0; for (let i = 0; i < 8; i++) m = Math.max(m, (F.v1map[`${q}_opt${i}`] || {})[r] || 0); V1MAX[r] += m; }));
  function rumpunShares(answers) {
    const b = {}, v = {}; R8.forEach(r => { b[r] = 0; v[r] = 0; });
    STAGE1.forEach(id => {
      const k = answers[id]; if (!k) return;
      if (id[0] === 'B') Object.entries((F.to[id][optIdx(k)] || {}).rumpun || {}).forEach(([r, w]) => { b[r] += w; });
      else Object.entries(F.v1map[`${id}_opt${optIdx(k)}`] || {}).forEach(([r, w]) => { v[r] += w; });
    });
    /* each B question gives a rumpun at most 3; the v1 questions count as up to one more B question, scaled per rumpun */
    const s = {}; R8.forEach(r => { s[r] = (b[r] + (V1MAX[r] ? v[r] / V1MAX[r] * 3 : 0)) / 21; });
    return s;
  }
  const ranked = s => [...R8].sort((a, c) => s[c] - s[a]);

  /* ---------- C00: the confirmation, built from the stage-1 answers ---------- */
  const RDESC = {
    S: ['Mencari tahu kenapa alam bekerja seperti itu: angka, zat, makhluk hidup, bumi, dan langit.', 'Finding out why nature works the way it does: numbers, matter, living things, the earth and the sky.', 'Kamu menghitung curah hujan sebulan lalu menebak kapan banjir datang.', 'You count a month of rainfall and guess when the next flood will come.'],
    T: ['Merancang atau memperbaiki sesuatu yang dipakai orang, seperti alat, bangunan, atau program.', 'Designing or fixing things people use, such as tools, buildings or programs.', 'Kamu membongkar kipas yang mati lalu merakitnya sampai berputar lagi.', 'You take apart a broken fan and put it back until it spins again.'],
    K: ['Membantu orang tetap sehat, misalnya menemani yang sakit atau menyiapkan makanan bergizi.', 'Helping people stay healthy, for example keeping a sick person company or preparing nutritious food.', 'Kamu memanggil guru dan menemani teman yang pusing saat upacara.', 'You call a teacher and stay with a friend who feels dizzy at the flag ceremony.'],
    P: ['Mengurus tanaman, hewan, ikan, dan makanan dari ladang sampai ke meja.', 'Looking after plants, animals, fish and food from the field to the table.', 'Kamu senang merawat tanaman cabai di pot sampai berbuah.', 'You enjoy tending a chilli plant in a pot until it bears fruit.'],
    E: ['Mengatur uang atau jualan supaya usahanya berjalan lancar.', 'Handling money or sales so a business runs smoothly.', 'Kamu ikut menghitung untung stan bazar kelas.', 'You help count the class bazaar stall\'s profit.'],
    H: ['Memahami orang di sekitarmu, misalnya lewat berita, sejarah, atau kebiasaan mereka.', 'Understanding the people around you, for example through news, history or their habits.', 'Kamu penasaran mengapa satu kabar bisa membuat grup kelas ribut.', 'You wonder why one piece of news can set the class group chat alight.'],
    D: ['Membantu orang lain belajar dan tumbuh: anak-anak, teman sebaya, sampai warga dewasa.', 'Helping others learn and grow: children, classmates and grown-ups too.', 'Kamu menjelaskan PR adikmu sampai ia paham.', 'You explain your sibling\'s homework until they understand it.'],
    A: ['Membuat karya yang bisa dinikmati orang, seperti gambar, musik, atau pakaian.', 'Making works people can enjoy, such as pictures, music or clothes.', 'Kamu ikut mendesain poster atau menata panggung pentas seni.', 'You help design the poster or set up the stage for the school show.']
  };
  const RACT = { S: ['Menyelidiki cara kerja alam', 'Finding out how nature works'], T: ['Merancang dan membuat alat', 'Designing and making things'], K: ['Merawat orang supaya sehat', 'Helping people stay healthy'],
    P: ['Mengurus tanaman dan hewan', 'Looking after plants and animals'], E: ['Mengatur uang dan jualan', 'Handling money and sales'], H: ['Memahami orang dan masyarakat', 'Understanding people and society'],
    D: ['Membantu orang lain belajar', 'Helping others learn'], A: ['Menciptakan karya', 'Creating works of art'] };
  const RICON = { S: 'microscope', T: 'cog', K: 'stethoscope', P: 'sprout', E: 'chart-line', H: 'scale', D: 'graduation-cap', A: 'palette' };
  function confirmOrder(answers) { return ranked(rumpunShares(answers)); }
  function confirmQ(answers) {
    const ord = confirmOrder(answers);
    window.DH_OPT_ICON.C00 = ord.map(r => RICON[r]);
    return { id: 'C00', n: 99, ch: 1, stage: 'confirm', art: 'q01',
      q: { id: 'Bayangkan bulan depan kamu punya lebih banyak waktu luang. Kegiatan seperti apa yang paling ingin kamu perbanyak?', en: 'Imagine you have more free time next month. What kind of activity would you most like to do more of?' },
      opts: ord.map((r, i) => { const d = RDESC[r]; return { k: KEYS[i], rumpun: r,
        t: { id: RACT[r][0], en: RACT[r][1] },
        full: { id: d[0], en: d[1] },
        d: { mean: { id: 'Kegiatan seperti ini yang ingin lebih sering kamu lakukan.', en: 'This is the kind of thing you would like to do more often.' }, ex: { id: d[2], en: d[3] },
          note: { id: 'Tidak harus yang sudah kamu kuasai. Pilih yang paling membuatmu ingin mencoba.', en: 'It need not be something you are good at yet. Pick the one you most want to try.' },
          calm: { id: 'Pilihan ini hanya menentukan soal berikutnya, bukan jurusan akhirmu.', en: 'This choice only decides the next questions, not your final major.' } } }; }) };
  }
  function chosenRumpun(answers) {
    if (!answers.C00) return null;
    const ord = confirmOrder(answers), s = rumpunShares(answers), p = ord[optIdx(answers.C00)];
    /* a second rumpun joins when it is close: the strongest other one, at least 80% of the chosen one's share */
    const other = ord.find(r => r !== p), sec = other && s[other] >= Math.max(s[p], 0.05) * 0.8 ? other : null;
    return { p, s: sec };
  }

  /* ---------- stages 2 and 3 ---------- */
  const midList = ch => ch.s ? [1, 2, 3, 4].map(i => `M-${ch.p}-${i}`).concat([1, 2, 3].map(i => `M-${ch.s}-${i}`)) : [1, 2, 3, 4, 5, 6, 7].map(i => `M-${ch.p}-${i}`);
  function bidangScores(order, answers) {
    const b = {}, side = {};
    order.forEach(id => {
      const k = answers[id]; const q = byId[id]; if (!k || !q || (q.stage !== 'mid' && q.stage !== 'small')) return;
      const t = F.to[id][optIdx(k)] || {};
      Object.entries(t.bidang || {}).forEach(([x, w]) => { b[x] = (b[x] || 0) + w; });
      Object.entries(t.rumpun || {}).forEach(([x, w]) => { side[x] = (side[x] || 0) + w; });
      Object.keys(t.majors || {}).forEach(m => { const x = F.majorBidang[m]; if (x && q.stage === 'mid') b[x] = (b[x] || 0) + 1; });
    });
    return { b, side };
  }
  function smallList(order, answers, ch) {
    /* the top 3 bidang, from the middle questions only, so the list cannot change while the small circle is being answered */
    const { b } = bidangScores(order.filter(id => id[0] === 'M'), answers);
    const all = Object.keys(F.bname), pick = all.filter(x => b[x] && (x[0] === ch.p || x[0] === ch.s)).sort((x, y) => b[y] - b[x]).slice(0, 3);
    for (const x of all) if (pick.length < 3 && x[0] === ch.p && !pick.includes(x)) pick.push(x);
    /* seven bidang have a second set of questions (4-6) with the majors added in v122; a run that began with the first set keeps it */
    const from = x => F.later && Object.values(F.later).includes(x) && !order.some(id => /^J-/.test(id) && id.slice(2, 4) === x && +id.slice(5) <= 3) ? 3 : 0;
    return [1, 2, 3].flatMap(i => pick.map(x => `J-${x}-${i + from(x)}`));
  }

  /* ---------- P00: the tie-breaker, one card for each of the 8 majors that lead so far ---------- */
  function finalMajors(order, answers) {
    const m = DH.funnelInput(order.filter(id => id !== 'P00'), answers).majors;
    const top = Object.keys(m).sort((x, y) => m[y] - m[x] || (x < y ? -1 : 1)).slice(0, 8);
    /* shown in an order that says nothing about the score, but is always the same for the same answers */
    const seed = order.filter(id => id !== 'P00').map(id => answers[id] || '').join('');
    const h = x => { let v = 2166136261; for (const c of seed + x) v = Math.imul(v ^ c.charCodeAt(0), 16777619); return v >>> 0; };
    return top.sort((x, y) => h(x) - h(y));
  }
  function finalQ(R) {
    const ms = finalMajors(R.order || [], R.answers || {});
    window.DH_OPT_ICON.P00 = ms.map(m => F.pen[m].icon);
    return { id: 'P00', n: 98, ch: 8, stage: 'final', art: 'P00',
      q: { id: 'Bayangkan kamu boleh menekuni satu kegiatan selama setahun penuh. Dari semuanya, mana yang paling ingin kamu pilih?', en: 'Imagine you may spend a whole year on one activity. Of all these, which would you most like to choose?' },
      opts: ms.map((m, i) => { const c = F.pen[m]; return { k: KEYS[i], major: m, t: c.t, full: c.full, d: { mean: c.mean, ex: c.ex,
        note: { id: 'Delapan kartu ini disusun dari jawabanmu sendiri, dengan urutan acak.', en: 'These eight cards come from your own answers, in no particular order.' },
        calm: { id: 'Pilihan ini membantu saat beberapa jurusan sama kuat; jawabanmu yang lain tetap dihitung.', en: 'This choice helps when several majors are equally strong; your other answers still count.' } } }; }) };
  }

  /* the planned list of question ids for an answer set (what is known so far) */
  function plan(order, answers) {
    const list = [...STAGE1];
    if (!STAGE1.every(id => answers[id])) return list;
    list.push('C00'); const ch = chosenRumpun(answers); if (!ch) return list;
    const mid = midList(ch); list.push(...mid);
    if (!mid.every(id => answers[id])) return list;
    const small = smallList(order, answers, ch); list.push(...small);
    if (small.every(id => answers[id])) list.push('P00');
    return list;
  }

  /* ---------- the funnel score handed to the engine ---------- */
  DH.funnelInput = (order, answers) => {
    const ch = chosenRumpun(answers); const sh = rumpunShares(answers);
    const { b, side } = bidangScores(order, answers);
    const R = {}; R8.forEach(r => { R[r] = sh[r] + (ch && r === ch.p ? 0.5 : 0) + (ch && r === ch.s ? 0.25 : 0) + (side[r] || 0) * 0.05; });
    const M = {};
    order.forEach(id => { const q = byId[id], k = answers[id]; if (!q || q.stage !== 'small' || !k) return;
      const t = F.to[id][optIdx(k)] || {}; Object.entries(t.majors || {}).forEach(([m, w]) => { M[m] = (M[m] || 0) + w; }); });
    if (answers.P00 && order.includes('P00')) { const m = finalMajors(order, answers)[optIdx(answers.P00)]; if (m) M[m] = (M[m] || 0) + 3; }
    const mx = o => Math.max(1e-9, ...Object.values(o), 0);
    const rM = mx(R), bM = mx(b), mM = mx(M);
    /* a major added in v122 competes only when its bidang was asked with the second set, so earlier results never move */
    const asked = x => order.some(id => id[0] === 'J' && id.slice(2, 4) === x && +id.slice(5) > 3 && answers[id]);
    const majors = {}, later = {};
    Object.entries(F.majorBidang).forEach(([m, x]) => { (F.later && F.later[m] && !asked(x) ? later : majors)[m] = 100 * (0.25 * (R[x[0]] || 0) / rM + 0.35 * (b[x] || 0) / bM + 0.40 * (M[m] || 0) / mM); });
    const rank = ranked(R);
    return { majors, later, bidang: F.majorBidang, rumpun2: ch ? (ch.s || rank.find(r => r !== ch.p)) : rank[1], chosen: ch, shares: sh, bidangScores: b };
  };

  /* ---------- careers (v2): a job where several of the student's best majors meet ---------- */
  /* score = mean of the three best funnel scores among the majors that lead there, plus a lift for the recommended majors */
  function careersV2(fi, cp) {
    const K = window.DH_KARIER, E = window.DHE; if (!K || !E) return [];
    const cat = {}; E.INDONESIAN_MAJORS_CATALOG.forEach(m => { cat[m.id] = m; });
    const comp = E.COMPETENCIES || {}; const cname = k => { const c = comp[k] || {}; return [c.name || k, c.name_en || c.name || k]; };
    const recs = [cp.primaryFit, cp.alternativePathway, cp.exploratoryPathway].map(x => x && x.majorId).filter(Boolean);
    const homeB = {}; Object.entries(K.byB).forEach(([b, ids]) => ids.forEach(id => { (homeB[id] = homeB[id] || []).push(b); }));
    const S = id => fi.majors[id] || 0;
    const has = m => cat[m] && m in fi.majors;
    const scored = Object.values(K.c).filter(c => !c.addedLater || c.majors.some(m => F.later[m] && has(m))).map(c => {
      const ms = c.majors.filter(has).sort((a, b) => S(b) - S(a));
      const top = ms.slice(0, 3).map(S); const base = top.reduce((a, v) => a + v, 0) / Math.max(1, top.length);
      const lift = recs.reduce((a, m, i) => a + (ms.includes(m) ? [12, 7, 5][i] : 0), 0);
      return { c, ms, s: base + lift };
    }).sort((a, b) => b.s - a.s);
    /* five careers, no two sharing the same three leading majors */
    const pick = []; const sig = new Set();
    for (const x of scored) { const k = x.ms.slice(0, 3).join(); if (sig.has(k)) continue; sig.add(k); pick.push(x); if (pick.length === 5) break; }
    const top = pick[0] ? pick[0].s : 1;
    return pick.map(({ c, ms, s }, i) => {
      const near = ms.filter(m => S(m) >= 0.5 * S(ms[0]) || recs.includes(m)).slice(0, 4); const nm = m => [cat[m].name, cat[m].name_en || cat[m].name];
      const freq = {}; ms.forEach(m => (cat[m].primaryCompetencies || []).forEach(k => { freq[k] = (freq[k] || 0) + 1; }));
      const comps = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k]) => cname(k));
      const b0 = (homeB[c.id] || [])[0]; const bn = F.bname[b0] || { id: '', en: '' };
      const lic = c.door === 'licensed';
      return {
        id: c.id, icon: ({ S: '🔬', T: '⚙️', K: '🩺', P: '🌱', E: '📈', H: '⚖️', D: '🎓', A: '🎨' })[(b0 || 'S')[0]], title: c.title.id, title_en: c.title.en, cluster: bn.id, cluster_en: bn.en,
        headline: c.what.id, headline_en: c.what.en,
        exploratoryReason: `${near.length} jurusan yang cocok denganmu bertemu di pekerjaan ini: ${near.map(m => nm(m)[0]).join(', ')}.${lic ? ' Pekerjaan ini butuh pendidikan profesi atau sertifikasi setelah kuliah.' : ' Pintunya terbuka dari banyak jurusan.'}`,
        exploratoryReason_en: `${near.length} majors that suit you meet in this work: ${near.map(m => nm(m)[1]).join(', ')}.${lic ? ' It needs a professional programme or licence after university.' : ' Its door is open from many majors.'}`,
        coreCompetencies: comps.map(x => x[0]), coreCompetencies_en: comps.map(x => x[1]),
        workStyleAndEnvironment: `Tempatnya: ${c.where.id}.`, workStyleAndEnvironment_en: `Where: ${c.where.en}.`,
        alternativePathways: c.outlook.id || '', alternativePathways_en: c.outlook.en || '',
        matchScore: Math.max(40, Math.min(97, Math.round(97 * s / top - i * 2))),
        supportingMajors: ms.slice(0, 6).map(m => { const x = cat[m]; const rec = recs.includes(m);
          return { majorName: x.name, majorName_en: x.name_en, category: x.category,
            relevanceTier: rec ? 'direct' : S(m) >= 0.5 * S(ms[0]) ? 'related' : 'interdisciplinary',
            relevanceReason: rec ? `Termasuk rekomendasi jurusanmu, dan lulusannya bisa bekerja sebagai ${c.title.id.toLowerCase()}.` : `Lulusan ${x.name} juga bisa bekerja sebagai ${c.title.id.toLowerCase()}, dengan bekal yang berbeda.`,
            relevanceReason_en: rec ? `One of your recommended majors; its graduates can work as ${c.title.en.toLowerCase()}.` : `${x.name_en} graduates can also work as ${c.title.en.toLowerCase()}, bringing a different toolkit.`,
            uniqueFocus: x.whyUnique || '', uniqueFocus_en: x.whyUnique_en || x.whyUnique || '',
            keyStrengths: x.keyCompetenciesDeveloped || [], keyStrengths_en: x.keyCompetenciesDeveloped_en || x.keyCompetenciesDeveloped || [],
            typicalActivities: [x.whatIsStudied].filter(Boolean), typicalActivities_en: [x.whatIsStudied_en || x.whatIsStudied].filter(Boolean),
            additionalCompetenciesNeeded: [], additionalCompetenciesNeeded_en: [] }; }) };
    });
  }

  /* ---------- core.js overrides (each falls back to v1) ---------- */
  const q1 = DH.q; DH.q = id => id === 'P00' ? finalQ(DH.run() || DH._r2 || DH.result() || {}) : id === 'C00' ? confirmQ(((DH.run() || DH._r2 || DH.result() || {}).answers) || {}) : byId[id] || q1(id);
  DH.art = id => { const q = DH.q(id); return `assets/art/q/${(q && q.art) || id}.jpg`; };
  const next1 = DH.nextQuestion; DH.nextQuestion = (order, answers) => {
    if (!liveV2()) return next1(order, answers);
    return plan(order, answers).find(id => !order.includes(id)) || null;
  };
  /* ---------- changing an answer from the review page ----------
     The cards of C00 and P00 are built from the other answers, so a choice there is kept by what it says
     (the rumpun, the major) and turned back into the right letter afterwards. */
  DH.heldOf = r => ({ C00: r.answers.C00 ? confirmOrder(r.answers)[optIdx(r.answers.C00)] : null,
    P00: r.answers.P00 && r.order.includes('P00') ? finalMajors(r.order, r.answers)[optIdx(r.answers.P00)] : null });
  /* the route rebuilt from the answers there are: it stops at the first question that has none.
     missing = how many new questions follow at most (0: the route is complete). */
  DH.settle = (answers0, held) => {
    const answers = { ...answers0 }, order = []; delete answers.P00;
    if (held.C00 && STAGE1.every(id => answers[id])) answers.C00 = KEYS[confirmOrder(answers).indexOf(held.C00)];
    for (;;) {
      if (order.length >= 30) return { order, answers, missing: 0 };
      const nx = plan(order, answers).find(id => !order.includes(id)); order.push(nx);
      if (nx === 'P00' && held.P00) { const i = finalMajors(order, answers).indexOf(held.P00); if (i >= 0) answers.P00 = KEYS[i]; }
      if (!answers[nx]) break;
    }
    const list = plan(order, answers), left = list.filter(id => id !== 'P00' && !answers[id]).length;
    const mid = list.some(id => id[0] === 'M' && !answers[id]);
    return { order, answers, missing: order[order.length - 1] === 'P00' ? 1 : left + (mid ? 9 : 0) + 1 };
  };
  const enough1 = DH.enough; DH.enough = (order, answers) => liveV2() ? false : enough1(order, answers);
  let max1 = DH.MAX; Object.defineProperty(DH, 'MAX', { configurable: true, set: v => { max1 = v; },
    get: () => isV2(DH.run()) ? 30 : max1 }); /* 13 + 7 middle + 9 small + the tie-breaker */
  DH.isles = () => isV2(DH.run()) ? [13, 20, 30] : [10, 23, 30];
  const stage1 = DH.stageOf; DH.stageOf = pos => { if (!liveV2()) return stage1(pos); const [a, b] = DH.isles(); return pos <= a ? 1 : pos <= b ? 2 : 3; };
  const compute1 = DH.compute; DH.compute = R => {
    if (!isV2(R) && !(R.order || []).some(id => byId[id])) return compute1(R);
    DH._r2 = R;
    const prof = DH.profileOf(R.bio);
    const res = window.DHE.calculateAssessmentResult(prof, DH.responses(R.order, R.answers), DH.funnelInput(R.order, R.answers));
    res.badge = (window.DHE.getEarnedNavigationBadges(res) || [])[0] || null; const fi = res.funnel = DH.funnelInput(R.order, R.answers);
    /* each recommendation opens with the trail the student left in the funnel */
    const last = R.answers.P00 && R.order.includes('P00') ? finalMajors(R.order, R.answers)[optIdx(R.answers.P00)] : null;
    const picks = m => R.order.filter(id => byId[id] && byId[id].stage === 'small' && R.answers[id] && ((F.to[id][optIdx(R.answers[id])] || {}).majors || {})[m]).length + (last === m ? 1 : 0);
    const cp = res.curatedPathways;
    [cp.primaryFit, cp.alternativePathway, cp.exploratoryPathway].forEach(x => {
      const b = F.majorBidang[x.majorId]; if (!b) return; const r = b[0], n = picks(x.majorId), bn = F.bname[b], rn = F.rname[r];
      const rk = Object.entries(fi.bidangScores || {}).sort((a, z) => z[1] - a[1]).findIndex(e => e[0] === b);
      x.trail = { cards: n, field: bn.id, field_en: bn.en, often: rk >= 0 && rk < 3 };
      const chosen = fi.chosen && (fi.chosen.p === r || fi.chosen.s === r);
      const id = `${chosen ? `Kamu memilih menjelajah rumpun ${rn.id}` : `Rumpun ${rn.id} juga muncul di jawabanmu`}, dan bidang ${bn.id} ${x.trail.often ? 'termasuk tiga yang paling kuat di pilihanmu' : 'ikut muncul di pilihanmu'}${n ? `; di soal jurusan, ${n} kartumu mengarah ke ${x.majorName}` : ''}. `;
      const en = `${chosen ? `You chose to explore ${rn.en}` : `${rn.en} also showed up in your answers`}, and ${bn.en} ${x.trail.often ? 'was among the three strongest areas in your choices' : 'also came up in your choices'}${n ? `; in the major questions, ${n} of your cards pointed to ${x.majorName_en || x.majorName}` : ''}. `;
      x.matchReason = id + (x.matchReason || ''); x.matchReason_en = en + (x.matchReason_en || '');
    });
    const kc = careersV2(fi, cp); if (kc.length) res.careerPathways = kc;
    /* the engine's parent note was written for 30 questions; a funnel run has its own count */
    const nAns = R.order.filter(id => R.answers[id]).length, ps = res.parentSummary;
    if (ps) { if (ps.whoChildIs) ps.whoChildIs = ps.whoChildIs.replace('dari 30 pilihan', `dari ${nAns} pilihan`); if (ps.whoChildIs_en) ps.whoChildIs_en = ps.whoChildIs_en.replace("'s 30 responses", `'s ${nAns} responses`); }
    return res;
  };

  /* ---------- the result link: version 2, three digits per question ("103C"), C00 = 099, P00 = 098 ---------- */
  const pack1 = DH.packResult, unpack1 = DH.unpackResult;
  const num = id => id === 'C00' ? 99 : id === 'P00' ? 98 : byId[id] ? byId[id].n : +id.replace(/^q/, '');
  const idOf = n => n === 99 ? 'C00' : n === 98 ? 'P00' : n >= 100 ? (QS2.find(q => q.n === n) || {}).id : 'q' + String(n).padStart(2, '0');
  DH.packResult = r => {
    if (!isV2(r)) return pack1(r);
    const v1 = pack1(Object.assign({}, r, { order: [], answers: {} }));
    const ans = r.order.filter(id => r.answers[id]).map(id => String(num(id)).padStart(3, '0') + r.answers[id]).join('');
    const enc = s => { let b = ''; new TextEncoder().encode(s).forEach(c => { b += String.fromCharCode(c); }); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
    const dec = s => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0))); };
    const f = dec(v1).split('\x1f'); f[0] = '2'; f[8] = ans; return enc(f.join('\x1f'));
  };
  DH.unpackResult = s => {
    try {
      const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); const t = new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)));
      const f = t.split('\x1f'); if (f[0] !== '2') return unpack1(s);
      const order = [], answers = {};
      for (const m of (f[8] || '').matchAll(/(\d{3})([A-H])/g)) { const id = idOf(+m[1]); if (!id) continue; order.push(id); answers[id] = m[2]; }
      if (!order.length || !f[1]) return null;
      const r = { bio: { name: f[1], school: f[2], grade: f[3], level: f[4], dream: f[5], consent: true }, answers, order, at: parseInt(f[6], 36) || Date.now(), cert: f[7] || null, shared: true, bank: 'v2' };
      DH._r2 = r; return r;
    } catch (e) { return null; }
  };
})();
