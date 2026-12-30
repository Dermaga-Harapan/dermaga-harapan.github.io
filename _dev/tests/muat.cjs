/* Loads the real test scripts (engine, question bank, core.js, corong.js) in Node, without a browser,
   so the tests run the same code students run. Nothing is sent: fetch is a counter. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../..');
module.exports = function muat(opts = {}) {
  const nul = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k === 'forEach' ? () => {} : k === 'dataset' || k === 'style' ? {} : nul(), apply: () => nul(), set: () => true });
  const store = {}, sent = [];
  const w = { console, URLSearchParams, URL, TextEncoder, TextDecoder, Blob, Intl, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, requestAnimationFrame: () => 0,
    btoa: s => Buffer.from(s, 'latin1').toString('base64'), atob: s => Buffer.from(s, 'base64').toString('latin1'),
    localStorage: { getItem: k => k in store ? store[k] : null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    location: { search: '', href: 'https://dermaga-harapan.github.io/hasil.html', origin: 'https://dermaga-harapan.github.io', pathname: '/hasil.html', hash: '', hostname: 'dermaga-harapan.github.io', protocol: 'https:' },
    navigator: { onLine: true, userAgent: 'node', language: 'id' }, matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, dispatchEvent() {}, CustomEvent: class {}, MutationObserver: class { observe() {} },
    getComputedStyle: () => nul(), fetch: (u, o) => { sent.push([u, o]); return Promise.resolve({ ok: true }); } };
  w.window = w; w.self = w; w.document = nul(); w.crypto = require('crypto').webcrypto; vm.createContext(w);
  const files = opts.files || ['assets/app/config.js', 'assets/data/questions.js', 'assets/app/core.js', 'assets/app/qr.js', 'assets/data/engine.js', 'assets/data/questions-v2.js', 'assets/data/karier.js', 'assets/app/corong.js'];
  files.forEach(f => { const p = path.join(ROOT, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), w, { filename: f }); });
  w.DH.lang = opts.lang || 'id';
  /* walks one student through the real question order; pick(q, order, answers) returns the letter */
  const jalan = (pick, bio) => {
    const order = [], answers = {}, R = { bio: bio || { name: 'Uji', school: 'Sekolah Uji', grade: '11', level: 'sma', dream: '', consent: true }, order, answers, bank: 'v2', at: 1767000000000 };
    store.dh_run = JSON.stringify(R);
    for (let i = 0; i < 40; i++) { store.dh_run = JSON.stringify(R); const id = w.DH.nextQuestion(order, answers); if (!id) break; order.push(id); store.dh_run = JSON.stringify(R); const q = w.DH.q(id); answers[id] = pick(q, order, answers); }
    return R;
  };
  return { w, DH: w.DH, DHE: w.DHE, F: w.DH_FUNNEL, QS: w.DH_QS, QS2: w.DH_QS2, store, sent, jalan };
};
