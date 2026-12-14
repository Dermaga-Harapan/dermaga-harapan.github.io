/* Dermaga Harapan: the guide (step 2 of 2) and the assessment as a voyage. Every answer lights a
   lamp and moves the ship one step; three islands mark the three stages; there is no score for being
   right, no timer and no ranking, so the answers stay honest.
   Each answer is a hanging card: a light picture, a short title, "Apa maksudnya?" turns the card
   over to explain the choice (the app's own explanation), "Pilih" chooses it. The order of the
   questions from 11 on, the early finish and the scoring are the app's own engine (window.DHE). */
(function () {
  const { t, L, esc, LS } = DH;
  const root = document.querySelector('[data-app]');
  const bio = DH.bio();
  if (!bio) { location.replace('index.html#mulai'); return; }
  const params = new URL(location.href).searchParams;
  let view = (params.get('lanjut') && DH.run()) ? 'quiz' : 'guide';
  let warn = '', info = '', advTimer = null, justPicked = null, sailIn = false, trackP = null;
  const auto = () => true;   /* a chosen card always moves on by itself; Kembali goes back */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sentence = s => s.charAt(0) + s.slice(1).toLowerCase();
  const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
  const ISLANDS = [null, 'Pulau Minat|Interest Island', 'Pulau Petualangan|Adventure Island', 'Pulau Arah|Direction Island'].map(s => s && DH.b(s));
  const SHIP = '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M4 22h32l-5 7H9z" fill="currentColor"/><path d="M19 3v18M19 4l11 15H19M19 7 10 19h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="30" cy="20" r="1.6" fill="#ffc46b"/><circle cx="10" cy="20" r="1.6" fill="#ffc46b"/></svg>';
  if (window.DH_ICON_SVG && !DH_ICON_SVG.keyboard) DH_ICON_SVG.keyboard = '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>';
  const icon = (n, cls = '') => { const p = (window.DH_ICON_SVG || {})[n]; return p ? `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>` : ''; };

  /* ---------------- the guide ---------------- */
  const TIPS = [
    ['Jawab Apa Adanya|Answer as you are', 'Bebas Salah|No wrong answers', 'Pilih yang paling mirip kebiasaanmu, bukan yang terdengar paling keren. Tidak ada skor benar-salah.|Pick what is closest to your habits, not what sounds coolest. There is no right-or-wrong score.', 'heart', 'coral'],
    ['Nyalakan 30 Lampu|Light 30 lamps', 'Perjalanan|The voyage', 'Setiap jawaban menyalakan satu lampu dan memajukan kapalmu. Ada tiga pulau di sepanjang jalan.|Every answer lights a lamp and moves your ship. There are three islands along the way.', 'sailboat', 'sky'],
    ['Tekan Huruf A–H|Press A to H', 'Cepat & Mudah|Quick and easy', 'Ketuk "Pilih" di kartunya atau tekan hurufnya di keyboard. Soal berikutnya muncul sendiri.|Tap "Choose" on a card or press its letter on the keyboard. The next question appears by itself.', 'zap', 'sun'],
    ['Bisa Balik & Ganti|Go back and change', 'Navigasi Bebas|Free navigation', 'Tekan Kembali untuk merevisi. Soal berikutnya akan menyesuaikan pilihan barumu.|Press Back to revise. The questions ahead follow your new choice.', 'rotate-ccw', 'leaf'],
    ['Bingung? Balik Kartunya|Unsure? Turn the card', 'Bantuan Cepat|Quick help', 'Ketuk "Apa maksudnya?" di kartu mana saja. Kartunya terbalik dan menjelaskan maksud pilihan itu dengan contoh sehari-hari.|Tap "What does it mean?" on any card. It turns over and explains the choice with an everyday example.', 'circle-help', 'teal']
  ].map(([a, b, c, ic, col]) => [DH.b(a), DH.b(b), DH.b(c), ic, col]);

  const DEMA = () => [
    L('Halo! Aku Dema, aku temani kamu sampai pelabuhan.', 'Hi! I am Dema, and I will keep you company all the way to the port.'),
    L('Hore! Jawab apa adanya, ya. Tidak ada yang salah.', 'Hooray! Just answer as you are. Nothing is wrong.'),
    L('Bingung? Balik kartunya, aku jelaskan di sana.', 'Unsure? Turn the card over and it explains.'),
    L('Ayo, 30 lampu menunggu dinyalakan!', 'Come on, 30 lamps are waiting to be lit!')
  ];
  function guide() {
    root.innerHTML = `
      <div class="guide-hero">
        <div class="guide-hero__text">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${L('Panduan Singkat · Langkah 2 dari 2', 'Quick guide · Step 2 of 2')}</p>
          <h1>${L('5 tips sebelum <mark class="mk">berlayar</mark>', '5 tips before you <mark class="mk">set sail</mark>')}</h1>
          <p class="lead">${L('Tes ini membaca kebiasaan, logika, dan minatmu secara bertahap, biasanya 8–12 menit. Kamu bisa jeda kapan saja.', 'The test reads your habits, logic and interests step by step, usually in 8 to 12 minutes. You can pause any time.')}</p>
          <div class="panel-card who" aria-label="${L('Ringkasan profil', 'Profile summary')}">
            <div class="prog__top"><b>${esc(bio.name)}</b><span class="ready">${icon('check')}${L('Siap', 'Ready')}</span></div>
            <dl>
              <div><dt>${L('Sekolah', 'School')}</dt><dd>${esc(bio.school)}</dd></div>
              <div><dt>${L('Jenjang', 'Level')}</dt><dd>${esc(bio.level === 'Lainnya' ? L('Lainnya', 'Other') : bio.level)}</dd></div>
              <div><dt>${L('Kelas', 'Grade')}</dt><dd>${esc(DH.gradeLabel(bio.grade))}</dd></div>
            </dl>
          </div>
        </div>
        <figure class="guide-hero__art dh-guide"><p class="dh-bubble" data-dema-say aria-live="polite">${esc(DEMA()[0])}</p><button class="dema" type="button" data-dema aria-label="${L('Ketuk Dema', 'Tap Dema')}"><img class="dema__img" src="assets/art/dema/dema.png" width="480" height="480" alt="${L('Dema, burung camar bertopi pelaut dan berselendang oranye', 'Dema, a seagull in a sailor hat and an orange scarf')}"><i class="dema__spark"></i><i class="dema__spark"></i><i class="dema__spark"></i></button><span class="sticker sticker--sun">${L('8–12 menit', '8–12 min')}</span></figure>
      </div>
      <div class="tips">${TIPS.map((tp, i) => `<div class="tip tip--${tp[4]}"><span class="tip__ic">${icon(tp[3])}</span><span class="n">0${i + 1}</span><h3>${esc(t(tp[0]))}</h3><span class="lbl">${esc(t(tp[1]))}</span><p>${esc(t(tp[2]))}</p></div>`).join('')}</div>
      <div class="note note--tape" style="margin-top:40px"><span>${L('Sesi baru dicatat saat kamu klik Mulai Berlayar. Tombol Kembali tidak menghapus biodatamu.', 'A new session is recorded when you press Set sail. The Back button keeps your profile.')}</span></div>
      <div class="qnav" style="border:0">
        <a class="btn btn--secondary" href="index.html#mulai">← ${L('Kembali ke biodata', 'Back to profile')}</a>
        <button class="btn btn--primary" type="button" data-start>${L('Saya Mengerti, Mulai Berlayar', 'Got it, set sail')}${arrow}</button>
      </div>`;
    /* Dema: each tap is a hop and the next line */
    const dema = root.querySelector('[data-dema]'), say = root.querySelector('[data-dema-say]');
    let line = 0;
    dema.onclick = () => {
      line = (line + 1) % DEMA().length; say.textContent = DEMA()[line];
      dema.classList.remove('is-play'); void dema.offsetWidth; dema.classList.add('is-play');
    };
    dema.addEventListener('animationend', e => { if (e.target.classList.contains('dema__img')) dema.classList.remove('is-play'); });
    const b = root.querySelector('[data-start]');
    b.onclick = () => {
      b.disabled = true; b.innerHTML = `<span class="spin" aria-hidden="true"></span>${L('Menyiapkan Asesmen...', 'Preparing the assessment...')}`;
      setTimeout(() => {
        const old = DH.run();
        LS.set('dh_run', old && old.order && old.order.length && !DH.result() ? old : { order: ['q01'], answers: {}, idx: 0, started: Date.now() });
        view = 'quiz'; history.replaceState(null, '', 'tes.html?lanjut=1'); DH.sfx('step'); render(); window.scrollTo(0, 0);
      }, 650);
    };
  }

  /* a new chapter: Camar pops up in the corner with the chapter's name for about two seconds */
  let popT = 0;
  function camarPop(msg) {
    document.querySelector('.dh-pop')?.remove(); clearTimeout(popT);
    const el = document.createElement('div');
    el.className = 'dh-pop'; el.setAttribute('role', 'status');
    el.innerHTML = `${DH.camar()}<p class="dh-bubble">${esc(msg)}</p>`;
    document.body.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    popT = setTimeout(() => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 300); }, 2000);
  }

  /* ---------------- the voyage bar ---------------- */
  const useMap = !!(window.DHMap && DHMap.ok);
  let mapSeen = false;
  function mountMap(run, pos) {
    const host = useMap && root.querySelector('[data-map]'); if (!host) return;
    const st = DHMap.stateOf(run.order, run.answers, pos);
    if (!mapSeen) { st.from = Math.max(0, st.target - 1.5); mapSeen = true; }
    DHMap.mount(host, st);
  }
  function voyage(run, pos) {
    const answered = run.order.filter(id => run.answers[id]).length;
    const left = DH.MAX - pos;
    const stage = DH.stageOf(pos);
    const lamps = Array.from({ length: DH.MAX }, (_, i) => {
      const n = i + 1; const lit = n <= answered; const cur = n === pos;
      const isle = n === 10 ? 1 : n === 23 ? 2 : n === 30 ? 3 : 0;
      return `<li class="lamp${lit ? ' is-lit' : ''}${cur ? ' is-cur' : ''}${isle ? ' is-isle' : ''}${n === justPicked ? ' is-new' : ''}"${isle ? ` title="${esc(t(ISLANDS[isle]))}"` : ''}></li>`;
    }).join('');
    return `<section class="voyage" aria-label="${L('Perjalanan', 'Voyage')}">
      <div class="voyage__top">
        <p class="voyage__count"><span class="voyage__tag">${L('Rute pelayaran', 'Voyage route')}</span><b>${L(`Soal ${pos}`, `Question ${pos}`)}</b> · ${left > 0 ? L(`paling banyak ${left} lagi`, `at most ${left} to go`) : L('soal terakhir', 'last question')}</p>
        <p class="voyage__lamps"><span class="voyage__bulb" aria-hidden="true"></span>${L(`${answered} dari 30 lampu menyala`, `${answered} of 30 lamps lit`)}</p>
      </div>
      ${useMap ? '<div class="voyage__sea voyage__sea--map" data-map></div>' : `<div class="voyage__sea"><ol class="lamps" aria-hidden="true">${lamps}</ol><span class="voyage__ship" style="--p:${(pos - 0.5) / DH.MAX}" aria-hidden="true">${SHIP}</span></div>`}
      <ol class="stages3">${[1, 2, 3].map(n => `<li class="${n === stage ? 'is-on' : n < stage ? 'is-done' : ''}"${n === stage ? ' aria-current="step"' : ''}><span class="n">${L('Tahap', 'Stage')} ${n}</span><b>${esc(t(DH.STAGES[n]))}</b><span class="isle">${esc(t(ISLANDS[n]))}</span></li>`).join('')}</ol>
    </section>`;
  }

  /* eight card colours: a pastel ground and a deep ink for the picture */
  const PAL = [['#ffe27a', '#8a5200'], ['#ffb9a8', '#a1301c'], ['#b6ecc6', '#1d6b3a'], ['#b5dcff', '#1b4f8a'], ['#ffc8dc', '#9c2b57'], ['#a9e7e1', '#0f6b66'], ['#ffd2a3', '#93460c'], ['#dcefa2', '#4d6410']];

  /* the little ship in the sticky bar sails from the last question's spot to this one */
  function sailTrack(p) {
    const tr = root.querySelector('.qtrack'); if (!tr) return;
    tr.style.setProperty('--p', trackP == null ? p : trackP);
    if (trackP != null && trackP !== p) requestAnimationFrame(() => requestAnimationFrame(() => tr.style.setProperty('--p', p)));
    else tr.style.setProperty('--p', p);
    trackP = p;
  }
  function quiz() {
    const run = DH.run(); if (!run) { view = 'guide'; return render(); }
    const qid = run.order[run.idx]; const q = DH.q(qid); const ch = DH.chapter(q.ch);
    const pos = run.idx + 1; const chosen = run.answers[qid];
    const isLast = pos >= DH.MAX || (!!chosen && run.idx === run.order.length - 1 && !DH.nextQuestion(run.order, run.answers));
    const enough = pos >= 24 && DH.enough(run.order, run.answers);
    const stage = DH.stageOf(pos);
    root.innerHTML = `
      ${voyage(run, pos)}
      ${enough ? `<div class="enough"><span class="enough__ic">${icon('sparkles')}</span><p>${L('Kecukupan informasi telah tercapai: polamu sudah cukup jelas. Kamu boleh lanjut sampai 30 soal, atau langsung buka peti hasilmu.', 'There is enough information: your pattern is clear. Carry on to 30 questions, or open your results chest now.')}</p><button class="btn btn--secondary" type="button" data-finish>${L('Lihat Hasil Sekarang (Informasi Cukup)', 'See results now (enough information)')}</button></div>` : ''}
      <article class="qcard game${sailIn ? ' is-sail' : ''}" aria-labelledby="qtext">
        <div class="qcard__top">
          <div class="qcard__ch"><b>${L('BAB', 'CHAPTER')} 0${q.ch} · ${esc(t(DH.CH_SHORT[q.ch]))}</b><span>${esc(sentence(t(ch.title)))}</span></div>
          <div class="qcard__tools">
            <button class="btn btn--secondary btn--sm" type="button" data-pause>${L('Jeda', 'Pause')}</button>
          </div>
        </div>
        <header class="qhero">
          <figure class="qhero__art"><img src="assets/art/q/${qid}.jpg" width="800" height="446" alt="" decoding="async"><span class="sticker sticker--${['', 'sun', 'sky', 'coral'][stage]}">${L('Soal', 'Q')} ${pos}</span></figure>
          <div class="qhero__text">
            <p class="chips"><span class="chip chip--ink">${stage === 1 ? L('Tahap Dasar (1–10)', 'Core stage (1–10)') : L('Soal Mengikuti Jawabanmu', 'Guided adaptive exploration')}</span>${isLast ? `<span class="chip chip--coral">${L('Ini adalah pertanyaan penutup!', 'This is the closing question!')}</span>` : ''}</p>
            <h1 class="qtext" id="qtext">${esc(t(q.q))}</h1>
            <p class="qhint">${icon('circle-help')}<span>${L('Ketuk kartu untuk memilih. Bingung? Ketuk <b>Apa maksudnya?</b> dan kartunya berbalik.', 'Tap a card to choose it. Unsure? Tap <b>What does it mean?</b> and the card turns over.')}</span></p>
            <p class="qkeys" aria-hidden="true">${icon('keyboard')}<span>${L('Ketik', 'Type')} <kbd>A</kbd>–<kbd>${q.opts[q.opts.length - 1].k}</kbd> ${L('untuk memilih,', 'to choose,')} <kbd>Enter</kbd> ${L('untuk lanjut', 'to continue')}</span></p>
          </div>
        </header>
        <div class="opts tcards" role="radiogroup" aria-labelledby="qtext">${q.opts.map((o, i) => card(qid, o, chosen === o.k, i)).join('')}</div>
        ${warn ? `<div class="alert alert--err" role="alert">${esc(warn)}</div>` : ''}
        ${info ? `<div class="alert alert--info" role="status">${esc(info)}</div>` : ''}
        <div class="qnav qnav--stick">
          <div class="qtrack" aria-hidden="true"><i class="qtrack__done"></i>${[10, 23, 30].map(n => `<b class="qtrack__isle${pos > n || (n === pos && chosen) ? ' is-lit' : ''}" style="--p:${n / DH.MAX}"></b>`).join('')}<span class="qtrack__ship">${SHIP}</span></div>
          <p class="qnav__hint">${L('Tidak ada jawaban salah.', 'There are no wrong answers.')}</p>
          <div class="btn-row">
            ${run.idx > 0 ? `<button class="btn btn--secondary" type="button" data-back>← ${L('Kembali', 'Back')}</button>` : ''}
            <button class="btn btn--primary" type="button" data-next aria-disabled="${!chosen}">${isLast ? L('Selesaikan & Buka Peti Hasil', 'Finish and open the results chest') : L('Lanjutkan', 'Continue')}${arrow}</button>
          </div>
        </div>
      </article>
      <p class="quiz__foot"><button class="link" type="button" data-start-over>${L('Mulai dari awal', 'Start over')}</button></p>`;
    justPicked = null; sailIn = false;
    sailTrack((pos - 0.5) / DH.MAX);
    mountMap(run, pos);
    wire(run, qid);
  }

  /* one hanging card: the front (picture, title, two buttons) and the back (what the choice means) */
  function card(qid, o, on, i) {
    const id = `${qid}-${o.k}`; const [bg, ink] = PAL[i];
    const ic = ((window.DH_OPT_ICON || {})[qid] || [])[i] || 'sparkles';
    return `<div class="tcard${on ? ' is-on' : ''}" data-k="${o.k}" style="--tc:${bg};--ti:${ink}">
      <div class="tcard__in">
        <div class="tcard__face tcard__front">
          <div class="tcard__tag"><b>${o.k}</b><i aria-hidden="true"></i><span>${L('Pilihan', 'Choice')} ${o.k}</span></div>
          <div class="tcard__art" aria-hidden="true"><span class="tcard__dots"></span>${icon(ic, 'tcard__ic')}${on ? `<span class="tcard__badge">${icon('check')}</span>` : ''}</div>
          <h3 class="tcard__t" id="tt-${id}">${esc(t(o.t))}</h3>
          <div class="tcard__btns">
            <button type="button" class="tbtn tbtn--line" data-flip="${o.k}" aria-expanded="false" aria-controls="tb-${id}">${L('Apa maksudnya?', 'What does it mean?')}</button>
            <button type="button" class="tbtn tbtn--ink" role="radio" aria-checked="${on}" data-pick="${o.k}" aria-label="${esc(L(`Pilih ${o.k}: ${t(o.t)}`, `Choose ${o.k}: ${t(o.t)}`))}">${on ? icon('check') + L('Terpilih', 'Chosen') : L('Pilih', 'Choose')}</button>
          </div>
        </div>
        <div class="tcard__face tcard__back" id="tb-${id}" inert aria-hidden="true">
          <div class="tcard__tag"><b>${o.k}</b><i aria-hidden="true"></i><span>${L('Apa maksudnya?', 'What does it mean?')}</span></div>
          <h3 class="tcard__bt">${esc(t(o.t))}</h3>
          <div class="tcard__scroll" tabindex="0" aria-label="${L('Penjelasan pilihan', 'Explanation of the choice')} ${o.k}">
            <p class="tcard__full">“${esc(t(o.full))}”</p>
            <dl class="tcard__rows">
              <div><dt>${icon('lightbulb')}${L('Maksudnya', 'What it means')}</dt><dd>${esc(t(o.d.mean))}</dd></div>
              <div><dt>${icon('sun')}${L('Contoh sehari-hari', 'Everyday example')}</dt><dd>${esc(t(o.d.ex))}</dd></div>
              <div><dt>${icon('info')}${L('Catatan penting', 'Worth knowing')}</dt><dd>${esc(t(o.d.note))}</dd></div>
            </dl>
            <p class="tcard__calm">${esc(t(o.d.calm))}</p>
          </div>
          <div class="tcard__btns">
            <button type="button" class="tbtn tbtn--line" data-unflip="${o.k}">← ${L('Depan', 'Front')}</button>
            <button type="button" class="tbtn tbtn--ink" data-pick="${o.k}">${L('Pilih ini', 'Choose this')}</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* turning a card over happens in place, so the turn animates and nothing else moves */
  function flip(k, open) {
    const c = root.querySelector(`.tcard[data-k="${k}"]`); if (!c) return;
    if (open) root.querySelectorAll('.tcard.is-flipped').forEach(x => x !== c && flip(x.dataset.k, false));
    c.classList.toggle('is-flipped', open);
    const front = c.querySelector('.tcard__front'), back = c.querySelector('.tcard__back');
    front.toggleAttribute('inert', open); front.setAttribute('aria-hidden', String(open));
    back.toggleAttribute('inert', !open); back.setAttribute('aria-hidden', String(!open));
    c.querySelector('[data-flip]').setAttribute('aria-expanded', String(open));
    if (open) { clearTimeout(advTimer); DH.sfx('step'); }
    (open ? back.querySelector('.tcard__scroll') : front.querySelector('[data-flip]')).focus({ preventScroll: true });
    if (open && matchMedia('(max-width: 639px)').matches) setTimeout(() => c.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' }), 60);
  }

  function wire(run, qid) {
    root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => pick(b.dataset.pick));
    root.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => flip(b.dataset.flip, true));
    root.querySelectorAll('[data-unflip]').forEach(b => b.onclick = () => flip(b.dataset.unflip, false));
    /* the whole front of a card is one big tap target (phones and tablets); its own buttons keep their jobs */
    root.querySelectorAll('.tcard__front').forEach(f => f.onclick = e => { if (!e.target.closest('button')) pick(f.closest('.tcard').dataset.k); });
    const rg = root.querySelector('[role="radiogroup"]');
    rg.addEventListener('keydown', e => {
      if (e.key === 'Escape') { const f = rg.querySelector('.tcard.is-flipped'); if (f) { e.preventDefault(); flip(f.dataset.k, false); } return; }
      const btns = [...rg.querySelectorAll('[role="radio"]')]; const i = btns.indexOf(document.activeElement); if (i < 0) return;
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
      e.preventDefault(); btns[(i + d + btns.length) % btns.length].focus();
    });
    root.querySelector('[data-pause]').onclick = () => { clearTimeout(advTimer); DH.toast(L('Perjalanan dijeda. Lanjutkan kapan saja dari beranda.', 'Voyage paused. Continue any time from the home page.'), 'ok'); setTimeout(() => location.href = 'index.html#mulai', 900); };
    const back = root.querySelector('[data-back]'); if (back) back.onclick = () => { clearTimeout(advTimer); const r = DH.run(); r.idx--; LS.set('dh_run', r); warn = info = ''; quiz(); focusTop(); };
    root.querySelector('[data-next]').onclick = () => { clearTimeout(advTimer); next(); };
    const fin = root.querySelector('[data-finish]'); if (fin) fin.onclick = () => { clearTimeout(advTimer); finish(); };
  }
  document.addEventListener('keydown', e => {
    const tg = e.target instanceof Element ? e.target : null;
    if (view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey || (tg && tg.closest('input, textarea, select')) || document.querySelector('dialog[open]') || !root.querySelector('.opts')) return;
    const k = e.key.toUpperCase();
    if (k.length === 1 && 'ABCDEFGH'.includes(k) && root.querySelector(`.tcard[data-k="${k}"]`)) { e.preventDefault(); pick(k); return; }
    if (e.key === 'Enter' && !(tg && tg.closest('a, button:not([role="radio"]), .tcard__scroll'))) { const n = root.querySelector('[data-next]'); if (n) { e.preventDefault(); n.click(); } }
  });
  function focusTop() { const h = root.querySelector('#qtext'); window.scrollTo({ top: 0 }); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }

  function pick(k) {
    clearTimeout(advTimer);
    const r = DH.run(); if (!r || !r.order) return; const qid = r.order[r.idx];
    if (r.answers[qid] && r.answers[qid] !== k && r.idx < r.order.length - 1) {
      r.order = r.order.slice(0, r.idx + 1);
      info = L('Pertanyaan adaptif lanjutan akan disesuaikan berdasarkan pilihan terbarumu.', 'The adaptive questions ahead will follow your latest choice.');
    }
    const fresh = !r.answers[qid];
    r.answers[qid] = k; warn = ''; LS.set('dh_run', r);
    if (fresh) justPicked = r.idx + 1;
    DH.sfx('pick');
    const y = window.scrollY; quiz(); window.scrollTo(0, y);
    const b = root.querySelector(`.tbtn[role="radio"][data-pick="${k}"]`); if (b) b.focus({ preventScroll: true });
    if (auto() && !info) advTimer = setTimeout(next, reduced ? 350 : 800);
  }

  function next() {
    const r = DH.run(); if (!r || finishing) return; const qid = r.order[r.idx];
    if (!r.answers[qid]) { warn = L('Pilih salah satu pilihan terlebih dahulu sebelum melanjutkan.', 'Choose one of the options before you continue.'); const y = window.scrollY; quiz(); window.scrollTo(0, y); return; }
    if (r.idx === r.order.length - 1) {
      const nx = r.order.length < DH.MAX ? DH.nextQuestion(r.order, r.answers) : null;
      if (!nx) return finish();
      r.order.push(nx);
    }
    const before = DH.q(qid).ch; r.idx++; LS.set('dh_run', r);
    const now = DH.q(r.order[r.idx]).ch;
    warn = info = '';
    if (r.idx === 10 || r.idx === 23) return milestone(r.idx === 10 ? 1 : 2);
    if (now !== before) camarPop(L(`Masuk Bab ${String(now).padStart(2, '0')}: ${t(DH.CH_SHORT[now])}`, `On to chapter ${now}: ${t(DH.CH_SHORT[now])}`));
    DH.sfx('step'); sailIn = !reduced; quiz(); focusTop();
  }

  /* an island reached: a short pause with one line about the student so far, from the engine's
     everyday wording of the competency that leads their answers up to here */
  function milestone(n) {
    const r = DH.run();
    let peek = '';
    try {
      const res = DH.compute({ bio, order: r.order, answers: r.answers });
      const topId = Object.values(res.scores).sort((a, c) => c.normalizedScore - a.normalizedScore)[0].id;
      const ev = window.DHE.EVERYDAY_COMPETENCY_TRANSLATIONS[topId];
      peek = ev ? `<b>${esc(DH.x(ev, 'everydayName'))}.</b> ${esc(DH.x(ev, 'dailyHabit'))}` : '';
    } catch (e) { console.warn(e); }
    DH.sfx('big');
    root.innerHTML = voyage(r, r.idx + 1) + `<section class="isle-card" aria-labelledby="isle-h">
      <div class="isle-card__glow" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <p class="eyebrow">${L(`Tahap ${n} selesai`, `Stage ${n} complete`)}</p>
      <h1 id="isle-h">${esc(t(ISLANDS[n]))} ${L('tercapai!', 'reached!')}</h1>
      <p class="isle-card__lamps"><b>${r.idx}</b> ${L('lampu menyala di kapalmu', 'lamps lit on your ship')}</p>
      ${peek ? `<div class="isle-card__peek"><span class="t-label">${L('Yang mulai terlihat', 'What is starting to show')}</span><p>${peek}</p></div>` : ''}
      <p class="muted">${n === 1 ? L('Mulai sekarang soal menyesuaikan pilihanmu.', 'From now on, the questions follow your choices.') : L('Tahap terakhir: pertanyaan besar tentang arah jurusan.', 'Last stage: the big questions about your field.')}</p>
      <button class="btn btn--primary" type="button" data-sail>${L('Lanjut berlayar', 'Keep sailing')}${arrow}</button>
    </section>`;
    window.scrollTo({ top: 0 });
    mountMap(r, r.idx + 1);
    const cardEl = root.querySelector('.isle-card');
    if (window.DHSparks) setTimeout(() => DHSparks.burst(cardEl, { kind: 'isle' }), 250);
    const b = root.querySelector('[data-sail]'); b.focus({ preventScroll: true });
    b.onclick = () => { quiz(); focusTop(); };
  }

  let finishing = false;
  function finish() {
    const r = DH.run(); if (!r || finishing) return; finishing = true; clearTimeout(advTimer);
    const order = r.order.filter(id => r.answers[id]);
    const answers = Object.fromEntries(order.map(id => [id, r.answers[id]]));
    const res = { bio, answers, order, at: Date.now(), cert: DH.newCertNo() };
    try {
      const out = DH.compute(res); res.brief = DH.brief(out);
      DH.sendToSheet(res, out);
      DH.registerCert(res.cert, { name: bio.name, school: bio.school, grade: bio.grade, arch: res.brief.badge || res.brief.dna, at: res.at });
    } catch (e) { console.warn(e); }
    LS.set('dh_result', res); LS.del('dh_run');
    DH.toast(L('Asesmen selesai. Peti hasilmu siap dibuka.', 'Assessment complete. Your results chest is ready.'), 'ok');
    setTimeout(() => location.href = 'hasil.html?kilas=1&peti=1', 600);
  }

  function render() { view === 'guide' ? guide() : quiz(); }
  document.addEventListener('DOMContentLoaded', render);
  document.addEventListener('dh:lang', render);
})();
