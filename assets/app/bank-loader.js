/* Loads bank soal v2 (assets/data/questions-v2.js and assets/app/corong.js) only when this page needs it:
   ?bank=v2, DH_CONFIG.bank = 'v2' on the test page, a v2 run or result on this device, or a v2 result link (#h=Mh…). */
(() => {
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const p = new URLSearchParams(location.search).get('bank');
  const run = get('dh_run'), res = get('dh_result');
  const test = /tes\.html$/.test(location.pathname);
  const need = p === 'v2' || (test && p !== 'v1' && window.DH_CONFIG && DH_CONFIG.bank === 'v2') ||
    (run && run.bank === 'v2') || (res && res.bank === 'v2') || /[#&]h=Mh/.test(location.hash);
  const v = (document.currentScript && document.currentScript.src.split('?v=')[1]) || '';
  if (need) document.write(`<script src="assets/data/questions-v2.js?v=${v}"><\/script><script src="assets/app/corong.js?v=${v}"><\/script>`);
})();
