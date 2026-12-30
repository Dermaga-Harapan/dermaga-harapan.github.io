/* Words and shapes the student, the parents and the school must never see in a result
   (docs/UX_WRITING_GUIDELINES_V2.md). Used by the Node tests and by the browser test. */
(function (g) {
  const L = [
    ['persen', /\d\s?%|\bpersen\b|\bpercent\b/i], ['isi kosong', /\bundefined\b|\bNaN\b|\[object|\bnull\b/],
    ['peringkat', /jurusan terbaik|paling cocok|jurusan nomor|peringkat|best major|best match|most suitable|#[1-9]\b/i],
    ['sifat atau kemampuan', /kekuatan(mu| alami| utama)|terkuat|berbakat alami|bakatmu|gaya berpikir|kepribadian|your strength|strongest|thinking style|personality|naturally talented/i],
    ['rekomendasi', /rekomendasi|recommended/i], ['asesmen', /asesmen (ini|minat|potensi|bakat)|hasil asesmen|(this|interest|aptitude) assessment|assessment results/i], ['skor', /\bskor(mu)?\b|\bscore\b/i],
    ['swot', /\bSWOT\b|kelemahan(mu| utama)|your weakness/i], ['cocok untukmu', /cocok (untuk|dengan)mu|suits? you/i], ['riasec', /RIASEC|Holland/i]
  ];
  /* sentences that deny a claim are allowed: they say what the test does NOT do */
  const OK = [/tidak (mengukur|menilai) [^.]*\./gi, /does not (measure|judge) [^.]*\./gi, /Seberapa pintar atau berbakat kamu\./g, /How clever or talented you are\./g];
  const cari = s => { OK.forEach(r => { s = s.replace(r, ' '); }); return L.flatMap(([n, r]) => { const m = r.exec(s); return m ? [`${n}: "${s.slice(Math.max(0, m.index - 40), m.index + 50).replace(/\s+/g, ' ')}"`] : []; }); };
  if (typeof module !== 'undefined') module.exports = cari; else g.cariLarangan = cari;
})(this);
