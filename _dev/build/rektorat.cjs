/* Draws the row of university buildings above the campus directory (Info Kampus, section 04).
   Usage: node _dev/build/rektorat.cjs   -> assets/art/kampus-rektorat.svg (wide) and kampus-rektorat-m.svg (phones)
   Simplified shapes from public photographs, with no logo, emblem or lettering. Every building stands on y = 0, centred on x = 0. */
const fs = require('fs'), path = require('path'), out = path.join(__dirname, '../../assets/art');
const INK = '#1b2436', GL = '#33475f', n = v => +v.toFixed(1);
const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
const R = (x, y, w, h, f, o = '') => P(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`, f, o);
const NS = 'stroke="none"', T = 'stroke-width="1.6"';
/* a grid of windows as one path */
const W = (x, y, c, r, w, h, gx, gy, f = GL) => { let d = ''; for (let j = 0; j < r; j++) for (let i = 0; i < c; i++) d += `M${n(x + i * gx)} ${n(y + j * gy)}h${w}v${h}h${-w}z`; return P(d, f, NS); };
const shade = d => P(d, INK, NS + ' opacity=".13"');
const hip = (x, y, w, h, top, f) => P(`M${x - w / 2} ${y}L${x - top / 2} ${y - h}H${x + top / 2}L${x + w / 2} ${y}z`, f);

const B = {
  ui() { /* stacked brick storeys under eaves, a pale belt, a steep pyramid */
    let s = '';
    for (const x of [-88, 88]) { for (let i = 0; i < 5; i++) s += R(x - 34, -(i + 1) * 22, 68, 22, '#d58a63') + W(x - 28, -(i + 1) * 22 + 8, 5, 1, 8, 9, 12, 0) + P(`M${x - 34} ${-(i + 1) * 22}l-7 6h82l-7 -6z`, '#94432e', T); s += hip(x, -110, 84, 38, 4, '#b1553b'); }
    for (let i = 0; i < 9; i++) { const y = -(i + 1) * 22; s += R(-56, y, 112, 22, '#e09a72') + W(-49, y + 8, 8, 1, 9, 9, 12.8, 0) + P(`M-56 ${y}l-9 7h130l-9 -7z`, '#94432e', T); }
    s += shade('M22 0h34v-198h-34z') + hip(0, -198, 136, 24, 84, '#b1553b') + R(-38, -236, 76, 14, '#f6ead2') + W(-32, -233, 6, 1, 7, 8, 11.4, 0) + hip(0, -236, 92, 78, 3, '#b1553b') + shade('M4 -314L46 -236H8z') + P('M0 -314v-16', 'none');
    return s + R(-30, -26, 60, 26, '#f6ead2') + hip(0, -26, 84, 26, 6, '#b1553b') + R(-9, -18, 18, 18, GL, T);
  },
  ugm() { /* the long columned front, a projecting centre with tall columns, a low red roof */
    let s = R(-225, -92, 450, 92, '#f7edcf') + R(-225, -22, 450, 22, '#8b8c8e');
    s += W(-216, -82, 34, 2, 7, 20, 12.9, 30) + R(-229, -58, 458, 6, '#fffaf0', T) + W(-214, -15, 34, 1, 6, 15, 12.9, 0, '#3a3f48');
    s += hip(0, -92, 472, 30, 400, '#a5523d') + shade('M120 -92h116l-36 -30h-80z');
    s += R(-74, -112, 148, 112, '#fff6dd') + W(-66, -104, 9, 1, 9, 76, 15.4, 0, '#4a5a6d') + R(-78, -118, 156, 9, '#fffaf0', T);
    for (let i = 0; i < 8; i++) s += R(-68 + i * 18.4, -109, 7, 85, '#fffaf0', T);
    s += R(-80, -24, 160, 24, '#9b9c9e') + W(-68, -17, 8, 1, 10, 17, 18.2, 0, '#2b2f38') + hip(0, -118, 172, 30, 104, '#a5523d') + P('M0 -148l-5 0 5 -22 5 22z', '#fffaf0', T);
    return s;
  },
  ub() { /* a pale tower with tall window strips under three dark receding roofs and a mast */
    let s = R(-52, -150, 104, 150, '#fbe9b4') + W(-42, -138, 5, 1, 10, 112, 18.5, 0) + shade('M26 0h26v-150h-26z');
    s += hip(0, -150, 140, 22, 88, '#4a3428') + R(-38, -188, 76, 16, '#fbe9b4') + W(-32, -184, 6, 1, 7, 8, 11.4, 0);
    s += hip(0, -188, 106, 20, 62, '#4a3428') + R(-26, -222, 52, 14, '#fbe9b4') + W(-20, -219, 4, 1, 7, 7, 11, 0) + hip(0, -222, 76, 22, 8, '#4a3428');
    return s + P('M0 -244v-28M-6 -244L0 -262L6 -244', 'none', T) + R(-38, -44, 76, 44, '#fffaf0') + hip(0, -44, 98, 20, 50, '#4a3428') + W(-28, -34, 4, 1, 9, 34, 15.6, 0);
  },
  unpad() { /* the oval ring of gold and cream panels with a glass triangle */
    let s = P('M-165 -88C-150 -116 150 -116 165 -88L146 -10C90 4 -90 4 -146 -10z', '#f4e6b8'), d = '';
    for (let i = 0; i < 21; i++) { const u = -1 + (i + .5) / 10.5, a = Math.sin(u * Math.PI / 2), b = Math.sin((u + .05) * Math.PI / 2); d += `M${n(a * 162)} ${n(-90 - 17 * Math.sqrt(1 - a * a))}L${n(b * 162)} ${n(-90 - 17 * Math.sqrt(Math.max(0, 1 - b * b)))}L${n(b * 144)} ${n(-11 + 9 * Math.sqrt(Math.max(0, 1 - b * b)))}L${n(a * 144)} ${n(-11 + 9 * Math.sqrt(1 - a * a))}z`; }
    s += P(d, '#c9a24a', NS) + P('M-165 -88C-150 -116 150 -116 165 -88L146 -10C90 4 -90 4 -146 -10z', 'none') + shade('M86 -102C130 -98 158 -98 165 -88L146 -10L84 -2z');
    return s + P('M0 -84L72 0H-72z', '#fffaf0') + P('M0 -68L54 -4H-54z', GL) + P('M0 -68V-4M-27 -36H27M-18 -4L0 -36L18 -4', 'none', 'stroke="#c8d6e2" stroke-width="2"');
  },
  unm() { /* Menara Pinisi: a sail of a tower on a wide podium */
    const sail = 'M-66 -40C-66 -140 -54 -210 -34 -252C6 -262 44 -290 66 -336C80 -240 78 -130 66 -40z';
    let s = P(sail, '#eef0ee') + `<clipPath id="sl"><path d="${sail}"/></clipPath><g clip-path="url(#sl)">` + W(-70, -262, 9, 13, 8, 9, 10, 17) + P('M22 -30C36 -140 38 -230 30 -320H48C58 -230 58 -140 44 -30z', '#d9603f', T) + shade('M44 -30C58 -140 58 -230 48 -340H90V-30z') + '</g>' + P(sail, 'none');
    s += P('M60 -322v-22M66 -336v-14', 'none', T);
    return s + R(-118, -46, 236, 46, '#f7ead0') + R(-122, -52, 244, 9, '#d9603f', T) + W(-108, -34, 14, 1, 10, 22, 15.8, 0);
  },
  ipb() { /* white wings, a red pyramid roof, a brick clock tower */
    let s = '';
    for (const x of [-172, 62]) { s += R(x, -96, 110, 96, '#fbfaf4'); for (let k = 0; k < 4; k++) s += R(x + 6, -88 + k * 23, 98, 11, GL, NS); s += R(x - 4, -102, 118, 8, '#fbfaf4', T); }
    s += R(-66, -108, 132, 108, '#fbfaf4'); for (let k = 0; k < 4; k++) s += R(-60, -98 + k * 25, 120, 12, GL, NS);
    s += shade('M136 0h36v-96h-36z') + hip(0, -106, 160, 82, 4, '#9e3434') + shade('M4 -188L80 -106H16z') + P('M-60 -106l18 -22 18 22zM24 -106l18 -22 18 22z', '#9e3434', T);
    s += R(-21, -140, 42, 140, '#b8604a') + R(-5, -98, 10, 68, GL, T) + hip(0, -140, 54, 18, 2, '#9e3434');
    return s + '<circle cx="0" cy="-119" r="12" fill="#fffaf0"/>' + P('M0 -126v7l5 3', 'none', T);
  },
  unhas() { /* a red pointed porch before white zigzag storeys */
    let s = R(-6, -206, 104, 206, GL);
    for (let i = 0; i < 6; i++) { const y = -206 + i * 32; s += P(`M-14 ${y}l20 -11 20 11 20 -11 20 11 20 -11 20 11v14l-20 -11 -20 11 -20 -11 -20 11 -20 -11 -20 11z`, '#fbfaf4', T); }
    s += shade('M66 0h32v-200h-32z');
    return s + P('M-34 -186L96 0H-108z', '#b83a35') + P('M-32 -158L72 -4H-92z', '#f7ead0', T) + P('M-30 -108L38 0H-74z', '#3a3f48') + P('M-30 -108L-22 0M-52 -54H6', 'none', 'stroke="#c8d6e2" stroke-width="2"');
  },
  unand() { /* grey concrete whose walls sweep up like a rumah gadang roof */
    const o = 'M-152 0V-168Q-128 -116 -92 -112V-140Q-52 -100 0 -98Q52 -100 92 -140V-112Q128 -116 152 -168V0z';
    let s = P(o, '#b9bcbd') + shade('M92 0V-112Q128 -116 152 -168V0z') + P('M-92 -112V0M92 -112V0M-46 -106V0M46 -106V0', 'none', T);
    s += W(-138, -86, 2, 3, 13, 9, 20, 26) + W(112, -86, 2, 3, 13, 9, 20, 26) + W(-84, -78, 1, 2, 30, 10, 0, 28) + W(54, -78, 1, 2, 30, 10, 0, 28) + W(-38, -82, 5, 1, 11, 14, 16.4, 0);
    return s + R(-34, -48, 68, 48, '#d5d6d4') + W(-24, -38, 3, 1, 13, 38, 17.6, 0);
  },
  unair() { /* a tall curved white tower with a blue glass face over a red-columned base */
    const o = 'M-52 0L-62 -282C-24 -306 30 -298 60 -262L48 0z';
    let s = P(o, '#fbfaf4') + `<clipPath id="ua"><path d="${o}"/></clipPath><g clip-path="url(#ua)">` + P('M-26 10L-34 -310H16L14 10z', '#5e8fb8', T) + W(-60, -262, 2, 15, 12, 7, 15, 16) + W(22, -252, 2, 15, 12, 7, 15, 16) + P(Array.from({ length: 15 }, (_, i) => `M-40 ${-272 + i * 16}H20`).join(''), 'none', 'stroke="#dbe8f2" stroke-width="2"') + shade('M20 10V-310H70V10z') + '</g>' + P(o, 'none');
    s += R(-108, -62, 216, 62, '#fbfaf4') + W(-98, -52, 12, 2, 11, 14, 17, 25);
    for (let i = 0; i < 5; i++) s += R(-108 + i * 51, -62, 12, 62, '#cf4f38', T);
    return s + R(-116, -70, 232, 10, '#fbfaf4', T);
  },
  uin() { /* pale arches, green hipped roofs, a dome in the middle */
    const arch = (x, y, w, h) => `M${x} ${y}v${-h}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h}z`; let d = '', s = R(-140, -128, 280, 128, '#e6ebee');
    for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) if (i < 4 || i > 7) d += arch(-130 + i * 22.6, -92 + j * 38, 11, 13);
    s += P(d, GL, NS); for (const x of [-104, 104]) s += R(x - 32, -152, 64, 24, '#e6ebee') + W(x - 24, -146, 4, 1, 8, 12, 13.4, 0) + hip(x, -152, 82, 30, 20, '#3f8a74');
    s += shade('M100 0h40v-128h-40z') + R(-46, -172, 92, 172, '#f4f6f5') + P(arch(-20, -30, 40, 62), GL, T) + P([-38, 27].map(x => arch(x, -40, 11, 18) + arch(x, -84, 11, 18) + arch(x, -128, 11, 18)).join(''), GL, NS);
    return s + R(-30, -188, 60, 16, '#f4f6f5') + P('M-28 -188C-44 -214 -18 -236 0 -248C18 -236 44 -214 28 -188z', '#58a98d') + P('M-10 -188C-16 -214 -6 -234 0 -248C6 -234 16 -214 10 -188M0 -248v-14', 'none', T);
  }
};
const tree = (x, y, k = 1, f = '#4f8f5b') => `<g transform="translate(${x} ${y})scale(${k})">` + R(-3, -20, 6, 20, '#7a5338', T) + P('M0 -66C-20 -66 -28 -48 -22 -38C-32 -26 -18 -14 0 -16C18 -14 32 -26 22 -38C28 -48 20 -66 0 -66z', f) + '</g>';
const palm = (x, y, k = 1) => `<g transform="translate(${x} ${y})scale(${k})">` + P('M-3 0C-1 -30 0 -50 4 -74h5C6 -50 5 -30 5 0z', '#8a6242', T) + P('M6 -76C-10 -96 -28 -90 -34 -72C-20 -80 -8 -78 6 -76C-8 -68 -16 -58 -16 -46C-6 -58 2 -66 6 -76C10 -64 20 -56 26 -44C28 -58 20 -70 6 -76C20 -80 34 -78 42 -66C40 -86 20 -96 6 -76z', '#3f8a5a', T) + '</g>';
const bush = (x, y, k = 1) => `<g transform="translate(${x} ${y})scale(${k})">` + P('M-34 0C-42 -16 -24 -26 -16 -20C-10 -34 12 -34 16 -20C28 -26 42 -14 34 0z', '#6aa55c', T) + '</g>';
const flag = (x, y) => `<g transform="translate(${x} ${y})">` + P('M0 0V-118', 'none') + R(0, -118, 34, 11, '#d8312f', T) + R(0, -107, 34, 11, '#fff', T) + '</g>';
const put = (id, x, y, k = 1) => `<g transform="translate(${x} ${y})scale(${k})">${B[id]()}</g>`;
const cloud = (x, y, k) => `<path transform="translate(${x} ${y})scale(${k})" d="M0 0h120a20 20 0 0 0 -8 -38a30 30 0 0 0 -54 -14a24 24 0 0 0 -40 16a18 18 0 0 0 -18 36z" fill="#fff" stroke="none" opacity=".55"/>`;
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>\n`;

