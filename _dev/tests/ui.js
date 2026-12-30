/* Browser test of the results page. Open any page of the local preview, load this file and larangan.js, then
     await ujiUI({ lebar: 390, tema: 'light' })
   It opens hasil.html in a frame for the six samples, five made-up students and one unfinished test, in Indonesian and English,
   opens every closed part, and checks the wording, the layout and the accessibility basics. It never runs against the live site. */
window.ujiUI = async ({ lebar = 1280, tema = 'light', bahasa = ['id', 'en'], lain = false } = {}) => {
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) throw new Error('hanya untuk pratinjau lokal');
  const contoh = await (await fetch('/_dev/tests/contoh.json')).json(), kasus = Object.entries(contoh).map(([n, o]) => [n, 'hasil.html', o.r]);
  ['founder_baseline', 'saintek_tinkerer', 'creative_spatial', 'science_explorer', 'soshum_advocate', 'smp_explorer'].forEach(i => kasus.push([i, 'hasil.html?profil=demo_' + i, null]));
  /* lain: true checks the other pages instead (layout and accessibility only; their research figures may contain per cent) */
  if (lain) kasus.splice(0, 99, ...['index.html', 'tes.html', 'kampus.html', 'ai-labs.html', 'tentang.html', 'riset.html'].map(p => [p, p, contoh[Object.keys(contoh)[0]].r]));
  const wait = ms => new Promise(r => setTimeout(r, ms)), temuan = {}, catat = (k, n) => { (temuan[k] = temuan[k] || new Set()).add(n); }; let hal = 0;
  const f = document.createElement('iframe'); f.style.cssText = `position:fixed;left:0;top:0;width:${lebar}px;height:900px;z-index:9999;background:#fff`; document.body.append(f);
  const S = (k, v) => localStorage.setItem(k, v);
  const lum = c => { const a = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
  /* colours written another way (oklab) are left out, not guessed */
  const rgb = s => { if (!/^rgba?\(/.test(s)) return [0, 0, 0, .5]; const m = s.match(/[\d.]+/g); return m ? m.map(Number) : null; };
  for (const bh of bahasa) for (const [nama, url, r] of kasus) {
    Object.keys(localStorage).filter(k => k.startsWith('dh_')).forEach(k => localStorage.removeItem(k));
    S('dh_lang', JSON.stringify(bh)); S('dh_theme', tema); S('dh_mode', '"all"'); if (r) { if (!lain) S('dh_result', JSON.stringify(r)); S('dh_bio', JSON.stringify(r.bio)); }
    await new Promise(ok => { f.onload = ok; f.src = '/' + url + (url.includes('?') ? '&' : '?') + 'u=' + (++hal); });
    const d = f.contentDocument, w = f.contentWindow; for (let i = 0; i < 40 && !(lain ? d.body : d.querySelector('[data-app]'))?.innerText.trim(); i++) await wait(100); await wait(350);
    const app = lain ? d.querySelector('main') || d.body : d.querySelector('[data-app]'), di = `${nama} [${bh}]`;
    d.querySelectorAll('details').forEach(x => { x.open = true; }); await wait(60);
    const t = app.innerText; if (t.length < 200) catat('halaman kosong', di);
    if (!lain) cariLarangan(t).forEach(x => catat('kalimat', di + ': ' + x));
    if (lain) { /* no result parts here */ } else if (/Belum selesai/.test(nama)) { if (!d.querySelector('[data-few]')) catat('belum selesai tidak dijelaskan', di); }
    else { const n = [...d.querySelectorAll('[id^=card-]')].filter(x => /^card-\d$/.test(x.id)).length; if (n !== 7) catat('jumlah bagian', di + ' ' + n); if (!d.querySelector('[data-versi]')) catat('nomor versi tidak ada', di); if (!d.querySelector('[data-valid]')) catat('catatan validasi tidak ada', di); }
    if (d.documentElement.scrollWidth > w.innerWidth + 1) catat('melebar ke samping', di + ' ' + d.documentElement.scrollWidth);
    const ids = {}; d.querySelectorAll('[id]').forEach(x => { if (ids[x.id]) catat('id kembar', x.id); ids[x.id] = 1; });
    const vis = x => { const b = x.getBoundingClientRect(); return b.width > 0 && b.height > 0 && w.getComputedStyle(x).visibility !== 'hidden'; };
    app.querySelectorAll('a[href],button,input,textarea,select,summary').forEach(x => { if (!vis(x)) return; const b = x.getBoundingClientRect();
      const nm = (x.getAttribute('aria-label') || x.innerText || x.title || (x.labels && x.labels[0] && x.labels[0].innerText) || (x.getAttribute('aria-labelledby') || '').split(' ').map(i => d.getElementById(i)?.innerText || '').join('') || '').trim(); if (!nm) catat('tombol tanpa nama', x.outerHTML.slice(0, 110));
      if ((b.width < 24 || b.height < 24) && w.getComputedStyle(x).display !== 'inline') catat('sasaran ketuk < 24px', `${nm.slice(0, 40)} ${Math.round(b.width)}x${Math.round(b.height)}`); });
    app.querySelectorAll('img:not([alt])').forEach(x => catat('gambar tanpa alt', x.src)); let lv = 0; app.querySelectorAll('h1,h2,h3,h4,h5').forEach(h => { if (!vis(h)) return; const l = +(h.getAttribute('aria-level') || h.tagName[1]); if (lv && l > lv + 1) catat('urutan judul', `${h.tagName} ${h.innerText.slice(0, 40)}`); lv = l; });
    if (bh === bahasa[0]) { const walk = d.createTreeWalker(app, 4); while (walk.nextNode()) { const n = walk.currentNode, e = n.parentElement; if (!n.data.trim() || !vis(e) || e.closest('svg,[aria-hidden=true],script,style')) continue;
      const cs = w.getComputedStyle(e), fg = rgb(cs.color); let bg = null, p = e, ragu = false, op = 1; while (p) { const c = w.getComputedStyle(p); if (c.backgroundImage !== 'none') ragu = true; op *= +c.opacity; const b = rgb(c.backgroundColor); if (b && (b[3] === undefined || b[3] === 1)) { bg = b; break; } if (b && b[3] > 0) ragu = true; p = p.parentElement; }
      if (!bg || ragu || op < 1 || !fg || (fg[3] !== undefined && fg[3] < 1)) continue; const a = lum(fg), b = lum(bg), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), px = parseFloat(cs.fontSize), besar = px >= 24 || (px >= 18.66 && +cs.fontWeight >= 700);
      if (k < (besar ? 3 : 4.5)) catat('kontras', `${k.toFixed(2)} "${n.data.trim().slice(0, 30)}" .${(e.className && e.className.baseVal === undefined ? e.className : '') || e.tagName}`); } }
  }
  f.remove(); Object.keys(localStorage).filter(k => k.startsWith('dh_')).forEach(k => localStorage.removeItem(k));
  return { halaman: hal, lebar, tema, temuan: Object.fromEntries(Object.entries(temuan).map(([k, v]) => [k, [v.size, ...[...v].slice(0, 12)]])) };
};
