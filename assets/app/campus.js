/* Dermaga Harapan: Info Kampus. The 2027 timeline as a 12-month calendar (day grids, item chips, a detail dialog),
   a departures board of the next three dates and .ics calendar files, with live filtering, the official-link search
   (an AI search endpoint when one is set in config.js, else the link bank and the written fallback
   answers), and the directory of official portals. */
(function () {
  const { t, L, esc } = DH;
  const root = document.querySelector('[data-app]');
  const TL = window.DH_TIMELINE, PORTALS = window.DH_PORTALS;
  let filter = 'all', query = '', searched = null, searching = false, copied = null;
  /* the campus directory: every campus in assets/data/kampus.js, searchable by name, abbreviation, old name, city or province */
  const KAMPUS = window.DH_KAMPUS || [];
  let dq = '', dg = 'all', dn = 24;
  const GROUPS = () => ({ all: L('Semua', 'All'), ptn: L('Universitas negeri', 'State universities'), poltek: L('Politeknik negeri', 'State polytechnics'), seni: L('Seni negeri', 'State arts'), ptkin: L('Islam negeri', 'State Islamic'), agama: L('Keagamaan lain', 'Other faiths'), pts: L('Swasta', 'Private'), dinas: L('Kedinasan & akademi', 'Civil-service & academies') });
  const inGroup = (c, g) => g === 'all' || c.g === g || (g === 'poltek' && c.g === 'akn') || (g === 'dinas' && c.g === 'akad');
  const ROUTE = { ptn: 'SNBP · SNBT · ' + 'Mandiri', poltek: 'SNBP · SNBT · SM-KPN', seni: 'SNBP · SNBT · Mandiri', ptkin: 'SPAN-PTKIN · UM-PTKIN · SNBP · SNBT' };
  const route = c => ROUTE[c.g] || (c.g === 'akad' ? L('Rekrutmen TNI/Polri', 'Military/police recruitment') : c.g === 'dinas' ? L('Seleksi kedinasan', 'Civil-service selection') : L('Seleksi kampus sendiri', 'Own admissions'));
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('jadwal biaya ukt pendaftaran daftar pmb spmb kampus kuliah seleksi mandiri masuk website web situs link tautan info informasi admisi penerimaan resmi 2026 2027 di dan ke yang tes ujian'.split(' '));
  const ORDER = ['ptn', 'poltek', 'seni', 'akn', 'ptkin', 'agama', 'pts', 'dinas', 'akad'];
  KAMPUS.sort((a, b) => ORDER.indexOf(a.g) - ORDER.indexOf(b.g) || a.n.localeCompare(b.n, 'id'));
  KAMPUS.forEach(c => { c._s = fold(c.s).replace(/ /g, ''); c._w = (' ' + fold([c.n, c.s, c.a, c.k, c.p].join(' ')) + ' '); });
  function findCampus(q, g = 'all') {
    const words = fold(q).split(' ').filter(w => w && !STOP.has(w));
    const list = KAMPUS.filter(c => inGroup(c, g));
    if (!words.length) return list;
    const whole = words.join('');
    return list.map(c => {
      if (!words.every(w => c._w.includes(' ' + w))) return null;
      return [c, c._s === whole ? 3 : c._s.startsWith(whole) ? 2 : 1];
    }).filter(Boolean).sort((a, b) => b[1] - a[1]).filter((x, _, arr) => arr[0][1] < 3 || x[1] === 3).map(x => x[0]);
  }
  const campusCard = c => `<article class="kcard"><div class="kcard__top"><span class="kcard__tag kcard__tag--${c.g}">${esc(GROUPS()[c.g === 'akn' ? 'poltek' : c.g === 'akad' ? 'dinas' : c.g])}</span>${c.s ? `<b>${esc(c.s)}</b>` : ''}</div>
    <h3>${esc(c.n)}</h3>${c.a ? `<p class="kcard__old">${L('Dulu', 'Formerly')}: ${esc(c.a)}</p>` : ''}<p class="kcard__where">${esc([c.k, c.p].filter(Boolean).join(', ') || L('Beberapa kota', 'Several cities'))}</p><p class="kcard__route">${esc(route(c))}</p>
    <div class="kcard__links">${c.d ? `<a class="btn btn--primary btn--sm" href="${esc(c.d)}" target="_blank" rel="noopener">${L('Pendaftaran', 'Admissions')}</a>` : ''}${c.w ? `<a class="btn btn--secondary btn--sm" href="${esc(c.w)}" target="_blank" rel="noopener">${L('Situs resmi', 'Official site')}</a>` : ''}</div></article>`;
  const CATS = () => ({ all: L(`Semua Linimasa & Kabar (${TL.length})`, `All timeline & news (${TL.length})`), ptn: L('Jadwal Seleksi PTN', 'State university admissions'), bea: L('Peluang Beasiswa', 'Scholarships'), news: L('Kabar & Tips Kampus', 'Campus news & tips') });
  const norm = s => String(s).toLowerCase();

  /* with no search service, the answer comes from the app's own curated fallback
     (server/curatedCollegeKnowledge.ts, bundled as assets/data/college.js), cleaned as the app cleans it */
  const toLink = l => ({ cat: l.category || '', title: l.title, desc: l.description || '', url: l.uri || l.url });
  const clean = txt => String(txt || '').replace(/^[ \t]*#{1,6}[ \t]*/gm, '').replace(/\*\*/g, '').replace(/^[ \t]*-[ \t]+/gm, '• ').trim();
  function curated(q) { const r = window.DHC.getCuratedCollegeInfo(q, 'all'); return { q, links: (r.directLinks || r.sources || []).map(toLink), text: clean(r.text) }; }

  async function runSearch(q) {
    q = q.trim(); if (!q) return;
    searching = true; searched = null; paint();
    const ep = window.DH_CONFIG && window.DH_CONFIG.searchEndpoint;
    let res = null;
    if (ep) {
      try { const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: q, category: 'all', q, lang: DH.lang }) }); if (r.ok) { const j = await r.json(); res = { q, links: (j.directLinks || j.sources || j.links || []).map(toLink), text: clean(j.text) }; } } catch {}
    }
    if (!res) { await new Promise(r => setTimeout(r, 450)); res = curated(q); }
    res.campus = findCampus(q).slice(0, 6);
    if (res.campus.length && res.campus.length < KAMPUS.length) { const bare = u => String(u).replace(/^https?:\/\/(www\.)?/, '').replace(/\/+$/, ''); const seen = new Set(res.campus.flatMap(c => [c.w, c.d].filter(Boolean).map(bare))); res.links = res.links.filter(l => !seen.has(bare(l.url))); }
    else res.campus = [];
    searching = false; searched = res; paint();
    document.getElementById('search-results')?.focus();
  }

  const tlMatch = it => {
    if (filter !== 'all' && it.cat !== filter) return false;
    const s = norm(query.trim()); if (!s) return true;
    const hay = norm([it.title.id, it.title.en, it.sum.id, it.sum.en, it.time.id, it.time.en, it.org.id, it.org.en, it.tip.id, it.tip.en, ...it.points.flatMap(p => [p.id, p.en])].join(' '));
    return s.split(/\s+/).every(w => hay.includes(w));
  };
  const domain = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };

  function paint() {
    const hasResult = !!DH.result();
    const items = TL.filter(tlMatch);
    const titles = { all: L('Linimasa terpadu 2027', 'The combined 2027 timeline'), ptn: L('Jadwal seleksi PTN 2027', '2027 state university admissions'), bea: L('Peluang beasiswa 2027', '2027 scholarships'), news: L('Kabar & tips kampus', 'Campus news & tips') };
    const catName = c => ({ ptn: L('Jadwal Seleksi PTN', 'State University Intake'), bea: L('Peluang Beasiswa', 'Scholarship Opportunity'), news: L('Kabar & Kebijakan Kampus', 'Campus News & Policy') }[c]);
    const active = document.activeElement && document.activeElement.id;
    root.innerHTML = `
      <div class="cbar"><div><p class="slate"><span class="slate__n">01</span><span>${L('Cari rute', 'Find your route')}</span></p><h2 class="cbar__h">${L('Cari agenda, beasiswa, atau tautan resmi', 'Search the timeline, scholarships or official links')}</h2></div>
        ${hasResult ? `<a class="btn btn--secondary" href="hasil.html">← ${L('Kembali ke Hasil Asesmen Saya', 'Back to my assessment results')}</a>` : ''}</div>
      <div class="controls">
        <form class="search" role="search" data-search>
          <div class="search__box"><label class="sr-only" for="cq">${L('Cari linimasa atau tautan resmi', 'Search the timeline or official links')}</label><input id="cq" value="${esc(query)}" autocomplete="off" placeholder="${L('Contoh: KIP Kuliah, jadwal UI, biaya UKT ITB', 'For example: KIP Kuliah, UI dates, ITB tuition')}">
          ${query ? `<button type="button" class="search__clear" data-clear aria-label="${L('Hapus kata kunci', 'Clear the search')}">✕</button>` : ''}</div>
          <button class="btn btn--primary" type="submit" ${searching ? 'disabled' : ''}>${searching ? `<span class="spin" aria-hidden="true"></span>${L('Mencari...', 'Searching...')}` : L('Cari', 'Search')}</button>
        </form>
        <div class="filters" role="group" aria-label="${L('Kategori', 'Category')}">${Object.entries(CATS()).map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${esc(v)}</button>`).join('')}</div>
        <div class="quick"><span>${L('Pencarian cepat:', 'Quick search:')}</span>${['KIP Kuliah', 'SNBP', 'UTBK-SNBT', L('Biaya UKT', 'UKT tuition')].map(q => `<button type="button" data-quick="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      </div>
      ${searching ? `<div class="results"><p class="state state--load"><span class="spin" aria-hidden="true"></span>${L('Mencari tautan resmi...', 'Looking for official links...')}</p></div>` : ''}
      ${searched ? `<section class="results" id="search-results" tabindex="-1" aria-labelledby="res-h"><div class="results__head"><h2 id="res-h">${L(`Tautan Resmi Terkait: '${esc(searched.q)}'`, `Related official links: '${esc(searched.q)}'`)}</h2><button class="btn btn--secondary btn--sm" type="button" data-close-res>✕ ${L('Tutup Hasil', 'Close results')}</button></div>
        ${searched.campus.length ? `<h3 class="results__sub">${L('Kampus yang cocok', 'Matching campuses')}</h3><div class="kcards">${searched.campus.map(campusCard).join('')}</div>${searched.links.length ? `<h3 class="results__sub">${L('Tautan resmi lainnya', 'Other official links')}</h3>` : ''}` : ''}
        ${searched.links.length ? `<div class="linkcards">${searched.links.map((l, i) => `<article class="linkcard"><div class="meta"><span>${esc(l.cat)}</span><span class="dom">${esc(domain(l.url))}</span></div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p>
          <div class="btn-row"><a class="btn btn--secondary btn--sm" href="${esc(l.url)}" target="_blank" rel="noopener">${L('Buka Halaman Langsung', 'Open the page')}</a><button class="btn btn--secondary btn--sm" type="button" data-copy="${i}">${copied === i ? L('Tersalin', 'Copied') : L('Salin', 'Copy')}</button></div></article>`).join('')}</div>`
        : searched.campus.length ? '' : `<div class="answer">${esc(searched.text)}</div>`}</section>` : ''}
      ${seaSection(items, titles[filter], catName)}
      <section class="results results--dir" aria-labelledby="dir-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">03</span><span>${L('Pelabuhan resmi', 'Official harbours')}</span></p><h2 id="dir-h">${L('Direktori Cepat Portal Resmi Kampus & Seleksi', 'Quick directory of official campus and admission portals')}</h2><p class="muted" style="margin:6px 0 0">${L('Langsung ke situs penerimaan resmi, tanpa perantara.', 'Straight to the official admission sites, no middlemen.')}</p></div></div>
        <div class="portals">${PORTALS.map(p => `<a class="portal" href="${esc(p.url)}" target="_blank" rel="noopener"><b>${esc(p.ab)}</b><span>${esc(p.name)}</span><small>${esc(t(p.desc))}</small></a>`).join('')}</div>
      </section>
      ${KAMPUS.length ? dirSection() : ''}`;
    wire();
    if (active === 'cq' || active === 'dq') { const i = document.getElementById(active); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  }

  /* ---------- 02: the 12-month calendar ----------
     Jan–Dec 2027 as twelve month tiles. Each tile has a day grid, where the days of the official SNPMB dates
     carry a coloured mark, and under it the items running that month (opens, deadline, single day or ongoing).
     est: true marks a date estimated from the 2026 pattern: it gets no days in the grid, only its chip.
     A chip or a "See details" link opens the full item in a dialog. */
  const DAY = 864e5;
  const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const MONTHS = Array.from({ length: 12 }, (_, i) => new Date(2027, i, 1));
  const loc = () => DH.lang === 'en' ? 'en-GB' : 'id-ID';
  const dm = d => d.toLocaleDateString(loc(), { day: 'numeric', month: 'short' }).replace('.', '');
  function status(it) {
    const n = today(), s = day(it.s), e = day(it.e), one = it.s === it.e;
    if (n < s) { const k = Math.round((s - n) / DAY); return { k: 'soon', n: k, at: s, txt: one ? L(`${k} hari lagi`, `In ${k} ${k === 1 ? 'day' : 'days'}`) : L(`Dibuka dalam ${k} hari`, `Opens in ${k} ${k === 1 ? 'day' : 'days'}`) }; }
    if (n <= e) { const k = Math.round((e - n) / DAY); return { k: 'open', n: k, at: e, txt: one ? L('Hari ini', 'Today') : k === 0 ? L('Ditutup hari ini', 'Closes today') : L(`Ditutup dalam ${k} hari`, `Closes in ${k} ${k === 1 ? 'day' : 'days'}`) }; }
    return { k: 'past', txt: L('Sudah lewat', 'Over') };
  }
  const estTag = it => it.est ? `<span class="est" title="${L('Tanggal resmi 2027 belum diumumkan; perkiraan dari pola 2026', 'The official 2027 date is not out yet; estimated from the 2026 pattern')}">${L('perkiraan', 'estimate')}</span>` : '';
  let dlgFrom = null;
  const catOf = c => ({ ptn: L('Jadwal Seleksi PTN', 'State University Intake'), bea: L('Peluang Beasiswa', 'Scholarship Opportunity'), news: L('Kabar & Kebijakan Kampus', 'Campus News & Policy') }[c]);

  function detail(it, catName) {
    const idx = TL.indexOf(it);
    return `<article class="tl__card cal__card">
          <div class="tl__meta"><span class="when">${esc(t(it.time))}</span>${it.est ? `<span class="est">${L('perkiraan', 'estimate')}</span>` : ''}<span>${esc(status(it).txt)}</span><span>${esc(catName(it.cat))}${it.national ? ' · ' + L('jalur nasional', 'national track') : ''}</span><span>${esc(t(it.org))}</span></div>
          <h3 id="cal-dlg-h">${esc(t(it.title))}</h3><p>${esc(t(it.sum))}</p>
          ${it.est ? `<p class="cal__estnote">${L('Tanggal resmi 2027 belum diumumkan. Rentang ini perkiraan dari pola 2026, jadi cek situs resminya sebelum mendaftar.', 'The official 2027 dates are not out yet. This range is estimated from the 2026 pattern, so check the official site before you apply.')}</p>` : ''}
          <div class="tl__cols"><div><h4>${L('Hal Penting yang Perlu Diketahui', 'Important things to know')}</h4><ul>${it.points.map(p => `<li>${esc(t(p))}</li>`).join('')}</ul></div>
          <div><h4>${L('Tips', 'Tips')}</h4><p class="tipbox">${esc(t(it.tip))}</p>
          <div class="btn-row cal__acts"><a class="btn btn--primary btn--sm" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(t(it.btn))}</a>${status(it).k !== 'past' ? `<button type="button" class="btn btn--secondary btn--sm" data-ics="${idx}">${L('Simpan ke kalender', 'Add to calendar')}</button>` : ''}</div></div></div></article>`;
  }

  function monthTile(m, items) {
    const y = m.getFullYear(), mo = m.getMonth(), m0 = m, m1 = new Date(y, mo + 1, 0), n = today();
    const here = items.filter(it => day(it.s) <= m1 && day(it.e) >= m0);
    const role = it => { const s = day(it.s), e = day(it.e), inS = s >= m0, inE = e <= m1;
      if (it.s === it.e) return [0, dm(s)];
      if (inS && inE) return [0, it.est ? L('perkiraan', 'estimate') : `${s.getDate()}–${dm(e)}`];
      if (inS) return [1, it.est ? L('mulai (perkiraan)', 'starts (estimate)') : L(`mulai ${dm(s)}`, `opens ${dm(s)}`)];
      if (inE) return [2, it.est ? L('berakhir (perkiraan)', 'ends (estimate)') : L(`batas ${dm(e)}`, `until ${dm(e)}`)];
      return [3, L('berlangsung', 'ongoing')]; };
    const chips = here.map(it => [it, role(it)]).sort((a, b) => a[1][0] - b[1][0] || a[0].s.localeCompare(b[0].s));
    const lead = (new Date(y, mo, 1).getDay() + 6) % 7, days = m1.getDate();
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push('<i></i>');
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, mo, d), on = items.filter(it => !it.est && day(it.s) <= dt && day(it.e) >= dt);
      const key = on.filter(it => +day(it.s) === +dt || +day(it.e) === +dt);
      const c = key.length ? 'on on--' + key[0].cat : on.length ? 'rg rg--' + on[0].cat : '';
      const tip = key.map(it => (it.s === it.e ? '' : +day(it.s) === +dt ? L('Dibuka: ', 'Opens: ') : L('Batas akhir: ', 'Deadline: ')) + t(it.sh || it.title));
      cells.push(`<i class="${[c, dt < n ? 'is-past' : '', +dt === +n ? 'is-today' : ''].filter(Boolean).join(' ')}"${tip.length ? ` title="${esc(tip.join(', '))}"` : ''}>${d}</i>`);
    }
    const past = m1 < n, now = n >= m0 && n <= m1;
    return `<section class="cal__m${past ? ' is-past' : ''}${now ? ' is-now' : ''}" aria-label="${esc(m.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }))}">
        <h3 class="cal__mh">${esc(m.toLocaleDateString(loc(), { month: 'long' }))}${chips.length ? `<small>${L(`${chips.length} agenda`, `${chips.length} ${chips.length === 1 ? 'item' : 'items'}`)}</small>` : ''}</h3>
        <div class="cal__dow" aria-hidden="true">${(DH.lang === 'en' ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['S', 'S', 'R', 'K', 'J', 'S', 'M']).map(x => `<b>${x}</b>`).join('')}</div>
        <div class="cal__days" aria-hidden="true">${cells.join('')}</div>
        ${chips.length ? `<ul class="cal__chips">${chips.map(([it, [r, lbl]]) => `<li><button type="button" class="cchip cchip--${it.cat}${r === 3 ? ' is-cont' : ''}${it.est ? ' is-est' : ''}${status(it).k === 'past' ? ' is-past' : ''}" data-pick="${TL.indexOf(it)}" aria-haspopup="dialog"><b>${esc(t(it.sh || it.title))}</b><span>${esc(lbl)}</span></button></li>`).join('')}</ul>` : `<p class="cal__none">${L('Belum ada agenda', 'Nothing scheduled yet')}</p>`}
      </section>`;
  }

  function seaSection(items, title, catName) {
    const idx = it => TL.indexOf(it);
    const next = items.filter(it => status(it).k !== 'past').sort((a, b) => status(a).at - status(b).at).slice(0, 3);
    const upcoming = items.filter(it => status(it).k !== 'past').length;
    return `<section class="results results--tl" aria-labelledby="tl-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">02</span><span>${L('Jadwal pelayaran', 'Sailing schedule')}</span></p><h2 id="tl-h">${esc(title)}</h2></div><span class="t-small muted" role="status">${L(`Menampilkan ${items.length} agenda`, `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`)}</span></div>
        ${!items.length ? `<div class="empty"><h3>${L('Tidak ada agenda yang cocok', 'No matching items')}</h3><p class="muted">${L('Coba kata kunci lain, misalnya SNBP, KIP, UTBK, atau nama beasiswa.', 'Try another keyword, such as SNBP, KIP, UTBK, or a scholarship name.')}</p><button class="btn btn--secondary" type="button" data-reset>${L('Reset Pencarian', 'Reset the search')}</button></div>` : `
        ${next.length ? `<div class="deps"><div class="deps__head"><h3>${L('Papan keberangkatan', 'Departures board')}</h3><button type="button" class="btn btn--secondary btn--sm" data-ics="all">${L(`Simpan ${upcoming} agenda ke kalender`, `Add ${upcoming} items to your calendar`)}</button></div>
          <ol class="deps__list">${next.map(it => { const st = status(it); return `<li class="dep dep--${it.cat}"><p class="dep__st dep__st--${st.k}">${esc(st.txt)}</p><h4>${esc(t(it.sh || it.title))}</h4><p class="dep__when">${esc(t(it.time))} ${estTag(it)}</p>
            <div class="dep__acts"><button type="button" class="link" data-pick="${idx(it)}" aria-haspopup="dialog">${L('Lihat detail', 'See details')}</button><button type="button" class="link" data-ics="${idx(it)}">${L('Ke kalender', 'To calendar')}</button></div></li>`; }).join('')}</ol></div>` : ''}
        <div class="cal__top"><h3 class="cal__year">${L('Kalender 2027', 'Calendar 2027')}</h3>
          <div class="cal__key" aria-hidden="true"><span><i class="k k--ptn"></i>${L('Seleksi PTN', 'State university intake')}</span><span><i class="k k--bea"></i>${L('Beasiswa', 'Scholarships')}</span><span><i class="k k--news"></i>${L('Kabar kampus', 'Campus news')}</span><span><i class="k k--est"></i>${L('Perkiraan', 'Estimate')}</span><span><i class="k k--now"></i>${L('Hari ini', 'Today')}</span></div></div>
        <p class="cal__hint t-small muted">${items.some(it => day(it.s) < MONTHS[0] && status(it).k !== 'past') ? L('Agenda yang mulai Desember 2026 ada di papan keberangkatan dan di kotak Januari. ', 'Items that start in December 2026 are on the departures board and in the January box. ') : ''}${L('Tanggal berwarna penuh adalah hari buka, batas akhir atau pengumuman resmi SNPMB; warna tipis berarti masa pendaftaran masih berjalan. Ketuk nama agenda untuk melihat detailnya.', 'Solid days are official SNPMB openings, deadlines or announcements; a light tint means the window is still open. Tap an item to see its details.')}</p>
        <div class="cal">${MONTHS.map(m => monthTile(m, items)).join('')}</div>
        <p class="kdir__note t-small muted">${L('Tanggal SNPMB 2027 dari snpmb.id/jadwal-penting, dicek 20 Desember 2026. Kegiatan SNPMB pada hari yang ditentukan dimulai dan berakhir pukul 15.00 WIB. Jadwal beasiswa, KIP Kuliah dan seleksi mandiri 2027 belum diumumkan, jadi masih perkiraan.', 'SNPMB 2027 dates from snpmb.id/jadwal-penting, checked on 20 December 2026. SNPMB events on a set day open and close at 15.00 WIB. Scholarship, KIP Kuliah and independent-intake dates for 2027 are not out yet, so they are estimates.')}</p>`}
      </section>`;
  }

  /* the detail dialog lives outside the painted root, so a repaint never closes it */
  function openDetail(it, from, catName) {
    let dlg = document.getElementById('cal-dlg');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'cal-dlg'; dlg.className = 'cal-dlg'; dlg.setAttribute('aria-labelledby', 'cal-dlg-h');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', () => { if (dlgFrom && document.contains(dlgFrom)) dlgFrom.focus(); });
    }
    dlgFrom = from;
    dlg.innerHTML = `<form method="dialog" class="cal-dlg__bar"><button class="cal-dlg__x" aria-label="${L('Tutup', 'Close')}">✕</button></form>${detail(it, catName)}`;
    dlg.querySelector('[data-ics]')?.addEventListener('click', () => saveIcs([it], 'dermaga-harapan-' + slug(t(it.sh || it.title))));
    if (!dlg.open) dlg.showModal();
    dlg.querySelector('.cal-dlg__x').focus();
  }

  /* .ics: a range gives an "opens" and a "deadline" event (with a reminder two days before); a single day gives one event */
  function icsFor(list) {
    const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const x = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const fold = l => { const o = []; let cur = '', n = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (n + b > 73) { o.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } o.push(cur); return o.join('\r\n'); };
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ev = (it, d, name, tag, alarm) => ['BEGIN:VEVENT', `UID:dh-${it.s}-${TL.indexOf(it)}-${tag}@dermaga-harapan.github.io`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${f(d)}`, `DTEND;VALUE=DATE:${f(new Date(d.getTime() + DAY * 1.5))}`,
      `SUMMARY:${x((it.est ? L('(Perkiraan) ', '(Estimate) ') : '') + name)}`, `DESCRIPTION:${x(t(it.sum) + '\n' + t(it.time) + '\n' + it.url)}`, `URL:${it.url}`,
      ...(alarm ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${x(name)}`, 'TRIGGER:-P2D', 'END:VALARM'] : []), 'END:VEVENT'];
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dermaga Harapan//Linimasa 2027//ID', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${x(L('Linimasa Kampus 2027', 'Campus timeline 2027'))}`];
    list.forEach(it => {
      const name = t(it.title);
      if (it.s === it.e) lines.push(...ev(it, day(it.s), name, 'd', true));
      else { if (status(it).k === 'soon') lines.push(...ev(it, day(it.s), L('Dibuka: ', 'Opens: ') + name, 'a', false)); lines.push(...ev(it, day(it.e), L('Batas akhir: ', 'Deadline: ') + name, 'b', true)); }
    });
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }
  function saveIcs(list, name) {
    const url = URL.createObjectURL(new Blob([icsFor(list)], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = name + '.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    DH.toast && DH.toast(L('File kalender diunduh. Buka file itu untuk menambahkannya ke kalendermu.', 'Calendar file downloaded. Open it to add it to your calendar.'));
  }
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

  function dirSection() {
    const all = findCampus(dq, dg), shown = all.slice(0, dn);
    return `<section class="results results--kampus" id="direktori" aria-labelledby="kd-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">04</span><span>${L('Semua dermaga', 'Every harbour')}</span></p><h2 id="kd-h">${L(`Direktori ${KAMPUS.length} Kampus di Indonesia`, `Directory of ${KAMPUS.length} campuses in Indonesia`)}</h2><p class="muted" style="margin:6px 0 0">${L('Kampus negeri, politeknik, kampus Islam negeri, kampus swasta besar, sampai sekolah kedinasan. Cari nama, singkatan, kota atau provinsi.', 'State and private universities, polytechnics, Islamic universities and civil-service schools. Search by name, abbreviation, city or province.')}</p></div></div>
        <div class="kdir__controls"><div class="search__box"><label class="sr-only" for="dq">${L('Cari kampus', 'Search campuses')}</label><input id="dq" value="${esc(dq)}" autocomplete="off" placeholder="${L('Contoh: Unhas, politeknik Bandung, Makassar, Papua', 'For example: Unhas, polytechnic Bandung, Makassar, Papua')}">${dq ? `<button type="button" class="search__clear" data-dclear aria-label="${L('Hapus kata kunci', 'Clear the search')}">✕</button>` : ''}</div>
        <div class="filters" role="group" aria-label="${L('Jenis kampus', 'Campus type')}">${Object.entries(GROUPS()).map(([k, v]) => `<button type="button" data-dgroup="${k}" aria-pressed="${dg === k}">${esc(v)}</button>`).join('')}</div></div>
        <p class="t-small muted" role="status" style="margin:14px 0">${L(`${all.length} kampus ditemukan`, `${all.length} ${all.length === 1 ? 'campus' : 'campuses'} found`)}</p>
        ${shown.length ? `<div class="kcards">${shown.map(campusCard).join('')}</div>${all.length > shown.length ? `<p style="margin:18px 0 0;text-align:center"><button class="btn btn--secondary" type="button" data-dmore>${L(`Tampilkan lebih banyak (${all.length - shown.length} lagi)`, `Show more (${all.length - shown.length} left)`)}</button></p>` : ''}`
        : `<div class="empty"><h3>${L('Kampus belum ada di direktori', 'No campus found')}</h3><p class="muted">${L('Coba singkatan atau nama kotanya. Kalau kampusmu belum ada, cek datanya di PDDikti.', 'Try its abbreviation or city. If your campus is missing, look it up on PDDikti.')}</p><a class="btn btn--secondary" href="https://pddikti.kemdiktisaintek.go.id/" target="_blank" rel="noopener">${L('Buka PDDikti', 'Open PDDikti')}</a></div>`}
        <p class="kdir__note t-small muted">${L('Alamat situs dicek ulang pada 18 Desember 2026. Status akreditasi kampus dan program studi selalu cek di PDDikti atau BAN-PT, karena bisa berubah.', 'Addresses re-checked on 18 December 2026. Always check accreditation on PDDikti or BAN-PT, as it can change.')}</p>
      </section>`;
  }

  function wire() {
    const dinp = document.getElementById('dq');
    if (dinp) dinp.oninput = () => { dq = dinp.value; dn = 24; paint(); };
    root.querySelector('[data-dclear]')?.addEventListener('click', () => { dq = ''; dn = 24; paint(); document.getElementById('dq').focus(); });
    root.querySelectorAll('[data-dgroup]').forEach(b => b.onclick = () => { dg = b.dataset.dgroup; dn = 24; paint(); });
    root.querySelector('[data-dmore]')?.addEventListener('click', () => { dn += 48; paint(); });
    const inp = document.getElementById('cq');
    inp.oninput = () => { query = inp.value; paint(); };
    root.querySelector('[data-search]').onsubmit = e => { e.preventDefault(); runSearch(query); };
    root.querySelector('[data-clear]')?.addEventListener('click', () => { query = ''; searched = null; paint(); document.getElementById('cq').focus(); });
    root.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; paint(); });
    root.querySelectorAll('[data-quick]').forEach(b => b.onclick = () => { query = b.dataset.quick; runSearch(query); });
    root.querySelector('[data-close-res]')?.addEventListener('click', () => { searched = null; paint(); });
    root.querySelector('[data-reset]')?.addEventListener('click', () => { query = ''; filter = 'all'; searched = null; paint(); });
    root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => openDetail(TL[+b.dataset.pick], b, catOf));
    root.querySelectorAll('[data-ics]').forEach(b => b.onclick = () => {
      if (b.dataset.ics === 'all') return saveIcs(TL.filter(tlMatch).filter(it => status(it).k !== 'past'), 'dermaga-harapan-linimasa-2027');
      const it = TL[+b.dataset.ics]; saveIcs([it], 'dermaga-harapan-' + slug(t(it.sh || it.title)));
    });
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => { const i = +b.dataset.copy; try { await navigator.clipboard.writeText(searched.links[i].url); } catch {} copied = i; paint(); setTimeout(() => { copied = null; paint(); }, 2000); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    paint();
    const q = new URL(location.href).searchParams.get('q'); if (q) { query = q; runSearch(q); }
  });
  document.addEventListener('dh:lang', paint);
})();
