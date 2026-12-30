/* Dermaga Harapan: results. The arrival cinematic (finale.js), the five-slide story (Kilas Cerita), the student's own
   summary, the full report in five cards, the downloads (infographic, certificate, PDF) and the
   accuracy rating. Every finding, label and recommendation here comes from the app's own engine
   (window.DHE: calculateAssessmentResult, the navigation badges, the majors catalogue, the target
   check); this file only lays them out. */
(function () {
  const { t, L, LS } = DH; const E = window.DHE; const X = DH.x;
  /* the engine's texts carry a little markdown emphasis (*why*): show it as emphasis */
  const tierName = k => ({ direct: L('Jalur langsung', 'Direct path'), related: L('Jalur terkait', 'Related path'), interdisciplinary: L('Lintas bidang', 'Cross-field') })[k] || k || '';
  const esc = v => DH.esc(v).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
  const root = document.querySelector('[data-app]');
  const url = new URL(location.href);
  const sampleId = url.searchParams.get('profil');
  let R, sample = null;
  if (sampleId) {
    sample = DH.sample(sampleId);
    if (!sample) { location.replace('index.html#contoh'); return; }
    R = { sampleId, bio: sample.bio, answers: sample.answers, order: sample.order, at: Date.now(), cert: null, sample: true };
  } else {
    const hm = /[#&]h=([\w-]+)/.exec(location.hash); const fromLink = hm && DH.unpackResult(hm[1]);
    const own = DH.result();
    const same = fromLink && own && (own.cert && own.cert === fromLink.cert || JSON.stringify(own.answers) === JSON.stringify(fromLink.answers));
    if (fromLink) R = same ? own : fromLink;
    else R = own;
    if (!R) { location.replace('index.html#mulai'); return; }
  }
  /* a shared link carries no name or school (DH.shareLink) */
  if (R.bio.name === '-') { R.anon = true; R.bio = { ...R.bio, name: L('Siswa', 'Student'), school: L('Dari tautan', 'From a link') }; }
  const P = DH.compute(R);
  /* straight from the test (tiba=1; peti=1 from older links): the arrival cinematic plays, then Kilas 1 */
  const arrive = !!(url.searchParams.get('tiba') || url.searchParams.get('peti'));
  let view = arrive || url.searchParams.get('kilas') ? 'story' : 'report';
  let slide = 0, card = 0, clScope = 'all', clPick = null, catCat = 'all', catSort = 'match', mode = LS.get('dh_mode', 'tab'), careerTab = 0, targetSrc = 'self', target = null, talkTo = 'parent', catFilter = 'all', badgePick = null;
  const subTab = [0, 0, 0];

  const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
  const icon = (n, cls = '') => { const p = (window.DH_ICON_SVG || {})[n]; return p ? `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>` : ''; };
  const name = R.bio.name;
  /* v89: the level the student filled in decides the order. SMP: SMA or SMK first (and the field inside it);
     SMA, SMK and gap year: the university major first. The engine's own phase stays for the electives note. */
  const enginePhase = (P.stageGuidance && P.stageGuidance.phase) || 'sma_final';
  const isSmp = ['7', '8', '9'].includes(String(R.bio.grade)) || R.bio.level === 'SMP';
  const phase = isSmp ? 'smp' : 'kuliah';
  const C = id => E.COMPETENCIES[id];
  const EV = id => E.EVERYDAY_COMPETENCY_TRANSLATIONS[id];
  /* an aspect that was never picked is shown as 1 to 5, not 0: rarely chosen does not mean unable. The higher the aspects
     closest to it, the nearer to 5. Only what is shown changes; the match with majors uses the engine's own scores. */
  const KIN = { analytical: ['quantitative', 'problem_solving'], quantitative: ['analytical', 'systems'], spatial: ['creative', 'systems'], systems: ['analytical', 'structured'], scientific: ['curiosity', 'analytical'], creative: ['curiosity', 'spatial'],
    social: ['collaboration', 'communication'], communication: ['social', 'leadership'], structured: ['systems', 'persistence'], reflective: ['social', 'curiosity'], initiative: ['leadership', 'persistence'], adaptability: ['collaboration', 'curiosity'],
    persistence: ['structured', 'initiative'], curiosity: ['scientific', 'reflective'], problem_solving: ['analytical', 'initiative'], leadership: ['initiative', 'collaboration'], collaboration: ['leadership', 'social'] };
  const raw = id => (P.scores[id] && P.scores[id].normalizedScore) || 0;
  const shown = s => Math.max(Math.round(s.normalizedScore), Math.min(5, 1 + Math.round(Math.max(0, ...(KIN[s.id] || []).map(raw)) / 20)));
  const top = Object.values(P.scores).filter(s => C(s.id)).sort((a, b) => shown(b) - shown(a) || b.normalizedScore - a.normalizedScore)
    .map(s => ({ id: s.id, v: shown(s), s, meta: C(s.id), ev: EV(s.id) }));
  const badge = P.badge;
  const dna = P.dna || [];
  const learn = P.learningPreference || {};
  const careers = P.careerPathways || [];
  const cp = P.curatedPathways || {};
  const tiers = [cp.primaryFit, cp.alternativePathway, cp.exploratoryPathway].filter(Boolean);
  const primary = tiers[0];
  const kampusLink = q => `kampus.html?q=${encodeURIComponent(q)}`;
  const n2 = n => String(n).padStart(2, '0');
  const mk = s => `<mark class="mk">${s}</mark>`;
  const langSwitch = () => `<div class="lang" role="group" aria-label="${L('Bahasa', 'Language')}"><button type="button" data-set-lang="id" aria-pressed="${DH.lang === 'id'}">ID</button><button type="button" data-set-lang="en" aria-pressed="${DH.lang === 'en'}">EN</button></div>`;

  /* the stage-aware fourth highlight, as the app's story names it */
  const alt = g => { try { const r = { ...R, bio: { ...R.bio, grade: g, level: g === '9' ? 'SMP' : 'SMA' } }; if (!r.sampleId) delete r.sampleId; return DH.compute(r).stageGuidance || {}; } catch (e) { return {}; } };
  const stage = isSmp && !(P.stageGuidance && P.stageGuidance.smpTrack) ? alt('9') : (P.stageGuidance || {});
  /* SMP: what the same answers say about the fields inside SMA (Kurikulum Merdeka electives) */
  const subjects = stage.recommendedSubjects || [];
  const smaFields = () => subjects.map(m => X(m, 'subject'));
  const smpTrack = () => { const t = stage.smpTrack && stage.smpTrack.recommendedTrack; return t === 'SMA' || t === 'SMK' ? t : 'both'; };
  const stageLabel = () => phase === 'smp' ? L('Sekolah Lanjutan', 'Next school') : L('Jurusan Kuliah', 'University major');
  const stageValue = () => {
    if (phase === 'smp') { const t = smpTrack(); return t === 'both' ? L('SMA atau SMK', 'SMA or SMK') : t; }
    return primary ? X(primary, 'majorName') : L('Eksplorasi Lintas Bidang', 'Multidisciplinary Exploration');
  };
  /* the line under it: inside SMA, which field; inside SMK, which programme */
  const stageSub = () => {
    if (phase === 'smp') {
      const f = smaFields()[0] || ''; const k = stage.smpTrack && stage.smpTrack.smkMajors[0] ? X(stage.smpTrack.smkMajors[0], 'name') : '';
      const t = smpTrack(); const sa = f ? L(`Di SMA: ${f}`, `At SMA: ${f}`) : ''; const sk = k ? L(`Di SMK: ${k}`, `At SMK: ${k}`) : '';
      return (t === 'SMK' ? [sk, sa] : [sa, sk]).filter(Boolean).join(' · ');
    }
    return primary ? `${X(primary, 'disciplineCluster')} · ${primary.matchScore}%` : '';
  };

  /* ---------------- the story ---------------- */
  const SLIDES = () => [L('Gaya berpikir', 'Thinking style'), L('Kebiasaan terkuat', 'Strongest habits'), L('Cara belajar', 'How you learn'), L('Arah sesuai jenjang', 'Your next step'), L('Kartu kilas', 'Snapshot card')];
  const SLIDE_BG = ['sky', 'sun', 'leaf', 'coral', 'teal'];
  function story() {
    const s = slide; const segs = [0, 1, 2, 3, 4].map(i => `<i class="${i < s ? 'is-done' : i === s ? 'is-on' : ''}"></i>`).join('');
    let body = '';
    if (s === 0) body = `<p class="eyebrow">${L('Kilas 1', 'Snapshot 1')}</p><h2>${L(`Hai ${esc(name)}, ini gaya berpikirmu`, `Hi ${esc(name)}, this is how you think`)}</h2>
      <p class="big">${mk(esc(X(dna[0], 'name')))}</p><p class="story__lead">${esc(X(dna[0], 'description'))}</p>
      ${badge ? `<p class="story__badge"><span aria-hidden="true">${esc(badge.icon)}</span><span class="story__badge-t">${L('Lencana pelayaranmu', 'Your voyage badge')}: <b>${esc(X(badge, 'title'))}</b></span></p>` : ''}
      <div class="story__grid">${dna.slice(1, 4).map((a, i) => `<div class="scard"><span class="n">${L('Pendukung', 'Supporting')} ${n2(i + 1)}</span><h3>${esc(X(a, 'name'))}</h3><p>${esc(X(a, 'description'))}</p></div>`).join('')}</div>`;
    if (s === 1) body = `<p class="eyebrow">${L('Kilas 2', 'Snapshot 2')}</p><h2>${L('3 kebiasaan terkuatmu', 'Your 3 strongest habits')}</h2>
      <div class="story__grid">${top.slice(0, 3).map((a, i) => `<div class="scard"><span class="n">${n2(i + 1)}</span><h3>${esc(X(a.ev, 'everydayName'))}</h3><p>${esc(X(a.ev, 'dailyHabit'))}</p></div>`).join('')}</div>`;
    if (s === 2) body = `<p class="eyebrow">${L('Kilas 3', 'Snapshot 3')}</p><h2>${L('Cara belajar yang kamu suka', 'How you like to learn')}</h2>
      <p class="big">${mk(esc(X(learn, 'title')))}</p><p class="story__lead">${esc(X(learn, 'shortDescription'))}</p>
      <div class="story__grid story__grid--2">${(DH.lang === 'en' ? learn.studyTips_en || learn.studyTips : learn.studyTips || []).slice(0, 2).map((tp, i) => `<div class="scard"><span class="n">${L('Coba minggu ini', 'Try this week')} ${n2(i + 1)}</span><h3>${esc(tp)}</h3></div>`).join('')}</div>`;
    if (s === 3) {
      let inner = '';
      if (phase === 'smp' && stage.smpTrack) { const st = stage.smpTrack; inner = `<p class="big">${mk(esc(stageValue()))}</p><p class="story__lead">${esc(X(st, 'trackHeadline'))} ${esc(X(st, 'trackReasoning'))}</p>
        <div class="story__grid story__grid--2">${smpCols().map(c => `<div class="scard"><span class="n">${esc(c.tag)}</span><h3>${esc(c.title)}</h3><p>${esc(c.items.slice(0, 3).join(' · '))}</p></div>`).join('')}</div>`; }
      else { inner = `<p class="big">${mk(esc(stageValue()))}</p>${primary ? `<p class="story__lead">${esc(X(primary, 'matchReason'))}</p>` : ''}<div class="story__grid story__grid--2">
        ${tiers.slice(1, 3).map((m, i) => `<div class="scard"><span class="n">${L('Jurusan', 'Major')} #${i + 2} · ${m.matchScore}%</span><h3>${esc(X(m, 'majorName'))}</h3><p>${esc(X(m, 'category'))}</p></div>`).join('')}</div>
        ${enginePhase === 'sma_early' && subjects[0] ? `<p class="story__foot">${L('Bekal di kelas 10–11', 'To prepare in grades 10–11')}: <b>${esc(smaFields().slice(0, 2).join(' & '))}</b></p>` : careers[0] ? `<p class="story__foot">${L('Gambaran awal karier', 'An early career picture')}: <b>${esc(X(careers[0], 'title'))}</b></p>` : ''}`; }
      body = `<p class="eyebrow">${L('Kilas 4', 'Snapshot 4')} · ${esc(X(stage, 'phaseLabel') || DH.gradeLabel(R.bio.grade))}</p><h2>${L('Arah sesuai jenjangmu', 'A direction for your stage')}</h2>${inner}`;
    }
    if (s === 4) body = `<p class="eyebrow">${L('Kilas 5', 'Snapshot 5')}</p>
      <div class="kartu"><div class="kartu__card">
        <div class="kartu__top"><span class="t-label">Dermaga Harapan</span>${badge ? `<span class="kartu__badge" aria-hidden="true">${esc(badge.icon)}</span>` : ''}</div>
        <h2>${L(`Kartu Kilas Potensi ${esc(name)}`, `${esc(name)}'s potential snapshot`)}</h2>
        ${badge ? `<p class="kartu__role">${esc(X(badge, 'title'))}</p>` : ''}
        <dl><div><dt>${L('Kebiasaan Utama', 'Main habit')}</dt><dd>${esc(X(dna[0], 'name'))}</dd></div><div><dt>${L('Kekuatan #1', 'Strength #1')}</dt><dd>${esc(X(top[0].meta, 'name'))}</dd></div><div><dt>${L('Cara Belajar', 'Likes to learn')}</dt><dd>${esc(X(learn, 'title'))}</dd></div><div><dt>${esc(stageLabel())}</dt><dd>${esc(stageValue())}</dd></div></dl></div>
        <div class="stack-5">${rateHtml('s')}
          <button class="btn btn--primary" type="button" data-to-report>${L('Buka Hasil Lengkap', 'Open the full results')}${arrow}</button>
          <div class="btn-row"><button class="btn btn--secondary" type="button" data-dl="info">${L('Unduh Infografis', 'Download infographic')}</button>${R.cert ? `<button class="btn btn--secondary" type="button" data-dl="cert">${L('Unduh Sertifikat', 'Download certificate')}</button>` : ''}<a class="btn btn--secondary" href="tes.html" data-retake>${L('Ulangi Tes', 'Retake the test')}</a></div></div></div>`;
    root.innerHTML = `<section class="story story--${SLIDE_BG[s]}" aria-roledescription="${L('cerita', 'story')}" aria-label="${L('Kilas Cerita', 'Story snapshots')}">
      <div class="wrap"><div class="story__segs" aria-hidden="true">${segs}</div>
        <div class="story__meta"><span class="t-label">${L(`Kilas ${s + 1} dari 5`, `Snapshot ${s + 1} of 5`)} · ${esc(SLIDES()[s])}</span>
        <div class="btn-row" style="margin:0;align-items:center"><button class="link" type="button" data-to-report>${L('Lewati ke hasil lengkap', 'Skip to the full results')}</button></div></div></div>
      <div class="wrap story__slide" aria-live="polite">${body}</div>
      <div class="wrap story__nav"><button class="btn btn--secondary" type="button" data-prev ${s === 0 ? 'disabled' : ''}>← ${L('Sebelumnya', 'Previous')}</button><button class="btn btn--primary" type="button" data-next>${s === 4 ? L('Buka hasil lengkap', 'Open the full results') : L('Lanjut', 'Next')}${arrow}</button></div>
    </section>`;
    root.querySelector('[data-prev]').onclick = () => { if (slide > 0) { slide--; story(); } };
    root.querySelector('[data-next]').onclick = () => { if (slide < 4) { slide++; story(); } else toReport(); };
    root.querySelectorAll('[data-to-report]').forEach(b => b.onclick = toReport);
    wireCommon();
  }
  function toReport() { view = 'report'; card = 0; history.replaceState(null, '', location.pathname + (sampleId ? `?profil=${sampleId}` : '')); render(); window.scrollTo(0, 0); }
  document.addEventListener('keydown', e => {
    /* the arrival cinematic on top takes the keys and swipes for itself */
    if (document.documentElement.classList.contains('finale-open')) return;
    if (view !== 'story' || (e.target instanceof Element && e.target.closest('input, textarea'))) return;
    if (e.key === 'ArrowRight' && slide < 4) { slide++; story(); } else if (e.key === 'ArrowLeft' && slide > 0) { slide--; story(); }
  });
  /* a sideways swipe turns a story slide or a report card; an up-down move is left to the page */
  let sx = null, sy = null;
  document.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
  document.addEventListener('pointerup', e => {
    if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = sy = null;
    if (document.documentElement.classList.contains('finale-open')) return;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    if (e.target instanceof Element && e.target.closest('input, .tabs, .ctabs, .scroller')) return;
    if (view === 'story') { if (dx < 0 && slide < 4) slide++; else if (dx > 0 && slide > 0) slide--; else return; story(); }
    else if (view === 'report' && mode === 'tab' && e.target instanceof Element && e.target.closest('.rcard')) { if (dx < 0 && card < 4) card++; else if (dx > 0 && card > 0) card--; else return; report(); window.scrollTo({ top: root.querySelector('.cardnav').offsetTop - 80 }); }
  });

  /* ---------------- which recommended major fits the dream best ----------------
     One tap per student: the choice is kept on the device (dh_pick, per certificate) and, for a student's own
     result, sent to the team's sheet as a "pick" row (pickEndpoint in config.js; sheet.gs files it in its own tab). */
  const pickKey = () => R.cert || (R.bio && R.bio.name) || 'x';
  const pickSaved = () => { const all = LS.get('dh_pick', {}); return all && all[pickKey()] != null ? all[pickKey()] : null; };
  function pickHtml() {
    if (!tiers.length) return '';
    const cur = pickSaved();
    const opts = tiers.map((m, i) => [i + 1, X(m, 'majorName'), L(`Rekomendasi ${i + 1}`, `Recommendation ${i + 1}`)]).concat([[0, L('Belum ada yang sesuai', 'None of them yet'), '']]);
    return `<div class="mpick" role="group" aria-labelledby="mpick-h"><h4 id="mpick-h">${L('Dari semua jurusan yang direkomendasikan, mana yang paling sesuai dengan mimpimu?', 'Of all the recommended majors, which one fits your dream best?')}</h4>
      <p class="t-small muted">${L('Pilih satu. Jawabanmu membantu kami membuat rekomendasi lebih tepat untuk siswa lain.', 'Pick one. Your answer helps us make the recommendations more accurate for other students.')}</p>
      <div class="mpick__opts">${opts.map(([n, name, tag]) => `<button type="button" class="mpick__btn${n === 0 ? ' mpick__btn--none' : ''}" data-mpick="${n}" aria-pressed="${cur === n}">${tag ? `<span class="mpick__tag">${esc(tag)}</span>` : ''}<span class="mpick__name">${esc(name)}</span></button>`).join('')}</div>
      <p class="t-small" data-mpick-st role="status">${cur != null ? L('Pilihanmu sudah tercatat. Kamu masih bisa menggantinya.', 'Your choice is saved. You can still change it.') : ''}</p></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mpick]'); if (!b) return;
    const n = +b.dataset.mpick, box = b.closest('.mpick'), st = box.querySelector('[data-mpick-st]');
    box.querySelectorAll('[data-mpick]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const all = LS.get('dh_pick', {}) || {}; all[pickKey()] = n; LS.set('dh_pick', all);
    const ep = window.DH_CONFIG && window.DH_CONFIG.pickEndpoint;
    if (ep && !sample && !R.shared) {
      const t = tiers.map(m => `${m.majorName} (${m.matchScore}%)`);
      const row = { type: 'pick', timestamp: new Date().toISOString(), cert: R.cert || '', name: R.bio.name, school: R.bio.school, grade: DH.gradeLabel(R.bio.grade),
        dream: R.bio.dream || '', pick: n, picked: n ? t[n - 1] : 'Belum ada yang sesuai', rec1: t[0] || '', rec2: t[1] || '', rec3: t[2] || '' };
      fetch(ep, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(row) }).catch(() => {});
    }
    st.textContent = n ? L(`Terima kasih! Kamu memilih ${b.querySelector('.mpick__name').textContent}.`, `Thank you! You chose ${b.querySelector('.mpick__name').textContent}.`)
      : L('Terima kasih, jawabanmu tercatat. Coba lihat Katalog Eksplorasi di bawah untuk jurusan lain.', 'Thank you, your answer is saved. Have a look at the Exploration catalogue below for other majors.');
  });

  /* ---------------- rating ---------------- */
  /* five faces, one tap. Each stands for a percentage, so the numbers in the team's sheet stay on the 0 to 100 scale.
     The card sits in Kilas 5 and right under the first summary; a small panel asks once more when the student
     reaches the downloads without having answered. One rating per result (kept by certificate number). */
  const FACES = () => [[20, L('Jauh banget', 'Way off')], [40, L('Kurang pas', 'A bit off')], [60, L('Lumayan', 'Fair')], [80, L('Pas', 'Accurate')], [100, L('Aku banget!', 'So me!')]];
  const MOUTH = ['M14 32q8-9 16 0', 'M15 30q7-4 14 0', 'M15 29h14', 'M14 27q8 7 16 0', 'M12 25h20q-2 11-10 11t-10-11z'];
  const face = i => `<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="rk__skin"/><circle cx="15.5" cy="18" r="2.4" class="rk__eye"/><circle cx="28.5" cy="18" r="2.4" class="rk__eye"/><path d="${MOUTH[i]}" class="rk__mouth${i === 4 ? ' rk__mouth--open' : ''}"/></svg>`;
  const real = () => !sample && !R.shared;
  const rated = () => { const r = LS.get('dh_rating', null); return real() && r && r.cert && r.cert === R.cert ? r : null; };
  let rv = 0, rnote = '', later = false;
  function rateIn(id) {
    const done = rated(), F = FACES();
    if (done) { const k = F.findIndex(f => f[0] === done.v); return `<div class="rk__done"><span class="rk__face rk__face--${k + 1}">${face(Math.max(0, k))}</span><p><b tabindex="-1" data-rk-ok>${L('Terima kasih, penilaianmu sudah terkirim!', 'Thank you, your rating has been sent!')}</b><span>${L(`Kamu memilih "${F[k] ? F[k][1] : done.v + '%'}".`, `You chose "${F[k] ? F[k][1] : done.v + '%'}".`)}</span></p></div>`; }
    return `<div class="rk__ask"><h2 id="rk-h-${id}">${L('Seberapa akurat hasil yang diberikan?', 'How accurate are these results?')}</h2><p>${L('Pilih satu wajah. Penilaianmu membantu kami memperbaiki asesmen ini.', 'Pick a face. Your rating helps us improve this assessment.')}</p></div>
      <div class="rk__faces" role="group" aria-labelledby="rk-h-${id}">${F.map(([v, n], i) => `<button type="button" class="rk__face rk__face--${i + 1}" data-rv="${v}" aria-pressed="${rv === v}">${face(i)}<span>${n}</span></button>`).join('')}</div>
      <div class="rk__more"${rv ? '' : ' hidden'}><label for="rk-n-${id}">${L('Bagian mana yang paling pas atau kurang pas? (boleh dikosongkan)', 'Which part fits best, or does not fit? (optional)')}</label><textarea id="rk-n-${id}" maxlength="300" rows="2">${esc(rnote)}</textarea>
        <div class="rk__send"><button class="btn btn--primary" type="button" data-rk-send>${L('Kirim penilaian', 'Send rating')}${arrow}</button><small>${real() ? L('Dikirim bersama nama, sekolah, dan kelasmu ke catatan tim Dermaga Harapan.', 'Sent with your name, school and grade to the Dermaga Harapan team\'s records.') : L('Ini hasil contoh atau hasil dari tautan, jadi penilaiannya tidak dikirim.', 'This is a sample or a shared result, so the rating is not sent.')}</small></div></div>
      <p class="rk__st" role="status"></p>`;
  }
  const rateHtml = id => `<section class="rk rk--${id}" data-rk="${id}" aria-label="${L('Penilaian hasil', 'Rate the result')}">${rateIn(id)}</section>`;
  function wireRate() {
    document.querySelectorAll('[data-rk]').forEach(box => {
      if (box.dataset.on) return; box.dataset.on = '1';
      box.addEventListener('input', e => { if (e.target.matches('textarea')) rnote = e.target.value; });
      box.addEventListener('click', async e => {
        const f = e.target.closest('[data-rv]');
        if (f) { rv = +f.dataset.rv; document.querySelectorAll('[data-rk]').forEach(b => { b.querySelectorAll('[data-rv]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.rv === rv))); }); { const m = box.querySelector('.rk__more'); if (m) m.hidden = false; } DH.sfx && DH.sfx('pick'); return; }
        const b = e.target.closest('[data-rk-send]'); if (!b || !rv) return;
        const st = box.querySelector('.rk__st');
        if (!real()) { st.textContent = L('Tidak dikirim, karena ini bukan hasil tesmu di perangkat ini.', 'Not sent, because this is not your own result on this device.'); return; }
        b.disabled = true; st.textContent = L('Mengirim...', 'Sending...');
        const ok = await DH.sendRating(R, P, rv, rnote.trim());
        if (!ok) { b.disabled = false; st.textContent = L('Belum terkirim. Cek internetmu, lalu coba lagi.', 'Not sent yet. Check your connection and try again.'); return; }
        LS.set('dh_rating', { v: rv, cert: R.cert, at: Date.now() });
        document.querySelectorAll('[data-rk]').forEach(x => { x.innerHTML = rateIn(x.dataset.rk); });
        const t = box.querySelector('[data-rk-ok]'); if (t) t.focus({ preventScroll: true });
        const n = document.querySelector('.rk-pop'); if (n) setTimeout(closeNudge, 2600);
      });
    });
  }
  function closeNudge() { const n = document.querySelector('.rk-pop'); if (n) n.remove(); }
  function nudge() {
    if (!real() || rated() || later || view !== 'report' || document.querySelector('.rk-pop')) return;
    later = true;
    const n = document.createElement('aside'); n.className = 'rk-pop'; n.setAttribute('aria-label', L('Penilaian hasil', 'Rate the result'));
    n.innerHTML = `<button class="rk-pop__x" type="button" aria-label="${L('Nanti saja', 'Maybe later')}">✕</button>${rateHtml('n')}`;
    document.body.appendChild(n); n.querySelector('.rk-pop__x').onclick = closeNudge; wireRate();
  }
  let seeSave = null;
  function watchSave() {
    if (seeSave) seeSave.disconnect();
    const s = document.getElementById('simpan'); if (!s || !window.IntersectionObserver) return;
    seeSave = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { seeSave.disconnect(); nudge(); } }, { threshold: 0.35 });
    seeSave.observe(s);
  }

  /* ---------------- the report ---------------- */
  const CARDS = () => [
    [L('Ringkasan & Orang Tua', 'Summary & parents'), L('Ringkasan Utama & Panduan Orang Tua', 'Main summary and a guide for parents'), 'sun'],
    [L('Kebiasaan & Bukti', 'Habits & evidence'), L('Kebiasaan Kuat, Jejak Bukti & Cara Belajar', 'Strong habits, your evidence and how you learn'), 'sky'],
    [L('Ide Karier', 'Career ideas'), L('Ide Bidang Kerja & Pilihan Jalurnya', 'Fields of work and the paths into them'), 'coral'],
    [L('Jurusan & Incaran', 'Majors & targets'), phase === 'smp' ? L('Pilih SMA atau SMK, Bidangnya & Cek Pilihan Incaran', 'SMA or SMK, the field inside it and a target check') : L('Jurusan Kuliah & Cek Pilihan Incaran', 'University majors and target check'), 'leaf'],
    [L('Aksi & Diskusi', 'Actions & talk'), L('3 Eksperimen Kecil, Refleksi & Kartu Diskusi', '3 small experiments, reflection and a talk card'), 'teal']
  ];

  /* each chapter is an island: its own name, colour, promise and drawing */
  const ISLES = () => [
    [L('Dermaga Awal', 'The First Pier'), L('siapa kamu dalam satu menit: kebiasaan utama, cara belajar yang kamu suka, arah karier, dan lencanamu.', 'who you are in one minute: your main habit, how you like to learn, career direction and badge.'), 'anchor'],
    [L('Pulau Kebiasaan', 'Habit Island'), L('kekuatanmu, bukti dari jawabanmu sendiri, dan cara belajar yang kamu suka.', 'your strengths, the evidence from your own answers, and how you like to learn.'), 'brain'],
    [L('Pulau Karier', 'Career Island'), L('bidang kerja yang memakai kekuatanmu, dan jurusan-jurusan yang bisa mengantarmu ke sana.', 'the fields of work that use your strengths, and the majors that can take you there.'), 'briefcase'],
    [L('Pulau Jurusan', 'Study Island'), phase === 'smp' ? L('SMA atau SMK yang lebih pas, bidang yang cocok di dalamnya, dan cara mengecek pilihan incaranmu.', 'whether SMA or SMK fits better, the field that suits you inside it, and how to check a choice you have in mind.') : L('jurusan yang paling cocok, 13 rumpun ilmu, dan cara mengecek pilihan incaranmu.', 'the majors that fit best, the 13 fields of study, and how to check a choice you have in mind.'), 'graduation-cap'],
    [L('Pelabuhan Aksi', 'Action Harbour'), L('tiga eksperimen kecil untuk minggu ini, kekuatan dan tantanganmu, dan kartu untuk mulai mengobrol.', 'three small experiments for this week, your strengths and challenges, and a card to start a conversation.'), 'flag']
  ];
  const ISLE_ART = [
    '<path d="M18 92h52V74h-6v-9h-5v9H18z" fill="var(--ch-d)"/><path d="M24 92v12M38 92v12M52 92v12M66 92v12" stroke="var(--ch-d)" stroke-width="4"/>',
    '<circle cx="64" cy="58" r="20" fill="var(--ch-d)"/><path d="M64 78v14" stroke="var(--ch-d)" stroke-width="6"/><circle cx="84" cy="66" r="13" fill="var(--ch-d)" opacity=".7"/>',
    '<path d="M60 92V40" stroke="var(--ch-d)" stroke-width="4"/><path d="M62 42h30l-8 10 8 10H62z" fill="var(--ch-d)"/>',
    '<path d="M40 92V66l26-16 26 16v26z" fill="var(--ch-d)"/><rect x="58" y="74" width="16" height="18" fill="var(--ch-l)"/>',
    '<path d="M58 92l4-56h12l4 56z" fill="var(--ch-d)"/><path d="M60 50h16M59 66h18" stroke="var(--ch-l)" stroke-width="4"/><path d="M56 34h24l-4-8H60z" fill="var(--ch-d)"/><path class="chap__beam" d="M80 30l40-12v20z" fill="var(--ch)" opacity=".55"/>'
  ];
  const isle = i => `<header class="chap"><span class="chap__n" aria-hidden="true">${n2(i + 1)}</span>
      <div class="chap__txt"><p class="chap__k">${icon(ISLES()[i][2])}${L('Pulau', 'Island')} ${i + 1} ${L('dari', 'of')} 5 · ${esc(ISLES()[i][0])}</p><h2 id="rh-${i}">${esc(CARDS()[i][1])}</h2><p class="chap__lead"><b>${L('Di bab ini kamu akan tahu', 'In this chapter you will find')}</b> ${esc(ISLES()[i][1])}</p></div>
      <svg class="chap__art" viewBox="0 0 140 120" aria-hidden="true"><ellipse cx="66" cy="100" rx="60" ry="14" fill="var(--ch)"/>${ISLE_ART[i]}<path class="chap__sea" d="M0 108q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0v12H0z" fill="var(--ch-d)" opacity=".35"/></svg></header>`;

  function report() {
    const head = first() + `<div class="toolbar"><div class="btn-row" style="margin:0"><button class="btn btn--secondary btn--sm" type="button" data-replay>↺ ${L('Putar Ulang Kilas Cerita', 'Replay the story')}</button></div>
        <div class="seg" role="group" aria-label="${L('Tampilan', 'View')}"><button type="button" data-mode="tab" aria-pressed="${mode === 'tab'}">${L('Satu bab', 'One tab (focus)')}</button><button type="button" data-mode="all" aria-pressed="${mode === 'all'}">${L('Semua bab', 'All chapters (scroll)')}</button></div>
        ${langSwitch()}</div>`;
    const nav = mode === 'tab' ? `<div class="cardnav"><div class="cardnav__top"><div><p class="t-label muted" style="margin:0">${L(`Kartu ${card + 1} dari 5`, `Card ${card + 1} of 5`)}</p></div>
        <div class="btn-row" style="margin:0;align-items:center"><span class="mono">${(card + 1) * 20}%</span><button class="btn btn--secondary btn--sm" type="button" data-card="${card - 1}" ${card === 0 ? 'disabled' : ''} aria-label="${L('Kartu sebelumnya', 'Previous card')}">←</button><button class="btn btn--secondary btn--sm" type="button" data-card="${card + 1}" ${card === 4 ? 'disabled' : ''} aria-label="${L('Kartu berikutnya', 'Next card')}">→</button></div></div>
        <div class="prog__bar" aria-hidden="true"><span style="width:${(card + 1) * 20}%"></span></div>
        <div class="tabs ctabs" role="tablist" aria-label="${L('Kartu laporan', 'Report cards')}">${CARDS().map((c, i) => `<button role="tab" type="button" class="ctab ctab--${c[2]}" data-ch="${i + 1}" id="tab-${i}" aria-controls="card-${i}" aria-selected="${i === card}" tabindex="${i === card ? 0 : -1}" data-card="${i}"><span class="num">${n2(i + 1)}</span>${esc(c[0])}</button>`).join('')}</div></div>` : '';
    const cards = [c1, c2, c3, c4, c5];
    const foot = `<nav class="cardfoot" aria-label="${L('Pindah kartu', 'Move between cards')}">${card > 0 ? `<button class="btn btn--secondary" type="button" data-card="${card - 1}">← ${esc(CARDS()[card - 1][0])}</button>` : '<span></span>'}${card < 4 ? `<button class="btn btn--primary" type="button" data-card="${card + 1}" data-scrolltop>${L(`Lanjut ke Kartu ${card + 2}`, `On to card ${card + 2}`)}: ${esc(CARDS()[card + 1][0])}${arrow}</button>` : `<button class="btn btn--secondary" type="button" data-mode="all">${L('Lihat semua kartu sekaligus', 'See every card at once')}</button>`}</nav>`;
    /* after the last card: close the voyage (assets/app/finale.js) */
    const finaleCta = DH.finale ? `<div class="finale-cta">${DH.camar ? DH.camar('dh-wave') : ''}<div><p class="t-label">${L('Pelabuhan terakhir', 'The last port')}</p><h3>${L('Ingin melihat kedatanganmu lagi?', 'Want to see your arrival again?')}</h3><p>${L('Putar ulang perjalanan dari kabin kapal sampai ke Dermaga Harapan.', 'Replay the trip from the ship\'s cabin to Dermaga Harapan.')}</p></div><button class="btn btn--primary" type="button" data-finale data-name="${esc(name)}">${L('Putar ulang animasi', 'Replay the cinematic')}${arrow}</button></div>` : '';
    const body = mode === 'tab' ? `<section class="rcard" data-ch="${card + 1}" id="card-${card}" role="tabpanel" aria-labelledby="rh-${card}">${isle(card)}${cards[card]()}${card === 4 ? finaleCta : ''}${foot}</section>`
      : cards.map((f, i) => `<section class="rcard" data-ch="${i + 1}" id="card-${i}" aria-labelledby="rh-${i}">${isle(i)}${f()}${i === 4 ? finaleCta : ''}</section>`).join('');
    const bar = `<nav class="chapbar" data-ch="${card + 1}" aria-label="${L('Penanda bab', 'Chapter marker')}"><div class="wrap chapbar__in"><p class="chapbar__now"><span class="chapbar__n mono" data-chapbar-n>${card + 1}/5</span><b data-chapbar-t>${esc(ISLES()[card][0])}</b><span class="chapbar__sub" data-chapbar-s>${esc(CARDS()[card][1])}</span></p>
        <ol class="chapbar__dots">${ISLES().map((s, i) => `<li><button type="button" data-ch="${i + 1}" data-chjump="${i}" aria-label="${L('Ke', 'Go to')} ${esc(s[0])}"><span aria-hidden="true">${i + 1}</span></button></li>`).join('')}</ol></div><span class="chapbar__prog" aria-hidden="true"><i></i></span></nav>`;
    root.innerHTML = `<div class="app">${bar}<div class="wrap">${head}${nav}${body}${saveBlock()}</div></div>`;
    wireReport(); wireCommon(); watchSave();
  }
  const sub = (h, ic, col = '') => `<h3 class="rsub">${ic ? `<span class="rsub__ic${col ? ' rsub__ic--' + col : ''}">${icon(ic)}</span>` : ''}${h}</h3>`;
  const list = arr => `<ul class="dots">${(arr || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  /* a section kept closed until the student asks for it; it stays open when the report is drawn again */
  const openFolds = new Set();
  const fold = (id, h, ic, col, body) => `<details class="fold fold--sec" data-fold="${id}"${openFolds.has(id) ? ' open' : ''}><summary>${ic ? `<span class="rsub__ic${col ? ' rsub__ic--' + col : ''}">${icon(ic)}</span>` : ''}<span>${h}</span></summary><div class="fold__body">${body}</div></details>`;
  root.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.fold && d.isConnected) openFolds[d.open ? 'add' : 'delete'](d.dataset.fold); }, true);
  const unfold = el => { for (let d = el && el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; return el; };
  addEventListener('beforeprint', () => root.querySelectorAll('details').forEach(d => { d.open = true; }));
  const arrX = (o, k) => (DH.lang === 'en' ? o[k + '_en'] || o[k] : o[k]) || [];
  const meter = v => `<span class="meter" aria-hidden="true"><i style="--v:${Math.max(4, Math.min(100, v))}%"></i></span>`;

  /* card 1: the summary, the parents' minute, the badge, the route */
  function c1() {
    const ps = P.parentSummary || {};
    const B = E.ALL_NAVIGATION_BADGES; const picked = B.find(b => b.id === badgePick);
    const hl = [
      [L('Kebiasaan Berpikir Utama', 'Main thinking habit'), X(dna[0], 'name'), 'brain', 'sky'],
      [L('Cara Belajar yang Kamu Suka', 'How you like to learn'), X(learn, 'title'), 'book-open', 'leaf'],
      [L('Arah Karier', 'Career direction'), careers[0] ? X(careers[0], 'title') : '–', 'briefcase', 'coral'],
      [stageLabel(), stageValue(), 'compass', 'sun', stageSub()]
    ];
    return `<div class="pass"><p class="pass__strip"><span>${L('Tiket Penjelajah', 'Explorer ticket')}</span><span class="mono">${L('Tujuan: masa depanmu', 'Bound for: your future')}</span></p><div class="welcome">
        <div><p class="eyebrow">${L('Peta Potensi & Karier', 'Potential & career map')}</p><h3 class="welcome__h">${esc(name)}, ${L('ini peta awalmu', 'this is your first map')}</h3><p>${esc(X(dna[0], 'description'))}</p></div>
        ${badge ? `<div class="badge-mini badge-mini--${esc(badge.id)}"><span class="badge-mini__ic" aria-hidden="true">${esc(badge.icon)}</span><div><span class="t-label">${L('Lencanamu', 'Your badge')}</span><b>${esc(X(badge, 'title'))}</b></div></div>` : ''}
      </div>
      <div class="hls">${hl.map(([k, v, ic, col, sb]) => `<div class="hlc hlc--${col}"><span class="hlc__ic">${icon(ic)}</span><span class="t-label">${esc(k)}</span><b>${esc(v)}</b>${sb ? `<small class="hlc__sub">${esc(sb)}</small>` : ''}</div>`).join('')}</div></div>
      <p class="callout callout--sky" data-valid>${icon('info')}<span><b>${L('Tes ini belum divalidasi secara ilmiah.', 'This test has not been scientifically validated yet.')}</b> ${L('Belum ada penelitian yang memastikan seberapa tepat hasilnya. Pakai peta ini untuk mengenali minatmu, lalu obrolkan dengan guru BK atau orang tua sebelum memilih.', 'No study has confirmed how accurate the results are. Use this map to explore your interests, then talk it over with your school counsellor or parents before you choose.')}</span></p>
      <details class="fold fold--parent" data-fold="ortu"${openFolds.has('ortu') ? ' open' : ''}><summary><span class="sticker sticker--coral">${L('1 menit', '1 minute')}</span>${L('Ringkasan 1 Menit untuk Orang Tua', 'A one-minute summary for parents')}</summary>
        <div class="fold__body">
          <div class="pgrid">
            <div><h4>${icon('heart')}${L('Kebiasaan alami yang paling menonjol', 'The natural habits that stand out')}</h4><p>${esc(X(ps, 'whoChildIs'))}</p></div>
            <div><h4>${icon('compass')}${L('Arah sekolah atau jurusan yang sesuai', 'School or study directions that fit')}</h4><p>${esc(X(ps, 'fittingDirection'))}</p></div>
            <div><h4>${icon('hand-heart')}${L('Cara mendukung dengan tenang di rumah', 'Calm ways to support at home')}</h4>${list(arrX(ps, 'howToSupportAtHome'))}</div>
          </div>
          ${X(ps, 'parentReassurance') ? `<p class="callout callout--leaf">${icon('heart')}<span>${esc(X(ps, 'parentReassurance'))}</span></p>` : ''}
          <p><button class="link" type="button" data-goto="3" data-anchor="cek-target">${L('Punya harapan jurusan tertentu? Buka Cek Pilihan Incaran', 'Have a particular major in mind? Open the target check')}</button></p>
        </div></details>
      ${fold('lencana', L('Lencanamu dan 9 jenis lencana', 'Your badge and all 9 badges'), 'award', 'sun', `${badge ? `
      <div class="badge-big badge-big--${esc(badge.id)}"><span class="badge-big__ic" aria-hidden="true">${esc(badge.icon)}</span>
        <div><h4>${esc(X(badge, 'title'))}</h4><p>${esc(X(badge, 'description'))}</p><p class="t-small muted"><b>${L('Kriteria', 'Criteria')}:</b> ${esc(X(badge, 'criteria'))}</p></div></div>` : ''}
        <div class="achs">${B.map(b => `<button type="button" class="achb${badge && b.id === badge.id ? ' is-mine' : ''}" data-badge="${b.id}" aria-pressed="${b.id === badgePick}"><span aria-hidden="true">${esc(b.icon)}</span><b>${esc(X(b, 'title'))}</b></button>`).join('')}</div>
        ${picked ? `<div class="ach-read" role="status"><h4>${esc(picked.icon)} ${esc(X(picked, 'title'))}</h4><p>${esc(X(picked, 'description'))}</p><p class="t-small muted"><b>${L('Kriteria', 'Criteria')}:</b> ${esc(X(picked, 'criteria'))}</p></div>` : `<p class="t-small muted">${L('Ketuk satu lencana untuk membaca maknanya.', 'Tap a badge to read what it means.')}</p>`}
      `)}`;
  }

  /* the question number a student saw: its place in the run on bank v2 (ids like B01, M-S-1), the id's own number on v1 */
  const qNo = id => { const i = P.funnel && R.order ? R.order.indexOf(id) : -1; return i >= 0 ? String(i + 1).padStart(2, '0') : id.slice(1); };

  /* card 2: strengths, evidence, activities, reading scores, the 17-aspect web, learning */
  function c2() {
    const hy = P.hybridInsight || {}; const tr = P.evidenceTrail || {};
    const COLS = ['sun', 'sky', 'coral', 'leaf'];
    return `${sub(L('4 Kekuatan Utamamu', 'Your 4 main strengths'), 'sparkles', 'sun')}
      ${X(tr, 'plainSummary') ? `<p class="callout callout--sky">${icon('info')}<span>${esc(X(tr, 'plainSummary'))}</span></p>` : ''}
      <div class="grid4">${top.slice(0, 4).map((a, i) => `<div class="pcard pcard--${COLS[i]}"><span class="pcard__n">${n2(i + 1)}</span><h4>${esc(X(a.ev, 'everydayName'))}</h4><p>${esc(X(a.ev, 'dailyHabit'))}</p><div class="pcard__score">${meter(a.v)}<span class="mono">${a.v}</span></div></div>`).join('')}</div>
      ${fold('bukti', L('Kenapa hasilmu begini? Ini bukti pilihanmu', 'Why these results? The evidence from your choices'), 'search', 'sky', `
      <div class="grid2 quotes">${top.slice(0, 4).map(a => { const pts = (a.s.evidencePoints || []).filter(p => p.signalWeight > 0).slice(0, 3); return `<div class="ev"><h4>${esc(X(a.ev, 'everydayName'))}</h4><ul>${pts.map(p => `<li><span class="chip">${L('Soal', 'Q')} ${esc(qNo(p.questionId))}</span>“${esc(String(p.chosenLabel || '').replace(/^["“”\s]+|["“”\s]+$/g, ''))}”</li>`).join('') || `<li class="muted">${L('Belum ada bukti kuat dari pilihanmu.', 'No strong evidence from your choices yet.')}</li>`}</ul></div>`; }).join('')}</div>
      `)}
      ${fold('jaring', L('Jaring Potensi: 8 kebiasaan yang paling sering muncul', 'Potential web: the 8 habits that showed up most'), 'radar', 'teal', `<div class="sonar"><div class="sonar__lead"><p class="chap__k">${icon('radar')}${L('Gambaran utama kebiasaanmu', "This island's main map")}</p><h3 class="sonar__h">${L('Jaring Potensi: 8 kebiasaan yang paling sering muncul', 'Potential web: the 8 habits that showed up most')}</h3><p>${L('Makin jauh titiknya dari tengah, makin sering kebiasaan itu muncul di pilihanmu. Gambar ini mencatat pilihanmu di 30 soal, dan tidak menilai kemampuan atau sifatmu.', 'The further a point sits from the centre, the more often that habit showed up in your choices. The picture records what you picked in 30 questions. It does not grade your ability or your character.')}</p></div>
      <div class="radarbox">${DH.radar(top.slice(0, 8).map(a => a.v), top.slice(0, 8).map(a => X(a.meta, 'name')), { size: 560, pad: 128, label: L(`Jaring 8 kebiasaan ${name}`, `${name}'s web of 8 habits`) })}
        <div class="lesser"><h4 class="minor">${L('Kebiasaan lain yang juga kami lihat', 'Other habits we also look at')}</h4><ul class="chips">${top.slice(8).map(a => X(a.meta, 'name')).sort((a, b) => a.localeCompare(b)).map(n => `<li class="chip">${esc(n)}</li>`).join('')}</ul>
        <p class="t-small muted">${L('Urut abjad. Kebiasaan ini lebih jarang kamu pilih kali ini, dan itu bisa berubah saat kamu mencoba hal baru.', 'In alphabetical order. You picked these less often this time, and that can change as you try new things.')}</p></div></div></div>`)}
      ${fold('aktivitas', L('3 jenis aktivitas yang paling membuatmu bersemangat', '3 kinds of activity that make you come alive'), 'zap', 'coral', `
      <div class="grid3">${(hy.riasecTop || []).map((r, i) => `<div class="pcard pcard--${['coral', 'sun', 'teal'][i]}"><span class="pcard__n">${n2(i + 1)}</span><h4>${esc(X(r, 'label'))}</h4><p>${esc(X(r, 'everydayMeaning'))}</p></div>`).join('')}</div>
      ${hy.workValue ? `<div class="callout callout--sun">${icon('heart')}<span><b>${L('Yang paling membuatmu betah', 'What keeps you going')}: ${esc(X(hy.workValue, 'title'))}.</b> ${esc(X(hy.workValue, 'description'))}</span></div>` : ''}
      `)}
      ${fold('skor', L('Cara bijak membaca skor', 'How to read the scores in a healthy way'), 'info', 'leaf', `
      <div class="note note--tape"><span><b>${esc(X(hy, 'scoreBalanceHeadline'))}</b> ${esc(X(hy, 'scoreBalanceNote'))} ${esc(X(hy, 'lowScoreGuidance'))}</span></div>
      ${(tr.avoidedOrLessChosen || []).length ? `<h4 class="minor">${L('Yang jarang kamu pilih (bukan berarti tidak mampu)', 'What you chose less often (not a lack of ability)')}</h4><div class="grid2">${tr.avoidedOrLessChosen.map(a => `<div class="soft"><b>${esc(X(a, 'competencyName'))}</b><p>${esc(X(a, 'everydayNote'))}</p></div>`).join('')}</div>` : ''}
      `)}
      ${fold('belajar', L('Cara belajar yang kamu suka', 'How you like to learn'), 'book-open', 'leaf', `
      <div class="learn"><div class="pcard pcard--leaf"><span class="t-label">${L(`Dari satu jawabanmu, di soal ${qNo('q10')}`, `From one answer, question ${qNo('q10')}`)}</span><h4>${esc(X(learn, 'title'))}</h4><p>${esc(X(learn, 'shortDescription'))}</p></div>
        <div><h4 class="minor">${L('Trik belajar', 'Study tricks')}</h4>${list(arrX(learn, 'studyTips'))}
        ${learnBridge()}
        <p class="callout callout--leaf">${icon('lightbulb')}<span>${esc(X(learn, 'reflectiveNote'))}</span></p></div></div>`)}`;
  }

  /* the liked way of learning comes from one question (q10); when it does not match the top strength, one line joins the two */
  function learnBridge() {
    const FIT = [['spatial', 'creative', 'systems'], ['communication', 'social', 'collaboration'], ['spatial', 'problem_solving', 'persistence', 'scientific'], ['reflective', 'analytical', 'structured', 'communication'], ['social', 'collaboration', 'leadership', 'communication'], ['analytical', 'quantitative', 'scientific', 'systems'], ['reflective', 'curiosity'], ['problem_solving', 'initiative', 'adaptability', 'persistence']];
    const WAY = {
      analytical: ['menguraikan alasan di balik materi, langkah demi langkah', 'working out the reasons behind the material, step by step'],
      quantitative: ['angka, contoh soal, dan perbandingan data', 'numbers, worked examples and comparing data'],
      spatial: ['gambar, sketsa, dan praktik langsung dengan benda nyata', 'pictures, sketches and hands-on work with real objects'],
      systems: ['bagan alur dan urutan langkah', 'flowcharts and step-by-step sequences'],
      scientific: ['percobaan dan pengamatan', 'experiments and observation'],
      creative: ['membuat karya atau ide sendiri dari materinya', 'making your own piece or idea out of the material'],
      social: ['membahas materi bersama orang lain', 'talking the material through with other people'],
      communication: ['menjelaskan ulang materi dengan kata-katamu sendiri', 'explaining the material again in your own words'],
      structured: ['jadwal dan catatan yang rapi', 'a schedule and tidy notes'],
      reflective: ['merenungkan makna materi dan kaitannya dengan dirimu', 'thinking about what the material means and how it relates to you'],
      initiative: ['mencari sumber belajar sendiri', 'finding your own learning sources'],
      adaptability: ['mencoba beberapa cara belajar yang berbeda', 'trying several different ways of learning'],
      persistence: ['latihan berulang sampai benar-benar paham', 'practising again and again until it clicks'],
      curiosity: ['menjelajah topik di luar buku pelajaran', 'exploring topics beyond the textbook'],
      problem_solving: ['memecahkan soal atau masalah nyata', 'solving real problems and exercises'],
      leadership: ['memimpin kelompok belajar', 'leading a study group'],
      collaboration: ['belajar berkelompok', 'studying in a group']
    };
    const k = +(String(learn.optionId || '').match(/opt(\d+)/) || [0, 0])[1];
    const a = top[0]; if (!a || !WAY[a.s.id] || (FIT[k] || []).includes(a.s.id)) return '';
    const w = WAY[a.s.id][DH.lang === 'en' ? 1 : 0];
    return `<p class="callout callout--sky">${icon('info')}<span>${L(`Kekuatan utamamu, ${esc(X(a.meta, 'name'))}, menunjukkan kamu juga mudah menangkap materi lewat ${w}. Coba gabungkan keduanya.`, `Your main strength, ${esc(X(a.meta, 'name'))}, shows you also pick things up easily through ${w}. Try combining the two.`)}</span></p>`;
  }

  /* card 3: careers and the several majors that lead to each */
  /* careers and majors are scored separately; say plainly how this career relates to the top major */
  function careerMajorNote(c) {
    const pf = cp.primaryFit; if (!pf) return '';
    const top = String(pf.majorName || '').toLowerCase();
    const hit = (c.supportingMajors || []).some(m => { const n = String(m.majorName || '').toLowerCase(); return n && (n.includes(top) || top.includes(n)); });
    return hit
      ? `<p class="t-small"><b>${L('Sejalan dengan jurusan teratasmu:', 'Linked to your top major:')}</b> ${esc(X(pf, 'majorName'))} ${L('juga mengarah ke bidang kerja ini.', 'also leads to this field of work.')}</p>`
      : `<p class="t-small muted">${L(`Bidang kerja dihitung dari kebiasaanmu, terpisah dari peringkat jurusan. Jurusan teratasmu, ${esc(X(pf, 'majorName'))}, bisa mengantar ke bidang kerja lain juga, karena satu pekerjaan bisa dicapai dari banyak jurusan.`, `Fields of work are scored from your habits, separately from the major ranking. Your top major, ${esc(X(pf, 'majorName'))}, can lead to other fields too, since one job can be reached from many majors.`)}</p>`;
  }

  /* one field of work, five ways in (moved here from the About page) */
  const SDM = [['Psikologi', 'Psychology', 'memahami perilaku orang dan kesehatan mental', 'understanding behaviour and mental health'], ['Sosiologi', 'Sociology', 'memahami budaya organisasi dan dinamika kelompok', 'understanding organisational culture and group dynamics'], ['Manajemen', 'Management', 'menyusun strategi dan membuat kerja lebih efisien', 'planning strategy and making work more efficient'], ['Hukum', 'Law', 'menguasai aturan ketenagakerjaan', 'knowing labour law'], ['Bimbingan dan Konseling', 'Guidance and Counselling', 'mendampingi orang dan menengahi masalah', 'mentoring people and mediating']];
  function c3() {
    const c = careers[careerTab] || careers[0]; if (!c) return '';
    return `${sub(L('Bidang Kerja yang Sesuai', 'Relevant fields of work'), 'briefcase', 'coral')}
      <div class="tabs ctabs ctabs--cards" role="tablist" aria-label="${L('Bidang karier', 'Career fields')}">${careers.map((x, i) => `<button role="tab" type="button" class="ctab ctab--${['coral', 'sun', 'sky'][i % 3]}" aria-selected="${i === careerTab}" tabindex="${i === careerTab ? 0 : -1}" data-career="${i}"><span aria-hidden="true">${esc(x.icon || '')}</span>${esc(X(x, 'title'))}<small>${x.matchScore}%</small></button>`).join('')}</div>
      ${hub(c)}
      <div class="career">
        <div class="career__head"><span class="career__ic" aria-hidden="true">${esc(c.icon || '')}</span><div><span class="t-label">${esc(X(c, 'cluster'))}</span><h4>${esc(X(c, 'title'))}</h4><p>${esc(X(c, 'headline'))}</p></div><span class="sticker sticker--sun">${c.matchScore}%</span></div>
        <p class="callout callout--coral">${icon('sparkles')}<span>${esc(X(c, 'exploratoryReason'))}</span></p>
        ${careerMajorNote(c)}
        <div class="grid2"><div><h4 class="minor">${L('Lingkungan & gaya kerja', 'Environment and work style')}</h4><p>${esc(X(c, 'workStyleAndEnvironment'))}</p></div><div><h4 class="minor">${L('Kemampuan utama', 'Key competencies')}</h4><ul class="chips">${arrX(c, 'coreCompetencies').map(k => `<li class="chip">${esc(k)}</li>`).join('')}</ul></div></div>
        ${fold('jalur', L('Beberapa jurusan menuju pekerjaan ini', 'Several majors that lead to this work'), 'route', 'coral', `<div class="paths">${(c.supportingMajors || []).map((m, k) => `<details class="path" id="path-${k}"><summary><b>${esc(X(m, 'majorName'))}</b><span class="chip">${esc(tierName(m.relevanceTier))}</span></summary><div class="path__body">
          <p><b>${L('Mengapa sesuai', 'Why it fits')}:</b> ${esc(X(m, 'relevanceReason'))}</p>
          <p><b>${L('Fokus utamanya', 'Its own focus')}:</b> ${esc(X(m, 'uniqueFocus'))}</p>
          <div class="grid2"><div><h5>${L('Cara pandangnya', 'Distinctive strengths')}</h5>${list(arrX(m, 'keyStrengths'))}</div><div><h5>${L('Contoh kegiatan kerja', 'Typical activities')}</h5>${list(arrX(m, 'typicalActivities'))}</div></div>
          <p class="t-small"><b>${L('Kemampuan tambahan yang perlu dilatih', 'Extra competencies worth building')}:</b> ${esc(arrX(m, 'additionalCompetenciesNeeded').join(', '))}</p>
          <a class="link t-small" href="${kampusLink(X(m, 'majorName'))}">${L('Cari info kampus untuk jurusan ini', 'Find campus info for this major')}</a></div></details>`).join('')}</div>`)}
        ${X(c, 'alternativePathways') ? `<p class="t-small muted">${esc(X(c, 'alternativePathways'))}</p>` : ''}
      </div>
      <p class="callout callout--sun">${icon('route')}<span>${L('Ingat: satu pekerjaan bisa dicapai dari banyak jurusan. Pilih jalur yang paling kamu minati.', 'Remember: one job can be reached from many majors. Pick the path that interests you most.')}</span></p>
      ${fold('contohsdm', L('Contoh: lima jurusan, satu bidang kerja SDM', 'Example: five majors, one field of work, HR'), 'users', 'sky', `<dl class="sdm">${SDM.map(([a, b, d, e]) => `<div><dt>${L(a, b)}</dt><dd>${L(d, e)}</dd></div>`).join('')}</dl><p class="t-small">${L('Tidak ada jurusan yang mutlak lebih unggul. Masing-masing punya kekuatan yang berbeda.', 'No single major is better than the rest; each brings a different strength.')}</p>`)}
      ${fold('caraide', L('Bagaimana ide kariermu disusun', 'How your career ideas are chosen'), 'info', 'sky', `<ol class="flow">${P.funnel ? `<li><span class="num">1</span>${L(`Pilihanmu di ${R.order.length} situasi`, `Your choices in ${R.order.length} situations`)}</li><li><span class="num">2</span>${L('Jurusan yang paling cocok dari corongmu', 'The majors your funnel ranked highest')}</li><li><span class="num">3</span>${L('Pekerjaan tempat beberapa jurusan itu bertemu', 'Jobs where several of those majors meet')}</li>` : `<li><span class="num">1</span>${L('Pilihanmu di 30 situasi', 'Your choices in 30 situations')}</li><li><span class="num">2</span>${L('Kebiasaan & kemampuan yang paling sering muncul', 'The habits and competencies that show up most')}</li><li><span class="num">3</span>${L('Bidang kerja yang memakai kombinasi itu', 'Fields of work that use that mix')}</li>`}<li><span class="num">4</span>${L('Beberapa jurusan yang bisa mengantarmu ke sana', 'Several majors that can lead you there')}</li></ol>`)}`;
  }

  /* the career at the centre, the majors that lead to it around it */
  function hub(c) {
    const ms = (c.supportingMajors || []).slice(0, 6); const n = ms.length; if (!n) return '';
    const pos = ms.map((m, k) => { const a = (-90 + (360 / n) * k + (n % 2 ? 0 : 180 / n)) * Math.PI / 180; return [50 + 38 * Math.cos(a), 50 + 38 * Math.sin(a)]; });
    return `<div class="chub" aria-label="${L(`${n} jurusan menuju ${X(c, 'title')}`, `${n} majors leading to ${X(c, 'title')}`)}" role="group">
      <svg class="chub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${pos.map(([x, y]) => `<line x1="50" y1="50" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`).join('')}</svg>
      <div class="chub__core"><span class="chub__ic" aria-hidden="true">${esc(c.icon || '')}</span><b>${esc(X(c, 'title'))}</b><span class="mono">${c.matchScore}% ${L('cocok', 'match')}</span></div>
      ${ms.map((m, k) => `<button type="button" class="chub__node" style="left:${pos[k][0].toFixed(1)}%;top:${pos[k][1].toFixed(1)}%" data-path="${k}"><b>${esc(X(m, 'majorName'))}</b><small>${esc(tierName(m.relevanceTier))}</small></button>`).join('')}
    </div><p class="t-small muted chub__note">${L('Ketuk satu jurusan untuk membaca kenapa ia mengarah ke pekerjaan ini.', 'Tap a major to read why it leads to this work.')}</p>`;
  }

  /* card 4: the stage guide, the target check, the 13 fields, three majors, the catalogue */
  const affinity = a => a === 'high' ? [L('Sangat sesuai', 'Strong Alignment'), 'leaf'] : a === 'moderate' ? [L('Bisa Dijembatani', 'Good Bridge Available'), 'sun'] : [L('Butuh Penyesuaian Bertahap', 'New Exploration Stretch'), 'coral'];
  let TARGETS = null; const targets = () => TARGETS || (TARGETS = E.getAllTargetChoiceOptions());
  const SHORT = { alam_matematika: ['MIPA & Sains', 'Math & Science'], komputer_ti: ['Komputer & TI', 'Computer & IT'], teknik_rekayasa: ['Teknik', 'Engineering'], kesehatan_kedokteran: ['Kesehatan', 'Health & Med'], pertanian_hayati: ['Pertanian', 'Agri & Bio'], lingkungan_kebumian: ['Lingkungan', 'Earth & Env'], sosial_politik: ['Sosial & Politik', 'Social & Policy'], psikologi_perilaku: ['Psikologi', 'Psychology'], ekonomi_bisnis: ['Ekonomi & Bisnis', 'Business & Econ'], hukum_tatakelola: ['Hukum', 'Law & Gov'], pendidikan_keguruan: ['Pendidikan', 'Education'], bahasa_sastra: ['Bahasa & Sastra', 'Language & Lit'], seni_kreatif: ['Seni & Desain', 'Arts & Creative'] };
  /* every major, with the ones this run did not ask about (added in v122) */
  const catAll = () => [...(P.allIndonesianMajorMatches || []), ...(P.laterMajorMatches || [])];
  /* the cluster score, as the app's DisciplineClusterRadarChart computes it */
  const clusters = () => E.DISCIPLINE_CLUSTERS.filter(c => c.id !== 'all').map(c => {
    const top3 = (P.allIndonesianMajorMatches || []).filter(m => m.disciplineCluster === c.name || m.disciplineCluster_en === c.name_en).sort((a, b) => ((b.matchScoreExact || b.matchScore) - (a.matchScoreExact || a.matchScore))).slice(0, 3);
    const score = top3.length ? top3[0].matchScore : 35; /* a field is as strong as its best-fitting major, so the top field always holds the top major */
    const level = score >= 80 ? L('Sangat Tinggi (Prioritas Utama)', 'Very High (Primary Alignment)') : score >= 65 ? L('Tinggi (Potensi Kuat)', 'High (Strong Potential)') : score >= 50 ? L('Sedang (Alternatif Terbuka)', 'Moderate (Open Alternative)') : L('Layak dijelajahi', 'Exploratory');
    return { ...c, score, exact: top3.length ? (top3[0].matchScoreExact || top3[0].matchScore) : 35, level, top3, short: SHORT[c.id] ? SHORT[c.id][DH.lang === 'en' ? 1 : 0] : c.name };
  });
  /* SMP: the two doors side by side, the recommended one first, each with the field inside it */
  function smpCols() {
    const st = stage.smpTrack || { smkMajors: [] }; const t = smpTrack();
    const sma = { key: 'SMA', tag: t === 'SMA' ? L('Disarankan', 'Recommended') : t === 'both' ? L('Pilihan 1', 'Option 1') : L('Alternatif', 'Alternative'), title: L('Kalau ke SMA: siapkan mata pelajaran (mapel) ini', 'If SMA: prepare these subjects'), items: smaFields(), detail: subjects, note: X(st, 'smaFocusNote') };
    const smk = { key: 'SMK', tag: t === 'SMK' ? L('Disarankan', 'Recommended') : t === 'both' ? L('Pilihan 2', 'Option 2') : L('Alternatif', 'Alternative'), title: L('Kalau ke SMK: jurusan ini', 'If SMK: this programme'), items: st.smkMajors.map(m => X(m, 'name')), detail: st.smkMajors };
    return t === 'SMK' ? [smk, sma] : [sma, smk];
  }
  /* the school subjects behind the three recommended majors, with where the list comes from */
  const subjectList = () => subjects.length ? `<div class="subjects"><h4 class="minor">${L('Mapel yang mendukung jurusan rekomendasimu', 'Subjects that support your recommended majors')}</h4>
      <div class="grid2">${subjects.map(m => `<div class="soft"><b>${esc(X(m, 'subject'))}</b><p>${esc(X(m, 'reason'))}</p></div>`).join('')}</div><p class="muted subjects__src">${esc(X(stage, 'subjectSource'))}</p></div>` : '';
  function stageGuide() {
    if (phase === 'smp' && stage.smpTrack) { const st = stage.smpTrack; const cols = smpCols(); return `<div class="stagecard smpplan"><span class="sticker sticker--sky">${esc(X(stage, 'phaseLabel'))}</span>
      <ol class="smpplan__steps"><li><span>1</span>${L('Pilih sekolahnya', 'Pick the school')}</li><li><span>2</span>${L('Pilih bidang di dalamnya', 'Pick the field inside it')}</li><li><span>3</span>${L('Kuliah atau kerja nanti', 'University or work later')}</li></ol>
      <h4>${L('Langkah 1', 'Step 1')}: ${esc(stageValue())}</h4><p>${esc(X(st, 'trackHeadline'))}. ${esc(X(st, 'trackReasoning'))}</p>
      <h4 class="minor">${L('Langkah 2: bidang di dalamnya', 'Step 2: the field inside it')}</h4>
      <div class="smpplan__cols">${cols.map((c, i) => `<div class="pcard pcard--${i ? 'sun' : 'leaf'} smpplan__col"><span class="sticker sticker--${i ? 'sun' : 'leaf'}">${esc(c.tag)}</span><h4>${esc(c.title)}</h4>
        ${c.key === 'SMA' ? `<ol class="mlist">${c.detail.filter((m, k, a) => a.findIndex(w => X(w, 'subject') === X(m, 'subject')) === k).slice(0, 3).map(m => `<li><span><b>${esc(X(m, 'subject'))}</b><small>${esc(X(m, 'reason'))}</small></span></li>`).join('')}</ol>${c.note ? `<p class="t-small">${esc(c.note)}</p>` : ''}`
          : `<ol class="mlist">${c.detail.slice(0, 3).map(m => `<li><span><b>${esc(X(m, 'name'))}</b><small>${esc(X(m, 'whyFit'))}</small></span><b class="mono">${m.matchScore}%</b></li>`).join('')}</ol>`}</div>`).join('')}</div>
      <p class="callout callout--sky">${icon('graduation-cap')}<span>${L('Langkah 3 belum perlu diputuskan sekarang. Jurusan kuliah yang cocok tetap ada di bawah sebagai gambaran jauh ke depan.', 'Step 3 does not need deciding now. The university majors that fit you are further down, as a long view.')}</span></p></div>`; }
    const parts = [];
    const sf = stage.smaFinalNote; if (sf) parts.push(`<div class="stagecard"><span class="sticker sticker--sky">${esc(X(stage, 'phaseLabel'))}</span>${subjectList()}<h4>${esc(X(sf, 'headline'))}</h4>
      <div class="grid3">${sf.pathOptions.map((o, i) => `<div class="pcard pcard--${['sky', 'sun', 'leaf'][i % 3]}"><h4>${esc(X(o, 'title'))}</h4><p>${esc(X(o, 'desc'))}</p></div>`).join('')}</div></div>`);
    if (enginePhase === 'sma_early' && stage.smaEarly) { const se = stage.smaEarly; parts.push(`<div class="stagecard"><span class="sticker sticker--sky">${L('Bekal di kelas 10–11', 'To prepare in grades 10–11')}</span><h4>${esc(X(se, 'headline'))}</h4>
      ${subjectList()}
      <h4 class="minor">${L('Ide ekstrakurikuler', 'Extracurricular ideas')}</h4>${list(arrX(se, 'extracurricularIdeas'))}</div>`); }
    return parts.join('');
  }
  function targetBox() {
    const tg = target && targets().find(x => x.id === target);
    let res = '';
    if (tg) {
      const own = targetSrc === 'self'; const b = E.evaluateTargetChoiceBridge(tg, P, own ? 'self' : 'parent');
      /* the parents' mode is for talking: no figures, no fit label */
      const plain = s => own ? s : String(s || '').replace(/ (Skor saat ini|Your current score) \(\d+%\)[^.]*\./, L(' Kamu bisa melatihnya pelan-pelan lewat kebiasaan kecil.', ' You can build it gradually with small daily habits.')).replace(/ ?\(\d+%\)/g, ''); const [lab, col] = affinity(b.affinityLevel);
      res = `<div class="tres"><div class="tres__head"><div><span class="t-label">${esc(X(tg, 'kind'))} · ${esc(X(tg, 'cluster'))}</span><h4>${esc(X(tg, 'name'))}</h4></div>${own ? `<span class="sticker sticker--${col}">${esc(lab)} · ${b.fitScore}%</span>` : ''}</div>
        ${own ? `<p>${esc(X(b, 'headline'))}</p>` : `<p>${L('Harapan orang tua dan keinginanmu sama-sama layak didengar. Mulai dari pertanyaan ini, tanpa harus langsung memutuskan.', "Your parents' hopes and your own wishes both deserve to be heard. Start with these questions; nothing has to be decided right away.")}</p>
        <ul class="dots">${[L(`Apa yang membuat Ayah/Ibu berharap aku mengambil ${esc(X(tg, 'name'))}?`, `What makes you hope I will take ${esc(X(tg, 'name'))}?`), L('Bagian mana dari diriku yang menurut Ayah/Ibu cocok di sana?', 'Which part of me do you think would suit it?'), L('Boleh aku cari tahu dulu isi kuliahnya, lalu kita bahas lagi?', 'May I find out what the course is like first, and then we talk again?')].map(q => `<li>${q}</li>`).join('')}</ul>`}
        <div class="grid2"><div class="soft soft--leaf"><h5>${icon('check')}${L('Kekuatanmu yang sudah mendukung', 'Strengths that already support it')}</h5><ul>${b.supportingPoints.map(p => `<li><b>${esc(X(p, 'competencyName'))}${own ? ` (${p.score})` : ''}</b>: ${esc(plain(X(p, 'whyItHelps')))}</li>`).join('') || `<li>–</li>`}</ul></div>
        <div class="soft soft--sun"><h5>${icon('sunrise')}${L('Yang perlu disiapkan pelan-pelan', 'What to build up slowly')}</h5><ul>${b.adaptationPoints.map(p => `<li><b>${esc(X(p, 'competencyName'))}${own ? ` (${p.score})` : ''}</b>: ${esc(plain(X(p, 'gentleAdvice')))}</li>`).join('') || `<li>–</li>`}</ul></div></div>
        ${b.bridgingAlternatives.length ? `<h5>${L('Pilihan lain yang mirip', 'Bridging alternatives')}</h5><div class="grid2">${b.bridgingAlternatives.slice(0, 2).map(a => `<div class="soft"><b>${esc(X(a, 'name'))}${own ? ` · ${a.matchScore}%` : ''}</b><p>${esc(plain(X(a, 'whyBridge')))}</p></div>`).join('')}</div>` : ''}
        <p><button class="link" type="button" data-target="">${L('Cek jurusan lain', 'Check another choice')}</button></p></div>`;
    }
    const quick = ['Kedokteran', 'Informatika', 'Psikologi', 'Akuntansi', 'Arsitektur', 'Desain Komunikasi Visual', 'Hukum', 'Teknik Mesin'].map(q => targets().find(x => x.kind.startsWith('Kuliah') && x.name.startsWith(q))).filter(Boolean).slice(0, 6);
    return `<div class="target" id="cek-target">${sub(L('Cek Pilihan Incaran (opsional)', 'Check a target choice (optional)'), 'target', 'coral')}
      <div class="seg" role="group" aria-label="${L('Asal pilihan', 'Whose target')}"><button type="button" data-src="self" aria-pressed="${targetSrc === 'self'}">${L('Incaran Sendiri', 'My own target')}</button><button type="button" data-src="parent" aria-pressed="${targetSrc === 'parent'}">${L('Harapan Orang Tua', "My parents' hope")}</button></div>
      <div class="combo"><label class="t-label" for="target-q">${L('Cari jurusan kuliah atau SMK', 'Search a university major or SMK programme')}</label>
        <input id="target-q" role="combobox" aria-expanded="false" aria-controls="target-list" aria-autocomplete="list" autocomplete="off" placeholder="${L('Contoh: Informatika, Keperawatan, Tata Boga', 'For example: Informatics, Nursing, Culinary')}">
        <ul id="target-list" role="listbox" hidden></ul></div>
      ${tg ? '' : `<p class="t-small muted">${L('Contoh cepat', 'Quick examples')}:</p><div class="chips">${quick.map(q => `<button type="button" class="chip chip--btn" data-target="${esc(q.id)}">${esc(X(q, 'name'))}</button>`).join('')}</div>`}
      ${res}</div>`;
  }
  /* the 13 fields, as the app's DisciplineClusterRadarChart shows them: all 13 or the 6 strongest */
  function clusterSection() {
    const cl = clusters(); const sorted = [...cl].sort((a, b) => b.exact - a.exact); const top6 = sorted.slice(0, 6);
    const shown = clScope === 'top6' ? top6 : cl; const act = cl.find(c => c.id === clPick) || sorted[0];
    const t0 = act.top3[0];
    const reason = t0 ? L(`Kesesuaian di rumpun ini didorong oleh minat kuat pada jurusan ${t0.majorName} (${t0.matchScore}%).`, `Alignment in this cluster is anchored by strong resonance with ${t0.majorName_en || t0.majorName} (${t0.matchScore}%).`)
      : L('Rumpun lain yang bisa kamu lihat-lihat juga.', 'An exploratory alternative cluster for future multidisciplinary study.');
    return `${sub(L('Kecocokanmu di Tiap Rumpun Ilmu', 'Your tendency across the fields of study'), 'target', 'leaf')}
      <div class="clhead"><p class="muted">${L('Seberapa cocok kebiasaanmu dengan 13 rumpun ilmu di perguruan tinggi Indonesia. Pilih satu rumpun untuk melihat jurusan teratasnya.', 'Your natural fit across the 13 higher-education fields in Indonesia. Pick a field to see its top majors.')}</p>
        <div class="seg" role="group" aria-label="${L('Rumpun yang ditampilkan', 'Fields shown')}"><button type="button" data-scope="all" aria-pressed="${clScope === 'all'}">${L('Semua 13 Rumpun', 'All 13 fields')}</button><button type="button" data-scope="top6" aria-pressed="${clScope === 'top6'}">${L('6 Rumpun Terkuat', 'Top 6 strongest')}</button></div></div>
      <div class="radarbox">${DH.radar(shown.map(c => c.score), shown.map(c => c.short), { size: 560, pad: 128, label: clScope === 'top6' ? L('Radar 6 rumpun terkuat', 'The 6 strongest fields') : L('Radar 13 rumpun ilmu', '13 fields of study') })}
        <ol class="cllist">${(clScope === 'top6' ? top6 : sorted).map((c, i) => `<li><button type="button" data-cl="${c.id}" aria-pressed="${c.id === act.id}"><span class="cllist__n mono">${n2(i + 1)}</span><span class="cllist__name">${esc(c.icon)} ${esc(c.short)}</span>${meter(c.score)}<b class="mono">${c.score}%</b></button></li>`).join('')}</ol></div>
      <div class="clsel" aria-live="polite">
        <div class="clsel__head"><span class="clsel__ic" aria-hidden="true">${esc(act.icon)}</span><div><span class="t-label">${L('Rumpun pilihan', 'Selected field')}</span><h4>${esc(X(act, 'name'))}</h4></div><b class="clsel__score">${act.score}%</b></div>
        <p><span class="chip">${esc(act.level)}</span></p><p>${esc(reason)}</p>
        ${act.top3.length ? `<h5>${L('Jurusan teratas di rumpun ini', 'Top majors in this field')}</h5><ol class="mlist">${act.top3.map(m => `<li><span>${esc(X(m, 'majorName'))}</span><b class="mono">${m.matchScore}%</b></li>`).join('')}</ol>` : ''}
        <button class="btn btn--primary btn--sm" type="button" data-catalog data-catalog-cl="${act.id}">${L(`Buka Jurusan ${esc(act.short)} di Katalog`, `Open ${esc(act.short)} majors in the catalogue`)}</button></div>`;
  }
  /* the standings: the best-fitting majors (SMP: SMK programmes) as a ranked board */
  function standings() {
    const smp = phase === 'smp' && stage.smpTrack;
    const rows = smp ? stage.smpTrack.smkMajors.map(m => [X(m, 'name'), X(m, 'cluster'), m.matchScore])
      : [...(P.allIndonesianMajorMatches || [])].sort((a, b) => b.matchScore - a.matchScore).slice(0, 5).map(m => [X(m, 'majorName'), X(m, 'disciplineCluster'), m.matchScore]);
    if (!rows.length) return '';
    return `<div class="stand"><div class="stand__head"><p class="chap__k">${icon('trophy')}${L('Papan klasemen', 'Standings')}</p><h3 class="sonar__h">${smp ? L('Jurusan SMK yang paling cocok denganmu', 'The SMK programmes that fit you best') : L(`${rows.length} jurusan teratas untukmu`, `Your top ${rows.length} majors`)}</h3></div>
      <ol class="stand__list">${rows.map(([nm, cl, sc], i) => `<li class="stand__row${i === 0 ? ' is-top' : ''}"><span class="stand__rank">${i + 1}</span><span class="stand__name"><b>${esc(nm)}</b><small>${esc(cl || '')}</small></span><span class="stand__bar" aria-hidden="true"><i style="--v:${Math.max(4, Math.min(100, sc))}%"></i></span><b class="stand__pct mono">${sc}%</b></li>`).join('')}</ol>
      <p class="t-small muted" style="margin:10px 0 0">${L('Persentase menunjukkan seberapa sering kebiasaanmu cocok dengan kegiatan di jurusan itu, bukan peluang diterima.', 'The percentage shows how often your habits match the work of that major, not your chance of being admitted.')}</p></div>`;
  }
  /* realistic and idealistic majors (assets/data/jalur-kerja.js): the student's own ranking first, then split by how the work is found */
  function jalurKerja() {
    const J = window.DH_JALUR; if (!J) return '';
    const { realistis, idealis } = J.pick(P.allIndonesianMajorMatches); if (!realistis.length && !idealis.length) return '';
    const T = a => a[DH.lang === 'en' ? 1 : 0];
    const item = (m, i, a) => { const g = J.of[m.majorId], twin = a.slice(0, i).find(x => J.of[x.majorId] === g); return `<li class="jk__it"><h5>${esc(X(m, 'majorName'))}</h5><p class="t-small jk__m">${m.matchScore}% ${L('cocok dengan jawabanmu', 'match with your answers')}${m.jauh ? L(' · lebih jauh dari pilihan utamamu', ' · further from your top matches') : ''}</p>
      <dl><dt>${L('Contoh kerja setelah berpengalaman', 'Example work once experienced')}</dt><dd>${esc(arrX(m, 'careerOpportunities').slice(0, 2).join(', '))}</dd>${twin ? `<dt>${L('Awal karier dan persiapan', 'Early career and preparation')}</dt><dd>${L(`Mirip dengan ${esc(X(twin, 'majorName'))} di atas.`, `Similar to ${esc(X(twin, 'majorName'))} above.`)}</dd>` : `<dt>${L('Awal karier', 'Early career')}</dt><dd>${T(g.awal)}</dd><dt>${L('Mulai dari sekarang', 'Start now')}</dt><dd>${T(g.siap)}</dd>${g.jembatan ? `<dt>${L('Jembatan', 'Bridge')}</dt><dd>${T(g.jembatan)}</dd>` : ''}`}</dl></li>`; };
    const col = (kind, h, tag, list, few) => `<section class="jk__col jk__col--${kind}"><h4>${h}</h4><p class="jk__tag">${tag}</p>${list.length ? `<ul class="jk__list">${list.map(item).join('')}</ul>` : ''}${list.some(m => m.jauh) ? `<p class="t-small jk__few">${few}</p>` : ''}</section>`;
    const few = L('Jurusan yang ditandai "lebih jauh" kami tampilkan sebagai bahan perbandingan, karena jawabanmu lebih banyak mengarah ke bidang lain.', 'Majors marked “further” are here for comparison, because more of your answers point to other fields.');
    const nm = k => tiers.filter(m => (J.of[m.majorId] || {}).kind === k).map(m => esc(X(m, 'majorName')));
    const tengah = nm('tengah'), belum = nm('belum'), and = a => a.length > 1 ? a.slice(0, -1).join(', ') + L(' dan ', ' and ') + a[a.length - 1] : a[0];
    return `<div class="jk" id="jalur-kerja">${sub(L('Pilihan realistis dan idealis jurusanmu', 'Your realistic and idealistic majors'), 'compass', 'leaf')}
      <p class="jk__intro">${L('Urutannya mengikuti kecocokan dengan jawabanmu, lalu kami bagi dua menurut jalur kerjanya. Pembagian ini tidak menilai kemampuanmu, dan kamu tetap boleh memilih dari sisi mana pun.', 'The order follows your match, then we split the majors by how the work is found. It says nothing about your ability, and you are free to choose from either side.')}</p>
      <div class="jk__cols">${col('r', L('Realistis', 'Realistic'), L('Pintu kerjanya lebih banyak', 'More ways into work'), realistis, few)}${col('i', L('Idealis', 'Idealistic'), L('Dekat di hati, perlu strategi', 'Close to your heart, needs a strategy'), idealis, few)}</div>
      ${tengah.length ? `<p class="t-small">${L(`${and(tengah)} ada di tengah: peluang kerjanya ada, tetapi gaji awal atau jalurnya perlu kamu cari tahu lebih dulu.`, `In between: ${and(tengah)}. There is work, but look into the early pay or the route first.`)}</p>` : ''}
      ${belum.length ? `<p class="t-small">${L(`${and(belum)} belum kami golongkan karena datanya belum cukup.`, `We have not placed ${and(belum)} yet, because there is not enough data.`)}</p>` : ''}
      <details class="jk__how"><summary>${L('Bagaimana kami membaginya?', 'How did we split them?')}</summary><p class="t-small">${L(`Kami melihat banyaknya tempat kerja, penghasilan di awal karier, kejelasan jalur masuk, serta biaya dan lama kuliahnya. Pembagian ini penilaian tim Dermaga Harapan per ${J.date.id} dan belum ditinjau guru BK atau ahli ketenagakerjaan. Kondisi tiap kampus dan daerah bisa berbeda.`, `We looked at how many places hire, pay early in a career, how clear the way in is, and the cost and length of study. The split is the Dermaga Harapan team’s own judgement as of ${J.date.en}, and no school counsellor or labour-market expert has reviewed it yet. Campuses and regions differ.`)}</p><p class="t-small">${L('Bahan bacaan: tracer study 2025 UI, ITB, UGM, dan UNY (alumni beberapa kampus negeri di Jawa); BPS, Keadaan Ketenagakerjaan Agustus 2026; LPEM FEB UI, Juli 2026. Belum ada data nasional per jurusan yang kami temukan.', 'Read for this: 2025 tracer studies of UI, ITB, UGM and UNY (graduates of a few state campuses in Java); BPS labour report, August 2026; LPEM FEB UI, July 2026. We found no national data per major.')}</p></details></div>`;
  }
  function c4() {
        const tabs = [L('Yang Dipelajari', 'Curriculum & study'), L('Kekuatan & Kemampuan', 'Dimensions & competencies'), L('Peluang & Kampus', 'Prospects & campuses')];
    const COLS = ['sun', 'sky', 'leaf'];
    const HOOK = [L('Paling cocok untukmu', 'Your best match'), L('Alternatif yang juga kuat', 'A strong alternative'), L('Layak kamu jelajahi', 'Worth exploring')];
    const paths = `${sub(L('Jurusan yang cocok untukmu', 'The majors that fit you'), 'graduation-cap', 'sun')}
      <div class="majors" id="jalur3">${tiers.map((m, i) => `<article class="majorcard majorcard--${COLS[i]} majorcard--r${i + 1}">
        <div class="mrank"><span class="mrank__n" aria-hidden="true">${i + 1}</span><span class="mrank__t"><small>${L('Rekomendasi', 'Recommendation')} ${i + 1}</small><b>${HOOK[i]}</b></span></div>
        <h4>${esc(X(m, 'majorName'))}</h4><p class="t-small muted">${esc(X(m, 'category'))} · ${esc(X(m, 'disciplineCluster'))} · ${m.matchScore}%</p>
        <p>${esc(X(m, 'matchReason'))}</p>
        <a class="btn btn--secondary btn--sm" href="${kampusLink(X(m, 'majorName'))}">${L('Cari info jadwal seleksi, biaya kuliah (UKT) & skor UTBK', 'Find admissions dates, fees and UTBK scores')}</a>
        ${fold('maj' + i, `${L('Lihat detail', 'See the details')}<span class="sr-only">: ${esc(X(m, 'majorName'))}</span>`, '', '', `<div class="subtabs" role="tablist" aria-label="${esc(X(m, 'majorName'))}">${tabs.map((tl, k) => `<button role="tab" type="button" aria-selected="${subTab[i] === k}" data-sub="${i}:${k}">${esc(tl)}</button>`).join('')}</div>
        <div class="subpanel">${subTab[i] === 0 ? `<p>${esc(X(m, 'whatIsStudied'))}</p><p class="t-small"><b>${L('Hal untuk dijelajahi', 'Things to explore')}:</b> ${esc(X(m, 'thingsToExplore'))}</p>`
          : subTab[i] === 1 ? `<h5>${L('Kekuatanmu yang mendukung', 'Profile dimensions behind it')}</h5>${list(arrX(m, 'supportingProfileDimensions'))}<h5>${L('Kemampuan yang akan terasah', 'Competencies you would build')}</h5>${list(arrX(m, 'developedCompetencies'))}`
          : `<h5>${L('Peluang kerja', 'Job prospects')}</h5>${list(arrX(m, 'careerOpportunities'))}<h5>${L('Kampus (ketuk untuk mencari info)', 'Campuses (tap to research)')}</h5><ul class="chips">${(m.topInstitutions || []).map(u => `<li><a class="chip chip--btn" href="${kampusLink(u)}">${esc(u)}</a></li>`).join('')}</ul>`}</div>
        ${X(m, 'reflectiveDisclaimer') ? `<p class="t-small muted">${esc(X(m, 'reflectiveDisclaimer'))}</p>` : ''}`)}</article>`).join('')}</div>${jalurKerja()}`;
    const guide = stageGuide();
    return `${phase === 'smp' ? `${sub(L('Arah setelah SMP', 'Your next step after SMP'), 'compass', 'sky')}${guide}${fold('jurusan', L('Jurusan kuliah yang cocok, untuk nanti', 'University majors that fit, for later'), 'graduation-cap', 'sun', paths)}` : `${paths}${guide ? fold('jenjang', L('Panduan sesuai jenjangmu, termasuk mapel', 'Guidance for your stage, subjects included'), 'compass', 'sky', guide) : ''}`}
      ${fold('target', L('Cek pilihan incaranmu', 'Check a choice you have in mind'), 'target', 'coral', targetBox())}
      ${fold('klasemen', phase === 'smp' ? L('Papan klasemen jurusan SMK', 'SMK programme standings') : L('Papan klasemen jurusan', 'Major standings'), 'trophy', 'sun', standings())}
      ${fold('rumpun', L('Kecocokanmu di tiap rumpun ilmu', 'Your tendency across the fields of study'), 'layout-grid', 'leaf', clusterSection())}
      ${pickHtml()}
      ${fold('kelompok', L('Kelompok jurusan', 'Groups of majors'), 'layout-grid', 'coral', `<div class="grid3">${[['Saintek', P.recommendedSaintek, 'sky'], ['Soshum', P.recommendedSoshum, 'coral'], [L('Lintas bidang', 'Interdisciplinary'), P.recommendedInterdisciplinary, 'leaf']].map(([h, arr, col]) => `<div class="pcard pcard--${col}"><h4>${esc(h)}</h4><ol class="mlist">${(arr || []).map(m => `<li><span>${esc(X(m, 'name'))}</span><b class="mono">${m.matchScore}%</b></li>`).join('')}</ol></div>`).join('')}</div>`)}
      <div class="dlcard"><span class="dlcard__ic">${icon('search')}</span><div><h4>${L('Katalog Eksplorasi', 'Exploration catalogue')}</h4><p class="muted">${L(`Semua ${catAll().length} jurusan dengan persentase kecocokanmu, 6 rumpun terkuatmu, dan saringan 13 rumpun ilmu.`, `All ${catAll().length} majors with your match percentage, your 6 strongest fields and a filter for all 13.`)}</p></div><button class="btn btn--primary" type="button" data-catalog>${L('Buka katalog', 'Open the catalogue')}</button></div>`;
  }

  /* card 5: SWOT, what we notice, growth, the three experiments, the talk card */
  const TALK = {
    parent: [b2('Orang Tua', 'Parents'), b2('Ayah/Ibu,', 'Hi Mom & Dad,'), [b2('Dari kebiasaan kuat di hasil ini, mana yang paling mirip dengan keseharianku di rumah menurut Ayah/Ibu?', 'Which part of these habits feels closest to what you see in me at home?'), b2('Boleh aku coba 1 eksperimen kecil minggu ini untuk menguji minatku?', 'Can I try 1 small activity from my weekly experiments for the next two weeks?'), b2('Kalau Ayah/Ibu punya harapan jurusan tertentu, yuk kita cari titik temunya bersama hasil ini.', 'What are your hopes for my next school/major step so we can find common ground?')]],
    bk: [b2('Guru BK', 'Counselor (BK)'), b2('Yth. Bapak/Ibu Guru BK,', 'Dear Counseling Teacher (Guru BK),'), [b2('Melihat 2 kebiasaan utamaku dan cara belajarku, kegiatan atau mapel apa di sekolah yang paling pas buat kuuji?', 'Based on my top two habits and study style, which school activities help me test them?'), b2('Kalau pilihanku agak beda dari harapan orang tua, bagaimana cara menjembataninya secara objektif?', 'If my choice differs from my parents’ expectation, how can we bridge both objectively?')]],
    homeroom: [b2('Wali Kelas', 'Homeroom Teacher'), b2('Yth. Bapak/Ibu Wali Kelas,', 'Dear Homeroom Teacher,'), [b2('Di tugas kelas atau kelompok, peran apa yang paling cocok untuk mengasah kebiasaanku ini?', 'In class projects, which role helps me grow most given my top strengths?'), b2('Adakah ekskul atau lomba di sekolah yang sesuai dengan arah minat ini?', 'Are there school clubs or competitions aligned with this direction?')]],
    mentor: [b2('Kakak / Mentor', 'Senior / Mentor'), b2('Halo Kak / Mentor,', 'Hi Senior / Mentor,'), [b2('Waktu pertama kali masuk jurusan/bidang itu, hal apa yang paling tidak terduga dalam kesehariannya?', 'What surprised you most day-to-day when you entered this major/work field?'), b2('Dari kebiasaan utamaku di sini, mana yang paling terpakai di bidangmu?', 'Which habit from my profile looks most helpful in your field?')]]
  };
  function b2(id, en) { return { id, en }; }
  const targetDirection = () => phase === 'smp' ? `${stageValue()}${stageSub() ? ` (${stageSub()})` : ''}` : primary ? X(primary, 'majorName') : '-';
  /* the app's own share text (OptionalDiscussionCard) */
  function summaryText() {
    const tl = TALK[talkTo]; const grade = R.bio.grade ? DH.gradeLabel(R.bio.grade) : '-';
    const h1 = dna[0] ? X(dna[0], 'name') : '-', h2 = dna[1] ? X(dna[1], 'name') : '-'; const mode = X(learn, 'title') || '-';
    const qs = tl[2].map(q => `- ${t(q)}`).join('\n');
    return DH.lang === 'en'
      ? `${t(tl[1])}\n\nHere is my brief self-discovery summary from Dermaga Harapan (${name} · ${grade}):\n• Top 2 Habits: ${h1} & ${h2}\n• How I like to learn: ${mode}\n• Current Stage Direction: ${targetDirection()}\n\nQuestions I would love to discuss:\n${qs}`
      : `${t(tl[1])}\n\nIni ringkasan singkat hasil refleksi diriku dari Dermaga Harapan (${name} · ${grade}):\n• 2 Kebiasaan Terkuat: ${h1} & ${h2}\n• Cara Belajar yang Kusuka: ${mode}\n• Arah Tahap Saat Ini: ${targetDirection()}\n\nHal yang ingin aku obrolkan:\n${qs}\n\n(Catatan: ini gambaran awal dari pola pilihanku, bukan keputusan akhir.)`;
  }
  function c5() {
    const sw = P.swotAnalysis || {};
    const box = (cls, h, ic, items, extra) => `<div class="swot__box swot__box--${cls}"><h4>${icon(ic)}${h}</h4>${(items || []).map(it => `<div class="swot__it"><b>${esc(X(it, 'title'))}</b><p>${esc(X(it, 'explanation'))}</p>${extra ? extra(it) : ''}</div>`).join('')}</div>`;
    const tl = TALK[talkTo];
    const xs = stage.weeklyExperiments || []; const done = LS.get('dh_exp', []); const nDone = xs.filter(x => done.includes(x.title)).length;
    return `<div class="logbook" id="logbook"><div class="logbook__head"><div><p class="chap__k">${icon('list-checks')}${L('Buku log kapal', "Ship's logbook")}</p><h3 class="sonar__h">${L('3 eksperimen kecil minggu ini', '3 small experiments this week')}</h3></div><span class="logbook__count" role="status"><b>${nDone}</b>/${xs.length} ${L('selesai', 'done')}</span></div>
      <ol class="logbook__list">${xs.map((x, i) => `<li class="logbook__it${done.includes(x.title) ? ' is-done' : ''}"><label class="logbook__check"><input type="checkbox" data-exp="${esc(x.title)}"${done.includes(x.title) ? ' checked' : ''}><span class="logbook__box" aria-hidden="true">${icon('check')}</span><span class="sr-only">${L('Tandai selesai', 'Mark as done')}: ${esc(X(x, 'title'))}</span></label>
        <div><p class="logbook__meta"><span class="mono">${n2(i + 1)}</span>${esc(X(x, 'duration'))}</p><h4>${esc(X(x, 'title'))}</h4>${(h => i ? fold('exp' + i, `${L('Caranya', 'How')}<span class="sr-only">: ${esc(X(x, 'title'))}</span>`, '', '', h) : h)(`<p>${esc(X(x, 'howToDoIt'))}</p><p class="ask">${icon('circle-help')}<span><b>${L('Tanya dirimu sendiri', 'Check in with yourself')}:</b> ${esc(X(x, 'selfCheckQuestion'))}</span></p>`)}</div></li>`).join('')}</ol>
      <p class="t-small muted" style="margin:12px 0 0">${L('Centangmu hanya tersimpan di perangkat ini.', 'Your ticks are only saved on this device.')}</p></div>
      ${fold('swot', L('Kekuatan, tantangan, dan peluangmu', 'Your strengths, challenges and chances'), 'layout-grid', 'teal', `
      <div class="swot">${box('leaf', L('Kekuatan', 'Strengths'), 'sparkles', sw.strengths)}
        ${box('sun', L('Yang Bisa Kamu Latih', 'What you can practise'), 'sunrise', sw.weaknesses, it => `<p class="t-small"><b>${L('Langkah', 'Next step')}:</b> ${esc(X(it, 'development_action'))}</p>`)}
        ${box('sky', L('Tempat untuk Mencoba', 'Places to try things'), 'telescope', sw.opportunities, it => `<p class="t-small"><b>${L('Coba', 'Try')}:</b> ${esc(arrX(it, 'suggested_experiments').join(' · '))}</p>`)}
        ${box('coral', L('Tantangan & Cara Mengatasinya', 'Challenges and how to handle them'), 'life-buoy', sw.threats, it => `<p class="t-small">${esc(X(it, 'mitigation'))}</p>`)}</div>`)}
      ${fold('amati', L('Yang kami amati dan ruang bertumbuhmu', 'What we notice and your room to grow'), 'search', 'sky', `
      ${X(P, 'insight') ? `<div class="grid2"><div>${sub(L('Yang Kami Amati', 'What we notice'), 'search', 'sky')}${list(arrX(P, 'whatWeNotice'))}</div><div>${sub(L('Pola Unik Berpikirmu', 'Your distinctive thinking pattern'), 'lightbulb', 'sun')}<p>${esc(X(P, 'insight'))}</p></div></div>` : `<div>${sub(L('Yang Kami Amati', 'What we notice'), 'search', 'sky')}${list(arrX(P, 'whatWeNotice'))}</div>`}
      <div class="grid2"><div>${sub(L('Ruang Bertumbuhmu', 'Your room to grow'), 'sprout', 'leaf')}<p>${esc(X(P, 'growthEdge'))}</p></div><div>${sub(L('Topik untuk Dijelajahi Berikutnya', 'Topics to explore next'), 'map', 'coral')}<ul class="chips">${arrX(P, 'areasToExplore').map(a => `<li class="chip">${esc(a)}</li>`).join('')}</ul></div></div>
      `)}
      ${fold('obrolan', L('Kartu ringkas untuk bahan diskusi', 'A short card to start a conversation'), 'message-square-heart', 'teal', `
      <p class="muted">${L('Opsional, hanya jika kamu ingin.', 'Optional, only if you want to.')}</p>
      <div class="seg seg--wrap" role="group" aria-label="${L('Lawan bicara', 'Who you talk to')}">${Object.entries(TALK).map(([k, v]) => `<button type="button" data-talk="${k}" aria-pressed="${k === talkTo}">${esc(t(v[0]))}</button>`).join('')}</div>
      <div class="talk"><span class="talk__stamp" aria-hidden="true">${icon('mail-check')}<b>DH</b></span><ol>${tl[2].map(q => `<li>${esc(t(q))}</li>`).join('')}</ol><pre class="talk__txt">${esc(summaryText())}</pre>
        <div class="btn-row"><button class="btn btn--primary" type="button" data-copy>${icon('copy')}${L('Salin Ringkasan untuk Chat / WhatsApp', 'Copy the summary for chat / WhatsApp')}</button><span class="t-small" data-copied role="status"></span></div></div>`)}`;
  }

  /* the chapter marker: a slim bar under the header once a chapter opener has scrolled away */
  let chapTick = null;
  function wireChapbar() {
    if (chapTick) { removeEventListener('scroll', chapTick); removeEventListener('resize', chapTick); }
    let raf = 0;
    const run = () => {
      raf = 0; const bar = root.querySelector('.chapbar'); if (!bar) return;
      const navH = (document.querySelector('.nav')?.offsetHeight || 64) + bar.offsetHeight + 8;
      const secs = [...root.querySelectorAll('.rcard')]; if (!secs.length) return;
      let cur = secs[0]; for (const s of secs) if (s.getBoundingClientRect().top <= navH + 40) cur = s;
      const r = cur.getBoundingClientRect(), op = cur.querySelector('.chap')?.getBoundingClientRect();
      const last = secs[secs.length - 1].getBoundingClientRect();
      const on = !!op && op.bottom < navH && last.bottom > navH + 80;
      if (bar.classList.contains('is-on') !== on) { bar.classList.toggle('is-on', on); bar.toggleAttribute('inert', !on); }
      const n = +cur.dataset.ch;
      if (+bar.dataset.ch !== n) {
        bar.dataset.ch = n;
        bar.querySelector('[data-chapbar-n]').textContent = `${n}/5`;
        bar.querySelector('[data-chapbar-t]').textContent = ISLES()[n - 1][0];
        bar.querySelector('[data-chapbar-s]').textContent = CARDS()[n - 1][1];
      }
      bar.querySelectorAll('[data-chjump]').forEach(b => b.toggleAttribute('aria-current', +b.dataset.chjump === n - 1));
      const p = Math.max(0, Math.min(1, (navH - r.top) / Math.max(1, r.height - innerHeight + navH)));
      bar.style.setProperty('--p', p.toFixed(3));
    };
    chapTick = () => { if (!raf) raf = requestAnimationFrame(run); };
    addEventListener('scroll', chapTick, { passive: true }); addEventListener('resize', chapTick);
    root.querySelector('.chapbar')?.setAttribute('inert', '');
    run();
    root.querySelectorAll('[data-chjump]').forEach(b => b.onclick = () => {
      const n = +b.dataset.chjump; const off = (document.querySelector('.nav')?.offsetHeight || 64) + 12;
      if (mode === 'tab') { card = n; report(); }
      const el = mode === 'tab' ? root.querySelector('.cardnav') : document.getElementById(`card-${n}`);
      el && window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - off });
      document.getElementById(`rh-${n}`)?.setAttribute('tabindex', '-1'); document.getElementById(`rh-${n}`)?.focus({ preventScroll: true });
    });
  }
  function wireReport() {
    wireChapbar();
    root.querySelectorAll('[data-card]').forEach(b => b.onclick = () => { const n = +b.dataset.card; if (n < 0 || n > 4) return; const fromFoot = !!b.closest('.cardfoot'); card = n; report(); if (fromFoot) { const nav = root.querySelector('.cardnav'); nav && window.scrollTo({ top: nav.getBoundingClientRect().top + scrollY - 80 }); } document.getElementById(`tab-${card}`)?.focus({ preventScroll: fromFoot }); });
    const tl = root.querySelector('[role="tablist"].tabs:not(.ctabs--cards)');
    if (tl && mode === 'tab') tl.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); card = (card + d + 5) % 5; report(); document.getElementById(`tab-${card}`).focus(); });
    root.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { const n = +b.dataset.goto; const anchor = b.dataset.anchor;
      if (mode === 'tab') { card = n; report(); } const el = unfold(document.getElementById(anchor || (mode === 'tab' ? '' : `card-${n}`))) || root.querySelector('.cardnav'); el && window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90 }); });
    root.querySelectorAll('[data-path]').forEach(b => b.onclick = () => { const d = document.getElementById(`path-${b.dataset.path}`); if (!d) return; unfold(d); d.open = true; d.scrollIntoView({ block: 'center' }); d.querySelector('summary')?.focus({ preventScroll: true }); });
    root.querySelectorAll('[data-exp]').forEach(b => b.onchange = () => { const k = b.dataset.exp; let d = LS.get('dh_exp', []).filter(x => x !== k); if (b.checked) d.push(k); LS.set('dh_exp', d); b.closest('.logbook__it').classList.toggle('is-done', b.checked); const c = root.querySelector('.logbook__count b'); if (c) c.textContent = root.querySelectorAll('[data-exp]:checked').length; });
    root.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; LS.set('dh_mode', mode); report(); });
    root.querySelector('[data-replay]').onclick = () => { view = 'story'; slide = 0; render(); window.scrollTo(0, 0); };
    root.querySelectorAll('[data-badge]').forEach(b => b.onclick = () => { badgePick = badgePick === b.dataset.badge ? null : b.dataset.badge; const y = scrollY; report(); window.scrollTo(0, y); const d = root.querySelector('.achs')?.closest('details'); if (d) d.open = true; root.querySelector(`[data-badge="${b.dataset.badge}"]`)?.focus({ preventScroll: true }); });
    root.querySelectorAll('[data-career]').forEach(b => b.onclick = () => { careerTab = +b.dataset.career; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-career="${careerTab}"]`).focus({ preventScroll: true }); });
    const ct = root.querySelector('.ctabs--cards'); if (ct) ct.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); careerTab = (careerTab + d + careers.length) % careers.length; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-career="${careerTab}"]`).focus({ preventScroll: true }); });
    root.querySelectorAll('[data-sub]').forEach(b => b.onclick = () => { const [i, k] = b.dataset.sub.split(':').map(Number); subTab[i] = k; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-sub="${i}:${k}"]`).focus({ preventScroll: true }); });
    root.querySelectorAll('[data-src]').forEach(b => b.onclick = () => { targetSrc = b.dataset.src; const y = scrollY; report(); window.scrollTo(0, y); });
    root.querySelectorAll('[data-target]').forEach(b => b.onclick = () => { target = b.dataset.target || null; report(); const el = document.getElementById('cek-target'); el && window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90 }); if (!target) document.getElementById('target-q')?.focus({ preventScroll: true }); });
    root.querySelectorAll('[data-talk]').forEach(b => b.onclick = () => { talkTo = b.dataset.talk; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-talk="${talkTo}"]`).focus({ preventScroll: true }); });
    const cp2 = root.querySelector('[data-copy]'); if (cp2) cp2.onclick = async () => { const st = root.querySelector('[data-copied]'); try { await navigator.clipboard.writeText(summaryText()); st.textContent = L('Tersalin.', 'Copied.'); } catch { st.textContent = L('Gagal menyalin. Pilih teks dan salin manual.', 'Could not copy. Select the text and copy it.'); } };
    root.querySelectorAll('[data-catalog]').forEach(b => b.onclick = () => { catFilter = b.dataset.catalogCl || 'all'; catalog(); });
    root.querySelectorAll('[data-scope]').forEach(b => b.onclick = () => { clScope = b.dataset.scope; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-scope="${clScope}"]`)?.focus({ preventScroll: true }); });
    root.querySelectorAll('[data-cl]').forEach(b => b.onclick = () => { clPick = b.dataset.cl; const y = scrollY; report(); window.scrollTo(0, y); root.querySelector(`[data-cl="${clPick}"]`)?.focus({ preventScroll: true }); });
    const vc = root.querySelector('[data-verify-cert]'); if (vc) vc.onclick = () => DH.verify(R.cert);
    /* the target combobox over the app's list of university majors and SMK programmes */
    const inp = root.querySelector('#target-q'), lst = root.querySelector('#target-list');
    if (inp) {
      let act = -1, items = [];
      const close = () => { lst.hidden = true; inp.setAttribute('aria-expanded', 'false'); };
      const paint = () => { const q = inp.value.trim().toLowerCase(); items = q ? targets().filter(x => x.searchKeywords.includes(q) || X(x, 'name').toLowerCase().includes(q)).slice(0, 8) : []; act = -1;
        lst.innerHTML = items.map((x, i) => `<li role="option" id="opt-${i}" data-id="${esc(x.id)}">${esc(X(x, 'name'))}<span>${esc(X(x, 'kind'))} · ${esc(X(x, 'cluster'))}</span></li>`).join('') || (q ? `<li role="option" aria-disabled="true">${L('Tidak ada yang cocok', 'No match')}</li>` : '');
        lst.hidden = !q; inp.setAttribute('aria-expanded', String(!!q)); };
      const choose = id => { if (!id) return; target = id; close(); report(); const el = document.getElementById('cek-target'); el && window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90 }); };
      inp.oninput = paint;
      inp.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); act = Math.max(0, Math.min(items.length - 1, act + (e.key === 'ArrowDown' ? 1 : -1))); [...lst.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === act))); inp.setAttribute('aria-activedescendant', `opt-${act}`); }
        else if (e.key === 'Enter') { e.preventDefault(); choose(items[act >= 0 ? act : 0]?.id); } else if (e.key === 'Escape') close(); };
      lst.onclick = e => { const li = e.target.closest('li[data-id]'); if (li) choose(li.dataset.id); };
    }
    wireRate();
  }

  /* the exploration catalogue: every major with the engine's match score for this student (allIndonesianMajorMatches).
     Kept simple on purpose: one search box, the 6 strongest fields as chips, the app's five categories, a sort. */
  function catalog() {
    let dlg = document.getElementById('catalog-dlg');
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'catalog-dlg'; dlg.className = 'dlg dlg--wide dlg--catalog'; dlg.setAttribute('aria-labelledby', 'cat-h'); document.body.appendChild(dlg); }
    const all = catAll(); const cls = clusters(); const top6 = [...cls].sort((a, b) => b.exact - a.exact).slice(0, 6);
    /* a field opened from the radar that is not in the top 6 still gets its own chip, so the filter stays visible */
    const extra = catFilter !== 'all' && !top6.some(c => c.id === catFilter) ? cls.find(c => c.id === catFilter) : null;
    const chips = extra ? [...top6, extra] : top6;
    const best = [...all].sort((a, b) => b.matchScore - a.matchScore).slice(0, 3).map(m => m.majorName);
    const CATS = [['all', L('Semua', 'All')], ['Saintek', 'Saintek'], ['Soshum', 'Soshum'], ['Lintas Disiplin', L('Lintas Bidang', 'Interdisciplinary')], ['Kependidikan & Seni', L('Kependidikan & Seni', 'Education & Arts')], ['Vokasi', L('Vokasi D-4', 'Vocational D-4')]];
    const tier = n => n >= 60 ? 'hi' : n >= 45 ? 'mid' : 'lo';
    const paint = () => {
      const q = (dlg.querySelector('#cat-q').value || '').toLowerCase().trim(); const cl = cls.find(c => c.id === catFilter);
      let items = all.filter(m => (catCat === 'all' || m.category === catCat) && (!cl || m.disciplineCluster === cl.name || m.disciplineCluster_en === cl.name_en)
        && (!q || [m.majorName, m.majorName_en, m.cluster, m.disciplineCluster, m.whatIsStudied, ...(m.careerOpportunities || [])].join(' ').toLowerCase().includes(q)));
      items = items.sort(catSort === 'az' ? (a, b) => X(a, 'majorName').localeCompare(X(b, 'majorName')) : catSort === 'low' ? (a, b) => a.matchScore - b.matchScore : (a, b) => b.matchScore - a.matchScore);
      const busy = q || catFilter !== 'all' || catCat !== 'all';
      dlg.querySelector('.catalog__list').innerHTML = items.map(m => `<a class="catm catm--${tier(m.matchScore)}" href="${kampusLink(X(m, 'majorName'))}">
        <div class="catm__top"><span class="catm__cat">${esc(X(m, 'disciplineCluster') || X(m, 'cluster'))}</span><b class="catm__pct">${m.matchScore}%</b></div>
        ${best.includes(m.majorName) ? `<span class="catm__best">${icon('star')}${L('Paling cocok', 'Best match')}</span>` : ''}
        <h4>${esc(X(m, 'majorName'))}</h4>${meter(m.matchScore)}<p class="catm__txt">${esc(X(m, 'whatIsStudied'))}</p>
        ${arrX(m, 'careerOpportunities').length ? `<p class="catm__job">${icon('briefcase')}<span>${esc(arrX(m, 'careerOpportunities').slice(0, 2).join(', '))}</span></p>` : ''}
        <div class="catm__foot"><span>${esc(X(m, 'category'))}</span><span class="catm__go">${L('Info kampus', 'Campus info')} →</span></div></a>`).join('')
        || `<div class="catalog__empty"><p>${L('Belum ada jurusan yang cocok dengan pencarian ini.', 'No major matches this search yet.')}</p><button class="btn btn--secondary btn--sm" type="button" data-clear>${L('Hapus semua filter', 'Clear all filters')}</button></div>`;
      dlg.querySelector('[data-count]').textContent = L(`${items.length} dari ${all.length} jurusan`, `${items.length} of ${all.length} majors`);
      dlg.querySelectorAll('[data-rf]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.rf === catFilter)));
      dlg.querySelectorAll('[data-cc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cc === catCat)));
      dlg.querySelectorAll('[data-clear]').forEach(b => { b.hidden = !busy && !b.closest('.catalog__empty'); b.onclick = clear; });
    };
    const clear = () => { catFilter = 'all'; catCat = 'all'; dlg.querySelector('#cat-q').value = ''; paint(); dlg.querySelector('#cat-q').focus(); };
    dlg.innerHTML = `<div class="dlg__body catalog">
      <div class="catalog__head"><div><p class="eyebrow">${L('Katalog Eksplorasi', 'Exploration catalogue')}</p><h2 id="cat-h" class="dlg__title">${L(`Jelajahi ${all.length} jurusan kuliah`, `Explore ${all.length} university majors`)}</h2>
        <p class="muted">${L('Angka persen = seberapa cocok jurusan itu dengan profilmu. Angka kecil bukan larangan: semua jurusan tetap boleh kamu jelajahi.', 'The percentage shows how well each major fits your profile. A low figure is not a ban: every major is open to you.')}</p></div>
        <button class="dlg__x" type="button" data-x aria-label="${L('Tutup katalog', 'Close the catalogue')}">✕</button></div>
      <div class="catalog__bar">
        <label class="catalog__search">${icon('search')}<span class="sr-only">${L('Cari jurusan, bidang, atau pekerjaan', 'Search a major, topic or job')}</span><input id="cat-q" type="search" autocomplete="off" placeholder="${L('Cari jurusan, bidang, atau pekerjaan…', 'Search a major, topic or job…')}"></label>
        <label class="catalog__sort"><span>${L('Urutkan', 'Sort')}</span><select id="cat-sort"><option value="match">${L('Paling cocok', 'Best match')}</option><option value="low">${L('Kecocokan terendah', 'Least match')}</option><option value="az">${L('Nama A–Z', 'Name A–Z')}</option></select></label>
      </div>
      <div class="catalog__block"><p class="t-label">${L('Rumpun terkuatmu', 'Your strongest fields')}</p>
        <div class="catalog__filters"><button type="button" data-rf="all">${L('Semua rumpun', 'All fields')}</button>${chips.map(c => `<button type="button" data-rf="${c.id}">${esc(c.icon)} ${esc(c.short)} <span class="mono">${c.score}%</span></button>`).join('')}</div></div>
      <div class="catalog__block"><p class="t-label">${L('Kategori', 'Category')}</p>
        <div class="catalog__filters catalog__filters--cat">${CATS.map(([k, v]) => `<button type="button" data-cc="${k}">${esc(v)}</button>`).join('')}</div></div>
      <div class="catalog__meta"><p class="t-small muted" data-count role="status"></p><button class="link t-small" type="button" data-clear hidden>${L('Hapus filter', 'Clear filters')}</button></div>
      <div class="catalog__list"></div>
      <div class="btn-row catalog__foot"><button class="btn btn--secondary" type="button" data-x>${L('Tutup Katalog', 'Close the catalogue')}</button></div></div>`;
    let tmr; dlg.querySelector('#cat-q').oninput = () => { clearTimeout(tmr); tmr = setTimeout(paint, 120); };
    dlg.querySelector('#cat-sort').value = catSort; dlg.querySelector('#cat-sort').onchange = e => { catSort = e.target.value; paint(); };
    dlg.querySelectorAll('[data-rf]').forEach(b => b.onclick = () => { catFilter = b.dataset.rf; paint(); });
    dlg.querySelectorAll('[data-cc]').forEach(b => b.onclick = () => { catCat = b.dataset.cc; paint(); });
    dlg.querySelectorAll('[data-x]').forEach(b => b.onclick = () => dlg.close());
    paint(); dlg.showModal(); dlg.querySelector('.dlg__body').scrollTop = 0;
  }

  /* ---------------- downloads ---------------- */
  const K = { bg: '#fff6e6', ink: '#1d2340', muted: '#4b5272', acc: '#c43c1f', dark: '#1d2340', sun: '#ffd23f', coral: '#ff6a4d', sky: '#4cb2ff', leaf: '#43c26b', teal: '#14b8a6' };
  const F = (w, s, fam) => `${w} ${s}px ${fam === 'd' ? '"Plus Jakarta Sans"' : fam === 'm' ? '"DM Mono"' : '"Inter"'}, system-ui, sans-serif`;
  function wrap(x, text, Xp, Y, maxW, lh, maxLines = 99) { const words = String(text || '').replace(/\*/g, '').split(' '); let line = '', y = Y, n = 0; for (const w of words) { const tt = line ? line + ' ' + w : w; if (x.measureText(tt).width > maxW && line) { if (++n >= maxLines) { x.fillText(line + '…', Xp, y); return y + lh; } x.fillText(line, Xp, y); line = w; y += lh; } else line = tt; } if (line) x.fillText(line, Xp, y); return y + lh; }
  function img(src) { return new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; }); }
  const rrect = (x, X0, Y0, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X0, Y0, w, h, r) : x.rect(X0, Y0, w, h); };
  async function infographic() {
    await document.fonts.ready; const W = 1080, H = 1350; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = K.dark; x.fillRect(0, 0, W, H);
    const rs = window.DHMap && R.order && R.order.length ? DHMap.stateOf(R.order, R.answers, 0) : null;
    if (rs) { const h = 460, m = document.createElement('canvas'); m.width = W; m.height = h; DHMap.still(m, rs, 1.2); x.drawImage(m, 0, 0);
      const g = x.createLinearGradient(0, h - 160, 0, h); g.addColorStop(0, 'rgba(29,35,64,0)'); g.addColorStop(1, K.dark); x.fillStyle = g; x.fillRect(0, h - 160, W, 160);
      x.fillStyle = 'rgba(255,255,255,.8)'; x.font = F(500, 20, 't'); x.fillText(L(`Rute pelayaranku · ${rs.lit} lampu menyala`, `My voyage · ${rs.lit} lamps lit`), 64, 120); }
    else { const im = await img('assets/app/harbour-poster.jpg'); if (im) { const h = 460; x.drawImage(im, im.width * 0.18, 0, im.width * 0.82, im.height, 0, 0, W, h); const g = x.createLinearGradient(0, h - 200, 0, h); g.addColorStop(0, 'rgba(29,35,64,0)'); g.addColorStop(1, K.dark); x.fillStyle = g; x.fillRect(0, h - 200, W, 200); } }
    x.fillStyle = K.sun; x.font = F(700, 22, 't'); x.fillText('DERMAGA HARAPAN · ' + L('Infografis Eksplorasi Diri', 'Self-exploration infographic').toUpperCase(), 64, 80);
    x.fillStyle = '#fff'; x.font = F(800, 64, 'd'); x.fillText(name, 64, 520);
    x.fillStyle = '#c9cce0'; x.font = F(500, 24, 't'); x.fillText(`${R.bio.school} · ${DH.gradeLabel(R.bio.grade)}`, 64, 562);
    if (badge) { rrect(x, 64, 596, W - 128, 92, 46); x.fillStyle = K.sun; x.fill(); x.fillStyle = K.ink; x.font = F(400, 46, 't'); x.fillText(badge.icon, 92, 658); x.font = F(800, 34, 'd'); x.fillText(X(badge, 'title'), 160, 640); }
    x.fillStyle = K.sun; x.font = F(700, 20, 't'); x.fillText(L('GAYA BERPIKIR UTAMA', 'MAIN THINKING STYLE'), 64, 740);
    x.fillStyle = '#fff'; x.font = F(800, 40, 'd'); let y = wrap(x, X(dna[0], 'name'), 64, 788, W - 128, 46, 2);
    x.fillStyle = '#d7d9e8'; x.font = F(400, 22, 't'); y = wrap(x, X(dna[0], 'description'), 64, y + 4, W - 128, 32, 3);
    y += 18; x.fillStyle = K.sun; x.font = F(700, 20, 't'); x.fillText(L('3 KEBIASAAN TERKUAT', '3 STRONGEST HABITS'), 64, y); y += 18;
    const bars = [K.coral, K.sky, K.leaf];
    top.slice(0, 3).forEach((a, i) => { const yy = y + i * 58; x.fillStyle = '#fff'; x.font = F(700, 25, 'd'); wrap(x, `${i + 1}. ${X(a.ev, 'everydayName')}`, 64, yy + 34, 560, 30, 1); rrect(x, 660, yy + 18, 356, 14, 7); x.fillStyle = 'rgba(255,255,255,.18)'; x.fill(); rrect(x, 660, yy + 18, 356 * a.v / 100, 14, 7); x.fillStyle = bars[i]; x.fill(); });
    y += 3 * 58 + 34;
    [[L('CARA BELAJAR', 'LIKES TO LEARN'), X(learn, 'title')], [L('IDE KARIER', 'CAREER IDEA'), careers[0] ? X(careers[0], 'title') : '–'], [stageLabel().toUpperCase(), stageValue()]].forEach(([k, v], i) => { x.fillStyle = K.sun; x.font = F(700, 17, 't'); x.fillText(k, 64 + i * 330, y); x.fillStyle = '#fff'; x.font = F(700, 23, 'd'); wrap(x, v, 64 + i * 330, y + 34, 300, 29, 3); });
    x.fillStyle = '#9ea3c2'; x.font = F(500, 18, 't'); x.fillText(L('Bahan refleksi, bukan vonis jurusan.', 'Material for reflection, not a verdict on a major.') + (R.cert ? '  ·  ' + R.cert : ''), 64, H - 56);
    /* the boarding-ticket frame: a port stamp, a torn-off stub line with two notches, a sand mat */
    x.save(); x.translate(W - 176, 196); x.rotate(-0.21); x.strokeStyle = K.sun; x.fillStyle = K.sun; x.globalAlpha = 0.92;
    x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 92, 0, Math.PI * 2); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 78, 0, Math.PI * 2); x.stroke();
    x.textAlign = 'center'; x.font = F(700, 15, 't'); x.fillText('DERMAGA HARAPAN', 0, -34); x.font = F(800, 30, 'd'); x.fillText(L('BERLABUH', 'DOCKED'), 0, 10);
    x.font = F(600, 15, 'm'); x.fillText(new Date(R.at).toLocaleDateString(DH.lang === 'en' ? 'en-GB' : 'id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(), 0, 40); x.restore();
    const ins = 22, ny = 452, nr = 26;
    x.save(); x.globalCompositeOperation = 'destination-in'; rrect(x, ins, ins, W - ins * 2, H - ins * 2, 36); x.fill();
    x.globalCompositeOperation = 'destination-out'; [ins, W - ins].forEach(cx => { x.beginPath(); x.arc(cx, ny, nr, 0, Math.PI * 2); x.fill(); });
    x.globalCompositeOperation = 'destination-over'; const sg = x.createLinearGradient(0, 0, W, H); sg.addColorStop(0, '#f7efe2'); sg.addColorStop(1, '#e9d9bf'); x.fillStyle = sg; x.fillRect(0, 0, W, H); x.restore();
    x.save(); x.strokeStyle = 'rgba(255,255,255,.38)'; x.lineWidth = 3; x.setLineDash([14, 12]); x.beginPath(); x.moveTo(ins + nr + 12, ny); x.lineTo(W - ins - nr - 12, ny); x.stroke(); x.restore();
    return c;
  }
  async function certificate() {
    await document.fonts.ready; const W = 1754, H = 1240; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    x.fillStyle = K.bg; x.fillRect(0, 0, W, H); x.strokeStyle = K.ink; x.lineWidth = 6; x.strokeRect(48, 48, W - 96, H - 96); x.lineWidth = 2; x.strokeRect(66, 66, W - 132, H - 132);
    const im = await img('assets/app/harbour-poster.jpg'); if (im) { x.save(); x.beginPath(); x.rect(66, 66, W - 132, 300); x.clip(); x.drawImage(im, 0, im.height * 0.12, im.width, im.width * 300 / (W - 132), 66, 66, W - 132, 300); x.restore(); }
    x.fillStyle = K.acc; x.font = F(700, 26, 't'); x.fillText(L('SERTIFIKAT ASESMEN EKSPLORASI POTENSI', 'POTENTIAL EXPLORATION ASSESSMENT CERTIFICATE'), 120, 440);
    x.fillStyle = K.muted; x.font = F(500, 28, 't'); x.fillText(L('Diberikan kepada', 'Presented to'), 120, 500);
    x.fillStyle = K.ink; x.font = F(800, 96, 'd'); x.fillText(name, 120, 600);
    x.fillStyle = K.muted; x.font = F(500, 30, 't'); x.fillText(`${R.bio.school} · ${DH.gradeLabel(R.bio.grade)}`, 120, 652);
    x.fillStyle = K.ink; x.font = F(400, 30, 't'); wrap(x, L(`telah menyelesaikan asesmen minat dan gaya berpikir Dermaga Harapan dengan ${R.order.length} jawaban, dengan profil potensi diri:`, `has completed the Dermaga Harapan interest and thinking-style assessment with ${R.order.length} answers, with the potential profile:`), 120, 720, 1300, 42);
    x.fillStyle = K.acc; x.font = F(800, 60, 'd'); x.fillText(`${badge ? badge.icon + ' ' + X(badge, 'title') : X(dna[0], 'name')}`, 120, 850);
    const d = new Date(R.at); x.fillStyle = K.muted; x.font = F(400, 24, 'm'); x.fillText(`No. ${R.cert || '—'}  ·  ${d.toLocaleDateString(DH.lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 120, 905);
    x.fillText(L('Verifikasi: ', 'Verify: ') + location.origin + location.pathname.replace(/[^/]*$/, '') + '?verify=' + (R.cert || ''), 120, 938);
    const sigs = await Promise.all(['assets/art/ttd/jodi.png', 'assets/art/ttd/haykal.png'].map(img));
    sigs.forEach((s, i) => { if (!s) return; const h = [134, 108][i], w = Math.min(380, s.width * h / s.height); x.save(); x.globalCompositeOperation = 'multiply'; x.drawImage(s, 120 + i * 560 + (440 - w) / 2, 1076 - h, w, h); x.restore(); });
    [['Muhammad Jodi Avansyah', 'Founder'], ['Muhammad Haykal Ardiaz', 'Co-Founder']].forEach(([n, r], i) => { const X0 = 120 + i * 560; x.strokeStyle = K.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(X0, 1080); x.lineTo(X0 + 440, 1080); x.stroke(); x.fillStyle = K.ink; x.font = F(700, 28, 'd'); x.fillText(n, X0, 1120); x.fillStyle = K.muted; x.font = F(500, 22, 't'); x.fillText(r, X0, 1152); });
    x.fillStyle = K.muted; x.font = F(400, 20, 't'); x.textAlign = 'right'; wrap(x, L('Bahan refleksi, bukan diagnosis atau vonis masa depan.', 'Material for reflection, not a diagnosis or a verdict on the future.'), W - 120, 1124, 420, 28, 2); x.textAlign = 'left';
    return c;
  }
  async function a4pages() {
    await document.fonts.ready; const W = 1240, H = 1754; const pages = []; let x, y;
    const pg = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = K.ink; x.font = F(700, 18, 't'); x.fillText('Dermaga Harapan · ' + L('Ringkasan Asesmen', 'Assessment summary'), 96, 80); x.fillStyle = K.muted; x.font = F(500, 18, 't'); x.fillText(`${name} · ${R.bio.school} · ${DH.gradeLabel(R.bio.grade)}`, 96, 106); x.fillStyle = K.ink; x.fillRect(96, 124, W - 192, 3); pages.push(c); y = 190; };
    const room = h => { if (y + h > H - 120) pg(); };
    const sec = h => { room(90); x.fillStyle = K.acc; x.font = F(700, 20, 't'); x.fillText(h.toUpperCase(), 96, y); y += 34; };
    const body = (s, size = 22) => { room(size * 3); x.fillStyle = K.ink; x.font = F(400, size, 't'); y = wrap(x, s, 96, y, W - 192, size * 1.45); };
    pg();
    x.fillStyle = K.ink; x.font = F(800, 50, 'd'); y = wrap(x, badge ? `${badge.icon} ${X(badge, 'title')}` : X(dna[0], 'name'), 96, y + 20, W - 192, 58); y += 4;
    body(`${L('Gaya berpikir utama', 'Main thinking style')}: ${X(dna[0], 'name')}. ${X(dna[0], 'description')}`); y += 14;
    sec(L('Kekuatan utama', 'Main strengths')); top.slice(0, 4).forEach(a => body(`• ${X(a.ev, 'everydayName')} (${a.v}): ${X(a.ev, 'dailyHabit')}`)); y += 14;
    sec(L('Cara belajar yang disukai', 'How they like to learn')); body(`${X(learn, 'title')}. ${X(learn, 'shortDescription')}`); arrX(learn, 'studyTips').forEach(tp => body('– ' + tp)); y += 14;
    sec(L('Aktivitas yang membuatmu bersemangat', 'Activities that energise you')); body(((P.hybridInsight || {}).riasecTop || []).map(r => X(r, 'label')).join(' · ')); y += 14;
    sec(L('Ide bidang kerja', 'Fields of work')); careers.forEach(c => body(`• ${X(c, 'title')} (${c.matchScore}%): ${X(c, 'headline')}`)); y += 14;
    sec(L('Jurusan untuk dijelajahi', 'Majors to explore')); tiers.forEach(m => body(`• ${X(m, 'tierLabel')}: ${X(m, 'majorName')} (${m.matchScore}%)`)); y += 14;
    sec(L('Arah sesuai jenjang', 'Next step for your stage')); body(`${X(stage, 'phaseLabel')}: ${targetDirection()}`); y += 14;
    if (subjects.length) { sec(L('Mapel pendukung', 'Supporting subjects')); subjects.forEach(m => body(`• ${X(m, 'subject')}: ${X(m, 'reason')}`)); body(X(stage, 'subjectSource'), 18); y += 14; }
    const sw = P.swotAnalysis || {}; sec('SWOT');
    [[L('Kekuatan', 'Strengths'), sw.strengths], [L('Area pengembangan', 'To develop'), sw.weaknesses], [L('Peluang', 'Opportunities'), sw.opportunities], [L('Tantangan', 'Challenges'), sw.threats]].forEach(([k, arr]) => body(`${k}: ${(arr || []).map(it => X(it, 'title')).join(', ')}`)); y += 14;
    sec(L('3 eksperimen minggu ini', '3 experiments this week')); (stage.weeklyExperiments || []).forEach((e, i) => body(`${i + 1}. ${X(e, 'title')}: ${X(e, 'howToDoIt')}`)); y += 14;
    const ps = P.parentSummary || {}; sec(L('Untuk orang tua', 'For parents')); body(X(ps, 'whoChildIs')); body(X(ps, 'fittingDirection')); arrX(ps, 'howToSupportAtHome').forEach(s => body('– ' + s)); y += 14;
    body(X(sw, 'disclaimer') || L('Hasil ini bahan refleksi, bukan vonis jurusan.', 'These results are for reflection, not a verdict on a major.'), 18);
    body(L('Tes ini belum divalidasi secara ilmiah.', 'This test has not been scientifically validated yet.'), 18);
    pages.forEach(c => { const g = c.getContext('2d'); g.fillStyle = K.muted; g.font = F(400, 18, 'm'); g.fillText((R.cert ? 'No. ' + R.cert + ' · ' : '') + new Date(R.at).toISOString().slice(0, 10), 96, H - 80); });
    return pages;
  }
  /* the link that opens these results on any device (samples: their own page) */
  const link = () => R.sample ? location.origin + location.pathname.replace(/[^/]*$/, '') + 'hasil.html?profil=' + encodeURIComponent(R.sampleId) : DH.shareLink(R);
  /* the two-page report for parents and the school counsellor, with the result link as a QR code */
  async function parentPages() {
    await document.fonts.ready; const W = 1240, H = 1754, M0 = 96, CW = W - M0 * 2; const pages = []; let x, y;
    const d = new Date(R.at).toLocaleDateString(DH.lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const pg = n => { const c = document.createElement('canvas'); c.width = W; c.height = H; x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
      x.fillStyle = K.dark; x.fillRect(0, 0, W, 132); x.fillStyle = K.sun; x.font = F(700, 20, 't'); x.fillText('DERMAGA HARAPAN', M0, 62);
      x.fillStyle = '#fff'; x.font = F(700, 28, 'd'); x.fillText(L('Laporan untuk Orang Tua & Guru BK', 'Report for parents & the school counsellor'), M0, 100);
      x.fillStyle = '#c9cce0'; x.font = F(500, 18, 't'); x.textAlign = 'right'; x.fillText(L(`Halaman ${n} dari 2`, `Page ${n} of 2`), W - M0, 62); x.textAlign = 'left';
      pages.push(c); y = 200; };
    const sec = h => { x.fillStyle = K.acc; x.font = F(700, 19, 't'); x.fillText(h.toUpperCase(), M0, y); x.fillStyle = '#eadfcd'; x.fillRect(M0, y + 12, CW, 2); y += 46; };
    const body = (s, size = 22, max = 6, w = CW, X0 = M0, col = K.ink) => { x.fillStyle = col; x.font = F(400, size, 't'); y = wrap(x, s, X0, y, w, Math.round(size * 1.45), max); };
    /* page 1: who, the profile, the strengths, the direction */
    pg(1);
    x.fillStyle = K.ink; x.font = F(800, 52, 'd'); x.fillText(name, M0, y + 14); y += 58;
    x.fillStyle = K.muted; x.font = F(500, 22, 't'); x.fillText(`${R.bio.school} · ${DH.gradeLabel(R.bio.grade)} · ${d}`, M0, y); y += 30;
    if (R.cert) { x.font = F(500, 18, 'm'); x.fillText(L('No. sertifikat ', 'Certificate no. ') + R.cert, M0, y); y += 26; }
    y += 24; rrect(x, M0, y, CW, 150, 24); x.fillStyle = '#fff4df'; x.fill(); x.strokeStyle = K.ink; x.lineWidth = 2; x.stroke();
    const yb = y; x.fillStyle = K.acc; x.font = F(700, 17, 't'); x.fillText(L('PROFIL SINGKAT', 'IN SHORT'), M0 + 32, yb + 40);
    x.fillStyle = K.ink; x.font = F(800, 34, 'd'); x.fillText(badge ? `${badge.icon} ${X(badge, 'title')}` : X(dna[0], 'name'), M0 + 32, yb + 86);
    x.fillStyle = K.muted; x.font = F(500, 21, 't'); wrap(x, `${L('Gaya berpikir utama', 'Main thinking style')}: ${X(dna[0], 'name')}`, M0 + 32, yb + 124, CW - 64, 28, 1);
    y = yb + 150 + 50;
    sec(L('Gaya berpikir utama', 'Main thinking style')); body(X(dna[0], 'description'), 23, 4); y += 26;
    sec(L('3 kebiasaan terkuat', '3 strongest habits')); const bars = [K.coral, K.sky, K.leaf];
    top.slice(0, 3).forEach((a, i) => { x.fillStyle = K.ink; x.font = F(700, 23, 'd'); x.fillText(`${i + 1}. ${X(a.ev, 'everydayName')}`, M0, y);
      rrect(x, W - M0 - 300, y - 14, 300, 14, 7); x.fillStyle = '#efe7da'; x.fill(); rrect(x, W - M0 - 300, y - 14, 300 * a.v / 100, 14, 7); x.fillStyle = bars[i]; x.fill();
      y += 34; body(X(a.ev, 'dailyHabit'), 20, 2, CW - 40, M0 + 32, K.muted); y += 22; });
    y += 6; sec(L('Cara belajar yang disukai', 'How they like to learn')); body(`${X(learn, 'title')}. ${X(learn, 'shortDescription')}`, 22, 3); y += 30;
    const qr = 250, qx = W - M0 - qr; sec(L('Arah yang layak dijelajahi', 'Directions worth exploring'));
    const yDir = y; const colW = CW - qr - 48;
    body(`${stageLabel()}: ${stageValue()}`, 22, 2, colW); if (targetDirection() !== stageValue()) body(targetDirection(), 22, 2, colW); y += 8;
    tiers.slice(0, 3).forEach(m => { body(`• ${X(m, 'tierLabel')}: ${X(m, 'majorName')} (${m.matchScore}%)`, 22, 2, colW); y += 6; });
    careers.slice(0, 2).forEach(c => { body(`• ${L('Bidang kerja', 'Field of work')}: ${X(c, 'title')} (${c.matchScore}%)`, 22, 2, colW); y += 6; });
    DH.qrDraw(x, link(), qx, yDir - 8, qr); x.strokeStyle = K.ink; x.lineWidth = 2; x.strokeRect(qx, yDir - 8, qr, qr);
    x.fillStyle = K.muted; x.font = F(500, 17, 't'); x.textAlign = 'center'; x.fillText(L('Pindai untuk membuka', 'Scan to open the'), qx + qr / 2, yDir + qr + 24); x.fillText(L('hasil lengkap', 'full results'), qx + qr / 2, yDir + qr + 46); x.textAlign = 'left';
    /* page 2: for parents, things to talk about, this week, notes and signatures */
    pg(2); const ps = P.parentSummary || {};
    sec(L('Untuk orang tua', 'For parents')); body(X(ps, 'whoChildIs'), 21, 4); y += 4; body(X(ps, 'fittingDirection'), 21, 4); y += 8;
    arrX(ps, 'howToSupportAtHome').slice(0, 3).forEach(s2 => body('• ' + s2, 20, 2)); y += 16;
    if (subjects.length) { sec(L('Mapel yang mendukung jurusan rekomendasi', 'Subjects that support the recommended majors')); body(smaFields().join(', '), 21, 2); body(X(stage, 'subjectSource'), 17, 2, CW, M0, K.muted); y += 16; }
    sec(L('Bahan obrolan bersama', 'Things to talk about together'));
    [...TALK.parent[2], ...TALK.bk[2]].slice(0, 4).forEach((q, i) => body(`${i + 1}. ${t(q)}`, 20, 2)); y += 16;
    sec(L('3 eksperimen kecil minggu ini', '3 small experiments this week'));
    (stage.weeklyExperiments || []).slice(0, 3).forEach(e => { x.strokeStyle = K.ink; x.lineWidth = 2; x.strokeRect(M0, y - 18, 20, 20); body(`${X(e, 'title')} (${X(e, 'duration')})`, 20, 2, CW - 40, M0 + 36); }); y += 16;
    sec(L('Catatan Guru BK', 'Counsellor’s notes'));
    x.strokeStyle = '#cfc4b2'; x.lineWidth = 1.5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(M0, y + i * 44); x.lineTo(W - M0, y + i * 44); x.stroke(); } y += 5 * 44 + 40;
    const sy = Math.max(y + 90, H - 250); const sw = (CW - 80) / 3;
    [L('Siswa', 'Student'), L('Orang tua / wali', 'Parent / guardian'), 'Guru BK'].forEach((r, i) => { const X0 = M0 + i * (sw + 40); x.strokeStyle = K.ink; x.lineWidth = 2; x.beginPath(); x.moveTo(X0, sy); x.lineTo(X0 + sw, sy); x.stroke();
      x.fillStyle = K.ink; x.font = F(700, 20, 'd'); x.fillText(r, X0, sy + 32); if (i === 0) { x.fillStyle = K.muted; x.font = F(500, 17, 't'); x.fillText(name, X0, sy + 58); } });
    x.fillStyle = K.muted; x.font = F(400, 17, 't'); wrap(x, L('Hasil ini bahan refleksi dari pola pilihan siswa, bukan diagnosis atau vonis jurusan. Gunakan sebagai pembuka obrolan. Tes ini belum divalidasi secara ilmiah.', 'These results reflect the student’s choices. They are not a diagnosis or a verdict on a major: use them to start a conversation. The test has not been scientifically validated yet.'), M0, H - 96, CW, 24, 2);
    return pages;
  }
  /* the link and QR dialog */
  function linkDialog() {
    let dlg = document.getElementById('link-dlg');
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'link-dlg'; dlg.className = 'dlg'; dlg.setAttribute('aria-labelledby', 'link-h'); document.body.appendChild(dlg); }
    const u = link(); const wa = 'https://wa.me/?text=' + encodeURIComponent(L(`Hasil asesmen Dermaga Harapan milik ${name}: ${u}`, `${name}'s Dermaga Harapan results: ${u}`));
    dlg.innerHTML = `<div class="dlg__body linkdlg">
      <p class="t-label muted">${L('Buka di perangkat lain', 'Open on another device')}</p>
      <h2 id="link-h" class="dlg__title">${L('Tautan & QR Hasil', 'Result link & QR code')}</h2>
      <p>${L('Pindai QR ini dengan kamera HP, atau kirim tautannya ke orang tua dan guru BK. Hasilmu terbuka lengkap tanpa perlu tes ulang.', 'Scan this QR code with a phone camera, or send the link to your parents and counsellor. Your full results open without retaking the test.')}</p>
      <div class="linkdlg__qr" data-qr></div>
      <div class="linkdlg__url"><input type="text" readonly value="${DH.esc(u)}" aria-label="${L('Tautan hasil', 'Result link')}"><button class="btn btn--primary btn--sm" type="button" data-copy-link>${icon('copy')}${L('Salin', 'Copy')}</button></div>
      <p class="t-small" data-link-st role="status"></p>
      <div class="btn-row"><a class="btn btn--secondary" href="${DH.esc(wa)}" target="_blank" rel="noopener">${L('Kirim lewat WhatsApp', 'Send on WhatsApp')}</a>${navigator.share ? `<button class="btn btn--secondary" type="button" data-share-link>${L('Bagikan…', 'Share…')}</button>` : ''}<button class="btn btn--secondary" type="button" data-qr-dl>${L('Unduh QR', 'Download QR')}</button></div>
      ${R.sample ? '' : `<p class="t-small muted linkdlg__warn">${icon('shield')}<span>${L(`Seluruh hasil ada di dalam tautan ini. ${R.shared ? '' : R.sent === false ? 'Salinannya tidak dikirim ke tim Dermaga Harapan. ' : 'Salinannya juga masuk ke catatan tim Dermaga Harapan untuk ditinjau ulang. '}Siapa pun yang memegang tautan atau QR ini bisa membuka hasilmu, jadi bagikan hanya ke orang yang kamu percaya.`, `The whole result is inside this link. ${R.shared ? '' : R.sent === false ? 'No copy was sent to the Dermaga Harapan team. ' : 'A copy also went to the records of the Dermaga Harapan team for review. '}Anyone holding this link or QR code can open your results, so share it only with people you trust.`)}</span></p>`}
      <div class="btn-row"><button class="btn btn--secondary" type="button" data-close>${L('Tutup', 'Close')}</button></div></div>`;
    const qc = DH.qrCanvas(u, 720); qc.setAttribute('role', 'img'); qc.setAttribute('aria-label', L('Kode QR tautan hasil', 'QR code of the result link')); dlg.querySelector('[data-qr]').appendChild(qc);
    const st = dlg.querySelector('[data-link-st]');
    dlg.querySelector('[data-copy-link]').onclick = async () => { try { await navigator.clipboard.writeText(u); st.textContent = L('Tautan tersalin.', 'Link copied.'); } catch (e) { dlg.querySelector('input').select(); st.textContent = L('Tekan Ctrl/⌘ + C untuk menyalin.', 'Press Ctrl/⌘ + C to copy.'); } };
    const sh = dlg.querySelector('[data-share-link]'); if (sh) sh.onclick = async () => { try { await navigator.share({ title: 'Dermaga Harapan', text: L(`Hasil asesmen ${name}`, `${name}'s results`), url: u }); } catch (e) { /* closed */ } };
    dlg.querySelector('[data-qr-dl]').onclick = () => qc.toBlob(b => DH.download(b, `dermaga-harapan-qr-${slug}.png`), 'image/png');
    dlg.querySelector('[data-close]').onclick = () => dlg.close();
    dlg.showModal();
  }
  async function a4wrap(src) { const W = 1240, H = 1754; const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = K.dark; x.fillRect(0, 0, W, H); const s = Math.min((W - 120) / src.width, (H - 120) / src.height); x.drawImage(src, (W - src.width * s) / 2, (H - src.height * s) / 2, src.width * s, src.height * s); return c; }
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'siswa';
  async function doDownload(kind, btn) {
    const label = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spin" aria-hidden="true"></span>${L('Menyiapkan...', 'Preparing...')}`;
    try {
      if (kind === 'info') { const c = await infographic(); DH.download(await new Promise(r => c.toBlob(r, 'image/png')), `dermaga-harapan-infografis-${slug}.png`); }
      if (kind === 'cert') { const c = await certificate(); DH.download(await new Promise(r => c.toBlob(r, 'image/png')), `dermaga-harapan-sertifikat-${slug}.png`); }
      if (kind === 'parent') DH.download(await DH.pdf(await parentPages()), `dermaga-harapan-laporan-ortu-bk-${slug}.pdf`);
      if (kind === 'pdf') DH.download(await DH.pdf(await a4pages()), `dermaga-harapan-laporan-${slug}.pdf`);
      if (kind === 'all') { const lst = [await a4wrap(await infographic())]; if (R.cert) lst.push(await certificate()); lst.push(...await a4pages()); DH.download(await DH.pdf(lst), `dermaga-harapan-lengkap-${slug}.pdf`); }
      DH.toast(L('Dokumen berhasil diunduh.', 'Document downloaded.'), 'ok');
    } catch (e) { console.warn(e); DH.toast(L('Gagal menyiapkan dokumen. Coba lagi.', 'Could not prepare the document. Try again.')); }
    btn.disabled = false; btn.innerHTML = label;
  }
  DH.reportDocs = { infographic, certificate, a4pages, parentPages };

  /* ---------------- the first screen, and the save block at the end ---------------- */
  /* one line on why a major is here: the cards the student chose, and a habit it shares with their five highest */
  function whyLine(m, used) {
    const T = m.trail; const cat = (E.INDONESIAN_MAJORS_CATALOG || []).find(x => x.id === m.majorId) || {};
    const habs = top.slice(0, 5).filter(a => (cat.primaryCompetencies || []).includes(a.id)); const hab = habs.find(a => !used.has(a.id)) || habs[0]; if (hab) used.add(hab.id); const h = hab ? X(hab.meta, 'name').toLowerCase() : '';
    const a = !T ? '' : T.cards ? L(`${T.cards} kartu pilihanmu mengarah ke jurusan ini.`, `${T.cards} card${T.cards === 1 ? '' : 's'} you chose point${T.cards === 1 ? 's' : ''} to this major.`)
      : T.often ? L(`Bidang ${T.field} termasuk yang paling kuat di pilihanmu.`, `${T.field_en} is among the strongest areas in your choices.`) : L(`Bidang ${T.field} ikut muncul di pilihanmu.`, `${T.field_en} came up in your choices.`);
    const b = h ? L(`Kekuatanmu yang terpakai: ${h}.`, `It uses your strength in ${h}.`) : '';
    return [a, b].filter(Boolean).join(' ') || L('Dekat dengan pola jawabanmu secara keseluruhan.', 'Close to your answer pattern as a whole.');
  }
  /* the first screen: three answers with one reason each, one step for this week */
  function first() {
    const sharedNote = R.shared ? `<p class="shared-note">${icon('link')}<span>${L('Kamu membuka hasil ini dari tautan. Hasil belum tersimpan di perangkat ini.', 'You opened these results from a link. They are not saved on this device yet.')}</span><button class="btn btn--sm btn--secondary" type="button" data-save-shared>${L('Simpan di perangkat ini', 'Save on this device')}</button></p>` : '';
    const smp = phase === 'smp' && stage.smpTrack, tk = smp ? smpTrack() : '', used = new Set();
    const rows = tk === 'SMK' ? stage.smpTrack.smkMajors.slice(0, 3).map(m => [X(m, 'name'), X(m, 'whyFit')]) : tiers.slice(0, 3).map(m => [X(m, 'majorName'), whyLine(m, used)]);
    const h = R.anon ? L('Hasil eksplorasi siswa ini', 'This student\'s results') : !smp ? L(`${esc(name)}, ini 3 jurusan yang paling dekat denganmu`, `${esc(name)}, these 3 majors are closest to you`)
      : tk === 'both' ? L(`${esc(name)}, SMA dan SMK sama-sama cocok untukmu`, `${esc(name)}, SMA and SMK both suit you`) : L(`${esc(name)}, ${tk} lebih cocok untukmu`, `${esc(name)}, ${tk} suits you better`);
    const sb = !smp ? '' : tk === 'SMK' ? L('Tiga jurusan SMK yang paling dekat dengan kebiasaanmu:', 'The three SMK programmes closest to your habits:') : L('Jurusan kuliah yang bisa kamu tuju nanti:', 'University majors you could aim for later:');
    const x = (stage.weeklyExperiments || [])[0];
    const sch = /^(Profil contoh|Sample profile)$/.test(R.bio.school) ? L('Profil contoh', 'Sample profile') : R.bio.school;
    return `<section class="first" aria-labelledby="first-h">
      <p class="first__who">${esc(sch)} · ${esc(DH.gradeLabel(R.bio.grade))}</p>
      <h1 id="first-h">${h}</h1>${sb ? `<p class="first__sub">${sb}</p>` : ''}
      <ol class="first__list">${rows.map(([n, w], i) => `<li><span class="first__n" aria-hidden="true">${i + 1}</span><b>${esc(n)}</b><p>${esc(w)}</p></li>`).join('')}</ol>
      ${x ? `<div class="first__step">${icon('flag')}<p><span>${L('Satu langkah kecil', 'One small step')} · ${esc(X(x, 'duration'))}</span><b>${esc(X(x, 'title'))}</b></p><button class="link" type="button" data-goto="4" data-anchor="logbook">${L('Caranya', 'How')}</button></div>` : ''}
      <div class="first__go"><button class="btn btn--primary" type="button" data-goto="3"${smp ? '' : ' data-anchor="jalur3"'}>${L('Lihat detail', 'See the details')}${arrow}</button><button class="link" type="button" data-tosave>${L('Simpan atau bagikan hasil', 'Save or share the results')}</button></div>
    </section>` + sharedNote + rateHtml('r');
  }
  /* certificate, downloads and the link: at the end of the report */
  function saveBlock() {
    const certLine = R.cert ? `<p class="cert"><span>${L('No. sertifikat', 'Certificate no.')} ${esc(R.cert)}</span><button type="button" data-verify-cert>${L('Verifikasi Keaslian', 'Verify authenticity')}</button></p>`
      : `<p class="cert">${R.sample ? L('Profil contoh: tidak ada sertifikat.', 'Sample profile: no certificate.') : L('Hasil dari tautan: tidak ada sertifikat.', 'Result from a link: no certificate.')}</p>`;
    return `<section class="simpan" id="simpan" aria-labelledby="simpan-h"><div class="banner"><span class="banner__orn" aria-hidden="true"><i class="orn-compass"></i><i class="banner__waves"></i></span>
        <div><h2 id="simpan-h" tabindex="-1">${L('Simpan atau bagikan hasilmu', 'Save or share your results')}</h2><p>${R.cert ? L('Laporan 2 halaman paling cocok dibawa ke orang tua atau guru BK. PDF lengkap memuat infografis, sertifikat, dan laporanmu.', 'The 2-page report is the best one to bring to parents or a counsellor. The full PDF holds your infographic, certificate and report.') : L('Laporan 2 halaman paling cocok dibawa ke orang tua atau guru BK.', 'The 2-page report is the best one to bring to parents or a counsellor.')}</p>${certLine}</div>
        <div class="dlbtns"><button class="btn btn--primary" type="button" data-dl="parent">${L('Laporan untuk Orang Tua & Guru BK', 'Report for parents & counsellor')}</button>
          <button class="btn btn--secondary" type="button" data-link>${L('Tautan & QR Hasil', 'Result link & QR')}</button>
          <button class="btn btn--secondary" type="button" data-dl="all">${L('Unduh Hasil Lengkap (PDF)', 'Download full results (PDF)')}</button></div></div></section>`;
  }

  function wireCommon() {
    root.querySelectorAll('[data-tosave]').forEach(b => b.onclick = () => { const h = document.getElementById('simpan'); window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 90 }); document.getElementById('simpan-h').focus({ preventScroll: true }); });
    root.querySelectorAll('[data-dl]').forEach(b => b.onclick = () => doDownload(b.dataset.dl, b));
    root.querySelectorAll('[data-link]').forEach(b => b.onclick = linkDialog);
    const sv = root.querySelector('[data-save-shared]'); if (sv) sv.onclick = () => {
      const own = DH.result(); const go = () => { const keep = { ...R }; delete keep.shared; LS.set('dh_result', keep); if (keep.cert) DH.registerCert(keep.cert, { name: keep.bio.name, school: keep.bio.school, grade: keep.bio.grade, arch: (() => { try { const b = DH.brief(P); return b.badge || b.dna; } catch (e) { return ''; } })(), at: keep.at }); R = keep; history.replaceState(null, '', location.pathname); DH.toast(L('Hasil tersimpan di perangkat ini.', 'Results saved on this device.'), 'ok'); render(); };
      if (own) DH.confirm(L('Ganti hasil di perangkat ini?', 'Replace the results on this device?'), L('Perangkat ini sudah menyimpan hasil lain. Hasil itu akan diganti dengan hasil dari tautan.', 'This device already holds other results. They will be replaced by the results from the link.'), L('Ganti', 'Replace'), L('Batal', 'Cancel')).then(ok => { if (ok) go(); }); else go();
    };
    wireRate();
  }
  /* "Ulangi Tes": keep the profile, clear the run and the result, go to the guide */
  document.addEventListener('click', e => { const a = e.target.closest('[data-retake]'); if (!a) return; if (!sample) { LS.del('dh_run'); LS.del('dh_result'); } if (!DH.bio()) { e.preventDefault(); location.href = 'index.html#mulai'; } });

  function render() { view === 'story' ? story() : report(); }
  document.addEventListener('DOMContentLoaded', () => {
    render();
    if (arrive) {
      if (DH.finale) DH.finale({ name });
      history.replaceState(null, '', location.pathname + (sampleId ? `?profil=${sampleId}&kilas=1` : '?kilas=1'));
    }
  });
  document.addEventListener('dh:lang', () => { closeNudge(); render(); });
})();
