/* Dermaga Harapan: AI Labs. A chat with the AI discussion partner. It sends the whole conversation and the
   page language to the endpoint in config.js, and shows every failure inside the page. */
(function () {
  const { L, esc, LS } = DH;
  const root = document.querySelector('[data-app]');
  let msgs = LS.get('dh_chat', []), loading = false, err = '';
  const STARTERS = () => [L('Apa bedanya jurusan Psikologi dan Bimbingan Konseling?', 'How is Psychology different from Guidance and Counselling?'), L('Bagaimana cara belajar untuk UTBK?', 'How should I study for the UTBK exam?'), L('Saya suka menggambar dan teknologi, jurusan apa yang bisa dicoba?', 'I like drawing and technology. Which majors could I try?')];

  /* the student's result in a few lines, saved with it when the test finished (DH.brief) */
  function context() {
    const r = DH.result(); if (!r || !r.brief) return null; const b = r.brief;
    /* no name, school, dream or score. Results saved before wording v2.1 carry trait labels, so only their grade and badge go */
    const base = { grade: r.bio.grade, badge: b.badge && DH.t(b.badge) }; if (b.v !== 'v2.1') return base;
    return { ...base, oftenChosenActivities: (b.top || []).map(DH.t), comfortableStart: b.learn && DH.t(b.learn), majorsToExplore: (b.majors || []).map(DH.t), stage: b.phase, note: 'reflection only, not validated' };
  }

  function paint() {
    root.innerHTML = `
      <div class="cbar aibar"><div><p class="slate"><span class="slate__n">01</span><span>${L('Panggil Teman Diskusi AI', 'Call the AI discussion partner')}</span></p>
        <h2 class="cbar__h">${L('Tanya jawab dengan Teman Diskusi AI', 'Ask the AI discussion partner')}</h2></div>
        ${msgs.length ? `<button class="btn btn--secondary btn--sm" type="button" data-reset-chat>${L('Mulai obrolan baru', 'Start a new chat')}</button>` : ''}</div>
      <div class="ailab">
      <aside class="ailab__side" aria-label="${L('Cara memakai', 'How to use it')}">
        <div class="ailab__tip"><span class="ailab__n">1</span><p>${L('Tanya soal jurusan, karier, atau cara belajar.', 'Ask about majors, careers or how to study.')}</p></div>
        <div class="ailab__tip"><span class="ailab__n">2</span><p>${L('Jawaban AI bisa keliru, dan AI ini tidak menggantikan guru BK.', 'AI answers can be wrong, and this AI does not replace a counsellor.')}</p></div>
        <div class="ailab__tip"><span class="ailab__n">3</span><p>${L('Obrolan diproses oleh layanan AI Google. Jangan tulis nama lengkap, alamat, atau nomor teleponmu.', 'Chats are processed by a Google AI service. Do not type your full name, address or phone number.')}</p></div>
        <a class="link t-small" href="kampus.html">${L('Lihat Info Kampus', 'Open Campus info')}</a>
      </aside>
      <div class="chat">
        <div class="chat__bar" aria-hidden="true"><span class="chat__dot"></span>${L('Teman Diskusi AI', 'AI discussion partner')}<span class="chat__wave"><i></i><i></i><i></i><i></i><i></i></span></div>
        <div class="chat__log" aria-live="polite" data-log>
          ${msgs.length ? '' : `<div class="dh-ai-row">${DH.camar()}<div class="bubble bubble--ai">${L('Halo! Saya Dema, teman diskusi AI-mu. Ada yang bisa saya bantu soal sekolah, jurusan, atau kariermu?', 'Hello! I am Dema, your AI discussion partner. How can I help with school, majors or your career?')}</div></div>
            <div class="starters">${STARTERS().map((s, i) => `<button type="button" data-starter="${i}">${esc(s)}</button>`).join('')}</div>`}
          ${msgs.map(m => m.role === 'user' ? `<div class="bubble bubble--me">${esc(m.content)}</div>` : `<div class="dh-ai-row">${DH.camar()}<div class="bubble bubble--ai">${md(m.content)}</div></div>`).join('')}
          ${loading ? `<div class="dh-ai-row">${DH.camar()}<div class="bubble bubble--ai"><span class="typing" aria-hidden="true"><i></i><i></i><i></i></span> ${L('Mengetik...', 'Typing...')}</div></div>` : ''}
          ${err ? `<div class="bubble bubble--err" role="alert">${esc(err)}</div>` : ''}
        </div>
        <form class="chat__in" data-form><label class="sr-only" for="chat-in">${L('Pesanmu', 'Your message')}</label>
          <textarea id="chat-in" rows="1" placeholder="${L('Tanyakan sesuatu tentang karier, jurusan, atau tips belajar...', 'Ask something about majors, career pathways, or study tips...')}"></textarea>
          <button class="btn btn--primary" type="submit" data-send disabled>${L('Kirim', 'Send')}</button></form>
      </div></div>`;
    const log = root.querySelector('[data-log]'); log.scrollTop = log.scrollHeight;
    const ta = root.querySelector('#chat-in'), send = root.querySelector('[data-send]');
    const upd = () => { send.disabled = loading || !ta.value.trim(); ta.style.height = 'auto'; ta.style.height = Math.min(140, ta.scrollHeight) + 'px'; };
    ta.oninput = upd; upd();
    ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!send.disabled) ask(ta.value); } };
    root.querySelector('[data-form]').onsubmit = e => { e.preventDefault(); if (!send.disabled) ask(ta.value); };
    root.querySelectorAll('[data-starter]').forEach(b => b.onclick = () => ask(STARTERS()[+b.dataset.starter]));
    root.querySelector('[data-reset-chat]')?.addEventListener('click', () => { msgs = []; err = ''; LS.del('dh_chat'); paint(); root.querySelector('#chat-in').focus(); });
    if (!loading) ta.focus({ preventScroll: true });
  }

  /* the AI writes light markdown: show bold, italic and bullets, everything else stays escaped text */
  function md(t) {
    return esc(t)
      .replace(/^[ \t]*[*-][ \t]+/gm, '• ')
      .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\n]+?)\*(?!\w)/g, '$1<em>$2</em>');
  }

  async function ask(text) {
    text = text.trim(); if (!text || loading) return;
    msgs.push({ role: 'user', content: text }); err = ''; loading = true; LS.set('dh_chat', msgs); paint();
    const ep = window.DH_CONFIG && window.DH_CONFIG.aiEndpoint;
    try {
      if (!ep) throw new Error('no-endpoint');
      const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: msgs.slice(-16), lang: DH.lang, context: context() }) });
      if (!r.ok) throw new Error(r.status === 429 ? 'rate' : 'http');
      const j = await r.json(); const reply = (j.reply || j.text || '').trim();
      if (!reply) { err = L('Gagal mendapatkan tanggapan. Coba kirim ulang pertanyaanmu.', 'Failed to get a response. Try sending your question again.'); }
      else msgs.push({ role: 'assistant', content: reply });
    } catch (e) {
      err = e.message === 'rate' ? L('Teman Diskusi AI sedang menerima banyak pertanyaan. Tunggu sekitar satu menit, lalu kirim lagi.', 'The AI discussion partner is getting a lot of questions. Wait about a minute, then send again.')
        : e.message === 'no-endpoint'
        ? L('Kesalahan saat mengirim pesan: Teman Diskusi AI belum tersambung ke server. Pesanmu tersimpan di sini; sementara itu, bawa pertanyaan ini ke Guru BK atau lihat Info Kampus.', 'Error sending message: the AI discussion partner is not connected to a server yet. Your message is kept here; meanwhile, take this question to your counsellor or open Campus info.')
        : L('Kesalahan saat mengirim pesan. Periksa koneksimu lalu coba lagi.', 'Error sending message. Check your connection and try again.');
    }
    loading = false; LS.set('dh_chat', msgs); paint();
  }

  document.addEventListener('DOMContentLoaded', paint);
  document.addEventListener('dh:lang', paint);
})();
