# Bank soal v2: corong rumpun → bidang → jurusan

Pegangan untuk menulis dan memasang bank soal v2 Dermaga Harapan. Bank v1 (30 soal, q01–q30) tetap utuh dan tetap jadi bawaan sampai v2 dinyalakan; hasil lama yang tersimpan di tautan dan sertifikat tetap terbaca.

Riset dasarnya: `reports/Bank soal corong rumpun jurusan.md` dan catatan di `research_notes/Bank soal corong rumpun jurusan/`.

## 1. Alur seorang siswa (selalu 30 soal, sejak v121)

| Tahap | Lingkaran | Soal | Isi kartu |
|---|---|---|---|
| 1 | Besar | 12 soal, sama untuk semua: q01–q05 dan q10 dari v1, ditambah B01–B06; lalu C00, siswa memilih rumpun | Setiap kartu mewakili satu dari 8 rumpun |
| 2 | Tengah | 7 soal rumpun utama; jika dua rumpun bersaing, 4 + 3 | Kartu mewakili bidang; 1–2 kartu adalah "jendela samping" ke rumpun lain |
| 3 | Kecil | 3 soal untuk tiap 3 bidang teratas = 9 soal, bergiliran | Kartu mewakili jurusan di dalam bidang itu |
| — | Penentu | P00, 1 soal | Satu kartu kegiatan untuk masing-masing dari 8 jurusan terkuat, urutan acak, tanpa nama jurusan |

Hasil yang disimpan sebelum v121 berisi 22–26 soal dan tetap dibaca dengan nilai yang sama.

Tautan hasil menyimpan nomor soal menurut urutannya di bank (C00 = 099, P00 = 098). Karena itu soal baru hanya boleh ditambahkan di AKHIR bank (`bank/tambahan.json`), tidak pernah disisipkan.

## 2. Pohon (8 rumpun, 35 bidang, 161 jurusan katalog)

Diambil dari `research_notes/Bank soal corong rumpun jurusan/taksonomi_rumpun.md` bagian "Tree". Kode rumpun dan bidang di bawah ini dipakai di semua berkas.

- **S Sains & Matematika**: S1 Matematika, Statistika & Data · S2 Fisika, Kimia & Antariksa · S3 Biologi & Bioteknologi · S4 Bumi, Laut, Cuaca & Geografi
- **T Teknik & Teknologi**: T1 Komputer & Informatika · T2 Sipil, Arsitektur, Lingkungan & Wilayah · T3 Mesin, Elektro & Industri · T4 Proses, Material, Energi & Tambang
- **K Kesehatan**: K1 Kedokteran (manusia, gigi, hewan) · K2 Perawatan, Terapi & Gerak Tubuh · K3 Obat & Gizi · K4 Kesehatan Masyarakat & Manajemen Kesehatan
- **P Pertanian, Pangan & Hayati**: P1 Tanaman & Hutan · P2 Ternak & Perikanan · P3 Pangan & Teknologi Pertanian · P4 Agribisnis & Sosial-Ekonomi Pertanian
- **E Ekonomi & Bisnis**: E1 Ilmu Ekonomi · E2 Manajemen, Bisnis, Pemasaran & Administrasi · E3 Akuntansi, Pajak, Keuangan & Asuransi · E4 Pariwisata & Perhotelan
- **H Sosial, Hukum & Humaniora**: H1 Politik, Pemerintahan & HI · H2 Hukum · H3 Masyarakat & Perilaku Manusia · H4 Komunikasi, Media & Informasi · H5 Bahasa, Sejarah, Budaya & Agama
- **D Pendidikan & Keguruan**: D1 Guru PAUD & SD · D2 Guru Sains, Matematika & Komputer · D3 Guru Bahasa, IPS, PPKn & Agama · D4 Guru Seni, Olahraga & Kejuruan · D5 Ilmu Pendidikan & Layanan Belajar
- **A Seni, Desain & Kreatif**: A1 Seni Rupa, Kriya & Kuratorial · A2 Seni Pertunjukan · A3 Desain · A4 Film, Animasi, Siaran & Iklan · A5 Mode, Rias & Kuliner

