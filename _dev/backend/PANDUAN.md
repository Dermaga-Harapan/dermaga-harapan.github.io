# Menyalakan bagian online Dermaga Harapan

Situs ini statis: bisa ditaruh di GitHub Pages. Dua bagian butuh "server kecil" di luar GitHub:

| Bagian | Di mana | Isi `assets/app/config.js` |
|---|---|---|
| Spreadsheet hasil tes | Google Apps Script di spreadsheet tim | `sheetEndpoint` |
| AI Labs (Claude Sonnet 5.5) | Cloudflare Worker (gratis untuk pemakaian kecil) | `aiEndpoint` |

Kunci API Claude **tidak boleh** ditaruh di situs: GitHub Pages bisa dibaca siapa saja. Kunci itu hanya disimpan di Cloudflare sebagai secret.

## 1. Spreadsheet (sekitar 5 menit)

1. Buka spreadsheet "Dermaga Harapan Master Sheets".
2. Klik Ekstensi > Apps Script.
3. Hapus isi `Code.gs`, tempel isi file `_dev/backend/sheet.gs`, lalu simpan.
4. Klik Terapkan > Penerapan baru. Pilih jenis "Aplikasi web".
   - Jalankan sebagai: Saya
   - Yang memiliki akses: Siapa saja
5. Klik Terapkan dan izinkan aksesnya.
6. Salin URL aplikasi web (berakhiran `/exec`) dan kirim ke Claude, atau tempel sendiri ke `sheetEndpoint` di `assets/app/config.js`.

Setiap tes yang selesai akan menambah satu baris di tab "Form Responses 1", dengan kolom yang sama seperti baris contoh yang sudah ada.

## 2. AI Labs

Yang dibutuhkan:
- Akun Cloudflare (gratis).
- Kunci API Claude dari console.anthropic.com (akun Console, terpisah dari claude.ai). Pemakaian dibayar per token: Claude Sonnet 5.5 sekitar US$2 per 1 juta token masuk dan US$10 per 1 juta token keluar. Pasang batas belanja bulanan di Console.

Langkah (dari folder `_dev/backend/ai-worker`):

```
npm install
npx wrangler login
npx wrangler secret put ANTHROPIC_API_KEY
npx wrangler deploy
```

Sebelum deploy, ubah `ALLOWED_ORIGINS` di `wrangler.toml` ke alamat GitHub Pages situs ini. Setelah deploy, wrangler menampilkan alamat seperti `https://dermaga-ai.NAMA.workers.dev`. Alamat itulah yang diisi ke `aiEndpoint`.

Pengaman yang sudah terpasang:
- hanya menerima permintaan dari alamat situs sendiri;
- maksimal 10 pertanyaan per menit per pengunjung;
- jawaban dibatasi panjangnya;
- konselor hanya membahas pendidikan dan karier.

## 3. GitHub Pages

Repo publik, cabang `main`, folder root. Alamatnya akan berbentuk `https://NAMA-GITHUB.github.io/NAMA-REPO/`.
