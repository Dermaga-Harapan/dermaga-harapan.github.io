/* Dermaga Harapan: shared runtime for every page. Language, storage, toasts, the scoring and the
   adaptive order, the certificate register and its check, and the downloads (PNG and PDF). */
(function () {
  const DH = window.DH = {};
  const LS = DH.LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };
  const esc = DH.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- language ---------- */
  DH.lang = LS.get('dh_lang', 'id') === 'en' ? 'en' : 'id';
  DH.t = o => o == null ? '' : typeof o === 'string' ? o : (o[DH.lang] ?? o.id ?? '');
  DH.L = (id, en) => DH.lang === 'en' ? en : id;
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'content'];
  function applyStatic(root = document) {
    root.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.id == null) el.dataset.id = el.innerHTML;
      el.innerHTML = DH.lang === 'en' ? el.dataset.en : el.dataset.id;
    });
    ATTRS.forEach(a => root.querySelectorAll(`[data-en-${a}]`).forEach(el => {
      const keep = `data-id-${a}`;
      if (!el.hasAttribute(keep)) el.setAttribute(keep, el.getAttribute(a) || '');
      el.setAttribute(a, DH.lang === 'en' ? el.getAttribute(`data-en-${a}`) : el.getAttribute(keep));
    }));
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === DH.lang)));
    document.documentElement.lang = DH.lang;
    const tt = document.querySelector('title');
    if (tt && tt.dataset.en) { if (!tt.dataset.id) tt.dataset.id = tt.textContent; tt.textContent = DH.lang === 'en' ? tt.dataset.en : tt.dataset.id; }
  }
  DH.applyStatic = applyStatic;
  DH.setLang = l => {
    DH.lang = l === 'en' ? 'en' : 'id'; LS.set('dh_lang', DH.lang); applyStatic();
    document.dispatchEvent(new CustomEvent('dh:lang'));
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-lang]');
    if (b) { e.preventDefault(); DH.setLang(b.dataset.setLang); }
  });

  /* ---------- light / dark: the choice is kept in dh_theme; without one the device decides (head script) ---------- */
  DH.theme = () => document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const paintTheme = () => {
    const dark = DH.theme() === 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach(b => { b.setAttribute('aria-pressed', String(dark)); b.setAttribute('aria-label', dark ? DH.L('Mode terang', 'Light mode') : DH.L('Mode gelap', 'Dark mode')); });
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', dark ? '#0f1726' : '#fdf8f0');
  };
  DH.setTheme = t => {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('dh_theme', t); } catch {}
    paintTheme(); document.dispatchEvent(new CustomEvent('dh:theme'));
  };
  /* night stars, or by day warm glints of light, on wide bands that paint their own ground (they would hide the page ground's own):
     a .dh-stars layer under the band's content; checked again after the page renders or the theme changes */
  /* by day a band with light text (so a dark ground) or a photo gets no ornament */
  const dayOff = (el, cs) => { const c = (cs.color.match(/[\d.]+/g) || []).map(Number); return (/^rgb/.test(cs.color) && c[0] + c[1] + c[2] > 420) || /url\("?https?:/.test(cs.backgroundImage); };
  /* six small glints per band; their places repeat from a fixed list, so a page always looks the same */
  let gl = 0;
  const glints = () => Array.from({ length: 6 }, () => { const n = ++gl; return `<b style="left:${(n * 61.8) % 96 + 2}%;top:${(n * 37.3) % 88 + 5}%;animation-delay:${-(n * 1.7 % 5).toFixed(1)}s"></b>`; }).join('');
  const starBands = () => {
    const day = DH.theme() !== 'dark';
    if (day) document.querySelectorAll('.has-stars').forEach(el => el.classList.toggle('no-day', dayOff(el, getComputedStyle(el))));
    const vw = document.documentElement.clientWidth;
    document.querySelectorAll('main > *, main > * > *, main > * > * > *, .sitefoot').forEach(el => {
      if (el.classList.contains('has-stars') || el.classList.contains('dh-stars')) return;
      const r = el.getBoundingClientRect(); if (r.width < vw * .9 || r.height < 160) return;
      const cs = getComputedStyle(el);
      const opaque = cs.backgroundImage !== 'none' || !/rgba\(.*, 0\)$|transparent/.test(cs.backgroundColor);
      if (!opaque || /^(CANVAS|IMG|VIDEO|svg)$/i.test(el.tagName) || /absolute|fixed|sticky/.test(cs.position)) return;
      if (day && dayOff(el, cs)) return;
      if (cs.position === 'static') el.style.position = 'relative';
      el.classList.add('has-stars'); el.insertAdjacentHTML('afterbegin', `<i class="dh-stars" aria-hidden="true">${glints()}</i>`);
    });
  };
  let starT = 0; const starSoon = () => { clearTimeout(starT); starT = setTimeout(starBands, 250); };
  document.addEventListener('dh:theme', starSoon);
  addEventListener('load', starSoon);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { starSoon(); const m = document.querySelector('main'); if (m) new MutationObserver(starSoon).observe(m, { childList: true, subtree: true }); });
  else { starSoon(); const m = document.querySelector('main'); if (m) new MutationObserver(starSoon).observe(m, { childList: true, subtree: true }); }
  /* printing: parts that wait for the scroll are shown at once, on the light colours; the chosen theme comes back after */
  let kept = null;
  addEventListener('beforeprint', () => {
    document.querySelectorAll('[data-rise], [data-grow], .petafig').forEach(el => el.classList.add('is-in'));
    if (kept === null) kept = document.documentElement.dataset.theme || ''; document.documentElement.dataset.theme = 'light';
  });
  addEventListener('afterprint', () => { if (kept === null) return; if (kept) document.documentElement.dataset.theme = kept; else delete document.documentElement.dataset.theme; kept = null; });
  document.addEventListener('click', e => { if (e.target.closest('[data-theme-toggle]')) DH.setTheme(DH.theme() === 'dark' ? 'light' : 'dark'); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintTheme); else paintTheme(); document.addEventListener('dh:lang', paintTheme);

  /* ---------- display size (dh_size): four steps, like iPhone Display Zoom; the head script does the scaling ---------- */
  const paintSize = () => { const k = document.documentElement.getAttribute('data-size') || 'm'; document.querySelectorAll('[data-set-size]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setSize === k))); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-set-size]'); if (!b) return;
    const k = b.dataset.setSize;
    try { k === 'm' ? localStorage.removeItem('dh_size') : localStorage.setItem('dh_size', k); } catch {}
    window.__dhSize && window.__dhSize(k); paintSize();
    DH.toast && DH.toast({ xs: DH.L('Tampilan paling ringkas', 'Most compact view'), s: DH.L('Tampilan ringkas', 'Compact view'), m: DH.L('Tampilan standar', 'Standard view'), l: DH.L('Tampilan besar', 'Large view') }[k]);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintSize); else paintSize();

  /* ---------- toasts ---------- */
  DH.toast = (msg, kind) => {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const el = document.createElement('div'); el.className = 'toast' + (kind ? ' toast--' + kind : ''); el.textContent = msg;
    box.appendChild(el); requestAnimationFrame(() => el.classList.add('is-in'));
    setTimeout(() => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 400); }, 3600);
  };

  /* ---------- state ---------- */
  DH.bio = () => LS.get('dh_bio', null);
  DH.run = () => LS.get('dh_run', null);
  DH.result = () => LS.get('dh_result', null);
  /* the result link: the whole result packed into the link's #hash (a browser never sends that part when the link is opened).
     Fields: version, name, school, grade, level, dream, time (base 36), certificate no., answers as "07C" per question in order */
  const b64u = {
    enc: s => { let b = ''; new TextEncoder().encode(s).forEach(c => { b += String.fromCharCode(c); }); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
    dec: s => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0))); }
  };
  DH.packResult = r => {
    const clean = v => String(v == null ? '' : v).replace(/\x1f/g, ' ');
    const ans = r.order.filter(id => r.answers[id]).map(id => id.replace(/^q/, '').padStart(2, '0') + r.answers[id]).join('');
    const b = r.bio || {};
    return b64u.enc(['1', b.name, b.school, b.grade, b.level, b.dream, Math.round(r.at || Date.now()).toString(36), r.cert || '', ans].map(clean).join('\x1f'));
  };
  DH.unpackResult = s => {
    try {
      const f = b64u.dec(s).split('\x1f'); if (f[0] !== '1' || f.length < 9) return null;
      const order = [], answers = {};
      for (const m of f[8].matchAll(/(\d{2})([A-H])/g)) { const id = 'q' + m[1]; order.push(id); answers[id] = m[2]; }
      if (!order.length || !f[1]) return null;
      return { bio: { name: f[1], school: f[2], grade: f[3], level: f[4], dream: f[5], consent: true }, answers, order, at: parseInt(f[6], 36) || Date.now(), cert: f[7] || null, shared: true };
    } catch (e) { return null; }
  };
  DH.resultLink = r => location.origin + location.pathname.replace(/[^/]*$/, '') + 'hasil.html#h=' + DH.packResult(r);
  /* the link a student shares: the same answers and grade, without name, school, dream or certificate number. The name "-" marks it. */
  DH.shareLink = r => DH.resultLink({ ...r, cert: '', bio: { name: '-', school: '', grade: (r.bio || {}).grade, level: (r.bio || {}).level, dream: '' } });
  /* the same link for a QR code, which holds at most 666 characters: only a very long dream has to be shortened for it */
  DH.qrLink = r => { let u = DH.resultLink(r), d = String((r.bio || {}).dream || ''); while (u.length > 660 && d) { d = d.slice(0, -10); u = DH.resultLink({ ...r, bio: { ...r.bio, dream: d } }); } return u; };
  /* Dema, the voyage mascot (a seagull) (assets/css/animasi.css). cls: '' still, 'dh-wave' waving, 'dh-cheer' cheering.
     Decorative: no id (it can appear many times on a page) and hidden from screen readers. */
  DH.camar = (cls = '') => `<svg class="dh-camar${cls ? ' ' + cls : ''}" viewBox="0 0 200 225" aria-hidden="true" focusable="false">
  <ellipse cx="100" cy="216" rx="46" ry="6" fill="#1d2b3a" opacity=".15"/>
  <g class="dh-bob">
    <ellipse cx="86" cy="206" rx="12" ry="5" fill="#e07a3f"/><ellipse cx="114" cy="206" rx="12" ry="5" fill="#e07a3f"/>
    <g class="dh-wing-l">
      <path d="M54 130 Q22 140 28 176 Q44 170 54 156 Z" fill="#fff" stroke="#1d2b3a" stroke-width="3" stroke-linejoin="round"/>
      <line x1="29" y1="175" x2="29" y2="186" stroke="#1d2b3a" stroke-width="2.5"/>
      <circle class="dh-glow" cx="29" cy="199" r="22" fill="#f2b84b" opacity=".6"/>
      <rect x="19" y="185" width="20" height="27" rx="5" fill="#1f3b5c"/>
      <rect x="23" y="190" width="12" height="17" rx="3" fill="#ffd98a"/>
      <path d="M29 194 q-3 5 0 9 q3 -4 0 -9z" fill="#e07a3f"/>
    </g>
    <ellipse cx="100" cy="150" rx="50" ry="56" fill="#fff" stroke="#1d2b3a" stroke-width="3"/>
    <ellipse cx="100" cy="162" rx="31" ry="37" fill="#f3ece0"/>
    <g class="dh-wing-r">
      <path d="M146 130 Q178 140 172 176 Q156 170 146 156 Z" fill="#fff" stroke="#1d2b3a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M160 166 l8 -3 M156 158 l9 -2" stroke="#c9c1b3" stroke-width="2" stroke-linecap="round"/>
    </g>
    <circle cx="100" cy="84" r="38" fill="#fff" stroke="#1d2b3a" stroke-width="3"/>
    <path d="M70 112 Q100 130 130 112 L129 123 Q100 140 71 123 Z" fill="#e07a3f"/>
    <path d="M112 126 l11 22 l-15 -6 Z" fill="#c9622c"/>
    <g class="dh-eye"><ellipse cx="86" cy="82" rx="5.5" ry="7.5" fill="#1d2b3a"/><circle cx="88" cy="79" r="2" fill="#fff"/></g>
    <g class="dh-eye"><ellipse cx="114" cy="82" rx="5.5" ry="7.5" fill="#1d2b3a"/><circle cx="116" cy="79" r="2" fill="#fff"/></g>
    <circle cx="76" cy="96" r="5.5" fill="#f4a6a0" opacity=".75"/><circle cx="124" cy="96" r="5.5" fill="#f4a6a0" opacity=".75"/>
    <path d="M91 95 Q100 90 109 95 L100 109 Z" fill="#f2b84b" stroke="#c98a1f" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M66 60 Q100 22 134 60 Z" fill="#1f3b5c"/>
    <rect x="60" y="56" width="80" height="11" rx="5.5" fill="#15293f"/>
    <path d="M70 52 Q100 44 130 52" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>
    <circle cx="100" cy="40" r="6" fill="#f2b84b"/>
  </g>
</svg>`;

  DH.clearAll = () => { ['dh_bio', 'dh_run', 'dh_result', 'dh_rating', 'dh_draft', 'dh_pick'].forEach(LS.del); };
  DH.gradeBand = g => (g === '7' || g === '8' || g === '9') ? 'smp' : (g === '10' || g === '11') ? 'mid' : 'top';
  DH.gradeLabel = g => g === 'gap' ? DH.L('Gap Year', 'Gap year') : DH.L('Kelas ' + g, 'Grade ' + g);

  /* the logo only goes home: nothing is erased by a click on it (a "Start over" button does that, after asking) */
  DH.confirm = (title, body, ok, cancel) => new Promise(res => {
    let d = document.getElementById('dh-confirm');
    if (!d) { d = document.createElement('dialog'); d.id = 'dh-confirm'; d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dh-confirm-h'); document.body.appendChild(d); }
    d.innerHTML = `<div class="dlg__body"><h2 id="dh-confirm-h" class="dlg__title">${esc(title)}</h2><p>${esc(body)}</p>
      <div class="btn-row" style="margin-top:20px"><button class="btn btn--primary" type="button" data-ok>${esc(ok)}</button><button class="btn btn--secondary" type="button" data-no>${esc(cancel)}</button></div></div>`;
    const done = v => { d.close(); res(v); };
    d.querySelector('[data-ok]').onclick = () => done(true); d.querySelector('[data-no]').onclick = () => done(false);
    d.onclose = () => res(false); d.showModal(); d.querySelector('[data-no]').focus();
  });
  DH.startOver = async () => {
    const ok = await DH.confirm(DH.L('Mulai dari awal?', 'Start over?'), DH.L('Semua jawaban dan biodatamu di perangkat ini akan dihapus. Sertifikat yang sudah terbit tetap tercatat.', 'All your answers and your profile on this device will be erased. Certificates already issued stay on record.'), DH.L('Ya, hapus dan mulai lagi', 'Yes, erase and start again'), DH.L('Batal', 'Cancel'));
    if (!ok) return;
    DH.clearAll();
    /* on the home page the address does not change, so the browser would not load it again: tidy the page in place */
    if (document.getElementById('bio-form')) { document.dispatchEvent(new CustomEvent('dh:reset')); DH.toast(DH.L('Sudah dikosongkan. Isi tiketmu untuk mulai lagi.', 'All cleared. Fill in your ticket to start again.'), 'ok'); }
    else location.href = 'index.html#mulai';
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-start-over]'); if (b) { e.preventDefault(); DH.startOver(); } });

  /* ---------- sound and touch feedback (off until the student turns it on) ---------- */
  let actx = null;
  DH.sfxOn = () => false;   /* the sound switch was removed from the test; the site stays quiet */
  DH.setSfx = v => LS.set('dh_sfx', !!v);
  DH.sfx = kind => {
    if (!DH.sfxOn()) return;
    try { if (navigator.vibrate) navigator.vibrate(kind === 'big' ? [20, 40, 30] : 12); } catch {}
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { pick: [660], step: [520, 780], big: [523, 659, 784, 1046] }[kind] || [600];
      notes.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime + i * 0.09;
        o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.12, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
        o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.25);
      });
    } catch {}
  };

  /* ---------- questions, chapters, the adaptive order and the scoring ----------
     The questions and their texts come from assets/data/questions.js; the adaptive order, the
     sufficiency check, the scoring, the badges and every recommendation come from the app's own
     engine (assets/data/engine.js, window.DHE), loaded on the test and results pages. */
  const QS = () => window.DH_QS || [];
  const b = DH.b = s => { const [id, en] = s.split('|'); return { id, en: en || id }; };
  /* the bilingual field of an engine object: o.key in Indonesian, o.key_en in English */
  DH.x = (o, k) => o == null ? '' : DH.lang === 'en' ? (o[k + '_en'] ?? o[k] ?? o[k + '_id'] ?? '') : (o[k] ?? o[k + '_id'] ?? '');
  DH.q = id => QS().find(q => q.id === id);
  /* no signal and the question's picture is not on the device: the frame goes, the question stays */
  document.addEventListener('error', e => { const f = e.target.closest && e.target.closest('.qhero__art'); if (f) f.hidden = true; }, true);
  /* a picture with its lighter files (made by _dev/build/gambar.py): the phone size below 768 px, the original as the last resort */
  DH.pic = (src, attrs) => { const b = src.replace(/\.\w+$/, ''); return `<picture class="pic"><source media="(max-width: 767px)" type="image/avif" srcset="${b}-hp.avif"><source type="image/avif" srcset="${b}.avif"><img src="${src}" ${attrs}></picture>`; };
  DH.chapter = n => (window.DH_CHAPTERS || []).find(c => c.n === n);
  DH.CH_SHORT = [null, 'Minat Alami|Natural interests', 'Cara Mengerjakan|How you go about it', 'Saat Ada Hambatan|When things get hard', 'Sosial & Tim|People and teams', 'Karya & Cipta|Making things', 'Penajaman Jurusan|Choosing a field'].map(s => s && b(s));
  DH.MAX = 30;
  DH.stageOf = pos => pos <= 10 ? 1 : pos <= 23 ? 2 : 3;
  DH.STAGES = [null, 'Kenali Minat Dasar|Core interest foundations', 'Soal Mengikuti Jawabanmu|Adaptive exploration', 'Mengerucut ke Jurusan|Sharpening your field'].map(s => s && b(s));
  const E = () => window.DHE;
  const KEYS = 'ABCDEFGH';
  DH.optId = (qid, k) => `${qid}_opt${KEYS.indexOf(k)}`;
  DH.responses = (order, answers) => order.filter(id => answers[id]).map(id => ({ questionId: id, selectedOptionIds: [DH.optId(id, answers[id])], timestamp: 0 }));
  DH.nextQuestion = (order, answers) => {
    if (order.length >= DH.MAX) return null;
    const path = order.map(id => E().ALL_CANONICAL_QUESTIONS.find(x => x.question.id === id)).filter(Boolean);
    const n = E().selectNextAdaptiveQuestion(DH.responses(order, answers), path);
    return n && !order.includes(n.question.id) ? n.question.id : null;
  };
  /* answers given without reading. 'fast': half or more of the questions were answered within 2.5 seconds, too short to read a
     question and eight cards. 'pattern': the letters follow a pattern (AAAA, ABAB, ABCD). The limits sit above anything 3,060
     simulated honest students did: the longest same-letter run was 9, the longest repeat 8, the longest ladder 6, one letter at most half. */
  DH.FAST = 2500;
  DH.careless = (order, answers, times) => {
    const ids = order.filter(id => answers[id]), L = ids.map(id => KEYS.indexOf(answers[id])), n = L.length; if (n < 12) return null;
    const tm = ids.map(id => (times || {})[id]).filter(v => v > 0);
    if (tm.length >= 12 && tm.filter(v => v < DH.FAST).length >= tm.length / 2) return 'fast';
    const repeat = p => { let best = 0, c = 0; for (let i = p; i < n; i++) { c = L[i] === L[i - p] ? c + 1 : 0; best = Math.max(best, c); } return best; };
    let ladder = 0, c = 0, was = 0;
    for (let i = 1; i < n; i++) { const d = (L[i] - L[i - 1] + 8) % 8; c = d && d === was ? c + 1 : 1; was = d; if (d) ladder = Math.max(ladder, c); }
    const most = Math.max(...L.map(k => L.filter(x => x === k).length));
    return repeat(1) >= 12 || [2, 3, 4].some(p => repeat(p) >= 12) || ladder >= 10 || most >= n * 0.7 ? 'pattern' : null;
  };
  /* the early finish: from question 24, when the engine says the picture is clear enough */
  DH.enough = (order, answers) => order.filter(id => answers[id]).length >= E().MIN_ADAPTIVE_QUESTIONS && E().evaluateAdaptiveSufficiency(DH.responses(order, answers)).isSufficient;

  /* the profile form's grade, in the engine's terms (the app's onboarding: Kelas 7-9 SMP, 10-12 SMA, Gap Year) */
  const GRADE = { 7: 'SMP', 8: 'SMP', 9: 'SMP', 10: 'SMA-10', 11: 'SMA-11', 12: 'SMA-12', gap: 'Gap Year / Mahasiswa' };
  DH.profileOf = bio => ({ name: bio.name, schoolName: bio.school, educationLevel: bio.level, gradeLevel: GRADE[bio.grade] || 'SMA-12', className: bio.grade === 'gap' ? 'Gap Year' : 'Kelas ' + bio.grade, aspiration: bio.dream || undefined, language: DH.lang });
  const gradeFrom = p => { const g = String(p.gradeLevel || ''); const m = g.match(/SMA-(\d+)/); return m ? m[1] : /SMP/i.test(g) ? (String(p.className || '').match(/\d+/) || ['9'])[0] : /gap|mahasiswa/i.test(g) ? 'gap' : '12'; };
  /* a sample student: the app's own demo profile and its preset answers */
  DH.sample = id => {
    const d = (window.DHE ? E().DEMO_ARCHETYPES : window.DH_SAMPLES || []).find(s => s.id === id); if (!d) return null;
    const p = d.profile; const grade = /Kelas 9|SMP/i.test(d.name + p.gradeLevel) ? '9' : gradeFrom(p);
    const answers = {}; (d.presetResponses || []).forEach(r => { answers[r.questionId] = KEYS[+String(r.selectedOptionIds[0]).split('_opt')[1]]; });
    return { demo: d, bio: { name: p.name, school: p.schoolName || DH.L('Profil contoh', 'Sample profile'), grade, level: p.educationLevel || (grade === 'gap' ? 'Lainnya' : +grade <= 9 ? 'SMP' : 'SMA'), dream: '' }, answers, order: Object.keys(answers) };
  };
  /* the whole result, as the app computes it (memoised per answer set and language) */
  const memo = new Map();
  DH.compute = R => {
    const key = JSON.stringify([R.sampleId || '', R.order, R.answers, R.bio && R.bio.grade, R.bio && R.bio.level, R.bio && R.bio.name]);
    if (memo.has(key)) return memo.get(key);
    const prof = R.sampleId ? E().DEMO_ARCHETYPES.find(d => d.id === R.sampleId).profile : DH.profileOf(R.bio);
    const res = E().calculateAssessmentResult(prof, DH.responses(R.order, R.answers));
    res.badge = (E().getEarnedNavigationBadges(res) || [])[0] || null;
    memo.set(key, res); return res;
  };
  /* the few lines other pages (AI Labs) need, saved with the result so they need no engine */
  DH.brief = res => {
    const EV = E().EVERYDAY_COMPETENCY_TRANSLATIONS, few = ['reflective', 'initiative', 'adaptability', 'persistence'];
    const top = Object.values(res.scores).filter(s => !few.includes(s.id) && new Set((s.evidencePoints || []).map(e => e.questionId)).size > 1).sort((a, c) => c.normalizedScore - a.normalizedScore).slice(0, 3).map(s => ({ id: EV[s.id].everydayName, en: EV[s.id].everydayName_en || EV[s.id].everydayName }));
    const cp = res.curatedPathways || {}, lp = res.learningPreference;
    const majors = [cp.primaryFit, cp.alternativePathway, cp.exploratoryPathway].filter(Boolean).map(m => ({ id: m.majorName, en: m.majorName_en || m.majorName })).sort((a, c) => a.id.localeCompare(c.id));
    return { v: 'v2.1', badge: res.badge ? { id: res.badge.title_id, en: res.badge.title_en } : null, top,
      learn: lp && lp.optionId ? { id: lp.title, en: lp.title_en } : null, majors, phase: res.stageGuidance && res.stageGuidance.phase };
  };

  const isoLocal = at => {
    const d = new Date(at), off = -d.getTimezoneOffset(), pad = n => String(Math.floor(Math.abs(n))).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${off >= 0 ? '+' : '-'}${pad(off / 60)}:${pad(off % 60)}`;
  };
  /* the student's rating of the result. It goes to the same tab as the results, marked "Feedback Akurasi" in the learning
     column: the summary tab leaves such rows out, and the tab "Ulasan Hasil" collects them by these five Indonesian labels, so they are sent in Indonesian from the English page too. Resolves to true once it left the device. */
  DH.sendRating = (res, out, v, note) => {
    const ep = window.DH_CONFIG && window.DH_CONFIG.sheetEndpoint; if (!ep) return Promise.resolve(false);
    const pf = out.curatedPathways && out.curatedPathways.primaryFit;
    const row = { type: 'rating', timestamp: isoLocal(Date.now()), name: res.bio.name, school: res.bio.school, grade: DH.gradeLabel(res.bio.grade), learning: 'Feedback Akurasi',
      field: v + '%', major: pf ? `${pf.majorName} (${pf.matchScore}%)` : '', badge: { 20: 'Jauh banget', 40: 'Kurang pas', 60: 'Lumayan', 80: 'Pas', 100: 'Aku banget!' }[v], strength: note || '', id: 'dh_fb_' + String(res.cert || '').replace(/\W/g, '') + '_' + Math.random().toString(16).slice(2, 10), answers: [] };
    return fetch(ep, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(row) }).then(() => true, () => false);
  };

  /* one row for the team's spreadsheet (Form Responses 1), sent once when a real test finishes.
     The columns follow the sheet: time, name, school, grade, learning, field, major, badge, strength,
     submission id, then 30 answers as option id and words, then the certificate number and the result link.
     qr is the same link as a small picture, made here (no outside QR service sees a student's result). */
  DH.sendToSheet = (res, out) => {
    const ep = window.DH_CONFIG && window.DH_CONFIG.sheetEndpoint; if (!ep || !out) return;
    try {
      const majors = out.allIndonesianMajorMatches || [];
      const field = E().DISCIPLINE_CLUSTERS.filter(c => c.id !== 'all').map(c => {
        const t = majors.filter(m => m.disciplineCluster === c.name).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
        return { name: c.name, score: t.length ? t.reduce((s, m) => s + m.matchScore, 0) / t.length * 0.75 + t[0].matchScore * 0.25 : 0 };
      }).sort((a, b) => b.score - a.score)[0];
      const pf = out.curatedPathways && out.curatedPathways.primaryFit;
      const qs = E().ALL_CANONICAL_QUESTIONS.map(x => x.question);
      const ans = res.order.filter(id => res.answers[id]).map(id => { const oid = DH.optId(id, res.answers[id]); const o = ((qs.find(q => q.id === id) || {}).options || []).find(o => o.id === oid); return [oid, o ? o.label : '']; });
      const iso = isoLocal(res.at);
      const row = { timestamp: iso, name: res.bio.name, school: res.bio.school, grade: DH.gradeLabel(res.bio.grade),
        learning: out.learningPreference ? out.learningPreference.title : '', field: field ? field.name : '',
        major: pf ? `${pf.majorName} (${pf.matchScore}%)` : '', badge: out.badge ? `${out.badge.title_id}${out.badge.title_en ? ` (${out.badge.title_en})` : ''}` : '',
        strength: out.insight || (out.dna[0] && out.dna[0].description) || '', id: 'dh_sub_' + res.cert.replace(/\W/g, '') + '_' + Math.random().toString(16).slice(2, 10), answers: ans };
      while (row.answers.length < 30) row.answers.push(['', '']);
      try {
        row.link = DH.resultLink(res); row.answers.push([res.cert, row.link]);
        const ql = DH.qrLink(res), n = DH.qr(ql).length + 8; row.qr = DH.qrCanvas(ql, n * 4).toDataURL('image/png');
      } catch (e) { console.warn(e); }
      /* the school level and the dream, in the two columns after the link (Jenjang, Cita-cita): the summary tab counts SMP, SMA, SMK and gap year from the first */
      const g = String(res.bio.grade);
      while (row.answers.length < 31) row.answers.push(['', '']);
      row.answers.push([g === 'gap' ? 'Gap Year' : ['7', '8', '9'].includes(g) ? 'SMP' : res.bio.level || '', res.bio.dream || '']);
      fetch(ep, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(row) }).catch(() => {});
    } catch (e) { console.warn(e); }
  };

  /* ---------- certificates ---------- */
  DH.newCertNo = () => {
    const d = new Date(); const reg = LS.get('dh_certs', {});
    const pre = `DH/EKS/${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, '0')}/`;
    let n = 1; while (reg[pre + String(n).padStart(4, '0')]) n++;
    return pre + String(n).padStart(4, '0');
  };
  DH.registerCert = (no, rec) => { const reg = LS.get('dh_certs', {}); reg[no] = rec; LS.set('dh_certs', reg); };
  DH.findCert = no => LS.get('dh_certs', {})[no] || null;

  function verifyModal(no) {
    let dlg = document.getElementById('verify-dlg');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'verify-dlg'; dlg.className = 'dlg';
      dlg.setAttribute('aria-labelledby', 'verify-h'); document.body.appendChild(dlg);
      dlg.addEventListener('close', () => { const u = new URL(location.href); if (u.searchParams.has('verify')) { u.searchParams.delete('verify'); history.replaceState(null, '', u); } });
    }
    const paint = state => {
      const rec = state === 'ok' ? DH.findCert(no) : null;
      dlg.innerHTML = `<div class="dlg__body">
        <p class="t-label muted">${DH.L('Verifikasi resmi keaslian', 'Official verification')}</p>
        <h2 id="verify-h" class="dlg__title">${DH.L('Keabsahan Sertifikat', 'Certificate Authenticity')}</h2>
        <p class="dlg__no">${esc(no)}</p>
        ${state === 'load' ? `<p class="state state--load">${window.DHMuat ? DHMuat.art(true) : ""}${DH.L('Memverifikasi keabsahan sertifikat...', 'Verifying certificate authenticity...')}</p>` : ''}
        ${state === 'ok' ? `<p class="state state--ok">${DH.L('Nomor ini tercatat di perangkat ini', 'This number is on record on this device')}</p>
          <dl class="kv"><div><dt>${DH.L('Nama Siswa', 'Student Name')}</dt><dd>${esc(rec.name)}</dd></div>
          <div><dt>${DH.L('Sekolah / Kelas', 'School & Grade')}</dt><dd>${esc(rec.school)} · ${esc(DH.gradeLabel(rec.grade))}</dd></div>
          <div><dt>${DH.L('Lencana', 'Badge')}</dt><dd>${esc(DH.t(rec.arch))}</dd></div>
          <div><dt>${DH.L('Penandatangan Resmi', 'Authorized Signatories')}</dt><dd>Muhammad Jodi Avansyah, Founder<br>Muhammad Haykal Ardiaz, Co-Founder</dd></div></dl>` : ''}
        ${state === 'none' ? `<p class="state state--err">${DH.L('Data sertifikat tidak ditemukan atau belum tercatat.', 'Certificate record not found or format unrecognized.')}</p>
          <p class="t-small muted">${DH.L('Pemeriksaan ini membaca catatan sertifikat yang tersimpan di perangkat tempat sertifikat diterbitkan.', 'This check reads the certificate records saved on the device where the certificate was issued.')}</p>` : ''}
        <div class="btn-row"><button class="btn btn--secondary" type="button" data-close>${DH.L('Tutup Verifikasi', 'Close Verification')}</button></div>
      </div>`;
      dlg.querySelector('[data-close]').onclick = () => dlg.close();
    };
    paint('load'); if (!dlg.open) dlg.showModal();
    setTimeout(() => paint(/^DH\/EKS\/\d{4}\/\d{2}\/\d{4}$/.test(no) && DH.findCert(no) ? 'ok' : 'none'), 900);
  }
  DH.verify = verifyModal;
  /* "Check a certificate": ask for the number, then run the same check */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-verify-link]'); if (!a) return;
    e.preventDefault();
    let dlg = document.getElementById('verify-ask');
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'verify-ask'; dlg.className = 'dlg'; dlg.setAttribute('aria-labelledby', 'verify-ask-h'); document.body.appendChild(dlg); }
    dlg.innerHTML = `<form class="dlg__body" method="dialog">
      <p class="t-label muted">${DH.L('Verifikasi resmi keaslian', 'Official verification')}</p>
      <h2 id="verify-ask-h" class="dlg__title">${DH.L('Cek nomor sertifikat', 'Check a certificate number')}</h2>
      <label class="t-small" for="verify-no">${DH.L('Nomor sertifikat, contoh DH/EKS/2026/10/0001', 'Certificate number, for example DH/EKS/2026/10/0001')}</label>
      <div class="verify-form"><input id="verify-no" autocomplete="off" spellcheck="false" placeholder="DH/EKS/2026/10/0001"><button class="btn btn--primary" type="submit">${DH.L('Cek keaslian', 'Check it')}</button></div>
      <button class="btn btn--secondary" type="button" data-x>${DH.L('Tutup', 'Close')}</button></form>`;
    dlg.querySelector('[data-x]').onclick = () => dlg.close();
    dlg.querySelector('form').onsubmit = ev => { ev.preventDefault(); const no = dlg.querySelector('input').value.trim().toUpperCase(); if (!no) return; dlg.close(); const u = new URL(location.href); u.searchParams.set('verify', no); history.replaceState(null, '', u); verifyModal(no); };
    dlg.showModal(); dlg.querySelector('input').focus();
  });

  /* ---------- downloads ---------- */
  DH.download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  /* a minimal PDF of JPEG pages (A4 portrait or landscape by each canvas's shape) */
  DH.pdf = async canvases => {
    const enc = new TextEncoder(); const parts = []; const offs = []; let len = 0;
    const push = x => { const u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; push(`${n} 0 obj\n`); body.forEach(push); push('\nendobj\n'); };
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const imgs = [];
    for (const c of canvases) { const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9)); imgs.push(new Uint8Array(await blob.arrayBuffer())); }
    const n = canvases.length; const kids = [];
    for (let i = 0; i < n; i++) kids.push(`${3 + i * 3} 0 R`);
    obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
    obj(2, [`<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${n} >>`]);
    canvases.forEach((c, i) => {
      const land = c.width > c.height; const W = land ? 842 : 595, H = land ? 595 : 842;
      const p = 3 + i * 3;
      obj(p, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im${i} ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`]);
      const cs = `q ${W} 0 0 ${H} 0 0 cm /Im${i} Do Q`;
      obj(p + 1, [`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`]);
      obj(p + 2, [`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgs[i].length} >>\nstream\n`, imgs[i], '\nendstream']);
    });
    const xref = len; const count = 3 + n * 3;
    let x = `xref\n0 ${count}\n0000000000 65535 f \n`;
    for (let i = 1; i < count; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  };

  /* ---------- radar (SVG) ---------- */
  DH.radar = (vals, labels, opts = {}) => {
    const n = vals.length, S = opts.size || 420, c = S / 2, R = S / 2 - (opts.pad ?? 70);
    const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [c + Math.cos(a) * r, c + Math.sin(a) * r]; };
    let g = '';
    [0.25, 0.5, 0.75, 1].forEach(f => { g += `<polygon class="rd__ring" points="${vals.map((_, i) => pt(i, R * f).join(',')).join(' ')}"/>`; });
    vals.forEach((_, i) => { const [x, y] = pt(i, R); g += `<line class="rd__spoke" x1="${c}" y1="${c}" x2="${x}" y2="${y}"/>`; });
    g += `<polygon class="rd__area" points="${vals.map((v, i) => pt(i, R * Math.max(0.04, v / 100)).join(',')).join(' ')}"/>`;
    vals.forEach((v, i) => { const [x, y] = pt(i, R * Math.max(0.04, v / 100)); g += `<circle class="rd__dot" cx="${x}" cy="${y}" r="3.5"/>`; });
    labels.forEach((l, i) => {
      /* near the top and bottom the names stand closest: the ones beside the middle go a little further out */
      const up = Math.abs(Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)), out = n > 12 && up > 0.94 && up < 0.999 ? 14 + (up - 0.94) * 380 : n > 12 && i === 0 ? 34 : 14;
      const [x, y] = pt(i, R + out); const anchor = Math.abs(x - c) < 8 ? 'middle' : x > c ? 'start' : 'end';
      /* a long name wraps to two lines at the space nearest its middle */
      let parts = [l];
      if (l.length > 13) { const sp = [...l.matchAll(/ /g)].map(m => m.index); if (sp.length) { const k = sp.reduce((b, p) => Math.abs(p - l.length / 2) < Math.abs(b - l.length / 2) ? p : b); parts = [l.slice(0, k), l.slice(k + 1)]; } }
      g += parts.length === 1
        ? `<text class="rd__lbl" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(l)}</text>`
        : `<text class="rd__lbl" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle"><tspan x="${x}" dy="-0.55em">${esc(parts[0])}</tspan><tspan x="${x}" dy="1.1em">${esc(parts[1])}</tspan></text>`;
    });
    return `<svg class="rd" viewBox="0 0 ${S} ${S}" role="img" aria-label="${esc(opts.label || '')}">${g}</svg>`;
  };

  /* ---------- boot ---------- */
  /* ---------- works offline, installs like an app ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(luring).catch(() => {}));
  }
  /* what stays on the device: the files this page has just loaded (from the browser's own copy, so nothing is downloaded twice),
     on the test page also what is needed to finish without signal, and the whole site only when the student asks for it */
  async function luring(reg) {
    const tanya = m => new Promise(res => { const ch = new MessageChannel(); ch.port1.onmessage = e => res(e.data); reg.active.postMessage(m, [ch.port2]); });
    const bagi = async (list, tiap) => {
      let n = 0, ok = 0; const antre = list.slice();
      await Promise.all([1, 2, 3, 4].map(async () => { while (antre.length) { ok += (await tanya({ t: 'ambil', p: [antre.shift()] })).ok; n++; if (tiap) tiap(n / list.length); } }));
      return ok === list.length;
    };
    const base = new URL('./', location.href).href;
    const milik = [location.href, ...performance.getEntriesByType('resource').map(r => r.name)].filter(u => u.startsWith(base)).map(u => u.slice(base.length).replace(/[?#].*$/, '') || 'index.html');
    await tanya({ t: 'ambil', p: [...new Set(milik)] });
    if (/tes\.html$/.test(location.pathname)) await bagi((await tanya({ t: 'daftar', paket: 'tes' })).kurang);
    const ul = document.querySelector('.sitefoot__cols ul'); if (!ul || ul.querySelector('[data-luring]')) return;
    const avif = await new Promise(r => { const i = new Image(); i.onload = () => r(i.width > 0); i.onerror = () => r(false); i.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAE1pUHJhdmlmbWlhZm1pZjEAAAHobWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAAOcGl0bQAAAAAAAQAAAE1paW5mAAAAAAADAAAAFWluZmUCAAAAAAEAAGF2MDEAAAAAFWluZmUCAAABAAIAAGF2MDEAAAAAFWluZmUCAAABAAMAAEV4aWYAAAAAKGlyZWYAAAAAAAAADmF1eGwAAgABAAEAAAAOY2RzYwADAAEAAQAAANppcHJwAAAAsWlwY28AAAATY29scm5jbHgAAgACAAaAAAAADGNsbGkAywBAAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAJaXJvdAAAAAAQcGl4aQAAAAADCAgIAAAADnBpeGkAAAAAAQgAAAA3YXV4QwAAAAB1cm46bXBlZzpoZXZjOjIwMTU6YXV4aWQ6MQAAAAAMAAAACE4BpQQAAf5AAAAADGF2MUOBAAwAAAAADGF2MUOBABwAAAAAIWlwbWEAAAAAAAAAAgABBoECAwWIhAACBQMGh4mEAAAAOmlsb2MAAAAARAAAAwABAAAAAQAAAmYAAAAcAAIAAAABAAACggAAABwAAwAAAAEAAAIYAAAATgAAAAFtZGF0AAAAAAAAAJYAAAAGRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAIKADAAQAAAABAAAAIAAAAAASAAoMAAAAAAZ//AgQEDQgMgoQAfyB///+IAVIEgAKCAAAAAAGf/wVMg4QAY4AIIgCr9qnZ0sOjA=='; });
    const minta = () => tanya({ t: 'daftar', avif, hp: matchMedia('(max-width: 767px)').matches });
    const li = document.createElement('li'); li.innerHTML = '<button type="button" class="sitefoot__luring" data-luring></button>'; const tb = li.firstChild;
    let kb = 0, jalan = false;
    const tulis = () => { if (jalan) return; tb.disabled = !kb; tb.textContent = kb ? DH.L(`Simpan untuk luring (${Math.max(1, Math.round(kb / 1024))} MB)`, `Save for offline (${Math.max(1, Math.round(kb / 1024))} MB)`) : DH.L('Tersimpan untuk luring', 'Saved for offline'); };
    const hitung = async () => { kb = (await minta()).kb; tulis(); };
    tb.onclick = async () => {
      if (jalan) return; jalan = true; const { kurang } = await minta();
      const ok = await bagi(kurang, f => { tb.textContent = DH.L('Menyimpan', 'Saving') + ` ${Math.round(f * 100)}%`; });
      jalan = false; await hitung();
      DH.toast(ok ? DH.L('Seluruh situs tersimpan. Tes bisa dikerjakan tanpa internet.', 'The whole site is saved. You can take the test without internet.') : DH.L('Sebagian belum tersimpan karena sinyal terputus. Tekan lagi untuk melanjutkan.', 'Some files are not saved because the signal dropped. Press again to continue.'), ok ? 'ok' : undefined);
    };
    await hitung(); ul.appendChild(li); document.addEventListener('dh:lang', tulis);
  }
  let installEvt = null;
  function installButtons() {
    document.querySelectorAll('.footer__col ul').forEach((ul, i) => {
      if (i || ul.querySelector('[data-install]') || !installEvt) return;
      const li = document.createElement('li');
      li.innerHTML = `<button type="button" class="link" data-install>${DH.L('Pasang sebagai aplikasi', 'Install as an app')}</button>`;
      li.firstChild.onclick = async () => { const e = installEvt; installEvt = null; li.remove(); e.prompt(); const r = await e.userChoice; if (r.outcome === 'accepted') DH.toast(DH.L('Dermaga Harapan terpasang. Bisa dibuka tanpa internet.', 'Dermaga Harapan is installed. It opens without internet.'), 'ok'); };
      ul.appendChild(li);
    });
  }
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; installButtons(); });
  addEventListener('offline', () => DH.toast(DH.L('Kamu sedang offline. Halaman yang sudah kamu buka tetap bisa dipakai; AI Labs dan pencarian kampus butuh internet.', 'You are offline. Pages you have opened still work; AI Labs and campus search need internet.')));
  addEventListener('online', () => DH.toast(DH.L('Tersambung lagi ke internet.', 'Back online.'), 'ok'));

  document.addEventListener('DOMContentLoaded', () => {
    applyStatic();
    const v = new URL(location.href).searchParams.get('verify');
    if (v) verifyModal(v);
    document.querySelectorAll('[data-has-result]').forEach(el => { el.hidden = !DH.result(); });
  });
})();

/* a water ripple from the pointer on the main cards */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SEL = '.profile, .pcard, .hlc, .portal, .bkcard, .letter, .majors5 > *, .tl__card, .chartcard, .ailab__side, .archcard';
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' || document.documentElement.dataset.motion === 'off') return;
    const el = e.target instanceof Element && e.target.closest(SEL); if (!el || el.contains(e.relatedTarget)) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const r = el.getBoundingClientRect(); const w = document.createElement('span'); w.className = 'rpl'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = `<i style="left:${e.clientX - r.left}px;top:${e.clientY - r.top}px"></i><i style="left:${e.clientX - r.left}px;top:${e.clientY - r.top}px"></i>`;
    el.appendChild(w); setTimeout(() => w.remove(), 1200);
  });
})();

