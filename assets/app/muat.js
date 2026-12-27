/* The loading animation: an hourglass in light mode, a tilted orbit in dark mode (styles: section M of app.css).
   Loaded as the first thing in <body>, so the cover is there before the page is.
   - First page of a visit: stays at least MIN ms, so the hourglass gets to turn once.
   - Later pages: the picture shows only when the page needs longer than WAIT ms; a fast page never shows it.
   - Leaving through a link: the cover comes back when the next page needs longer than WAIT ms. */
(() => {
  const MIN = 1500, WAIT = 220, MAX = 6000;
  const html = document.documentElement; let t0 = performance.now();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = (f, d) => { try { return f(); } catch (e) { return d; } };
  const en = store(() => /en/.test(localStorage.getItem('dh_lang') || ''), false);

  const GLASS = `<svg class="muat__glass" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs><clipPath id="ID-a"><path d="M36 14C36 40 57 46 57.5 60H62.5C63 46 84 40 84 14Z"/></clipPath>
    <clipPath id="ID-b"><path d="M36 106C36 80 57 74 57.5 60H62.5C63 74 84 80 84 106Z"/></clipPath></defs>
    <path class="muat__pane" d="M36 14C36 40 57 46 57.5 60C57 74 36 80 36 106H84C84 80 63 74 62.5 60C63 46 84 40 84 14Z"/>
    <g clip-path="url(#ID-a)"><rect class="muat__top" x="30" y="-4" width="60" height="40"/></g>
    <path class="muat__fall" d="M60 56V104"/>
    <g clip-path="url(#ID-b)"><path class="muat__heap" d="M30 86Q60 80 90 86V130H30Z"/></g>
    <rect class="muat__cap" x="28" y="7" width="64" height="8" rx="4"/><rect class="muat__cap" x="28" y="105" width="64" height="8" rx="4"/>
  </svg>`;
  const ORBIT = `<span class="muat__orbit" aria-hidden="true"><i class="muat__sun"></i>
    <span class="muat__ring muat__ring--a"><i></i></span><span class="muat__ring muat__ring--b"><i></i></span></span>`;
  let n = 0;
  /* the picture alone; small = the size used inside a page (searching, checking a certificate) */
  const art = small => `<span class="muat__art${small ? ' muat__art--sm' : ''}">${GLASS.replace(/ID/g, 'muat' + (++n))}${ORBIT}</span>`;
  window.DHMuat = { art };

  const el = document.createElement('div');
  el.className = 'muat'; el.setAttribute('role', 'status');
  el.innerHTML = art() + `<span class="muat__t">${en ? 'Loading the page' : 'Memuat halaman'}</span>`;
  let off = 0, wait = 0, cap = 0;
  const show = () => { clearTimeout(off); el.classList.remove('is-off'); if (!el.isConnected) document.body.appendChild(el); };
  const hide = () => { clearTimeout(wait);
    if (!el.classList.contains('is-first') && performance.now() - t0 < WAIT + 60) { el.remove(); return; }   // a fast page: no cover, no fade
    el.classList.add('is-off'); off = setTimeout(() => el.remove(), 420); };

  /* arriving; the last scene of the voyage hands over to the home page without a cut, so no cover there */
  if (!html.classList.contains('dh-loop')) {
    const first = !store(() => sessionStorage.getItem('dh_muat'), '1');
    store(() => sessionStorage.setItem('dh_muat', '1'));
    if (first) el.classList.add('is-first');
    show(); requestAnimationFrame(() => { if (!first) t0 = performance.now(); });   // counted from when the cover can be seen
    const min = first && !still ? MIN : 0;
    const ready = () => setTimeout(hide, Math.max(0, min - (performance.now() - t0)));
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true }); else ready();
    cap = setTimeout(hide, MAX);
  }

  /* leaving */
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || !/(\/|\.html)$/.test(u.pathname)) return;
    if (u.pathname === location.pathname && u.search === location.search) return;
    clearTimeout(wait); clearTimeout(cap); el.classList.add('is-first');
    wait = setTimeout(() => { show(); cap = setTimeout(hide, MAX); }, WAIT);
  });
  addEventListener('pageshow', e => { if (e.persisted) { clearTimeout(wait); el.remove(); } });
})();
