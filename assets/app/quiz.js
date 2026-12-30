/* Dermaga Harapan: the guide (step 2 of 2) and the assessment as a voyage. Every answer lights a
   lamp and moves the ship one step; three islands mark the three stages; there is no score for being
   right, no timer and no ranking, so the answers stay honest.
   Each answer is a hanging card: a light picture, a short title, tapping the card chooses it,
   "Apa maksudnya?" turns it over to explain the choice (the app's own explanation). The order of the
   questions from 11 on, the early finish and the scoring are the app's own engine (window.DHE). */
(function () {
  const { t, L, esc, LS } = DH;
  const root = document.querySelector('[data-app]');
  const bio = DH.bio();
  if (!bio) { location.replace('index.html#mulai'); return; }
  const params = new URL(location.href).searchParams;
  let view = (params.get('lanjut') && DH.run()) ? 'quiz' : 'guide';   /* guide, quiz, review or unread */
  let shownId = null, shownAt = 0, why = null;   /* when the question on screen appeared; why a run was turned down */
  let warn = '', info = '', advTimer = null, justPicked = null, sailIn = false, trackP = null;
  const auto = () => true;   /* a chosen card always moves on by itself; Kembali goes back */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let focusOn = false; try { focusOn = !!sessionStorage.getItem('dh_focus'); } catch (e) {}
  const FOCUS_IC = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/><circle cx="12" cy="12" r="2.6"/></svg>';

  const sentence = s => s.charAt(0) + s.slice(1).toLowerCase();
  const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
  const ISLANDS = [null, 'Pulau Minat|Interest Island', 'Pulau Petualangan|Adventure Island', 'Pulau Arah|Direction Island'].map(s => s && DH.b(s));
  const SHIP = '<svg viewBox="0 -12 120 106" aria-hidden="true"><path d="M44 21v52M72 -14v88M94 71l24-13" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M70 34 52 40 48 65 70 67zM42 41 27 46 20 63 42 66zM70 14v17L55 36zM42 25v12l-13 5zM75 25 88 65 76 67zM77 22l24 41-10 2zM79 19l35 40-10 3zM10 65l12 7h70l17-7-14 21q-35 6-69 0z" fill="currentColor"/><path d="M73.5 -12h30v10h-30z" fill="#e5232e"/><path d="M73.5 -2h30v10h-30z" fill="#fff"/><path d="M73.5 -12h30v20h-30z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  if (window.DH_ICON_SVG && !DH_ICON_SVG.keyboard) DH_ICON_SVG.keyboard = '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>';
  const icon = (n, cls = '') => { const p = (window.DH_ICON_SVG || {})[n]; return p ? `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>` : ''; };

  /* ---------------- the guide ---------------- */
  /* a practice question that is not counted: the same card as the test, with a numbered arrow to
     every control and three small tasks to try (turn a card, turn it back, choose) */
  const DEMO_Q = DH.b('Hari Minggu pagi tanpa rencana. Apa yang paling mungkin kamu lakukan?|A free Sunday morning with no plans. What are you most likely to do?');
  const DEMO_NOTE = 'Ini soal latihan, jadi pilihanmu tidak dihitung.|This is a practice question, so your choice is not counted.';
  const DEMO_CALM = 'Di tes asli, setiap kartu punya penjelasan seperti ini.|In the real test every card has an explanation like this.';
  const DEMO_OPTS = [
    ['A', 'Membaca atau menonton hal baru|Read or watch something new', 'Aku membuka buku, artikel, atau video tentang hal yang belum kuketahui.|I open a book, an article or a video about something I do not know yet.', 'Kamu senang mengisi waktu luang dengan pengetahuan baru.|You like to fill free time with new knowledge.', 'Menonton video tentang cara kerja gunung berapi sampai lupa waktu.|Watching a video on how volcanoes work and forgetting the time.'],
    ['B', 'Membuat atau memperbaiki sesuatu|Make or fix something', 'Aku mengutak-atik barang, merakit, atau membuat karya dengan tanganku.|I tinker with things, build, or make something with my hands.', 'Kamu senang belajar sambil mencoba langsung.|You like to learn by trying things yourself.', 'Membongkar kipas angin yang macet untuk mencari tahu masalahnya.|Taking apart a jammed fan to find out what is wrong.'],
    ['C', 'Jalan bareng teman|Hang out with friends', 'Aku mengajak teman bertemu, mengobrol, atau bermain bersama.|I ask friends to meet up, talk or play together.', 'Kamu mendapat semangat dari bertemu dan mengobrol dengan orang lain.|You get energy from meeting and talking with people.', 'Mengajak teman sekelas bersepeda lalu sarapan bersama.|Asking classmates to go cycling and have breakfast together.'],
    ['D', 'Merapikan kamar dan rencana minggu depan|Tidy up and plan next week', 'Aku membereskan barang dan menulis apa saja yang harus kulakukan.|I tidy my things and write down what I need to do.', 'Kamu merasa tenang kalau semuanya tertata.|You feel calm when everything is in order.', 'Menulis jadwal tugas dan ulangan di papan kecil di kamar.|Writing the homework and test schedule on a small board in your room.']
  ].map(([k, tt, full, mean, ex]) => ({ k, t: DH.b(tt), full: DH.b(full), d: { mean: DH.b(mean), ex: DH.b(ex), note: DH.b(DEMO_NOTE), calm: DH.b(DEMO_CALM) } }));
  const NOTES = [
    ['pause', 'Jeda|Pause', 'Berhenti dulu. Jawabanmu tersimpan, lanjutkan nanti dari beranda.|Stop for now. Your answers are kept; carry on later from the home page.'],
    ['q', 'Soal|The question', 'Jawab apa adanya. Tidak ada jawaban benar atau salah.|Answer as you are. There are no right or wrong answers.'],
    ['key', 'Huruf pilihan|Choice letter', 'Di laptop, tekan huruf A, B, C, dan seterusnya untuk memilih lebih cepat.|On a laptop, press A, B, C and so on to choose faster.'],
    ['pick', 'Kartu jawaban|Answer card', 'Ketuk di mana saja pada kartu untuk memilihnya. Soal berikutnya muncul sendiri.|Tap anywhere on a card to choose it. The next question appears by itself.'],
    ['flip', 'Apa maksudnya?|What does it mean?', 'Membalik kartu. Di baliknya ada penjelasan dan contoh sehari-hari.|Turns the card over to an explanation and an everyday example.'],
    ['track', 'Jalur kapal|Ship track', 'Setiap jawaban memajukan kapalmu. Ada 3 pulau di sepanjang jalan.|Every answer moves your ship on. There are 3 islands along the way.'],
    ['back', 'Kembali|Back', 'Balik ke soal sebelumnya untuk mengganti jawaban.|Goes to the previous question so you can change your answer.'],
    ['next', 'Lanjutkan|Continue', 'Pindah ke soal berikutnya. Biasanya tidak perlu diketuk.|Moves to the next question. Usually you do not need it.']
  ].map(([id, a, c]) => [id, DH.b(a), DH.b(c)]);
  const TASKS = [
    ['flip', 'Ketuk <b>Apa maksudnya?</b> di salah satu kartu.|Tap <b>What does it mean?</b> on any card.'],
    ['unflip', 'Ketuk <b>← Depan</b> untuk menutup penjelasannya.|Tap <b>← Front</b> to close the explanation.'],
    ['pick', 'Pilih satu jawaban: ketuk kartunya, atau tekan hurufnya.|Choose one answer: tap its card, or press its letter.']
  ].map(([id, x]) => [id, DH.b(x)]);
  const demo = { picked: null, done: new Set(), p: 0.5 / 30, sailed: false };

  const RULES = [
    ['Pilih yang paling mirip kamu.|Choose what is most like you.', 'Ketuk kartunya, soal berikutnya muncul sendiri.|Tap the card and the next question appears by itself.'],
    ['Bingung?|Unsure?', 'Ketuk "Apa maksudnya?" untuk melihat penjelasan dan contoh.|Tap "What does it mean?" for an explanation and an example.'],
    ['Perlu berhenti dulu?|Need a break?', 'Ketuk "Jeda". Jawabanmu tersimpan dan bisa dilanjutkan.|Tap "Pause". Your answers are kept and you can carry on later.']
  ].map(([a, c]) => [DH.b(a), DH.b(c)]);

  const DEMA = () => [
    L('Halo! aku Dema, dan aku yang akan menemani kamu sampai pelabuhan', 'Hi! I am Dema, and I will be with you all the way to the port'),
    L('Hore! Jawab apa adanya, ya. Tidak ada yang salah.', 'Hooray! Just answer as you are. Nothing is wrong.'),
    L('Bingung? Balik kartunya, aku jelaskan di sana.', 'Unsure? Turn the card over and it explains.'),
    L('Ayo, 30 lampu menunggu dinyalakan!', 'Come on, 30 lamps are waiting to be lit!')
  ];
  function guide() {
    root.innerHTML = `
      <div class="guide-hero">
        <div class="guide-hero__text">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${L('Panduan Singkat · Langkah 2 dari 2', 'Quick guide · Step 2 of 2')}</p>
          <h1>${L('Kenali kartunya, lalu <mark class="mk">berlayar</mark>', 'Learn the cards, then <mark class="mk">set sail</mark>')}</h1>
          <p class="lead guide-lead">${L('30 soal, biasanya 8–12 menit. Tidak ada jawaban yang salah. Jawab apa adanya, meskipun berbeda dari harapan orang lain.', '30 questions, usually 8 to 12 minutes. There are no wrong answers. Answer honestly, even if others expect something else.')}</p>
          <ol class="grules">${RULES.map(([a, c], i) => `<li><b class="grules__n" aria-hidden="true">${i + 1}</b><span><strong>${esc(t(a))}</strong> ${esc(t(c))}</span></li>`).join('')}</ol>
          <div class="gpass" aria-label="${L('Ringkasan profil', 'Profile summary')}">
            <span class="gpass__ic" aria-hidden="true">${icon('sailboat')}</span>
            <p class="gpass__who"><b>${esc(bio.name)}</b><span>${[bio.school, bio.level === 'Lainnya' ? L('Lainnya', 'Other') : bio.level, DH.gradeLabel(bio.grade)].filter(Boolean).map(esc).join(' · ')}</span></p>
            <span class="gpass__ok">${icon('check')}${L('Siap', 'Ready')}</span>
            <a class="gpass__edit" href="index.html#mulai">${L('Ubah', 'Edit')}</a>
          </div>
          <div class="guide-go">
            <button class="btn btn--primary" type="button" data-start>${L('Mulai soal pertama', 'Start question 1')}${arrow}</button>
            <button class="link" type="button" data-practice aria-expanded="false" aria-controls="latihan">${L('Coba satu soal latihan dulu', 'Try one practice question first')}</button>
          </div>
        </div>
        <figure class="guide-hero__art dh-guide"><p class="dh-bubble" data-dema-say aria-live="polite">${esc(DEMA()[0])}</p><button class="dema" type="button" data-dema aria-label="${L('Ketuk Dema', 'Tap Dema')}">${DH.camar()}<i class="dema__spark"></i><i class="dema__spark"></i><i class="dema__spark"></i></button><span class="sticker sticker--sun">${L('8–12 menit', '8–12 min')}</span></figure>
      </div>
      <div id="latihan" hidden>
      <section class="demo" aria-labelledby="demo-h">
        <div class="demo__head">
          <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${L('Soal latihan · tidak dihitung', 'Practice question · not counted')}</p>
          <h2 id="demo-h">${L('Begini cara menjawab setiap soal', 'This is how you answer each question')}</h2>
          <p class="demo__lead">${L('Panah bernomor menunjukkan fungsi setiap tombol. Coba juga langsung di kartu latihan ini:', 'The numbered arrows show what each button does. Try them on this practice card too:')}</p>
          <ol class="demo__tasks" aria-live="polite">${TASKS.map(([id, x], i) => `<li data-task="${id}"><span class="tk" aria-hidden="true">${i + 1}</span><span>${t(x)}</span></li>`).join('')}</ol>
          <p class="demo__done" data-demo-done hidden>${icon('sparkles')}<span>${L('Mantap, kamu sudah siap! Lihat kapalnya maju. Di tes asli, soal berikutnya muncul sendiri.', 'Great, you are ready! See the ship move on. In the real test the next question appears by itself.')}</span><button class="link" type="button" data-demo-reset>${L('Ulangi latihan', 'Try again')}</button></p>
        </div>
        <div class="demo__stage">
          <svg class="demo__arrows" aria-hidden="true"><defs><marker id="dh-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><g></g></svg>
          <div class="demo__card-slot">${demoCard()}</div>
          <ol class="demo__notes">${NOTES.map(([id, a, c], i) => `<li class="dnote" data-for="${id}"${id === 'back' ? ' data-pref="L"' : ''}><b class="dnote__n" aria-hidden="true">${i + 1}</b><span><strong>${esc(t(a))}</strong> ${esc(t(c))}</span></li>`).join('')}</ol>
          <div class="demo__pins" aria-hidden="true"></div>
        </div>
      </section>
      <div class="qnav" style="border:0">
        <button class="btn btn--primary" type="button" data-start>${L('Mulai soal pertama', 'Start question 1')}${arrow}</button>
      </div>
      </div>`;
    /* Dema: each tap is a hop and the next line */
    const dema = root.querySelector('[data-dema]'), say = root.querySelector('[data-dema-say]');
    let line = 0;
    /* each tap plays the next of Dema's moves (wave, cheer, hop), then back to the idle bob */
    const MOVES = ['is-wave', 'is-cheer', 'is-hop'];
    let move = -1, moveT = 0;
    dema.onclick = () => {
      line = (line + 1) % DEMA().length; say.textContent = DEMA()[line];
      move = (move + 1) % MOVES.length; clearTimeout(moveT);
      dema.classList.remove(...MOVES, 'is-play'); void dema.offsetWidth; dema.classList.add(MOVES[move], 'is-play');
      moveT = setTimeout(() => dema.classList.remove(...MOVES, 'is-play'), 1800);
    };
    wireDemo();
    root.querySelector('[data-demo-reset]').onclick = () => { demo.picked = null; demo.done.clear(); demo.p = 0.5 / 30; demo.sailed = false; refreshDemo(); };
    /* the practice question stays closed until it is asked for, so the guide fits one screen */
    const pr = root.querySelector('[data-practice]'), box = root.querySelector('#latihan');
    pr.onclick = () => {
      box.hidden = !box.hidden; pr.setAttribute('aria-expanded', String(!box.hidden));
      pr.textContent = box.hidden ? L('Coba satu soal latihan dulu', 'Try one practice question first') : L('Tutup soal latihan', 'Close the practice question');
      if (!box.hidden) { layoutDemo(); box.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }); }
    };
    root.querySelectorAll('[data-start]').forEach(b => b.onclick = () => {
      b.disabled = true; b.innerHTML = `<span class="spin" aria-hidden="true"></span>${L('Menyiapkan tes...', 'Preparing the test...')}`;
      setTimeout(() => {
        const old = DH.run();
        LS.set('dh_run', old && old.order && old.order.length && !DH.result() ? old : Object.assign({ order: ['q01'], answers: {}, idx: 0, started: Date.now() }, DH.bankWanted && DH.bankWanted() === 'v2' ? { bank: 'v2' } : {}));
        view = 'quiz'; history.replaceState(null, '', 'tes.html?lanjut=1'); DH.sfx('step'); render(); window.scrollTo(0, 0);
      }, 650);
    });
  }

  /* the practice card: built from the same card() as the test */
  function demoCard() {
    (window.DH_OPT_ICON = window.DH_OPT_ICON || {}).demo = ['book-open', 'wrench', 'users', 'list-checks'];
    return `<article class="qcard game demo__card" aria-label="${L('Kartu soal latihan', 'Practice question card')}">
      <div class="qbar"><p class="qbar__n"><b>${L('Latihan', 'Practice')}</b> <span>${L('tidak dihitung', 'not counted')}</span></p>
        <div class="qtrack" aria-hidden="true" style="--p:${demo.p}"><i class="qtrack__done"></i>${[10, 23, 30].map(n => `<b class="qtrack__isle" style="--p:${n / 30}"></b>`).join('')}<span class="qtrack__ship" data-t="track">${SHIP}</span></div>
        <button class="qbar__pause" type="button" data-t="pause" data-demo="pause">${L('Jeda', 'Pause')}</button></div>
      <header class="qhero">
        <figure class="qhero__art"><img src="assets/app/harbour-pier.jpg" width="800" height="446" alt="" decoding="async"></figure>
        <div class="qhero__text"><h3 class="qtext" data-t="q">${esc(t(DEMO_Q))}</h3></div>
      </header>
      <div class="opts tcards" role="radiogroup" aria-label="${L('Pilihan soal latihan', 'Practice question choices')}">${DEMO_OPTS.map((o, i) => card('demo', o, demo.picked === o.k, i)).join('')}</div>
      <div class="qnav demo__nav">
        <p class="qnav__hint">${L('Tidak ada jawaban salah.', 'There are no wrong answers.')}</p>
        <div class="btn-row">
          <button class="btn btn--secondary" type="button" data-t="back" data-demo="back">← ${L('Kembali', 'Back')}</button>
          <button class="btn btn--primary" type="button" data-t="next" data-demo="next">${L('Lanjutkan', 'Continue')}${arrow}</button>
        </div>
      </div>
    </article>`;
  }
  function refreshDemo() {
    const slot = root.querySelector('.demo__card-slot'); if (!slot) return;
    slot.innerHTML = demoCard(); wireDemo();
  }
  function demoTask(id) { demo.done.add(id); cueDemo(); }
  /* the next task glows on its button; the list ticks off what is done */
  function cueDemo() {
    root.querySelectorAll('.is-cue').forEach(x => x.classList.remove('is-cue'));
    const now = TASKS.map(x => x[0]).find(id => !demo.done.has(id));
    root.querySelectorAll('[data-task]').forEach(li => { li.classList.toggle('is-done', demo.done.has(li.dataset.task)); li.classList.toggle('is-now', li.dataset.task === now); });
    const fin = root.querySelector('[data-demo-done]'); if (fin) fin.hidden = !!now;
    const tgt = now === 'flip' ? root.querySelector('.demo [data-t="flip"]')
      : now === 'unflip' ? root.querySelector('.demo .tcard.is-flipped [data-unflip]')
      : now === 'pick' ? root.querySelector('.demo [data-t="pick"]') : null;
    if (tgt) tgt.classList.add('is-cue');
  }
  function demoPick(k) {
    const first = !demo.picked; demo.picked = k; DH.sfx('pick');
    const y = window.scrollY; refreshDemo(); window.scrollTo(0, y);
    const btn = root.querySelector(`.demo .tcard__pick[data-pick="${k}"]`); if (btn) btn.focus({ preventScroll: true });
    demo.done.add('flip'); demo.done.add('unflip'); demoTask('pick');
    if (first && !demo.sailed) setTimeout(() => {
      demo.sailed = true; demo.p = 1.5 / 30;
      const tr = root.querySelector('.demo .qtrack'); if (tr) tr.style.setProperty('--p', demo.p);
      DH.sfx('step'); setTimeout(layoutDemo, reduced ? 0 : 950);
    }, reduced ? 200 : 700);
  }
  function wireDemo() {
    const st = root.querySelector('.demo__stage'); if (!st) return;
    const A = st.querySelector('.tcard[data-k="A"]'), B = st.querySelector('.tcard[data-k="B"]');
    A.querySelector('.tcard__key').dataset.t = 'key';
    A.querySelector('[data-flip]').dataset.t = 'flip';
    B.querySelector('.tcard__front').dataset.t = 'pick';
    st.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => demoPick(b.dataset.pick));
    st.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => { flip(b.dataset.flip, true); demoTask('flip'); setTimeout(layoutDemo, 650); });
    st.querySelectorAll('[data-unflip]').forEach(b => b.onclick = () => { flip(b.dataset.unflip, false); if (demo.done.has('flip')) demoTask('unflip'); setTimeout(layoutDemo, 650); });
    st.querySelectorAll('.tcard__front').forEach(f => f.onclick = e => { if (!e.target.closest('button')) demoPick(f.closest('.tcard').dataset.k); });
    const say = {
      pause: L('Di tes, Jeda menyimpan jawabanmu. Kamu bisa lanjut nanti dari beranda.', 'In the test, Pause keeps your answers. You can carry on later from the home page.'),
      back: L('Di tes, Kembali membawamu ke soal sebelumnya. Jawabannya bisa kamu ganti.', 'In the test, Back takes you to the previous question, where you can change your answer.')
    };
    st.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => {
      const k = b.dataset.demo;
      if (k === 'next') DH.toast(demo.picked ? L('Di tes, Lanjutkan membuka soal berikutnya. Biasanya tidak perlu, karena soal berikutnya muncul sendiri.', 'In the test, Continue opens the next question. You rarely need it, because the next one appears by itself.') : L('Pilih satu jawaban dulu, ya.', 'Choose one answer first.'));
      else DH.toast(say[k], 'ok');
    });
    cueDemo();
    if (window.ResizeObserver) new ResizeObserver(() => layoutDemo()).observe(st.querySelector('.demo__card'));
    requestAnimationFrame(layoutDemo);
  }
  /* the numbered pins sit on the controls; on a wide screen every note stands beside the card in
     line with its control, joined to it by an arrow; narrower, the notes are a numbered list */
  function layoutDemo() {
    const st = root.querySelector('.demo__stage'); if (!st) return;
    const sr = st.getBoundingClientRect(), cr = st.querySelector('.demo__card').getBoundingClientRect();
    const wide = matchMedia('(min-width: 1100px)').matches;
    const shown = el => el && el.getClientRects().length && !el.closest('[inert]');
    const items = [...st.querySelectorAll('.dnote')].map((n, i) => {
      const el = st.querySelector(`.demo__card [data-t="${n.dataset.for}"]`);
      return { n, i, r: shown(el) ? el.getBoundingClientRect() : null };
    });
    st.querySelector('.demo__pins').innerHTML = items.map(it => it.r ? `<b class="dpin" style="left:${Math.round(it.r.left - sr.left - 11)}px;top:${Math.round(it.r.top - sr.top - 11)}px">${it.i + 1}</b>` : '').join('');
    const g = st.querySelector('.demo__arrows g');
    if (!wide) { items.forEach(it => { it.n.style.top = it.n.style.left = it.n.style.width = ''; it.n.className = 'dnote'; }); g.innerHTML = ''; st.style.minHeight = ''; return; }
    const gap = 44, wL = cr.left - sr.left - gap, wR = sr.right - cr.right - gap;
    const sides = { L: [], R: [] };
    items.forEach(it => {
      const side = it.n.dataset.pref || (it.r ? ((it.r.left + it.r.width / 2) < (cr.left + cr.width / 2) ? 'L' : 'R') : (it.n.dataset.side || 'L'));
      it.side = side; it.n.dataset.side = side; it.n.className = 'dnote dnote--' + side;
      it.n.style.width = (side === 'L' ? wL : wR) + 'px';
      it.n.style.left = (side === 'L' ? 0 : cr.right - sr.left + gap) + 'px';
      it.cy = it.r ? it.r.top + it.r.height / 2 - sr.top : +(it.n.dataset.cy || 0);
      it.n.dataset.cy = it.cy; sides[side].push(it);
    });
    let bottom = 0, paths = '';
    for (const side of ['L', 'R']) {
      let y = 0;
      sides[side].sort((a, b) => a.cy - b.cy).forEach(it => {
        const h = it.n.offsetHeight, top = Math.max(y, it.cy - 16);
        it.n.style.top = top + 'px'; y = top + h + 14; bottom = Math.max(bottom, y);
        if (!it.r) return;
        const x1 = side === 'L' ? wL + 8 : cr.right - sr.left + gap - 8, y1 = top + 13;
        const x2 = side === 'L' ? it.r.left - sr.left - 16 : it.r.right - sr.left + 16, y2 = it.cy;
        if (side === 'L' && it.r.left > cr.left + cr.width / 2) { const xb = it.r.left + it.r.width / 2 - sr.left, yb = it.r.bottom - sr.top + 14; paths += `<path d="M${x1} ${y1} C${xb - 60} ${y1} ${xb} ${yb + 50} ${xb} ${yb}" marker-end="url(#dh-ah)"/>`; return; }
        const dx = (x2 - x1) * 0.5;
        paths += `<path d="M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}" marker-end="url(#dh-ah)"/>`;
      });
    }
    g.innerHTML = paths;
    st.style.minHeight = bottom > cr.height ? bottom + 'px' : '';
  }
  addEventListener('resize', () => { if (view === 'guide') layoutDemo(); });
  document.addEventListener('keydown', e => {
    const tg = e.target instanceof Element ? e.target : null;
    if (view !== 'guide' || e.ctrlKey || e.metaKey || e.altKey || (tg && tg.closest('input, textarea, select, a, button:not([role="radio"])'))) return;
    const st = root.querySelector('.demo__stage'); if (!st) return;
    const r = st.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    const k = e.key.toUpperCase();
    if (k.length === 1 && 'ABCD'.includes(k)) { e.preventDefault(); demoPick(k); }
  });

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
    const isl = DH.isles ? DH.isles() : [10, 23, 30];
    const lamps = Array.from({ length: DH.MAX }, (_, i) => {
      const n = i + 1; const lit = n <= answered; const cur = n === pos;
      const isle = isl.indexOf(n) + 1;
      return `<li class="lamp${lit ? ' is-lit' : ''}${cur ? ' is-cur' : ''}${isle ? ' is-isle' : ''}${n === justPicked ? ' is-new' : ''}"${isle ? ` title="${esc(t(ISLANDS[isle]))}"` : ''}></li>`;
    }).join('');
    return `<section class="voyage" aria-label="${L('Perjalanan', 'Voyage')}">
      <div class="voyage__top">
        <p class="voyage__count"><span class="voyage__tag">${L('Rute pelayaran', 'Voyage route')}</span><b>${L(`Soal ${pos}`, `Question ${pos}`)}</b> · ${left > 0 ? (run.bank === 'v2' ? L(`${left} lagi`, `${left} to go`) : L(`paling banyak ${left} lagi`, `at most ${left} to go`)) : L('soal terakhir', 'last question')}</p>
        <p class="voyage__lamps"><span class="voyage__bulb" aria-hidden="true"></span>${L(`${answered} dari ${DH.MAX} lampu menyala`, `${answered} of ${DH.MAX} lamps lit`)}</p>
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
    if (shownId !== qid) { shownId = qid; shownAt = performance.now(); }
    if (pos >= 15 && DH.sceneWarm) setTimeout(DH.sceneWarm, 1500);
    const isLast = pos >= DH.MAX || (!!chosen && run.idx === run.order.length - 1 && !DH.nextQuestion(run.order, run.answers));
    const enough = pos >= 24 && DH.enough(run.order, run.answers);
    /* the bar at the bottom stays in view only when it is needed: an answer already given, waiting to go on */
    const stick = !!chosen && justPicked !== pos && !edit;
    root.innerHTML = `
      ${enough ? `<div class="enough"><span class="enough__ic">${icon('sparkles')}</span><p>${L('Kecukupan informasi telah tercapai: polamu sudah cukup jelas. Kamu boleh lanjut sampai 30 soal, atau langsung lihat hasilmu.', 'There is enough information: your pattern is clear. Carry on to 30 questions, or see your results now.')}</p><button class="btn btn--secondary" type="button" data-finish>${L('Lihat Hasil Sekarang (Informasi Cukup)', 'See results now (enough information)')}</button></div>` : ''}
      <article class="qcard game${sailIn ? ' is-sail' : ''}" aria-labelledby="qtext">
        <div class="qbar">
          <p class="qbar__n"><b>${L('Soal', 'Question')} ${pos}</b> ${L('dari', 'of')} ${DH.MAX}<span class="qbar__ch"> · ${esc(t(DH.CH_SHORT[q.ch]))}</span></p>
          <div class="qtrack" aria-hidden="true"><i class="qtrack__done"></i>${(DH.isles ? DH.isles() : [10, 23, 30]).map(n => `<b class="qtrack__isle${pos > n || (n === pos && chosen) ? ' is-lit' : ''}" style="--p:${n / DH.MAX}"></b>`).join('')}<span class="qtrack__ship">${SHIP}</span></div>
          <button class="qbar__focus" type="button" data-focus aria-pressed="${focusOn}">${FOCUS_IC}<span>${focusOn ? L('Keluar<i> mode fokus</i>', 'Exit<i> focus mode</i>') : L('<i>Mode </i>Fokus', 'Focus<i> mode</i>')}</span></button>
          <button class="qbar__pause" type="button" data-pause>${L('Jeda', 'Pause')}</button>
        </div>
        <header class="qhero">
          <figure class="qhero__art"><img src="${DH.art ? DH.art(qid) : `assets/art/q/${qid}.jpg`}" width="800" height="446" alt="" decoding="async"></figure>
          <div class="qhero__text">
            ${edit ? `<p class="chips"><span class="chip chip--coral">${L('Pilih jawaban penggantinya', 'Choose the new answer')}</span></p>` : isLast ? `<p class="chips"><span class="chip chip--coral">${L('Ini adalah pertanyaan penutup!', 'This is the closing question!')}</span></p>` : ''}
            <h1 class="qtext" id="qtext">${esc(t(q.q))}</h1>
            <p class="qkeys" aria-hidden="true">${icon('keyboard')}<span>${L('Ketuk kartunya, atau ketik', 'Tap a card, or type')} <kbd>A</kbd>–<kbd>${q.opts[q.opts.length - 1].k}</kbd></span></p>
          </div>
        </header>
        <div class="opts tcards" role="radiogroup" aria-labelledby="qtext">${q.opts.map((o, i) => card(qid, o, chosen === o.k, i)).join('')}</div>
        ${warn ? `<div class="alert alert--err" role="alert">${esc(warn)}</div>` : ''}
        ${info ? `<div class="alert alert--info" role="status">${esc(info)}</div>` : ''}
        <p class="qhint">${icon('circle-help')}<span>${L('Belum ada yang pas? Pilih yang paling membuatmu penasaran, meski belum pernah mencobanya.', 'Nothing quite fits? Pick the one you are most curious about, even if you have never tried it.')}</span></p>
        <div class="qnav${stick ? ' qnav--stick' : ''}">
          <p class="qnav__hint">${L('Tidak ada jawaban salah.', 'There are no wrong answers.')}</p>
          <div class="btn-row">
            ${edit ? `<button class="btn btn--secondary" type="button" data-cancel>← ${L('Tidak jadi ganti', 'Keep my answer')}</button>` : ''}${!edit && run.idx > 0 ? `<button class="btn btn--secondary" type="button" data-back>← ${L('Kembali', 'Back')}</button>` : ''}
            ${edit ? '' : `<button class="btn btn--primary" type="button" data-next aria-disabled="${!chosen}">${isLast ? L('Periksa semua jawabanku', 'Review all my answers') : L('Lanjutkan', 'Continue')}${arrow}</button>`}
          </div>
        </div>
      </article>
      <p class="quiz__foot"><button class="link" type="button" data-start-over>${L('Mulai dari awal', 'Start over')}</button></p>`;
    justPicked = null; sailIn = false;
    sailTrack((pos - 0.5) / DH.MAX);
    wire(run, qid);
  }

  /* a card's sentence always ends with a mark */
  const stop = s => /[.!?…]["”']?$/.test(s) ? s : s + '.';

  /* long Indonesian words get invisible break points between syllables, added only to a card title that is wider than its card */
  const suku = s => DH.lang !== 'id' ? s : s.replace(/[A-Za-z]{10,}/g, w => w.replace(/[aiueo](?:|ng|[b-df-hj-np-tv-z])(?=(?:ng|ny|sy|kh|[b-df-hj-np-tv-z])[aiueo])/gi, (m, i) => i + m.length > 2 && w.length - i - m.length > 2 ? m + '\u00AD' : m));

  function muat() {
    root.querySelectorAll('.tcard__pick').forEach(b => { if (b.scrollWidth <= b.clientWidth + 1) return; b.classList.add('is-tight'); b.lastChild.data = suku(b.lastChild.data); });
  }
  addEventListener('resize', () => { if (view === 'quiz') muat(); });

  /* one hanging card: the front (picture, title, two buttons) and the back (what the choice means) */
  function card(qid, o, on, i) {
    const id = `${qid}-${o.k}`; const [bg, ink] = PAL[i];
    const ic = ((window.DH_OPT_ICON || {})[qid] || [])[i] || 'sparkles';
    return `<div class="tcard${on ? ' is-on' : ''}" data-k="${o.k}" style="--tc:${bg};--ti:${ink}">
      <div class="tcard__in">
        <div class="tcard__face tcard__front">
          <div class="tcard__art" aria-hidden="true"><span class="tcard__dots"></span>${icon(ic, 'tcard__ic')}<b class="tcard__key">${o.k}</b>${on ? `<span class="tcard__badge">${icon('check')}${L('Terpilih', 'Chosen')}</span>` : ''}</div>
          <button type="button" class="tcard__pick" role="radio" aria-checked="${on}" data-pick="${o.k}" id="tt-${id}"><span class="sr-only">${o.k}. </span>${esc(t(o.t))}</button>
          <button type="button" class="tbtn tbtn--line" data-flip="${o.k}" aria-expanded="false" aria-controls="tb-${id}" aria-label="${esc(L(`Apa maksudnya? Pilihan ${o.k}`, `What does it mean? Choice ${o.k}`))}">${L('Apa maksudnya?', 'What does it mean?')}</button>
        </div>
        <div class="tcard__face tcard__back" id="tb-${id}" inert aria-hidden="true">
          <div class="tcard__tag"><b>${o.k}</b><i aria-hidden="true"></i><span>${L('Apa maksudnya?', 'What does it mean?')}</span></div>
          <h3 class="tcard__bt">${esc(t(o.t))}</h3>
          <div class="tcard__scroll" tabindex="0" aria-label="${L('Penjelasan pilihan', 'Explanation of the choice')} ${o.k}">
            <p class="tcard__full">“${esc(stop(t(o.full)))}”</p>
            <dl class="tcard__rows">
              <div><dt>${icon('lightbulb')}${L('Maksudnya', 'What it means')}</dt><dd>${esc(t(o.d.mean))}</dd></div>
              <div><dt>${icon('sun')}${L('Contoh sehari-hari', 'Everyday example')}</dt><dd>${esc(t(o.d.ex))}</dd></div>
              ${o.d.note ? `<div><dt>${icon('info')}${L('Catatan penting', 'Worth knowing')}</dt><dd>${esc(t(o.d.note))}</dd></div>` : ''}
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
    if (open && matchMedia('(max-width: 860px)').matches) setTimeout(() => c.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }), 60);
  }

  function wire(run, qid) {
    muat(); if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(muat);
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
    root.querySelector('[data-focus]').onclick = () => setFocus(!focusOn);
    root.querySelector('[data-pause]').onclick = () => { clearTimeout(advTimer); DH.toast(L('Perjalanan dijeda. Lanjutkan kapan saja dari beranda.', 'Voyage paused. Continue any time from the home page.'), 'ok'); setTimeout(() => location.href = 'index.html#mulai', 900); };
    const back = root.querySelector('[data-back]'); if (back) back.onclick = () => { clearTimeout(advTimer); const r = DH.run(); r.idx--; LS.set('dh_run', r); warn = info = ''; quiz(); focusTop(); };
    const nxt = root.querySelector('[data-next]'); if (nxt) nxt.onclick = () => { clearTimeout(advTimer); next(); };
    const fin = root.querySelector('[data-finish]'); if (fin) fin.onclick = toReview;
    const can = root.querySelector('[data-cancel]'); if (can) can.onclick = () => backToReview(DH.run().idx);
  }
  document.addEventListener('keydown', e => {
    const tg = e.target instanceof Element ? e.target : null;
    if (view !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey || (tg && tg.closest('input, textarea, select')) || document.querySelector('dialog[open]') || !root.querySelector('.opts')) return;
    const k = e.key.toUpperCase();
    if (k.length === 1 && 'ABCDEFGH'.includes(k) && root.querySelector(`.tcard[data-k="${k}"]`)) { e.preventDefault(); pick(k); return; }
    if (e.key === 'Enter' && !(tg && tg.closest('a, button:not([role="radio"]), [role="radio"][aria-checked="false"], .tcard__scroll'))) { const n = root.querySelector('[data-next]'); if (n) { e.preventDefault(); n.click(); } }
  });
  function focusTop() { const h = root.querySelector('#qtext'); window.scrollTo({ top: 0 }); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }

  function pick(k) {
    clearTimeout(advTimer); if (edit) return change(k);
    const r = DH.run(); if (!r || !r.order) return; const qid = r.order[r.idx];
    if (r.answers[qid] && r.answers[qid] !== k && r.idx < r.order.length - 1) {
      r.order = r.order.slice(0, r.idx + 1);
      /* the cards of these two are built from the earlier answers, so an old letter would now mean another card */
      ['C00', 'P00'].forEach(id => { if (!r.order.includes(id)) delete r.answers[id]; });
      info = L('Pertanyaan adaptif lanjutan akan disesuaikan berdasarkan pilihan terbarumu.', 'The adaptive questions ahead will follow your latest choice.');
    }
    const fresh = !r.answers[qid];
    r.answers[qid] = k; warn = '';
    /* how long the question was read before its first answer; five quick ones in a row bring one reminder */
    let hurry = false;
    if (fresh) {
      r.t = r.t || {}; r.t[qid] = Math.round(performance.now() - shownAt);
      const last = r.order.slice(0, r.idx + 1).slice(-5);
      if (!r.slow && last.length === 5 && last.every(id => r.t[id] < DH.FAST)) { r.slow = 1; hurry = true; }
    }
    LS.set('dh_run', r);
    if (fresh) justPicked = r.idx + 1;
    DH.sfx('pick');
    const y = window.scrollY; quiz(); window.scrollTo(0, y);
    const b = root.querySelector(`.tcard__pick[data-pick="${k}"]`); if (b) b.focus({ preventScroll: true });
    if (hurry) return slowDown();
    if (auto() && !info) advTimer = setTimeout(next, reduced ? 350 : 800);
  }

  function slowDown() {
    let d = document.getElementById('dh-slow');
    if (!d) { d = document.createElement('dialog'); d.id = 'dh-slow'; d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dh-slow-h'); document.body.appendChild(d); }
    d.innerHTML = `<div class="dlg__body"><h2 id="dh-slow-h" class="dlg__title">${L('Pelan-pelan, baca dulu ya', 'Slow down and read first')}</h2>
      <p>${L('Lima jawaban terakhirmu masuk sangat cepat. Kalau soalnya tidak dibaca, minatmu tidak akan terbaca, dan hasilnya tidak bisa kami tampilkan.', 'Your last five answers came in very fast. If the questions are not read, your interests cannot be read either, and we will not be able to show a result.')}</p>
      <div class="btn-row" style="margin-top:20px"><button class="btn btn--primary" type="button" data-ok>${L('Oke, aku baca dulu', 'OK, I will read first')}</button></div></div>`;
    d.querySelector('[data-ok]').onclick = () => d.close();
    d.onclose = () => { quiz(); focusTop(); };
    d.showModal();
  }

  /* a run answered without reading gets no result, no certificate and no row in the team's sheet: only this page and a fresh start */
  function unread() {
    document.documentElement.classList.remove('is-focus');
    const TIPS = [['clock', L('Sediakan sekitar 12 menit', 'Set aside about 12 minutes'), L('Isi saat tidak sedang terburu-buru.', 'Take the test when you are not in a hurry.')],
      ['book-open', L('Baca soal dan kartunya', 'Read the question and the cards'), L('Bingung? Ketuk "Apa maksudnya?" di kartu itu.', 'Unsure? Tap "What does it mean?" on that card.')],
      ['heart', L('Pilih yang paling mirip kamu', 'Choose what is most like you'), L('Bukan yang paling atas, bukan yang terlihat keren.', 'Not the first one, not the one that looks cool.')]];
    root.innerHTML = `<section class="unread" aria-labelledby="unread-h">
      <div class="unread__pic">${DH.camar()}</div>
      <div class="unread__body">
        <p class="eyebrow">${L('Hasil belum bisa dibuka', 'No result yet')}</p>
        <h1 id="unread-h" tabindex="-1">${L('Minatmu belum bisa terbaca dengan baik', 'We could not read your interests properly')}</h1>
        <p class="unread__lead">${why === 'fast' ? L('Sebagian besar soal dijawab terlalu cepat untuk sempat dibaca.', 'Most questions were answered too fast to have been read.') : L('Jawabanmu mengikuti pola huruf yang sama terus, bukan isi soalnya.', 'Your answers follow a pattern of letters, not the questions.')} ${L('Kami tidak mau menebak-nebak jurusanmu. Tenangkan diri dulu, lalu isi lagi saat kamu bisa fokus.', 'We will not guess your major. Take a breath, then try again when you can focus.')}</p>
        <ul class="unread__tips">${TIPS.map(([i, a, b]) => `<li>${icon(i)}<span><b>${a}</b>${b}</span></li>`).join('')}</ul>
        <div class="btn-row"><button class="btn btn--primary" type="button" data-again>${L('Isi lagi dengan tenang', 'Take it again, calmly')}${arrow}</button><a class="btn btn--secondary" href="index.html">${L('Nanti saja', 'Maybe later')}</a></div>
        <p class="t-small muted">${L('Jawaban tadi sudah dihapus dan tidak dikirim ke mana pun.', 'Those answers have been deleted and were not sent anywhere.')}</p>
      </div></section>`;
    root.querySelector('[data-again]').onclick = () => { view = 'guide'; finishing = false; shownId = trackP = null; render(); window.scrollTo(0, 0); };
    window.scrollTo(0, 0); root.querySelector('#unread-h').focus({ preventScroll: true });
  }

  function next() {
    const r = DH.run(); if (!r || finishing) return; const qid = r.order[r.idx];
    if (!r.answers[qid]) { warn = L('Pilih salah satu pilihan terlebih dahulu sebelum melanjutkan.', 'Choose one of the options before you continue.'); const y = window.scrollY; quiz(); window.scrollTo(0, y); return; }
    if (r.idx === r.order.length - 1) {
      const nx = r.order.length < DH.MAX ? DH.nextQuestion(r.order, r.answers) : null;
      if (!nx) return toReview();
      r.order.push(nx);
      /* after a change from the review page, questions that already have an answer are passed over */
      if (r.rev && r.bank === 'v2') { const h = DH.heldOf(r); const s = DH.settle(r.answers, { C00: h.C00, P00: r.hold }); r.order = s.order; r.answers = s.answers; if (!s.missing) { LS.set('dh_run', r); return toReview(); } r.idx = r.order.length - 2; }
    }
    const before = DH.q(qid).ch; r.idx++; LS.set('dh_run', r);
    const now = DH.q(r.order[r.idx]).ch;
    warn = info = '';
    { const [i1, i2] = DH.isles ? DH.isles() : [10, 23]; if (!r.rev && (r.idx === i1 || r.idx === i2)) return milestone(r.idx === i1 ? 1 : 2); }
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


  /* ---------------- the review: every answer once more before anything is counted or sent ----------------
     Nothing leaves the browser on this page. The box for the team's copy starts empty, and the result is the same either way. */
  let edit = false, openStage = 1, sendCopy = false;
  const whole = r => !!r && r.order.every(id => r.answers[id]) && !(r.order.length < DH.MAX && DH.nextQuestion(r.order, r.answers));
  function toReview() {
    const r = DH.run(); if (!r || finishing) return; clearTimeout(advTimer);
    const order = r.order.filter(id => r.answers[id]);
    why = DH.careless(order, Object.fromEntries(order.map(id => [id, r.answers[id]])), r.t);
    if (why) return finish();
    r.rev = 1; r.idx = r.order.length - 1; LS.set('dh_run', r);
    edit = false; view = 'review'; shownId = null; warn = info = ''; DH.sfx('big'); render();
    window.scrollTo(0, 0); const h = root.querySelector('#rev-h'); if (h) h.focus({ preventScroll: true });
  }
  function review() {
    const r = DH.run(); if (!r) { view = 'guide'; return render(); }
    const ids = r.order.filter(id => r.answers[id]), isl = DH.isles ? DH.isles() : [10, 23, 30];
    const parts = [ids.slice(0, isl[0]), ids.slice(isl[0], isl[1]), ids.slice(isl[1])];
    const row = id => {
      const q = DH.q(id), i = 'ABCDEFGH'.indexOf(r.answers[id]), o = q.opts[i], n = r.order.indexOf(id) + 1, [bg, ink] = PAL[i];
      return `<li class="rev__row"><img src="${DH.art ? DH.art(id) : `assets/art/q/${id}.jpg`}" width="96" height="54" alt="" loading="lazy" decoding="async">
        <div class="rev__txt"><p class="rev__q"><b>${n}.</b> ${esc(t(q.q))}</p><p class="rev__a"><span class="rev__ic" style="--tc:${bg};--ti:${ink}" aria-hidden="true">${icon(((window.DH_OPT_ICON || {})[id] || [])[i] || 'sparkles')}</span><span class="sr-only">${L('Jawabanmu', 'Your answer')}: </span>${esc(t(o.t))}</p></div>
        <button class="btn btn--secondary btn--sm" type="button" data-change="${n - 1}">${L('Ganti', 'Change')}<span class="sr-only"> ${L('jawaban nomor', 'answer number')} ${n}</span></button></li>`;
    };
    root.innerHTML = `<section class="rev" aria-labelledby="rev-h">
      <header class="rev__head">${DH.camar()}<div><p class="eyebrow">${L(`${ids.length} soal sudah terisi`, `${ids.length} questions answered`)}</p>
        <h1 id="rev-h" tabindex="-1">${L('Periksa dulu sebelum berlabuh', 'One last look before you dock')}</h1>
        <p>${L('Ini semua pilihanmu tadi. Kalau ada yang terasa kurang pas, ganti saja sekarang. Hasilnya baru dihitung setelah kamu menekan tombol selesai.', 'These are all your choices. If one does not feel right, change it now. Your result is only worked out after you press the finish button.')}</p></div></header>
      ${parts.map((p, i) => p.length ? `<details class="rev__part" data-part="${i + 1}"${openStage === i + 1 ? ' open' : ''}><summary><span class="rev__n">${L('Tahap', 'Stage')} ${i + 1}</span><b>${esc(t(DH.STAGES[i + 1]))}</b><small>${L(`${p.length} jawaban`, `${p.length} answers`)}</small></summary><ol>${p.map(row).join('')}</ol></details>` : '').join('')}
      <div class="rev__send"><label><input type="checkbox" data-send${sendCopy ? ' checked' : ''}><span><b>${L('Kirim salinannya ke tim Dermaga Harapan', 'Send a copy to the Dermaga Harapan team')}</b>
        ${L('Isinya nama, sekolah, kelas, jenjang, cita-cita, jawaban, serta ringkasan dan tautan hasilmu. Tim memakainya untuk meninjau hasil dan mendukung pendampingan BK.', 'It holds your name, school, grade, level, aspiration, answers, and the summary and link of your result. The team uses it to review results and support school counselling.')}</span></label>
        <p>${L('Boleh tidak dicentang. Hasilmu tetap sama dan tetap tersimpan di browser ini.', 'You may leave this unticked. Your result stays the same and is still kept in this browser.')}</p></div>
      <div class="btn-row rev__btns"><button class="btn btn--primary" type="button" data-done>${L('Selesai dan lihat hasil', 'Finish and see my result')}${arrow}</button><button class="btn btn--secondary" type="button" data-last>← ${L('Kembali ke soal terakhir', 'Back to the last question')}</button></div>
    </section>`;
    root.querySelectorAll('.rev__part').forEach(d => d.addEventListener('toggle', () => { if (d.open) openStage = +d.dataset.part; }));
    root.querySelectorAll('[data-change]').forEach(b => b.onclick = () => { const x = DH.run(); x.idx = +b.dataset.change; LS.set('dh_run', x); edit = true; view = 'quiz'; warn = info = ''; render(); focusTop(); });
    root.querySelector('[data-send]').onchange = e => { sendCopy = e.target.checked; };
    root.querySelector('[data-last]').onclick = () => { view = 'quiz'; render(); focusTop(); };
    root.querySelector('[data-done]').onclick = () => finish();
  }
  function backToReview(i) {
    const r = DH.run(); r.idx = r.order.length - 1; LS.set('dh_run', r); edit = false; view = 'review'; render();
    const isl = DH.isles ? DH.isles() : [10, 23, 30], s = i < isl[0] ? 1 : i < isl[1] ? 2 : 3;
    if (openStage !== s) { openStage = s; review(); }
    const b = root.querySelector(`[data-change="${i}"]`); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); }
  }
  /* a changed answer can lead to other questions: say how many first, and keep every answer that still has its question */
  function change(k) {
    const r = DH.run(), i = r.idx, qid = r.order[i];
    if (r.answers[qid] === k) return backToReview(i);
    const v2 = r.bank === 'v2' && DH.settle, held = v2 ? DH.heldOf(r) : {}, ans = { ...r.answers, [qid]: k };
    if (v2 && qid === 'C00') held.C00 = DH.q('C00').opts['ABCDEFGH'.indexOf(k)].rumpun;
    if (v2 && qid === 'P00') held.P00 = DH.q('P00').opts['ABCDEFGH'.indexOf(k)].major;
    const s = v2 ? DH.settle(ans, held) : { order: r.order, answers: ans, missing: 0 };
    const save = () => { r.order = s.order; r.answers = s.answers; r.hold = held.P00 || null; LS.set('dh_run', r); DH.sfx('pick'); };
    if (!s.missing) { save(); DH.toast(L('Jawabanmu sudah diganti.', 'Your answer has been changed.'), 'ok'); return backToReview(i); }
    let d = document.getElementById('dh-change');
    if (!d) { d = document.createElement('dialog'); d.id = 'dh-change'; d.className = 'dlg'; d.setAttribute('aria-labelledby', 'dh-change-h'); document.body.appendChild(d); }
    d.innerHTML = `<div class="dlg__body"><h2 id="dh-change-h" class="dlg__title">${s.missing === 1 ? L('Ada 1 soal baru', 'There is 1 new question') : L(`Ada paling banyak ${s.missing} soal baru`, `There are up to ${s.missing} new questions`)}</h2>
      <p>${L('Soal berikutnya mengikuti pilihanmu, jadi jawaban yang baru ini membuka soal lain. Jawaban yang soalnya masih sama tetap tersimpan. Lanjut ganti?', 'The questions follow your choices, so this new answer opens others. Answers whose question stays are kept. Change it?')}</p>
      <div class="btn-row" style="margin-top:20px"><button class="btn btn--primary" type="button" data-ok>${L('Lanjut ganti', 'Change it')}</button><button class="btn btn--secondary" type="button" data-no>${L('Batal', 'Cancel')}</button></div></div>`;
    let ok = false;
    d.querySelector('[data-ok]').onclick = () => { ok = true; d.close(); }; d.querySelector('[data-no]').onclick = () => d.close();
    d.onclose = () => { if (!ok) return; save(); r.idx = r.order.length - 1; LS.set('dh_run', r); edit = false; openStage = 3; quiz(); focusTop(); };
    d.showModal();
  }

  let finishing = false;
  function finish() {
    const r = DH.run(); if (!r || finishing) return; finishing = true; clearTimeout(advTimer);
    const order = r.order.filter(id => r.answers[id]);
    const answers = Object.fromEntries(order.map(id => [id, r.answers[id]]));
    why = DH.careless(order, answers, r.t);
    if (why) { LS.del('dh_run'); view = 'unread'; history.replaceState(null, '', 'tes.html'); return unread(); }
    const res = Object.assign({ bio, answers, order, at: Date.now(), cert: DH.newCertNo() }, r.bank ? { bank: r.bank } : {});
    try {
      const out = DH.compute(res); res.brief = DH.brief(out);
      res.sent = !!sendCopy; if (sendCopy) DH.sendToSheet(res, out);
      DH.registerCert(res.cert, { name: bio.name, school: bio.school, grade: bio.grade, arch: res.brief.badge || '', at: res.at });
    } catch (e) { console.warn(e); }
    LS.set('dh_result', res); LS.del('dh_run');
    DH.toast(L('Tes selesai. Kapalmu hampir tiba.', 'Test complete. Your ship is almost in.'), 'ok');
    setTimeout(() => location.href = 'hasil.html?kilas=1&tiba=1', 600);
  }

  /* focus mode: only the logo, the language and the light or dark switch stay above the question. Kept until the tab closes. */
  function setFocus(on) {
    focusOn = on; try { sessionStorage.setItem('dh_focus', on ? '1' : ''); } catch (e) {}
    paintFocus();
    const b = root.querySelector('[data-focus]'); if (!b) return;
    b.setAttribute('aria-pressed', String(on));
    b.querySelector('span').innerHTML = on ? L('Keluar<i> mode fokus</i>', 'Exit<i> focus mode</i>') : L('<i>Mode </i>Fokus', 'Focus<i> mode</i>');
  }
  const paintFocus = () => document.documentElement.classList.toggle('is-focus', focusOn && view === 'quiz');
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && focusOn && view === 'quiz' && !e.defaultPrevented && !document.querySelector('dialog[open]')) setFocus(false); });
  function render() { paintFocus(); view === 'guide' ? guide() : view === 'unread' ? unread() : view === 'review' ? review() : quiz(); }
  document.addEventListener('DOMContentLoaded', () => { const r = DH.run(); if (view === 'quiz' && r && r.rev && whole(r)) view = 'review'; render(); });
  document.addEventListener('dh:lang', render);
})();
