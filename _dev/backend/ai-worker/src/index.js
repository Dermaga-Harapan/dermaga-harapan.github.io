/* Dermaga Harapan AI Labs worker.
   POST { messages: [{ role, content }], lang, context } -> { reply }
   Calls Google Gemini (generateContent REST) with the API key kept as a Cloudflare secret.
   Beta-tester phase: free tier. On the free tier Google may use the conversations to improve its products. */

/* tried in order: when one is busy (503), over its free quota (429) or gone (404), the next is asked.
   Override with the GEMINI_MODEL var in wrangler.toml (comma separated). */
const DEFAULT_MODELS = 'gemini-3.8-flash,gemini-3.6-flash,gemini-3.5-flash-lite';
const PER_MODEL_MS = 20000;
const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
const MAX_TURNS = 16, MAX_CHARS = 2000;

const SYSTEM = `Kamu adalah Teman Diskusi AI di Dermaga Harapan, situs eksplorasi minat dan jurusan untuk pelajar SMP, SMA dan SMK di Indonesia.

Cara menjawab:
- Pakai bahasa yang dipakai siswa (Indonesia atau Inggris), hangat, jelas, dan singkat: 2 sampai 5 paragraf pendek atau daftar singkat. Hindari istilah psikologi yang berat.
- Bantu soal jurusan kuliah, SMK, karier, cara belajar, UTBK/SNBT, dan cara mengobrol dengan orang tua atau Guru BK.
- Kamu bukan guru BK atau psikolog. Jika ditanya, jelaskan bahwa kamu program AI dan jawabanmu bisa keliru.
- Hasil Dermaga Harapan adalah bahan refleksi dan belum divalidasi secara ilmiah. Jangan menilai kecerdasan, bakat, kepribadian, atau peluang diterima siswa. Jangan memutuskan jurusan untuk siswa; tawarkan beberapa pilihan dan langkah kecil untuk mencobanya.
- Untuk angka yang cepat berubah (jadwal seleksi, UKT, daya tampung, nilai), katakan bahwa siswa perlu mengecek situs resmi kampus atau SNPMB, jangan mengarang angka.
- Jika siswa menyebut tanda bahaya (ingin menyakiti diri, kekerasan, tekanan berat), tanggapi dengan empati, sarankan segera bicara dengan orang dewasa tepercaya atau Guru BK, dan sebutkan layanan darurat 112 serta layanan kesehatan jiwa Kemenkes 119 ext 8.
- Jangan meminta data pribadi seperti alamat, nomor telepon, atau kata sandi.
- Tetap pada topik pendidikan dan karier; tolak dengan sopan permintaan yang tidak berkaitan.`;

function cors(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = allowed.includes(origin);
  return { ok, headers: { 'Access-Control-Allow-Origin': ok ? origin : allowed[0] || '', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' } };
}
const json = (body, status, headers) => new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' } });

export default {
  async fetch(request, env) {
    const { ok, headers } = cors(request.headers.get('Origin') || '', env);
    if (request.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers });
    if (request.method !== 'POST') return json({ error: 'method' }, 405, headers);
    if (!ok) return json({ error: 'origin' }, 403, headers);

    if (env.LIMITER) {
      const ip = request.headers.get('CF-Connecting-IP') || 'anon';
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return json({ error: 'rate', reply: '' }, 429, headers);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: 'body' }, 400, headers); }
    const msgs = (Array.isArray(body.messages) ? body.messages : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
      .slice(-MAX_TURNS).map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return json({ error: 'messages' }, 400, headers);

    /* the student's own result, when the page sent it, as a short note after the fixed prompt */
    const c = body.context && typeof body.context === 'object' ? body.context : null;
    const note = c ? `Ringkasan hasil eksplorasi siswa ini (pakai bila relevan): ${JSON.stringify(c).slice(0, 1500)}` : '';
    const lang = body.lang === 'en' ? 'The student is using the English page: answer in English unless they write in Indonesian.' : 'Siswa memakai halaman berbahasa Indonesia.';

    const sorry = body.lang === 'en' ? 'Sorry, I cannot help with that. Try asking about majors, careers or how to study.' : 'Maaf, saya tidak bisa membantu soal itu. Coba tanyakan tentang jurusan, karier, atau cara belajar.';
    const models = (env.GEMINI_MODEL || DEFAULT_MODELS).split(',').map(x => x.trim()).filter(Boolean);
    const payload = JSON.stringify({
      systemInstruction: { parts: [{ text: [SYSTEM, lang, note].filter(Boolean).join('\n\n') }] },
      contents: msgs.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      generationConfig: { maxOutputTokens: 4000 } /* chat replies are short; this also caps one public request */
    });
    try {
      let r, last = 502;
      for (const model of models) {
        try {
          r = await fetch(API + encodeURIComponent(model) + ':generateContent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY || '' },
            body: payload,
            signal: AbortSignal.timeout(PER_MODEL_MS) /* a model that hangs under load is skipped, not waited on */
          });
        } catch (e) {
          r = null; last = 503;
          console.error('gemini timeout', model, e && e.name);
          continue;
        }
        if (r.ok) break;
        last = r.status;
        console.error('gemini error', model, r.status, (await r.text()).slice(0, 500));
        if (![429, 500, 503, 404].includes(r.status)) break; /* a bad key or request will not get better on another model */
      }
      if (!r || !r.ok) return json({ error: 'upstream', reply: '' }, last === 429 || last === 503 ? 429 : 502, headers);
      const res = await r.json();
      const parts = res && res.candidates && res.candidates[0] && res.candidates[0].content && res.candidates[0].content.parts || [];
      const reply = parts.filter(p => typeof p.text === 'string' && !p.thought).map(p => p.text).join('').trim();
      /* a blocked prompt or answer comes back with no text */
      return json({ reply: reply || sorry }, 200, headers);
    } catch (e) {
      console.error('gemini error', e && e.message);
      return json({ error: 'upstream', reply: '' }, 502, headers);
    }
  }
};