/* which version of the closing 3D scene this device gets: 'full', 'lite' (weak device, slow or metered network) or 'none'
   (no WebGL at all). ?3d=1 forces the full one, ?3d=lite the light one. DH.sceneWarm fetches its large files during the last questions. */
(function () {
  const DH = window.DH = window.DH || {};
  DH.sceneTier = () => {
    const ask = new URL(location.href).searchParams.get('3d');
    if (ask === 'lite') return 'lite'; if (ask === 'none') return 'none'; if (ask === '1' || ask === 'max') return 'full';
    try { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return 'none'; const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { return 'none'; }
    const c = navigator.connection || {};
    if (c.saveData || /2g/.test(c.effectiveType || '') || (c.effectiveType === '3g' && matchMedia('(max-width: 639px)').matches)) return 'lite';
    if ((navigator.deviceMemory || 8) < 4 || (navigator.hardwareConcurrency || 8) < 4) return 'lite';
    return 'full';
  };
  /* the richer look (finale-fx.js) is tried only on a strong device; finale-scene.js then measures it and keeps it only if the card is quick enough */
  DH.sceneRich = () => {
    const ask = new URL(location.href).searchParams.get('3d'); if (ask === 'max') return true; if (ask) return false;
    return DH.sceneTier() === 'full' && (navigator.hardwareConcurrency || 0) >= 6 && (navigator.deviceMemory || 8) >= 8;
  };
  let warmed = false;
  DH.sceneWarm = () => {
    if (warmed) return; warmed = true;
    const kind = DH.sceneTier(); if (kind === 'none') return;
    const cdn = 'https://cdn.jsdelivr.net/npm/three@0.170.0/', d = ['deck', 'planks', 'table', 'linen', 'stone', 'ground_grass', 'ground_sand', 'ground_rock'].map(n => n + '_diff').concat('water_nor');
    const tex = kind === 'lite' ? d.map(n => `assets/app/tex-low/${n}.jpg`) : d.concat(['deck_nor', 'deck_arm', 'planks_nor', 'planks_arm', 'table_nor', 'table_arm', 'linen_nor', 'stone_nor']).map(n => `assets/app/tex/${n}.jpg`);
    const list = [cdn + 'build/three.module.min.js', cdn + 'examples/jsm/utils/BufferGeometryUtils.js', ...tex];
    /* one at a time, so the questions themselves never wait for it */
    (async () => { for (const u of list) { try { await fetch(u, { priority: 'low' }); } catch (e) { /* loaded at the end instead */ } } })();
  };
})();
