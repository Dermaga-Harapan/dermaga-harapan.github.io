/* Dermaga Harapan: the home page. Sample profiles, the live question slice, the profile form. */
(function () {
  const { t, L, esc, LS } = DH;

  /* the sample students are the app's own demo profiles (assets/data/samples.js) with their portraits */
  const PORTRAIT = { demo_founder_baseline: 1, demo_saintek_tinkerer: 1, demo_creative_spatial: 1, demo_science_explorer: 1, demo_soshum_advocate: 1 };
  const COLS = ['sun', 'sky', 'coral', 'leaf', 'pink', 'teal'];
  const icon = n => { const p = (window.DH_ICON_SVG || {})[n]; return p ? `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>` : ''; };
  /* the founder's test profile and Dira (SMP) stay in the data but are not offered on the home page */
  const HIDE = ['demo_founder_baseline', 'demo_smp_explorer'];
  function paintSamples() {
    const box = document.querySelector('[data-profiles]'); if (!box) return;
    box.innerHTML = (window.DH_SAMPLES || []).filter(s => !HIDE.includes(s.id)).map((s, i) => {
      const sm = DH.sample(s.id); const founder = s.id === 'demo_founder_baseline';
      const nm = founder ? L('Profil Uji Pendiri', 'Founder test profile') : s.name.replace(/\s*\(.*\)$/, '');
      return `<a class="profile profile--${COLS[i % COLS.length]}" href="hasil.html?profil=${s.id}">
        <span class="profile__pic">${PORTRAIT[s.id] ? `<img src="assets/art/people/${s.id}.jpg" width="640" height="640" alt="" loading="lazy" decoding="async">` : `<span class="profile__ava">${icon('compass')}</span>`}</span>
        <span class="profile__body">${founder ? `<span class="profile__badge">${L('Uji Pendiri', 'Founder test')}</span>` : ''}<span class="profile__name">${esc(nm)}</span><span class="profile__meta">${esc(DH.gradeLabel(sm.bio.grade))}</span>
        <span class="profile__label">${esc(DH.x(s, 'label'))}</span><span class="profile__tag">${esc(DH.x(s, 'tagline'))}</span>
        <span class="profile__go">${L('Buka laporannya', 'Open the report')} →</span></span>
      </a>`;
    }).join('');
  }

  const PAL = [['#ffe27a', '#8a5200'], ['#ffb9a8', '#a1301c'], ['#b6ecc6', '#1d6b3a'], ['#b5dcff', '#1b4f8a']];
  function paintMini() {
    const q = DH.q('q01'); const qEl = document.querySelector('[data-mini-q]'); const oEl = document.querySelector('[data-mini-opts]');
    if (!q || !qEl) return;
    qEl.textContent = t(q.q);
    const ics = (window.DH_OPT_ICON || {}).q01 || [];
    const e = q.opts[2]; const dr = document.querySelector('[data-mini-drawer]');
    if (dr) dr.innerHTML = `<p class="mini-drawer__h">${icon('rotate-ccw')}${L('Kartu C dibalik: apa maksudnya?', 'Card C turned over: what does it mean?')}</p><p>${esc(t(e.d.mean))}</p>`;
    oEl.innerHTML = q.opts.slice(0, 4).map((o, i) => `<div class="mini-card${i === 2 ? ' is-on' : ''}" style="--tc:${PAL[i][0]};--ti:${PAL[i][1]}"><span class="mini-card__art">${icon(ics[i])}</span><b>${o.k}</b><span>${esc(t(o.t))}</span></div>`).join('');
  }

  function resume() {
    const run = DH.run(), el = document.querySelector('[data-resume]'); if (!el) return;
    if (run && run.order && run.order.length && !DH.result()) {
      const n = Object.keys(run.answers || {}).filter(k => run.order.includes(k)).length;
      el.hidden = false;
      el.querySelector('[data-resume-text]').textContent = run.bank === 'v2' ? L(`Tes tersimpan: ${n} jawaban. Lanjutkan dari soal terakhir.`, `Saved test: ${n} answers. Continue where you left off.`) : L(`Tes tersimpan: ${n} dari 30 jawaban. Lanjutkan dari soal terakhir.`, `Saved test: ${n} of 30 answers. Continue where you left off.`);
    } else el.hidden = true;
  }

  /* the terms, asked after "Set sail" is pressed: nothing is saved or sent until the student agrees.
     Resolves to true on agreement, false when the window is closed any other way. */
  const terms = () => new Promise(res => {
    let d = document.getElementById('dh-terms');
    if (!d) { d = document.createElement('dialog'); d.id = 'dh-terms'; d.className = 'dlg dlg--terms'; d.setAttribute('aria-labelledby', 'dh-terms-h'); document.body.appendChild(d); }
    const rows = [
      [L('Yang dicatat', 'What we record'), L('Nama, sekolah, kelas, jenjang, cita-cita, jawaban, serta tautan dan QR hasilmu. Penilaian dan komentarmu juga, kalau kamu mengirimnya. Nama panggilan sudah cukup, dan cita-cita boleh dikosongkan.', 'Your name, school, grade, level, aspiration, answers, and the link and QR code to your result. Your rating and comment too, if you send them. A nickname is enough, and the aspiration can be left empty.')],
      [L('Disimpan di mana', 'Where it is kept'), L('Di browser ini. Di akhir tes kamu ditanya dulu, dan salinannya hanya dikirim ke tim Dermaga Harapan kalau kamu mencentangnya.', 'In this browser. At the end you are asked first, and a copy goes to the Dermaga Harapan team only if you tick the box.')],
      [L('Siapa yang bisa membaca', 'Who can read it'), L('Kalau kamu mengirimnya, hanya tim kami. Guru dan orang tuamu baru bisa melihat hasilmu kalau kamu yang membagikannya. Tautan yang kamu bagikan tidak memuat nama dan sekolahmu.', 'If you send it, only our team. Your teachers and parents see your result only if you share it. The link you share does not carry your name or school.')],
      [L('Untuk apa', 'What it is for'), L('Meninjau ulang hasil, melihat sebaran peserta, dan mendukung pendampingan BK di sekolahmu. Tidak pernah ditampilkan ke publik.', 'To review results, see how widely the tool is used and support counselling at your school. Never shown publicly.')],
      [L('Belum 18 tahun?', 'Under 18?'), L('Beri tahu orang tua, wali, atau gurumu dulu sebelum mengisi.', 'Tell a parent, guardian or teacher before you take it.')],
      [L('Mau datamu dihapus?', 'Want it deleted?'), L('Kirim email ke dermagaharapan2026@gmail.com.', 'Email dermagaharapan2026@gmail.com.')]
    ];
    d.innerHTML = `<div class="dlg__body"><h2 id="dh-terms-h" class="dlg__title" tabindex="-1">${L('Sebelum berlayar, baca ini dulu', 'Before you sail, read this')}</h2>
      <dl class="terms">${rows.map(([a, c]) => `<div><dt>${esc(a)}</dt><dd>${esc(c)}</dd></div>`).join('')}</dl>
      <p class="terms__note">${L('Tes ini dipakai untuk mengenali minat dan belum divalidasi secara ilmiah. Hasilnya tidak menilai kemampuanmu.', 'This test is for exploring interests and has not been scientifically validated. It does not judge your ability.')}</p></div>
      <div class="terms__foot"><button class="btn btn--primary" type="button" data-ok>${L('Setuju dan berlayar', 'Agree and set sail')}</button><button class="btn btn--secondary" type="button" data-no>${L('Kembali', 'Go back')}</button></div>`;
    let ok = false;
    d.querySelector('[data-ok]').onclick = () => { ok = true; d.close(); }; d.querySelector('[data-no]').onclick = () => d.close();
    d.onclose = () => res(ok); d.showModal(); d.scrollTop = 0; d.querySelector('.dlg__title').focus({ preventScroll: true });
  });

  function form() {
    const f = document.getElementById('bio-form'); if (!f) return;
    const $ = id => document.getElementById(id);
    const grade = $('f-grade'), level = $('f-level'), dream = $('f-dream'), clear = f.querySelector('[data-clear]');
    const fields = ['f-name', 'f-school', 'f-grade', 'f-level', 'f-dream'];
    /* every visit starts with an empty ticket: nothing is kept from an earlier fill, and the browser
       does not restore the fields on a refresh */
    LS.del('dh_draft'); f.setAttribute('autocomplete', 'off'); f.reset(); grade.value = ''; level.value = '';
    const count = () => { f.querySelector('[data-count]').textContent = `${dream.value.length}/300`; };
    const dirty = () => { clear.hidden = !($('f-name').value || $('f-school').value || dream.value); };
    grade.addEventListener('change', () => {
      const g = grade.value;
      /* grades 10 to 12 can be SMA or SMK: the student says which, it is never filled in for them */
      level.value = ['7', '8', '9'].includes(g) ? 'SMP' : g === 'gap' ? 'Lainnya' : (['SMA', 'SMK'].includes(level.value) ? level.value : '');
    });
    fields.forEach(id => $(id).addEventListener('input', () => { count(); dirty(); }));
    /* the ticket answers while it is filled in: the ship sails a quarter of the way per answer, the name and the dream
       appear on it, and the stamp lands when everything required is there */
    /* Dema's packing list beside the ticket (desktop): one tick per answer, and Dema has a word for each stage */
    const bekal = document.querySelector('[data-bekal]'), dema = bekal && bekal.querySelector('[data-bekal-dema]');
    if (dema) dema.innerHTML = DH.camar();
    const pack = all => {
      if (!bekal) return;
      let n = 0;
      bekal.querySelectorAll('[data-tick]').forEach(t => { const on = !!$(t.dataset.tick).value.trim(); if (on) n++; t.classList.toggle('is-on', on); });
      bekal.querySelector('[data-bekal-n]').textContent = `${n}/4`;
      const name = $('f-name').value.trim().split(/\s+/)[0].slice(0, 18);
      bekal.querySelector('[data-bekal-say]').textContent = all ? L('Tiketmu lengkap. Ayo naik ke kapal!', 'Your ticket is complete. Come aboard!')
        : n === 3 ? L('Tinggal satu lagi, lalu kita berangkat.', 'One more to go, then we set sail.')
        : name ? L(`Halo, ${name}! Lanjutkan isiannya, ya.`, `Hi, ${name}! Keep going.`)
        : L('Isi tiketmu dulu, ya. Aku tunggu di dermaga.', 'Fill in your ticket first. I will wait on the pier.');
      dema.firstElementChild.classList.toggle('dh-cheer', all);
      dema.firstElementChild.classList.toggle('dh-wave', !all && n > 0);
    };
    const trip = () => {
      const done = ['f-name', 'f-school', 'f-grade', 'f-level'].filter(id => $(id).value.trim()).length, all = done === 4;
      f.style.setProperty('--trip', done / 4);
      f.querySelector('[data-tkt-from]').textContent = $('f-school').value.trim() || L('Sekolahmu', 'Your school');
      f.querySelector('[data-tkt-to]').textContent = dream.value.trim() || L('Masa depanmu', 'Your future');
      f.querySelector('[data-tkt-name]').textContent = $('f-name').value.trim() || L('Namamu di sini', 'Your name here');
      f.classList.toggle('is-ready', all);
      pack(all);
    };
    f.addEventListener('input', trip); f.addEventListener('change', trip); document.addEventListener('dh:lang', trip);
    const wipe = () => { f.reset(); grade.value = ''; level.value = ''; count(); dirty(); clearErr(); trip(); };
    clear.addEventListener('click', () => { wipe(); $('f-name').focus(); });
    document.addEventListener('dh:reset', () => { wipe(); paint(); document.getElementById('mulai').scrollIntoView({ block: 'start' }); $('f-name').focus({ preventScroll: true }); });
    count(); dirty(); trip();
    const clearErr = () => { ['f-name', 'f-school', 'f-grade', 'f-level'].forEach(id => $(id).removeAttribute('aria-invalid')); ['e-name', 'e-school', 'e-grade', 'e-level'].forEach(id => $(id).textContent = ''); f.querySelector('[data-form-status]').textContent = ''; };
    f.addEventListener('submit', e => {
      e.preventDefault(); clearErr();
      const errs = [];
      const need = (id, eid, id_, en) => { if (!$(id).value.trim()) { $(id).setAttribute('aria-invalid', 'true'); $(eid).textContent = L(id_, en); errs.push(id); } };
      need('f-name', 'e-name', 'Mohon isi namamu terlebih dahulu.', 'Please write your name first.');
      if (!$('f-school').value.trim()) { $('f-school').setAttribute('aria-invalid', 'true'); $('e-school').textContent = L('Isi nama sekolahmu dulu, ya.', 'Please write the name of your school first.'); errs.push('f-school'); }
      need('f-grade', 'e-grade', 'Mohon pilih kelasmu.', 'Please choose your grade.');
      need('f-level', 'e-level', 'Mohon pilih jenjang pendidikanmu.', 'Please choose your school level.');
      const st = f.querySelector('[data-form-status]');
      if (errs.length) { st.textContent = L(`${errs.length} isian perlu diperbaiki.`, `${errs.length} ${errs.length > 1 ? 'fields need' : 'field needs'} fixing.`); $(errs[0]).focus(); return; }
      const bio = { name: $('f-name').value.trim(), school: $('f-school').value.trim(), grade: grade.value, level: level.value, dream: dream.value.trim(), consent: true, at: Date.now() };
      terms().then(ok => {
        if (!ok) { st.textContent = ''; f.querySelector('[data-board]').focus({ preventScroll: true }); return; }
        bio.at = Date.now(); LS.set('dh_bio', bio); LS.del('dh_result');
        st.textContent = L('Menyimpan identitas...', 'Saving your profile...');
        const go = () => { location.href = 'tes.html'; };
        if (window.DHDepart) window.DHDepart(bio, go); else go();
      });
    });
  }

  /* the hero speaks to a returning student: their lamps, and the way back to their voyage */
  function heroShip() {
    const hero = document.querySelector('.harbour'); if (!hero) return;
    const run = DH.run(), res = DH.LS.get('dh_result', null);
    /* bank v2 runs have their own length (30 now, 22 to 26 in results saved before v121), so they never say "of 30" */
    const v2 = res ? res.bank === 'v2' : !!(run && run.bank === 'v2'), of = v2 ? '' : '/30';
    const n = res ? (v2 && res.order ? res.order.length : 30) : run && run.answers ? Object.keys(run.answers).length : 0;
    if (!n) return;
    const note = hero.querySelector('.hero-notice'), sec = hero.querySelector('a.btn--secondary');
    [note, sec].forEach(el => { if (el) { el.removeAttribute('data-en'); delete el.dataset.id; } });
    if (note) note.textContent = res ? L(`${n} lampu menyala di kapalmu. Pelayaranmu sudah merapat.`, `All ${n} lamps are lit on your ship. Your voyage has docked.`)
      : v2 ? L(`Kapalmu sudah menyalakan ${n} lampu.`, `Your ship has lit ${n} lamps.`) : L(`Kapalmu sudah menyalakan ${n} dari 30 lampu.`, `Your ship has lit ${n} of 30 lamps.`);
    if (sec) { sec.href = res ? 'hasil.html' : 'tes.html?lanjut=1'; sec.textContent = res ? L('Lihat hasil pelayaranmu', 'See your voyage results') : L(`Lanjutkan pelayaran (${n}${of})`, `Continue the voyage (${n}${of})`); }
  }
  function paint() { paintSamples(); paintMini(); resume(); heroShip(); }
  /* the compass in the title: its needle follows the pointer, and at rest it points to the start button.
     A tap or click spins it once. The title is rewritten on a language change, so it is looked up each time. */
  function compass() {
    const hero = document.querySelector('.dhero'), cta = hero && hero.querySelector('.dhero__cta');
    if (!cta || matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off') return;
    let ptr = null, idle = 0, ang = 0, vel = 0, raf = 0, last = 0, seen = true;
    const parts = () => { const o = hero.querySelector('.dh-o'); return o && [o, o.querySelector('.dh-needle')]; };
    function frame(now) {
      raf = 0;
      const p = parts(); if (!p || !p[1] || !seen || document.hidden) return;
      const dt = Math.min(0.25, Math.max(0, now - last) / 1000 || 0.016); last = now;
      const b = p[0].getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      if (ptr && now > idle) ptr = null;
      let to = ptr;
      if (!to || Math.hypot(to.x - cx, to.y - cy) < b.width * 0.6) { const c = cta.getBoundingClientRect(); to = { x: c.left + c.width / 2, y: c.top + c.height / 2 }; }
      const want = Math.atan2(to.x - cx, cy - to.y) * 180 / Math.PI;
      const off = () => ((want - ang) % 360 + 540) % 360 - 180;
      for (let left = dt; left > 0; left -= 0.008) {      /* small steps, so a slow phone sees the same motion */
        const h = Math.min(0.008, left), slow = Math.abs(vel) < 700;
        if (slow) vel += off() * 70 * h;                  /* while it spins, the pull waits */
        vel *= Math.exp(-(slow ? 7 : 1.6) * h); ang += vel * h;
      }
      const gap = off();
      p[1].classList.add('is-live'); p[1].style.transform = `rotate(${ang.toFixed(2)}deg) scale(1.5)`;
      if (ptr || Math.abs(vel) > 0.4 || Math.abs(gap) > 0.4) wake();
    }
    function wake() { if (!raf) { raf = requestAnimationFrame(frame); } }
    const start = () => { last = performance.now(); wake(); };
    hero.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; ptr = { x: e.clientX, y: e.clientY }; idle = performance.now() + 2500; start(); }, { passive: true });
    hero.addEventListener('pointerleave', () => { ptr = null; start(); });
    hero.addEventListener('click', e => { if (e.target.closest('.dh-o')) { ptr = null; vel += 1900; start(); } });
    new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) start(); }).observe(hero);
    document.addEventListener('visibilitychange', start);
    document.addEventListener('dh:lang', () => requestAnimationFrame(start));
    addEventListener('resize', start);
    start();
  }
  document.addEventListener('DOMContentLoaded', () => { paint(); form(); compass(); });
  document.addEventListener('dh:lang', paint);
})();
