(() => {
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) { const o = c.match(/oklab|oklch|color\(/); return null; } const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] == null ? 1 : p[3]]; };
  const cv = document.createElement('canvas').getContext('2d');
  const toRgb = c => { const p = parse(c); if (p) return p; cv.fillStyle = '#000'; cv.fillStyle = c; const f = cv.fillStyle; if (f[0] === '#') return [parseInt(f.slice(1,3),16), parseInt(f.slice(3,5),16), parseInt(f.slice(5,7),16), 1]; return parse(f) || [0,0,0,1]; };
  const lum = ([r,g,b]) => { const a = [r,g,b].map(v => { v /= 255; return v <= .03928 ? v/12.92 : Math.pow((v+.055)/1.055, 2.4); }); return .2126*a[0]+.7152*a[1]+.0722*a[2]; };
  const blend = (top, bot) => { const a = top[3]; return [top[0]*a+bot[0]*(1-a), top[1]*a+bot[1]*(1-a), top[2]*a+bot[2]*(1-a), 1]; };
  function bgOf(el) { const stack = []; let img = false; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (/gradient/.test(s.backgroundImage) && !/url\(/.test(s.backgroundImage) && s.backgroundClip !== 'text' && s.webkitBackgroundClip !== 'text') { const cs = [...s.backgroundImage.matchAll(/rgba?\(([^)]+)\)/g)].map(m => m[1].split(/[ ,/]+/).filter(Boolean).map(Number)).filter(c => c[3] == null || c[3] > .9); if (cs.length) { const avg = [0,1,2].map(i => cs.reduce((a,c) => a + c[i], 0) / cs.length); stack.push([...avg, 1]); break; } } else if (s.backgroundImage !== 'none' && !/^url\("data:image\/svg/.test(s.backgroundImage)) img = true; const c = toRgb(s.backgroundColor); if (c[3] > 0) { stack.push(c); if (c[3] >= 1) break; } } let b = [255,255,255,1]; for (let i = stack.length - 1; i >= 0; i--) b = blend(stack[i], b); return { b, img }; }
  const out = []; const seen = new Set();
  document.querySelectorAll('body *').forEach(el => {
    if (['SCRIPT','STYLE','SVG','PATH','svg','path'].includes(el.tagName)) return;
    const t = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim(); if (!t) return;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    const s = getComputedStyle(el); if (!/^rgb/.test(s.color) || s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') return; if (s.visibility === 'hidden' || +s.opacity === 0) return;
    if (el.closest('[hidden],[inert],dialog:not([open]),.sr-only,[aria-hidden="true"] .sr-only')) return;
    let vis = true; for (let e = el; e; e = e.parentElement) { const st = getComputedStyle(e); if (st.display === 'none' || +st.opacity < .05) { vis = false; break; } } if (!vis) return;
    const { b, img } = bgOf(el); const fg = blend(toRgb(s.color), b);
    const L1 = lum(fg), L2 = lum(b); const cr = (Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
    if (cr < 3.2) { const key = el.className + '|' + t.slice(0,30); if (seen.has(key)) return; seen.add(key); out.push(`${cr.toFixed(2)}${img ? ' (img bg)' : ''} <${el.tagName.toLowerCase()} class="${String(el.className).slice(0,50)}"> "${t.slice(0,50)}" fg=${s.color} bg=rgb(${b.slice(0,3).map(Math.round)})`); }
  });
  return out.slice(0, 80);
})()