Daftar id jurusan per bidang ada di catatan taksonomi. Semua id jurusan harus persis sama dengan id di `_dev/app-source/src/data/indonesianMajorsCatalog.ts`.

## 3. Jumlah soal bank v2 (167)

| Jenis | Kode | Jumlah |
|---|---|---|
| Pengarah (tahap 1) | B01–B06 | 6 |
| Tengah (tahap 2) | M-S-1 … M-A-7 (7 per rumpun) | 56 |
| Kecil (tahap 3) | J-S1-1 … J-A5-3 (3 per bidang) | 105 |

43 soal terakhir (M-x-7 dan J-xx-3) dan 161 kartu penentu ditulis di `tulis/*.txt`; `node _dev/corong/tulis.cjs` mengubahnya menjadi `bank/tambahan.json` dan `penentu.json`, lalu `build-bank.cjs` memasangnya.

## 4. Ciri khas soal Dermaga Harapan (wajib)

1. **Studi kasus ringan.** Batang soal adalah satu situasi sehari-hari remaja Indonesia: sekolah, kelas, OSIS, pensi, kantin, grup WhatsApp kelas, rumah, warung keluarga, kampung, pasar, posyandu, liburan, hobi, media sosial. Paling banyak 30 kata, sudut pandang "kamu", diakhiri pertanyaan yang menanyakan **bagian mana yang paling seru/paling ingin kamu kerjakan**, bukan "apa yang seharusnya dilakukan".
2. **Siswa belum tahu ilmunya.** Jangan pakai nama jurusan, nama pekerjaan, atau istilah teknis di batang soal maupun kartu. Kartu berisi **kegiatan** yang bisa dibayangkan anak SMP. Contoh salah: "Merancang struktur beton bertulang". Contoh benar: "Memastikan jembatan bambu buatan kelasmu kuat diinjak".
3. **Delapan kartu sama menariknya.** Tidak ada kartu yang terdengar lebih pintar, lebih bergengsi, atau lebih "benar". Panjang kartu kira-kira setara.
4. **Netral.** Netral gender, ekonomi, kota/desa, dan agama. Situasi bisa di kota atau di desa. Kalau menyebut tempat ibadah, tulis "rumah ibadah" atau beri pilihan yang inklusif.
5. **Bahasa setingkat SMP.** Kalimat pendek, kata sehari-hari, tanpa singkatan asing yang tidak dijelaskan.
6. **Satu kartu, satu sinyal.** Setiap kartu menunjuk ke satu tujuan utama (rumpun, bidang, atau jurusan). Kartu boleh punya tujuan kedua dengan bobot kecil.

## 5. Bentuk data (JSON)

Setiap penulis menghasilkan satu berkas JSON: sebuah array soal.

```json
{
  "id": "M-K-1",
  "stage": "mid",            // "router" | "mid" | "small"
  "rumpun": "K",             // rumpun pemilik soal (router: null)
  "bidang": null,            // untuk "small": kode bidang, misalnya "K1"
  "q": { "id": "Batang soal...", "en": "Question stem..." },
  "img": { "scene": "Deskripsi adegan dalam bahasa Indonesia", "prompt": "English scene description for the illustrator, 1-3 sentences, no style words" },
  "opts": [
    {
      "k": "A",
      "t":    { "id": "Label pendek ≤ 32 huruf", "en": "Short label" },
      "full": { "id": "Kalimat kartu lengkap, diawali kata kerja, ≤ 110 huruf", "en": "..." },
      "mean": { "id": "Artinya: 1–2 kalimat, diawali 'Kamu ...'", "en": "..." },
      "ex":   { "id": "Contoh sehari-hari, 1 kalimat", "en": "..." },
      "note": { "id": "Penjelasan: tidak harus sudah jago/punya ...", "en": "..." },
      "calm": { "id": "Kalimat penenang, 1 kalimat", "en": "..." },
      "icon": "nama-ikon-lucide",
      "w": { "social": 3, "communication": 2 },
      "to": { "bidang": { "K2": 3 } }
    }
  ]
}
```

