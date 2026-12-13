/* Dermaga Harapan AI Labs worker.
   POST { messages: [{ role, content }], lang, context } -> { reply }
   Calls Claude Sonnet 5.5 with the API key kept as a Cloudflare secret. */
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-sonnet-5-5';
const MAX_TURNS = 16, MAX_CHARS = 2000;

const SYSTEM = `Kamu adalah Konselor AI di Dermaga Harapan, situs eksplorasi minat dan jurusan untuk pelajar SMP, SMA dan SMK di Indonesia.

Cara menjawab:
- Pakai bahasa yang dipakai siswa (Indonesia atau Inggris), hangat, jelas, dan singkat: 2 sampai 5 paragraf pendek atau daftar singkat. Hindari istilah psikologi yang berat.
- Bantu soal jurusan kuliah, SMK, karier, cara belajar, UTBK/SNBT, dan cara mengobrol dengan orang tua atau Guru BK.
- Hasil Dermaga Harapan adalah bahan refleksi, bukan diagnosis atau vonis. Jangan memutuskan jurusan untuk siswa; tawarkan beberapa pilihan dan langkah kecil untuk mencobanya.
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
    const note = c ? `Ringkasan hasil asesmen siswa ini (pakai bila relevan): ${JSON.stringify(c).slice(0, 1500)}` : '';
    const lang = body.lang === 'en' ? 'The student is using the English page: answer in English unless they write in Indonesian.' : 'Siswa memakai halaman berbahasa Indonesia.';

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    try {
      const res = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 4000, /* chat replies are short; this also caps the cost of one public request */
        output_config: { effort: 'low' },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: [
          { type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } },
          { type: 'text', text: [lang, note].filter(Boolean).join('\n\n') }
        ],
        messages: msgs
      });
      if (res.stop_reason === 'refusal') return json({ reply: body.lang === 'en' ? 'Sorry, I cannot help with that. Try asking about majors, careers or how to study.' : 'Maaf, saya tidak bisa membantu soal itu. Coba tanyakan tentang jurusan, karier, atau cara belajar.' }, 200, headers);
      const reply = res.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      return json({ reply }, 200, headers);
    } catch (e) {
      const status = e instanceof Anthropic.RateLimitError ? 429 : e instanceof Anthropic.APIError ? 502 : 500;
      console.error('claude error', status, e && e.message);
      return json({ error: 'upstream', reply: '' }, status, headers);
    }
  }
};
