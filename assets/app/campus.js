/* Dermaga Harapan: Info Kampus. The 2026 timeline with live filtering, the official-link search
   (an AI search endpoint when one is set in config.js, else the link bank and the written fallback
   answers), and the directory of official portals. */
(function () {
  const { t, L, esc } = DH;
  const root = document.querySelector('[data-app]');
  const TL = window.DH_TIMELINE, PORTALS = window.DH_PORTALS;
  let filter = 'all', query = '', searched = null, searching = false, copied = null;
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
    const titles = { all: L('Linimasa terpadu 2026', 'The combined 2026 timeline'), ptn: L('Jadwal seleksi PTN 2026', '2026 state university admissions'), bea: L('Peluang beasiswa 2026', '2026 scholarships'), news: L('Kabar & tips kampus', 'Campus news & tips') };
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
        ${searched.links.length ? `<div class="linkcards">${searched.links.map((l, i) => `<article class="linkcard"><div class="meta"><span>${esc(l.cat)}</span><span class="dom">${esc(domain(l.url))}</span></div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p>
          <div class="btn-row"><a class="btn btn--secondary btn--sm" href="${esc(l.url)}" target="_blank" rel="noopener">${L('Buka Halaman Langsung', 'Open the page')}</a><button class="btn btn--secondary btn--sm" type="button" data-copy="${i}">${copied === i ? L('Tersalin', 'Copied') : L('Salin', 'Copy')}</button></div></article>`).join('')}</div>`
        : `<div class="answer">${esc(searched.text)}</div>`}</section>` : ''}
      <section class="results results--tl" aria-labelledby="tl-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">02</span><span>${L('Jadwal pelayaran', 'Sailing schedule')}</span></p><h2 id="tl-h">${esc(titles[filter])}</h2></div><span class="t-small muted" role="status">${L(`Menampilkan ${items.length} agenda`, `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'}`)}</span></div>
        ${items.length ? `<ol class="timeline">${items.map(it => `<li class="tl"><article class="tl__card">
          <div class="tl__meta"><span class="when">${esc(t(it.time))}</span><span>${esc(t(it.phase))}</span><span>${esc(catName(it.cat))}${it.national ? ' · ' + L('jalur nasional', 'national track') : ''}</span><span>${esc(t(it.org))}</span></div>
          <h3>${esc(t(it.title))}</h3><p>${esc(t(it.sum))}</p>
          <div class="tl__cols"><div><h4>${L('Hal Penting yang Perlu Diketahui', 'Important things to know')}</h4><ul>${it.points.map(p => `<li>${esc(t(p))}</li>`).join('')}</ul></div>
          <div><h4>${L('Tips', 'Tips')}</h4><p class="tipbox">${esc(t(it.tip))}</p><p style="margin:14px 0 0"><a class="link" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(t(it.btn))}</a></p></div></div></article></li>`).join('')}</ol>`
        : `<div class="empty"><h3>${L('Tidak ada agenda yang cocok', 'No matching items')}</h3><p class="muted">${L('Coba kata kunci lain, misalnya SNBP, KIP, UTBK, atau nama beasiswa.', 'Try another keyword, such as SNBP, KIP, UTBK, or a scholarship name.')}</p><button class="btn btn--secondary" type="button" data-reset>${L('Reset Pencarian', 'Reset the search')}</button></div>`}
      </section>
      <section class="results results--dir" aria-labelledby="dir-h">
        <div class="results__head"><div><p class="slate"><span class="slate__n">03</span><span>${L('Pelabuhan resmi', 'Official harbours')}</span></p><h2 id="dir-h">${L('Direktori Cepat Portal Resmi Kampus & Seleksi', 'Quick directory of official campus and admission portals')}</h2><p class="muted" style="margin:6px 0 0">${L('Langsung ke situs penerimaan resmi, tanpa perantara.', 'Straight to the official admission sites, no middlemen.')}</p></div></div>
        <div class="portals">${PORTALS.map(p => `<a class="portal" href="${esc(p.url)}" target="_blank" rel="noopener"><b>${esc(p.ab)}</b><span>${esc(p.name)}</span><small>${esc(t(p.desc))}</small></a>`).join('')}</div>
      </section>`;
    wire();
    if (active === 'cq') { const i = document.getElementById('cq'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
  }

  function wire() {
    const inp = document.getElementById('cq');
    inp.oninput = () => { query = inp.value; paint(); };
    root.querySelector('[data-search]').onsubmit = e => { e.preventDefault(); runSearch(query); };
    root.querySelector('[data-clear]')?.addEventListener('click', () => { query = ''; searched = null; paint(); document.getElementById('cq').focus(); });
    root.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; paint(); });
    root.querySelectorAll('[data-quick]').forEach(b => b.onclick = () => { query = b.dataset.quick; runSearch(query); });
    root.querySelector('[data-close-res]')?.addEventListener('click', () => { searched = null; paint(); });
    root.querySelector('[data-reset]')?.addEventListener('click', () => { query = ''; filter = 'all'; searched = null; paint(); });
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => { const i = +b.dataset.copy; try { await navigator.clipboard.writeText(searched.links[i].url); } catch {} copied = i; paint(); setTimeout(() => { copied = null; paint(); }, 2000); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    paint();
    const q = new URL(location.href).searchParams.get('q'); if (q) { query = q; runSearch(q); }
  });
  document.addEventListener('dh:lang', paint);
})();