fs.writeFileSync(path.join(out, 'kampus-rektorat.svg'), svg(1600, 400, [
  cloud(60, 90, 1), cloud(690, 70, .8), cloud(1140, 80, 1), cloud(1450, 130, .8),
  P('M-10 410V330C200 296 420 322 640 306C900 288 1200 322 1610 300V410z', '#9cc48a'),
  put('unair', 285, 352), put('ui', 590, 352, .98), put('uin', 806, 336), put('unm', 1030, 356), put('ub', 1322, 350, 1.05),
  tree(418, 350, .9), tree(1190, 346, 1), tree(1420, 340, 1), tree(30, 336, 1),
  P('M-10 410V366C300 350 520 362 800 356C1100 350 1300 362 1610 352V410z', '#7fb573'),
  put('unand', 128, 378), put('ipb', 430, 380), put('unpad', 1190, 382), put('unhas', 1478, 380), put('ugm', 806, 382),
  P('M-10 410V384C300 376 900 380 1610 376V410z', '#69a463'),
  bush(300, 392), bush(596, 392, .8), palm(612, 390, .9), flag(806, 394), bush(1020, 392, .9), palm(1040, 392, .85), bush(1372, 392, .9), tree(1586, 392, .9), bush(40, 393, .9), bush(706, 394, .7), bush(906, 394, .7)
].join('')));
fs.writeFileSync(path.join(out, 'kampus-rektorat-m.svg'), svg(720, 600, [
  cloud(20, 90, .8), cloud(330, 60, .7), cloud(600, 110, .8),
  P('M-10 610V330C160 300 420 326 730 300V610z', '#b3d3a0'),
  put('unair', 110, 356, .96), put('ui', 292, 352, .96), put('unm', 478, 360, .98), put('ub', 636, 352, 1.05),
  P('M-10 610V400C200 380 460 396 730 380V610z', '#9cc48a'),
  put('unand', 120, 440, .92), put('uin', 368, 438, .9), put('ipb', 598, 446, .84), tree(238, 440, .8), tree(496, 440, .7),
  P('M-10 610V500C200 484 460 496 730 482V610z', '#7fb573'),
  put('unhas', 92, 562, .9), put('unpad', 588, 566, .84), put('ugm', 344, 572, .84),
  P('M-10 610V574C200 564 460 570 730 564V610z', '#69a463'), flag(344, 588), bush(180, 588, .8), bush(498, 588, .8), palm(700, 588, .8), bush(20, 588, .8)
].join('')));