- `opts` selalu 8 kartu, `k` A–H.
- `w`: bobot 17 kompetensi, 1–3 kompetensi, nilai 1–3. Id kompetensi: analytical, quantitative, spatial, systems, scientific, creative, social, communication, structured, reflective, initiative, adaptability, persistence, curiosity, problem_solving, leadership, collaboration.
- `to`: tujuan kartu.
  - router: `{ "rumpun": { "K": 3 } }` — delapan kartu B01–B06 mewakili delapan rumpun, satu kartu per rumpun, urutan rumpun diacak antar soal.
  - mid: `{ "bidang": { "K2": 3 } }`; kartu jendela samping: `{ "rumpun": { "T": 2 } }`.
  - small: `{ "majors": { "med_keperawatan": 3, "med_kebidanan": 1 } }`; kartu jendela samping ke bidang tetangga: `{ "bidang": { "K4": 2 } }`.
- `icon`: harus ada di `_dev/corong/lucide-names.txt`.
- `img.prompt`: hanya isi adegan (siapa, di mana, sedang apa). Gaya gambar ditambahkan otomatis. Tokohnya remaja Indonesia (SMP/SMA), sebagian siswi berjilbab, seragam putih-abu/putih-biru atau pakaian santai; latar Indonesia. Tanpa tulisan di gambar.

## 6. Penilaian v2 (ringkas)

- Skor rumpun tahap 1 dinormalisasi: perolehan tiap rumpun dibagi bobot maksimum yang bisa ia dapat dari soal yang sudah dijawab. Soal v1 (q01–q05, q10) hampir tidak punya kartu K, P, D (total bobot S 22, H 26, K 3, P 3), jadi tanpa normalisasi rumpun itu kalah sejak awal. Peta v1 juga hanya diberi bobot 0,5× dibanding B01–B06.
- Jendela samping boleh menunjuk bidang di rumpun lain (`{bidang:{E2:2}}`) atau langsung ke jurusan rumah-ganda (`{majors:{med_kedokteran_hewan:2}}`). Mesin menerima keduanya: bidang lain menambah skor bidang itu dan rumpunnya (½), jurusan langsung menambah skor jurusan itu.
- Kompetensi dari `w` tetap dihitung seperti v1, jadi profil kebiasaan, RIASEC, gaya belajar, dan laporan lain tetap jalan.
- Skor corong: rumpun (tahap 1) → bidang (tahap 2) → jurusan (tahap 3). Skor jurusan = 0,6 × skor corong + 0,4 × kecocokan profil kompetensi v1.
- Rekomendasi 1: jurusan teratas. Rekomendasi 2: jurusan teratas dari bidang lain (boleh dari rumpun yang sama). Rekomendasi 3: jurusan teratas dari rumpun kedua atau jalur eksplorasi.
- Cita-cita siswa ditampilkan terpisah ("jurusan impianmu ada di peringkat …") dan hanya menambah nilai kecil saat skor berdekatan.

## 7. Sakelar dan cadangan

- `bank: 'v1' | 'v2'` di `assets/app/config.js`. Bawaan `v1`.
- `tes.html?bank=v2` untuk mencoba v2 tanpa mengubah bawaan.
- Tag git `v107-sebelum-corong` menandai keadaan sebelum pekerjaan ini.

## v122: delapan jurusan tambahan
- Tujuh bidang (S1, T1, T3, E2, E3, K3, A2) punya versi kedua soal jurusan, nomor 4-6, ditulis di `tulis/versi.txt` sebagai selisih dari soal 1-3. Soal lama tetap disimpan untuk hasil lama.
- Jurusan baru ditandai `addedLater` di katalog. Jurusan itu hanya ikut direkomendasikan kalau bidangnya ditanyakan dengan versi kedua; selain itu hanya tampil di katalog (`laterMajorMatches`).
- `pohon.json` sekarang sumber utama pembagian bidang (tidak lagi dibangun dari catatan riset).
