# Menyalakan bagian online Dermaga Harapan

Situs ini statis: bisa ditaruh di GitHub Pages. Dua bagian butuh "server kecil" di luar GitHub:

| Bagian | Di mana | Isi `assets/app/config.js` |
|---|---|---|
| Spreadsheet hasil tes | Google Apps Script di spreadsheet tim | `sheetEndpoint` |
| AI Labs (Google Gemini, paket gratis selama masa beta) | Cloudflare Worker (gratis untuk pemakaian kecil) | `aiEndpoint` |

Kunci API Gemini **tidak boleh** ditaruh di situs: GitHub Pages bisa dibaca siapa saja. Kunci itu hanya disimpan di Cloudflare sebagai secret.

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

Tautan hasil masuk ke dua kolom terakhir tab itu. QR-nya masuk ke tab "QR Hasil", yang dibuat sendiri oleh skrip saat pengisi pertama masuk.

### Memperbarui skrip (URL tetap sama)

1. Ekstensi > Apps Script, ganti seluruh isi `Code.gs` dengan `_dev/backend/sheet.gs`, simpan.
2. Terapkan > Kelola penerapan > ikon pensil > Versi: Versi baru > Terapkan.

Jangan pilih "Penerapan baru": alamatnya akan berganti dan situs tidak lagi terhubung.

## 2. AI Labs

Yang dibutuhkan:
- Akun Cloudflare (gratis).
- Kunci API Gemini dari Google AI Studio (aistudio.google.com, menu "Get API key"). Untuk masa beta cukup paket gratis: tidak perlu kartu kredit, tetapi ada batas jumlah pertanyaan per menit dan per hari (lihat angkanya di AI Studio).
- Catatan data: di paket gratis, Google boleh memakai isi percakapan untuk mengembangkan produknya. Karena itu paket gratis hanya untuk uji coba bersama beta tester. Sebelum dibuka untuk siswa umum, aktifkan penagihan (paket berbayar, percakapan tidak dipakai Google) atau cantumkan hal ini di kebijakan privasi.
- Model yang dipakai diatur di `GEMINI_MODEL` dalam `wrangler.toml` (sekarang `gemini-3.8-flash`). Kalau Google mengganti nama atau menghentikan model itu, cukup ubah baris tersebut lalu deploy ulang.

Langkah (dari folder `_dev/backend/ai-worker`):

```
npm install
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Sebelum deploy, ubah `ALLOWED_ORIGINS` di `wrangler.toml` ke alamat GitHub Pages situs ini. Setelah deploy, wrangler menampilkan alamat seperti `https://dermaga-ai.NAMA.workers.dev`. Alamat itulah yang diisi ke `aiEndpoint`.

Pengaman yang sudah terpasang:
- hanya menerima permintaan dari alamat situs sendiri;
- maksimal 10 pertanyaan per menit per pengunjung;
- jawaban dibatasi panjangnya;
- kalau Gemini menolak atau memblokir sebuah pertanyaan, siswa mendapat pesan sopan untuk bertanya soal jurusan, karier, atau cara belajar;
- konselor hanya membahas pendidikan dan karier.

## 3. GitHub Pages

Repo publik, cabang `main`, folder root. Alamatnya akan berbentuk `https://dermaga-harapan.github.io/`.
