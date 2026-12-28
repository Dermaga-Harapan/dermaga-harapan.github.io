/* Dermaga Harapan: Info Kampus. The 2027 timeline as a season map (one bar per item, a today line, a detail panel),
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
  /* the first screenful of campuses: fewer on a phone, where each card takes a full row */
  const STEP = matchMedia('(max-width: 639px)').matches ? 8 : 24;
  let dq = '', dg = 'all', dn = STEP;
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
  const CATS = () => ({ all: L(`Semua Jadwal & Kabar (${TL.length})`, `All timeline & news (${TL.length})`), ptn: L('Jadwal Seleksi PTN', 'State university admissions'), bea: L('Peluang Beasiswa', 'Scholarships'), news: L('Kabar & Tips Kampus', 'Campus news & tips') });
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
    const titles = { all: L('Semua jadwal 2027', 'The combined 2027 timeline'), ptn: L('Jadwal seleksi PTN 2027', '2027 state university admissions'), bea: L('Peluang beasiswa 2027', '2027 scholarships'), news: L('Kabar & tips kampus', 'Campus news & tips') };
    const catName = c => ({ ptn: L('Jadwal Seleksi PTN', 'State University Intake'), bea: L('Peluang Beasiswa', 'Scholarship Opportunity'), news: L('Kabar & Kebijakan Kampus', 'Campus News & Policy') }[c]);
    const active = document.activeElement && document.activeElement.id;
    /* the page is drawn again on every choice, so a keyboard user keeps their place on the button they pressed */
    const held = root.contains(document.activeElement) && ['filter', 'dgroup'].find(k => k in document.activeElement.dataset), heldV = held && document.activeElement.dataset[held];
    root.innerHTML = `
      <div class="cbar" id="cari"><div><p class="slate"><span class="slate__n">01</span><span>${L('Cari rute', 'Find your route')}</span></p><h2 class="cbar__h">${L('Cari agenda, beasiswa, atau tautan resmi', 'Search the timeline, scholarships or official links')}</h2></div>
        ${hasResult ? `<a class="btn btn--secondary" href="hasil.html">← ${L('Kembali ke hasil asesmenmu', 'Back to my assessment results')}</a>` : ''}</div>
      <div class="controls">
        <form class="search" role="search" data-search>
          <div class="search__box"><label class="sr-only" for="cq">${L('Cari jadwal atau tautan resmi', 'Search the timeline or official links')}</label><input id="cq" value="${esc(query)}" autocomplete="off" placeholder="${L('Contoh: KIP Kuliah, jadwal UI, biaya UKT ITB', 'For example: KIP Kuliah, UI dates, ITB tuition')}">
          ${query ? `<button type="button" class="search__clear" data-clear aria-label="${L('Hapus kata kunci', 'Clear the search')}">✕</button>` : ''}</div>
          <button class="btn btn--primary" type="submit" ${searching ? 'disabled' : ''}>${searching ? `<span class="spin" aria-hidden="true"></span>${L('Mencari...', 'Searching...')}` : L('Cari', 'Search')}</button>
        </form>
        <div class="filters" role="group" aria-label="${L('Kategori', 'Category')}">${Object.entries(CATS()).map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="${filter === k}">${esc(v)}</button>`).join('')}</div>
        <div class="quick"><span>${L('Pencarian cepat:', 'Quick search:')}</span>${['KIP Kuliah', 'SNBP', 'UTBK-SNBT', L('Biaya UKT', 'UKT tuition')].map(q => `<button type="button" data-quick="${esc(q)}">${esc(q)}</button>`).join('')}</div>
      </div>
      ${searching ? `<div class="results"><p class="state state--load">${window.DHMuat ? DHMuat.art(true) : ""}${L('Mencari tautan resmi...', 'Looking for official links...')}</p></div>` : ''}
      ${searched ? `<section class="results" id="search-results" tabindex="-1" aria-labelledby="res-h"><div class="results__head"><h2 id="res-h">${L(`Tautan resmi untuk “${esc(searched.q)}”`, `Related official links: '${esc(searched.q)}'`)}</h2><button class="btn btn--secondary btn--sm" type="button" data-close-res>✕ ${L('Tutup hasil pencarian', 'Close results')}</button></div>
        ${searched.campus.length ? `<h3 class="results__sub">${L('Kampus yang cocok', 'Matching campuses')}</h3><div class="kcards">${searched.campus.map(campusCard).join('')}</div>${searched.links.length ? `<h3 class="results__sub">${L('Tautan resmi lainnya', 'Other official links')}</h3>` : ''}` : ''}
        ${searched.links.length ? `<div class="linkcards">${searched.links.map((l, i) => `<article class="linkcard"><div class="meta"><span>${esc(l.cat)}</span><span class="dom">${esc(domain(l.url))}</span></div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p>
          <div class="btn-row"><a class="btn btn--secondary btn--sm" href="${esc(l.url)}" target="_blank" rel="noopener">${L('Buka halaman resminya', 'Open the page')}</a><button class="btn btn--secondary btn--sm" type="button" data-copy="${i}">${copied === i ? L('Tersalin', 'Copied') : L('Salin', 'Copy')}</button></div></article>`).join('')}</div>`
        : searched.campus.length ? '' : `<div class="answer">${esc(searched.text)}</div>`}</section>` : ''}
      ${seaSection(items, titles[filter], catName)}
      <section class="results results--dir" id="situs" aria-labelledby="dir-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">03</span><span>${L('Pelabuhan resmi', 'Official harbours')}</span></p><h2 id="dir-h">${L('Pintasan ke Situs Resmi Kampus dan Seleksi', 'Quick directory of official campus and admission portals')}</h2><p class="muted" style="margin:6px 0 0">${L('Langsung ke situs penerimaan resmi, tanpa perantara.', 'Straight to the official admission sites, no middlemen.')}</p></div></div>
        <div class="portals">${PORTALS.map(p => `<a class="portal" href="${esc(p.url)}" target="_blank" rel="noopener"><b>${esc(p.ab)}</b><span>${esc(p.name)}</span><small>${esc(t(p.desc))}</small></a>`).join('')}</div>
      </section>
      ${KAMPUS.length ? dirSection() : ''}`;
    wire();
    if (focusPick) {
      const fp = focusPick; focusPick = null;
      const vis = el => el && el.offsetParent !== null;
      if (fp === 'jump') { const d = [...root.querySelectorAll('.sea__card')].find(vis); if (d) { d.setAttribute('tabindex', '-1'); d.focus({ preventScroll: true }); d.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
      else { const b = root.querySelector(fp[0] === 'm' ? `.seam [data-pick="${fp.slice(1)}"]` : `.sea [data-pick="${fp.slice(1)}"]`); if (b) { b.focus({ preventScroll: true }); const d = fp[0] === 'm' ? b.closest('.seam__m') : root.querySelector('#tl-detail'); const r = d && d.getBoundingClientRect(); if (r && (r.bottom > innerHeight || r.top < 0)) d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
    }
    if (held) root.querySelector(`[data-${held}="${heldV}"]`)?.focus({ preventScroll: true });
    if (active === 'cq' || active === 'dq') { const i = document.getElementById(active); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  }

  /* ---------- 02: the season map ----------
     Every item is a bar from its start (s) to its end (e) across Dec 2026 – Dec 2027, in three lanes.
     est: true marks a date estimated from the 2026 pattern (striped bar). Phones get a month list instead. */
  const DAY = 864e5;
  const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const MAP0 = new Date(2026, 11, 1), MAP1 = new Date(2028, 0, 1);
  const MONTHS = Array.from({ length: 13 }, (_, i) => new Date(2026, 11 + i, 1));
  const pct = d => Math.max(0, Math.min(100, (d - MAP0) / (MAP1 - MAP0) * 100));
  const monthName = (d, long) => d.toLocaleDateString(DH.lang === 'en' ? 'en-GB' : 'id-ID', long ? { month: 'long', year: 'numeric' } : { month: 'short' }).replace('.', '');
  const LANES = () => [['ptn', L('Seleksi PTN', 'State university intake')], ['bea', L('Beasiswa', 'Scholarships')], ['news', L('Kabar kampus', 'Campus news')]];
  function status(it) {
    const n = today(), s = day(it.s), e = day(it.e), one = it.s === it.e;
    if (n < s) { const k = Math.round((s - n) / DAY); return { k: 'soon', n: k, at: s, txt: one ? L(`${k} hari lagi`, `In ${k} ${k === 1 ? 'day' : 'days'}`) : L(`Dibuka dalam ${k} hari`, `Opens in ${k} ${k === 1 ? 'day' : 'days'}`) }; }
    if (n <= e) { const k = Math.round((e - n) / DAY); return { k: 'open', n: k, at: e, txt: one ? L('Hari ini', 'Today') : k === 0 ? L('Ditutup hari ini', 'Closes today') : L(`Ditutup dalam ${k} hari`, `Closes in ${k} ${k === 1 ? 'day' : 'days'}`) }; }
    return { k: 'past', txt: L('Sudah lewat', 'Over') };
  }
  const estTag = it => it.est ? `<span class="est" title="${L('Tanggal resmi 2027 belum diumumkan; perkiraan dari pola 2026', 'The official 2027 date is not out yet; estimated from the 2026 pattern')}">${L('perkiraan', 'estimate')}</span>` : '';
  let sel = null, focusPick = null;

  function seaSection(items, title, catName) {
    if (sel === null && matchMedia('(max-width: 767px)').matches) sel = false;
    if (sel !== false && !items.includes(sel)) sel = items.find(it => status(it).k !== 'past') || items[0] || null;
    const idx = it => TL.indexOf(it);
    const next = items.filter(it => status(it).k !== 'past').sort((a, b) => status(a).at - status(b).at).slice(0, 3);
    const n = today(), nowP = pct(n), nowLbl = n.toLocaleDateString(DH.lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    const bar = it => { const st = status(it), s = day(it.s), e = new Date(day(it.e).getTime() + DAY), one = it.s === it.e;
      return `<button type="button" class="sea__bar sea__bar--${it.cat}${it.est ? ' is-est' : ''}${st.k === 'past' ? ' is-past' : ''}${one ? ' is-one' : ''}" style="left:${pct(s).toFixed(2)}%;width:${(pct(e) - pct(s)).toFixed(2)}%" data-pick="${idx(it)}" aria-pressed="${it === sel}" aria-label="${esc(t(it.title))}, ${esc(t(it.time))}${it.est ? ', ' + L('perkiraan', 'estimate') : ''}"></button>`; };
    const detail = it => !it ? '' : `<article class="tl__card sea__card">
          <div class="tl__meta"><span class="when">${esc(t(it.time))}</span>${it.est ? `<span class="est">${L('perkiraan', 'estimate')}</span>` : ''}<span>${esc(status(it).txt)}</span><span>${esc(catName(it.cat))}${it.national ? ' · ' + L('jalur nasional', 'national track') : ''}</span><span>${esc(t(it.org))}</span></div>
          <h3>${esc(t(it.title))}</h3><p>${esc(t(it.sum))}</p>
          ${it.est ? `<p class="sea__estnote">${L('Tanggal resmi 2027 belum diumumkan. Rentang ini perkiraan dari pola 2026, jadi cek situs resminya sebelum mendaftar.', 'The official 2027 dates are not out yet. This range is estimated from the 2026 pattern, so check the official site before you apply.')}</p>` : ''}
          <div class="tl__cols"><div><h4>${L('Yang perlu kamu tahu', 'Important things to know')}</h4><ul>${it.points.map(p => `<li>${esc(t(p))}</li>`).join('')}</ul></div>
          <div><h4>${L('Tips', 'Tips')}</h4><p class="tipbox">${esc(t(it.tip))}</p>
          <div class="btn-row sea__acts"><a class="btn btn--primary btn--sm" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(t(it.btn))}</a>${status(it).k !== 'past' ? `<button type="button" class="btn btn--secondary btn--sm" data-ics="${idx(it)}">${L('Simpan ke kalender', 'Add to calendar')}</button>` : ''}</div></div></div></article>`;
    /* phones: a month list, each item once under the month it starts, the detail opening under its month */
    const byMonth = MONTHS.map(m => [m, items.filter(it => { const s = day(it.s); return s.getFullYear() === m.getFullYear() && s.getMonth() === m.getMonth(); })]).filter(([, l]) => l.length);
    let nowDone = false;
    const mobile = byMonth.map(([m, l]) => {
      let pre = '';
      if (!nowDone && day(l[0].s) > n) { nowDone = true; pre = `<p class="seam__now"><span>${L('Hari ini', 'Today')} · ${esc(nowLbl)}</span></p>`; }
      return `${pre}<div class="seam__m"><h3 class="seam__mh">${esc(monthName(m, true))}</h3><div class="seam__items">${l.map(it => `<button type="button" class="seam__it seam__it--${it.cat}${status(it).k === 'past' ? ' is-past' : ''}" data-pick="${idx(it)}" aria-expanded="${it === sel}"><b>${esc(t(it.sh || it.title))}</b><span>${esc(t(it.time))}${it.est ? ' · ' + L('perkiraan', 'estimate') : ''}</span></button>`).join('')}</div>
        ${l.includes(sel) ? detail(sel) : ''}</div>`;
    }).join('');
    return `<section class="results results--tl" id="jadwal" aria-labelledby="tl-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">02</span><span>${L('Jadwal pelayaran', 'Sailing schedule')}</span></p><h2 id="tl-h">${esc(title)}</h2></div><span class="t-small muted" role="status">${L(`Menampilkan ${items.length} agenda`, `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`)}</span></div>
        ${!items.length ? `<div class="empty"><h3>${L('Tidak ada agenda yang cocok', 'No matching items')}</h3><p class="muted">${L('Coba kata kunci lain, misalnya SNBP, KIP, UTBK, atau nama beasiswa.', 'Try another keyword, such as SNBP, KIP, UTBK, or a scholarship name.')}</p><button class="btn btn--secondary" type="button" data-reset>${L('Hapus pencarian', 'Reset the search')}</button></div>` : `
        ${next.length ? `<div class="deps"><div class="deps__head"><h3>${L('Papan keberangkatan', 'Departures board')}</h3><button type="button" class="btn btn--secondary btn--sm" data-ics="all">${L(`Simpan ${items.filter(it => status(it).k !== 'past').length} agenda ke kalender`, `Add ${items.filter(it => status(it).k !== 'past').length} items to your calendar`)}</button></div>
          <ol class="deps__list">${next.map(it => { const st = status(it); return `<li class="dep dep--${it.cat}"><p class="dep__st dep__st--${st.k}">${esc(st.txt)}</p><h4>${esc(t(it.sh || it.title))}</h4><p class="dep__when">${esc(t(it.time))} ${estTag(it)}</p>
            <div class="dep__acts"><button type="button" class="link" data-pick="${idx(it)}" data-jump>${L('Lihat detail', 'See details')}</button><button type="button" class="link" data-ics="${idx(it)}">${L('Ke kalender', 'To calendar')}</button></div></li>`; }).join('')}</ol></div>` : ''}
        <div class="sea" role="group" aria-label="${L('Kalender 2027: ketuk satu batang untuk melihat rinciannya', 'Season map 2027: pick a bar to see the details')}">
          <div class="sea__months" aria-hidden="true">${MONTHS.map(m => `<span${m.getMonth() === 0 ? ' class="is-y"' : ''}>${esc(monthName(m))}${m.getMonth() === 0 || m.getMonth() === 11 && m.getFullYear() === 2026 ? `<small>${m.getFullYear()}</small>` : ''}</span>`).join('')}</div>
          <div class="sea__body">
            <div class="sea__nowwrap" aria-hidden="true"><i class="sea__now" style="left:${nowP.toFixed(2)}%"><span>${L('Hari ini', 'Today')}</span></i></div>
            ${LANES().map(([k, name]) => { const l = items.filter(it => it.cat === k); return !l.length ? '' : `<p class="sea__lane sea__lane--${k}">${esc(name)}</p>${l.map(it => `<div class="sea__row${it === sel ? ' is-sel' : ''}"><span class="sea__lab">${esc(t(it.sh || it.title))}</span><div class="sea__track">${bar(it)}</div></div>`).join('')}`; }).join('')}
          </div>
          <div class="sea__key" aria-hidden="true"><span><i class="k k--ptn"></i>${L('Seleksi PTN', 'State university intake')}</span><span><i class="k k--bea"></i>${L('Beasiswa', 'Scholarships')}</span><span><i class="k k--news"></i>${L('Kabar kampus', 'Campus news')}</span><span><i class="k k--est"></i>${L('Perkiraan (jadwal resmi belum keluar)', 'Estimate (official dates not out yet)')}</span><span><i class="k k--now"></i>${L('Hari ini', 'Today')}</span></div>
          <div class="sea__detail" id="tl-detail" aria-live="polite">${detail(sel)}</div>
        </div>
        <div class="seam">${mobile}</div>
        <p class="kdir__note t-small muted">${L('Tanggal SNPMB 2027 diambil dari snpmb.id/jadwal-penting dan dicek pada 20 Desember 2026. Kegiatan SNPMB pada hari yang ditentukan dimulai dan berakhir pukul 15.00 WIB. Jadwal beasiswa, KIP Kuliah, dan seleksi mandiri 2027 belum diumumkan, jadi masih perkiraan.', 'SNPMB 2027 dates from snpmb.id/jadwal-penting, checked on 20 December 2026. SNPMB events on a set day open and close at 15.00 WIB. Scholarship, KIP Kuliah and independent-intake dates for 2027 are not out yet, so they are estimates.')}</p>`}
      </section>`;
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
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dermaga Harapan//Linimasa 2027//ID', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${x(L('Jadwal Kampus 2027', 'Campus timeline 2027'))}`];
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
        <header class="kban"><div class="results__head"><div><p class="slate"><span class="slate__n">04</span><span>${L('Semua dermaga', 'Every harbour')}</span></p><h2 id="kd-h">${L(`Daftar ${KAMPUS.length} Kampus di Indonesia`, `Directory of ${KAMPUS.length} campuses in Indonesia`)}</h2><p class="muted" style="margin:6px 0 0">${L('Ada kampus negeri, politeknik, kampus Islam negeri, kampus swasta besar, sampai sekolah kedinasan. Cari berdasarkan nama, singkatan, kota, atau provinsi.', 'State and private universities, polytechnics, Islamic universities and civil-service schools. Search by name, abbreviation, city or province.')}</p></div></div><picture><source media="(max-width: 639px)" srcset="assets/art/kampus-rektorat-m.svg" width="720" height="600"><img class="kban__art" src="assets/art/kampus-rektorat.svg" width="1600" height="400" alt="${L('Ilustrasi gedung sepuluh kampus di Indonesia yang berdiri berdekatan: Unair, UI, Menara Pinisi UNM, Universitas Brawijaya, Unand, IPB, UIN Malang, UGM, Unpad, dan Unhas.', 'Illustration of ten Indonesian campus buildings standing close together: Unair, UI, the Pinisi Tower of UNM, Brawijaya, Unand, IPB, UIN Malang, UGM, Unpad and Unhas.')}"></picture></header>
        <div class="kdir__controls"><div class="search__box"><label class="sr-only" for="dq">${L('Cari kampus', 'Search campuses')}</label><input id="dq" value="${esc(dq)}" autocomplete="off" placeholder="${L('Contoh: Unhas, politeknik Bandung, Makassar, Papua', 'For example: Unhas, polytechnic Bandung, Makassar, Papua')}">${dq ? `<button type="button" class="search__clear" data-dclear aria-label="${L('Hapus kata kunci', 'Clear the search')}">✕</button>` : ''}</div>
        <div class="filters" role="group" aria-label="${L('Jenis kampus', 'Campus type')}">${Object.entries(GROUPS()).map(([k, v]) => `<button type="button" data-dgroup="${k}" aria-pressed="${dg === k}">${esc(v)}</button>`).join('')}</div></div>
        <p class="t-small muted" role="status" style="margin:14px 0">${L(`${all.length} kampus ditemukan`, `${all.length} ${all.length === 1 ? 'campus' : 'campuses'} found`)}</p>
        ${shown.length ? `<div class="kcards">${shown.map(campusCard).join('')}</div>${all.length > shown.length ? `<p style="margin:18px 0 0;text-align:center"><button class="btn btn--secondary" type="button" data-dmore>${L(`Tampilkan lebih banyak (${all.length - shown.length} lagi)`, `Show more (${all.length - shown.length} left)`)}</button></p>` : ''}`
        : `<div class="empty"><h3>${L('Kampus itu belum ada di daftar ini', 'No campus found')}</h3><p class="muted">${L('Coba singkatan atau nama kotanya. Kalau kampusmu belum ada, cek datanya di PDDikti.', 'Try its abbreviation or city. If your campus is missing, look it up on PDDikti.')}</p><div class="btn-row"><button class="btn btn--primary" type="button" data-dreset>${L('Hapus pencarian', 'Reset the search')}</button><a class="btn btn--secondary" href="https://pddikti.kemdiktisaintek.go.id/" target="_blank" rel="noopener">${L('Buka PDDikti', 'Open PDDikti')}</a></div></div>`}
        <p class="kdir__note t-small muted">${L('Alamat situs dicek ulang pada 18 Desember 2026. Selalu cek status akreditasi kampus dan program studi di PDDikti atau BAN-PT, karena bisa berubah.', 'Addresses re-checked on 18 December 2026. Always check accreditation on PDDikti or BAN-PT, as it can change.')}</p>
      </section>`;
  }

  function wire() {
    const dinp = document.getElementById('dq');
    if (dinp) dinp.oninput = () => { dq = dinp.value; dn = STEP; paint(); };
    root.querySelector('[data-dclear]')?.addEventListener('click', () => { dq = ''; dn = STEP; paint(); document.getElementById('dq').focus(); });
    root.querySelectorAll('[data-dgroup]').forEach(b => b.onclick = () => { dg = b.dataset.dgroup; dn = STEP; paint(); });
    root.querySelector('[data-dmore]')?.addEventListener('click', () => { const from = dn; dn += STEP * 2; paint(); const c = root.querySelectorAll('.results--kampus .kcard')[from]; if (c) { c.setAttribute('tabindex', '-1'); c.focus({ preventScroll: true }); } });
    root.querySelector('[data-dreset]')?.addEventListener('click', () => { dq = ''; dg = 'all'; dn = STEP; paint(); document.getElementById('dq').focus(); });
    const inp = document.getElementById('cq');
    inp.oninput = () => { query = inp.value; paint(); };
    root.querySelector('[data-search]').onsubmit = e => { e.preventDefault(); runSearch(query); };
    root.querySelector('[data-clear]')?.addEventListener('click', () => { query = ''; searched = null; paint(); document.getElementById('cq').focus(); });
    root.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; paint(); });
    root.querySelectorAll('[data-quick]').forEach(b => b.onclick = () => { query = b.dataset.quick; runSearch(query); });
    root.querySelector('[data-close-res]')?.addEventListener('click', () => { searched = null; paint(); });
    root.querySelector('[data-reset]')?.addEventListener('click', () => { query = ''; filter = 'all'; searched = null; paint(); });
    root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
      const it = TL[+b.dataset.pick], mob = !!b.closest('.seam');
      sel = (mob && sel === it) ? false : it; focusPick = b.hasAttribute('data-jump') ? 'jump' : (mob ? 'm' : 'd') + b.dataset.pick; paint();
    });
    root.querySelectorAll('[data-ics]').forEach(b => b.onclick = () => {
      if (b.dataset.ics === 'all') return saveIcs(TL.filter(tlMatch).filter(it => status(it).k !== 'past'), 'dermaga-harapan-linimasa-2027');
      const it = TL[+b.dataset.ics]; saveIcs([it], 'dermaga-harapan-' + slug(t(it.sh || it.title)));
    });
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => { const i = +b.dataset.copy; try { await navigator.clipboard.writeText(searched.links[i].url); } catch {} copied = i; paint(); setTimeout(() => { copied = null; paint(); }, 2000); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    paint();
    /* the sections are drawn by this script, so a link such as kampus.html#direktori is followed here */
    if (/^#(cari|jadwal|situs|direktori)$/.test(location.hash)) document.querySelector(location.hash)?.scrollIntoView();
    const q = new URL(location.href).searchParams.get('q'); if (q) { query = q; runSearch(q); }
  });
  document.addEventListener('dh:lang', paint);
})();
