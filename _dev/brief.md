# Prompt Desain Ulang — Dermaga Harapan

> Disusun dari code versi terbaru (`dermaga-harapan (5).zip`). Isinya hanya alur, isi layar, dan perilaku.
> Elemen 3D, ilustrasi, maskot, efek suara, animasi dekoratif, dan gaya visual lama sengaja tidak disertakan.

---

## Prompt

Rancang ulang dari nol antarmuka web **Dermaga Harapan**, platform eksplorasi potensi diri untuk pelajar Indonesia (SMP kelas 7 sampai SMA/SMK kelas 12, termasuk gap year). Siswa mengisi biodata singkat, membaca panduan, menjawab asesmen minat dan gaya berpikir yang adaptif, lalu menerima laporan refleksi berisi kekuatan, gaya belajar, ide karier, dan arah jurusan.

Prinsip produk yang harus terasa di seluruh desain:
- Ini **bukan ujian dan bukan vonis jurusan**. Tidak ada jawaban benar atau salah. Hasil adalah bahan refleksi.
- Nada bahasa hangat, santai, dan menyemangati, cocok untuk remaja.
- **Dua bahasa (Indonesia dan Inggris)**, bisa diganti kapan saja tanpa kehilangan progres.
- Harus nyaman di HP (lebar 360–390 px) sekaligus di desktop.
- Jangan pakai elemen 3D, maskot, ilustrasi dekoratif, atau ornamen. Fokus pada kejelasan alur dan keterbacaan.

### 0. Kerangka global (ada di semua layar)

**Header**
- Logo + nama "Dermaga Harapan" + subjudul "Eksplorasi Potensi Pelajar". Klik logo kembali ke beranda dan **menghapus semua isian serta jawaban**.
- Tombol navigasi: "Info Kampus", "Tentang Kami", "AI Labs".
- Tombol "Ulangi Tes" hanya muncul di halaman hasil.
- Saklar bahasa ID / EN.

**Footer**
- Nama platform dan kalimat "Alat refleksi untuk membantumu memikirkan masa depan, bukan vonis."
- Tautan "Info Kampus & Biaya Kuliah" dan "Tentang Kami & Riset PISA".
- Keterangan "30 SOAL • 8 PILIHAN • BILINGUAL" dan hak cipta "2026 Dermaga Harapan - All Rights Reserved".

**Notifikasi singkat (toast)** muncul beberapa detik di pojok layar untuk momen penting: progres tersimpan, satu bab selesai, 10 soal inti selesai, asesmen selesai, dokumen berhasil diunduh.

---

### 1. Beranda + Formulir Biodata (langkah 1 dari 2)

Dua kolom di desktop, bertumpuk di HP.

**Kolom kiri: perkenalan**
- Label kecil "Kompas Pemahaman Diri" dan tautan "Baca Misi & Riset Kami" (ke halaman Tentang Kami).
- Judul: "Sebelum Pilih Arah, **Kenali Kompasmu.**"
- Subjudul: "Bukan tes kaku atau vonis jurusan. Ruang eksplorasi interaktif untuk melihat potensi, pola pikir, dan cara belajarmu secara transparan."
- Empat label poin: "Bebas Dikotomi Jurusan", "Berbasis Bukti Pilihan", "Tanpa Jawaban Salah", "30 Pertanyaan • 8 Pilihan Masing-Masing".
- **Contoh Peta Potensi Siswa**: grid 6 kartu profil contoh (nama + label minat). Klik salah satu langsung membuka halaman hasil milik profil itu tanpa mengisi tes. Satu kartu bertanda khusus "Uji Pendiri". Profil contoh: Profil Uji Pendiri, Rasyid, Alya, Bintang, Nadia, Dira (SMP Kelas 9).

**Kolom kanan: formulir "Ayo Mulai Eksplorasi!"**
- Subjudul: "Isi identitas singkatmu sebelum memulai asesmen."
- Tombol "Kosongkan" (muncul hanya jika ada isian) dan saklar bahasa di dalam kartu.
- Kolom:
  1. **Nama** (opsional; jika kosong, sistem memakai "Siswa Penjelajah").
  2. **Asal Sekolah** (wajib, bertanda bintang).
  3. **Kelas** (dropdown: Kelas 7, 8, 9 (SMP); Kelas 10, 11, 12 (SMA/SMK); Gap Year). Memilih kelas otomatis mengisi jenjang.
  4. **Jenjang Pendidikan** (dropdown: SMP, SMA, SMK, Lainnya).
  5. **Aspirasi / Cita-cita Singkat** (opsional, maksimal 300 karakter, dengan penghitung karakter).
- **Kotak privasi**: penjelasan data apa yang dikumpulkan dan untuk apa, ditambah penegasan bahwa ini alat refleksi, bukan diagnosis. Di bawahnya ada kotak centang persetujuan (wajib).
- Tombol utama: "Mulai Eksplorasi Sekarang →".

**Validasi**
- Sekolah kosong: kolom ditandai merah dengan pesan "Mohon isi nama asal sekolahmu terlebih dahulu."
- Persetujuan belum dicentang: pesan "Harap setujui pemberitahuan privasi data untuk melanjutkan."

---

### 2. Panduan Singkat (langkah 2 dari 2)

- Label "Panduan Singkat · Langkah 2 dari 2".
- Judul "5 Tips Singkat Sebelum Mulai" dan subjudul ajakan membaca sekilas.
- **Kartu ringkasan profil** di samping judul: nama, sekolah, jenjang dan kelas, dengan status "Siap".
- Info durasi: "Tes ini membaca kebiasaan, logika, dan minatmu secara bertahap, biasanya 8–12 menit."
- **5 kartu tips** bernomor (01–05), masing-masing berisi judul, label kecil, dan satu kalimat:
  1. Jawab Apa Adanya (Bebas Salah): pilih yang paling mirip kebiasaanmu, bukan yang terdengar paling keren.
  2. Baca Pola Dengan Santai (Pola & Logika): amati petunjuk soal angka atau pola pelan-pelan.
  3. Bisa Balik & Ganti (Navigasi Bebas): pilih satu kartu lalu klik Lanjut, atau tekan Kembali untuk revisi.
  4. Soal Menyesuaikan (Alur Adaptif): soal berikutnya menyesuaikan pilihanmu.
  5. Klik "Detail" Kalau Bingung (Bantuan Cepat): setiap pilihan punya judul singkat dan tombol Detail.
- **Pemberitahuan pencatatan**: "Sesi baru dicatat saat kamu klik Mulai Tes. Tombol Kembali tidak menghapus biodatamu."
- Dua tombol: "← Kembali ke biodata" (kembali ke formulir dengan isian tetap utuh) dan **"Saya Mengerti, Mulai Tes"** (tombol utama; berubah menjadi "Menyiapkan Asesmen..." saat diproses).

---

### 3. Layar Asesmen

Satu pertanyaan per layar, dalam satu kartu besar.

**Baris atas**
- Label bab (contoh "BAB 03") dan judul bab.
- Tombol "Simpan" (menyimpan progres dan menampilkan toast "N jawaban tersimpan").
- Tombol "Simpan & Jeda" (menyimpan lalu keluar ke beranda).

**Panel progres**
- "Pertanyaan X dari 30" dan persentase selesai.
- Label tahap: Tahap 1 "Fondasi Minat Inti" (soal 1–10), Tahap 2 "Eksplorasi Adaptif" (11–23), Tahap 3 "Penajaman Jurusan" (24–30).
- Batang progres dengan penanda tiap 5 soal.
- **Stepper 6 bab** dengan nama pendek: Minat Alami, Gaya Berpikir, Resiliensi, Sosial & Tim, Karya & Cipta, Penajaman Jurusan. Bab aktif disorot. Di HP cukup tampil "Bab X / 6: nama bab".
- Satu kalimat penyemangat yang berganti sesuai progres (contoh: "Separuh jalan tercapai!", "Pertanyaan penutup!").

**Kepala soal**
- Nomor soal dan label tahap: "Tahap Inti (1–10)" atau "Eksplorasi Adaptif Terarah".
- **Teks pertanyaan** besar dan menonjol. Teks lengkap ke-30 pertanyaan dan ke-240 pilihan jawaban ada di **Lampiran A** di bawah; gunakan teks itu apa adanya.

**8 kartu pilihan** (grid 2 kolom di desktop, 1 kolom di HP). Setiap kartu berisi:
- Huruf A–H.
- **Judul singkat 3–5 kata** dan, jika ada, label kecil.
- Tombol "Detail". Membuka laci penjelasan di dalam kartu **tanpa memilih kartu itu**. Isi laci: kalimat pilihan lengkap, maksudnya, "Contoh sehari-hari", "Catatan penting", dan satu kalimat penenang. Ada tombol "Tutup".
- Di bagian bawah kartu: status "Pilih opsi ini" atau "✓ Terpilih".
- Hanya satu pilihan per soal. Kartu terpilih harus sangat jelas bedanya. Bisa dipilih dengan klik atau keyboard (Enter/Spasi).

**Navigasi bawah**
- Pengingat: "Pilih pendekatan yang paling alami bagi dirimu. Tidak ada jawaban salah."
- Tombol "← Kembali" (tidak tampil di soal pertama) dan "Lanjutkan →".
- Di soal terakhir, tombol utama menjadi **"Selesaikan & Terbitkan Peta Potensi"**, disertai label "Ini adalah pertanyaan penutup!".

**Status dan aturan**
- Klik "Lanjutkan" sebelum memilih: muncul peringatan "Pilih salah satu pilihan terlebih dahulu sebelum melanjutkan." Tombol Lanjutkan tampil lebih pudar selama belum ada pilihan.
- Mengubah jawaban di soal sebelumnya: muncul info "Pertanyaan adaptif lanjutan akan disesuaikan berdasarkan pilihan terbarumu."
- **Alur adaptif**: soal 1–10 selalu sama (Bab 1 dan 2). Mulai soal 11, sistem memilih soal berikutnya dari Bab 3–6 berdasarkan jawaban sebelumnya. Karena itu urutan bab bisa melompat, dan stepper mengikuti bab soal yang sedang tampil. Maksimal 30 soal.
- **Selesai lebih awal**: mulai soal ke-24, jika data dinilai sudah cukup, muncul banner "Kecukupan informasi telah tercapai…" dengan tombol "Lihat Hasil Sekarang (Informasi Cukup)".
- Toast saat pindah bab, saat 10 soal inti selesai, dan saat asesmen selesai.

---

### 4. Hasil tahap 1: Kilas Cerita (5 slide, gaya "story")

Muncul otomatis setelah asesmen selesai.

**Kerangka**
- Batang progres 5 segmen di atas, dengan label "Kilas X dari 5" dan nama slide.
- Saklar bahasa dan tombol "Lewati ke Laporan Lengkap".
- Navigasi "Sebelumnya" / "Lanjut", geser (swipe) di HP, dan tombol panah di keyboard.

**Isi slide**
1. **Gaya pikir utama**: "Hai {nama}, ini gaya pikirmu", nama dan deskripsi gaya pikir teratas, ditambah 3 gaya pendukung.
2. **3 Kebiasaan Terkuatmu**: tiga kekuatan teratas, masing-masing dengan nama dan contoh kebiasaan sehari-hari.
3. **Cara paling nyambung buatmu belajar**: mode belajar utama, penjelasan singkat, dan 2 trik belajar yang bisa dicoba minggu ini.
4. **Arah sesuai jenjang**. Isinya berbeda tergantung kelas:
   - SMP: rekomendasi SMA atau SMK beserta alasannya, dan jurusan SMK paling cocok jika memilih SMK.
   - Kelas 10–11: mapel pilihan yang mendukung dan gambaran awal karier atau jurusan.
   - Kelas 12 / Gap Year: Ide Karier #1 dan Jurusan #1 beserta alasan kecocokannya.
5. **Kartu Kilas Potensi {nama}**: ringkasan Kebiasaan Utama, Kekuatan #1, dan Cara Belajar Pas. Di slide ini juga ada:
   - Penilaian akurasi (slider 0–100%).
   - Tombol utama "Buka Laporan Lengkap & Detail".
   - Tombol "Unduh Infografis", "Unduh Sertifikat", dan "Ulangi Tes".

---

### 5. Hasil tahap 2: Laporan Lengkap

**Banner atas**
- Judul "Perjalanan Eksplorasimu Dimulai!".
- Tiga tombol unduh: "Unduh Infografis Eksplorasi Dirimu", "Unduh Sertifikat", dan "Unduh Semua sebagai PDF" (masing-masing menampilkan status sedang menyiapkan).
- Nomor sertifikat dan tautan "Verifikasi Keaslian".

**Toolbar**
- "Putar Ulang Kilas Cerita".
- Pilihan tampilan: **"Per Tab (Fokus)"** (satu kartu per layar) atau **"Semua Bab (Scroll)"** (semua kartu memanjang ke bawah).
- Saklar bahasa.

**Navigasi kartu** (mode Per Tab)
- Label "Kartu X dari 5" dan judul lengkap kartu.
- Tombol sebelumnya/berikutnya, persentase, dan batang progres.
- 5 tab: Ringkasan & Ortu, Kebiasaan & Bukti, Ide Karier, Jurusan & Target, Aksi & Diskusi.
- Bisa digeser (swipe) di HP.

**Kartu 1 — Ringkasan Utama & Panduan Orang Tua**
- Kartu sambutan "Peta Potensi & Karier" dengan nama siswa.
- 4 kartu sorotan: Kebiasaan Berpikir Utama, Gaya Belajar, Arah Karier, dan Rekomendasi Jalur sesuai jenjang.
- **Ringkasan 1 Menit Khusus Orang Tua** (bisa dibuka-tutup) dengan 3 bagian: kebiasaan alami yang paling menonjol, arah sekolah atau jurusan yang nyambung, dan cara orang tua mendukung dengan tenang di rumah. Ada tautan ke Cek Target.
- **Lencana pencapaian**: 1 lencana yang diraih siswa beserta kriterianya. Ada laci "9 Arketipe" untuk melihat semua jenis lencana; tiap lencana bisa diklik untuk dibaca maknanya.
- **Rute Penjelajahan Hasilmu**: daftar langkah yang mengarah ke kartu-kartu berikutnya.
- Kartu "Unduh Ringkasan Asesmen (Laporan PDF)", format A4.

**Kartu 2 — Kebiasaan Kuat, Jejak Bukti & Cara Belajar**
- **4 Kekuatan Utamamu**: empat kartu kekuatan.
- **"Kenapa Hasilmu Begini? Ini Bukti Pilihanmu"**: grid jawaban siswa yang menjadi bukti tiap kekuatan.
- **3 Jenis Aktivitas yang Bikin Kamu Paling Hidup** (tipe minat RIASEC) dan "Yang paling bikin kamu betah" (nilai kerja).
- **Cara Membaca Skor yang Sehat**: penjelasan bahwa skor bersifat relatif dan bukan nilai ujian.
- Area yang jarang dipilih, ditulis dengan nada netral dan tidak menghakimi.
- **Jaring Potensi (17 Aspek)**: grafik radar 17 dimensi.
- **Gaya Belajar & Trik Belajar Nyaman**: cara belajar utama, tips belajar, kesesuaian dengan aktivitas kerja, dan catatan reflektif.

**Kartu 3 — Ide Bidang Kerja & Pilihan Jalurnya**
- **Cara Menentukan Ide Karier Buatmu**: alur singkat dari hasil ke karier.
- **Bidang Pekerjaan yang Relevan**: tab untuk memilih beberapa bidang karier. Bidang yang aktif menampilkan:
  - Judul dan ringkasan.
  - Karakteristik lingkungan dan gaya kerja.
  - Kompetensi kunci.
  - **Multijalur jurusan**: beberapa jurusan berbeda yang bisa mengarah ke pekerjaan ini. Tiap jurusan bisa dibuka untuk melihat konteks keselarasan, sudut pandang khas, fokus unik, dan aktivitas kerja yang dekat.
  - Kompetensi tambahan yang disarankan.
- Pengingat penutup bahwa satu pekerjaan bisa dicapai dari banyak jurusan.

**Kartu 4 — Jurusan & Target** (judul dan isinya berubah sesuai jenjang)
- **Panduan sesuai jenjang**:
  - SMP: "Kalau nanti kamu memilih SMA…" dan 3 jurusan SMK paling cocok.
  - Kelas 10–11: mapel pilihan Kurikulum Merdeka dan ide ekstrakurikuler.
  - Kelas 12 / Gap Year: arah kuliah S1, vokasi, atau kedinasan.
- **Cek Pilihan Incaran** (opsional):
  1. Pilih sumber target: "Incaran Sendiri" atau "Harapan Orang Tua".
  2. Cari jurusan kuliah atau SMK (kolom pencarian dengan saran otomatis, plus contoh cepat saat kosong).
  3. Hasil: tingkat kecocokan "Selaras Kuat", "Bisa Dijembatani", atau "Butuh Penyesuaian Bertahap"; modal diri yang sudah mendukung; hal yang perlu disiapkan pelan-pelan; dan 2 alternatif jembatan.
- **Radar 13 Rumpun Keilmuan**.
- **3 kartu jalur jurusan**: Pilihan Utama, Alternatif Lintas Bidang, dan Opsi Baru untuk Dieksplorasi. Tiap kartu berisi:
  - Nama jurusan dan alasan keselarasan berdasarkan jawaban siswa.
  - Tombol cari info jadwal seleksi, UKT, dan skor UTBK (membuka Info Kampus).
  - 3 sub-tab: "Kurikulum & Studi", "Dimensi & Kompetensi", "Peluang & Kampus" (nama kampus bisa diklik untuk riset).
- Kelompok jurusan Saintek, Soshum, dan Interdisipliner.
- Tombol membuka **Katalog Eksplorasi** (modal berisi semua jurusan, dengan pencarian dan filter 13 rumpun keilmuan).

**Kartu 5 — 3 Eksperimen Mandiri, Refleksi & Kartu Diskusi**
- **Analisis SWOT individual** (grid 2×2): Kekuatan, Area Pengembangan, Peluang Eksplorasi (dengan eksperimen yang bisa dicoba), serta Tantangan dan cara mengatasinya.
- **Yang Kami Amati** dan **Pola Unik Berpikirmu**.
- **Ruang Bertumbuhmu** dan **Topik Eksplorasi Lanjutan**.
- **3 Eksperimen Kecil Mandiri Minggu Ini**, masing-masing dengan pertanyaan "Cek rasamu sendiri". Contoh: coba 1 aktivitas sesuai kebiasaan terkuat, intip keseharian orang yang menjalaninya, tanya 2 hal nyata ke kakak kelas atau praktisi.
- **Kartu Ringkas untuk Bahan Diskusi** (opsional, "hanya jika kamu ingin"):
  - Pilih lawan bicara: Orang Tua, Guru BK, Wali Kelas, atau Kakak/Mentor.
  - Daftar pertanyaan pemantik yang menyesuaikan pilihan itu.
  - Tombol "Salin Ringkasan untuk Chat / WhatsApp".

**Bagian bawah (selalu tampil)**
- "Seberapa akurat hasil yang diberikan?": slider 0–100% dengan tombol ±1%, label tingkat ("Agak meleset", "Cukup sesuai", "Tepat banget"), dan tombol kirim. Setelah terkirim, tampil skor yang sudah dikirim.

---

### 6. Halaman pendukung

Teks lengkap setiap halaman ada di Lampiran B (Tentang Kami), C (Info Kampus), dan D (AI Labs & Verifikasi Sertifikat). Gunakan teks itu apa adanya.

#### 6.1 Tentang Kami & Riset PISA

Dibuka dari tombol header "Tentang Kami", tautan footer "Tentang Kami & Riset PISA", atau tautan "Baca Misi & Riset Kami" di beranda. Satu halaman panjang yang di-scroll, terdiri dari 9 bagian berurutan:

1. **Bilah atas**: tombol "← Kembali ke Halaman Utama" dan saklar bahasa.
2. **Pembuka**: label "Tentang Dermaga Harapan", judul "Sebelum Menentukan Arahmu", kutipan misi, dan satu paragraf definisi platform.
3. **Landasan Masalah & Data Pendukung**, berisi tiga blok:
   - **PISA 2025**, yang terdiri dari:
     - label "Data Terbaru" dan "OECD Partner Country";
     - paragraf konteks;
     - **Tabel 1** skor Indonesia 2025 vs 2022: Sains, Membaca, Matematika, beserta kolom perubahan naik/turun;
     - **Tabel 2** perbandingan Asia Tenggara: Thailand, Malaysia, Indonesia, dengan baris Indonesia disorot;
     - catatan posisi Indonesia;
     - **2 kartu statistik**: 60,9% di bawah Level 2 vs rata-rata OECD 19,7%, dan 0,1% berprestasi tinggi vs 11,9%;
     - kotak "Perspektif Edukatif Dermaga Harapan";
     - baris sumber rujukan.
   - **Fenomena Merasa Salah Jurusan**: statistik penelitian dan 4 faktor pendorong.
   - **Akses Bimbingan & Peran Guru BK**: paragraf, ditutup penegasan "mitra kolaboratif, bukan pengganti".
4. **Akar Keresahan & Filosofi Pendiri**: pengantar dan **8 keresahan bernomor**, dilanjutkan blok **Makna Nama** ("Dermaga" dan "Harapan").
5. **Positioning Platform**: dua kolom berdampingan, "Dermaga Harapan BUKAN" (6 poin) dan "Dermaga Harapan ADALAH" (6 poin).
6. **Hubungan Antara Pekerjaan dan Jurusan**: pengantar dan **tabel 5 jurusan** yang sama-sama bisa masuk bidang SDM (Psikologi, Sosiologi, Manajemen, Hukum, Bimbingan dan Konseling), masing-masing dengan kekuatan khasnya, ditutup catatan kaki.
7. **Pesan**: tiga kartu, untuk Siswa, untuk Orang Tua, dan untuk Guru BK.
8. **Visi Jangka Panjang, GEDSI & Etika Perlindungan Data**: paragraf visi, blok komitmen GEDSI (2 paragraf), dan 4 prinsip perlindungan data.
9. **Ajakan penutup**: judul, kalimat ajakan, dan tombol "Mulai Eksplorasi Sekarang →" yang kembali ke beranda.

#### 6.2 Info Kampus (Linimasa Kampus & Beasiswa 2026)

Dibuka dari tombol header "Info Kampus", tautan footer, atau dari tombol "cari info jadwal seleksi, UKT & skor UTBK" di kartu jurusan pada halaman hasil. Kalau dibuka dari kartu jurusan, nama jurusan otomatis terisi di kolom pencarian dan pencarian langsung berjalan.

Isi halaman, berurutan:

1. **Header**:
   - Label "Panduan Pelengkap Siswa & Calon Mahasiswa".
   - Judul "Linimasa Kampus & Beasiswa 2026" dan satu paragraf penjelasan.
   - Tombol "← Kembali ke Hasil Asesmen Saya", yang **hanya muncul jika siswa sudah punya hasil**.
2. **Panel kontrol**:
   - **Kolom pencarian** dengan placeholder contoh kata kunci, tombol hapus (✕), dan tombol "Cari" (berubah jadi "Mencari..." saat proses).
   - **4 filter kategori**: "Semua Linimasa & Kabar (14)", "Jadwal Seleksi PTN", "Peluang Beasiswa", "Kabar & Tips Kampus".
   - **Pencarian cepat** dengan 4 tag: KIP Kuliah, SNBP, UTBK-SNBT, Biaya UKT.
3. **Hasil pencarian resmi**. Hanya muncul setelah siswa menekan Cari atau tag:
   - Judul "Tautan Resmi Terkait: '{kata kunci}'" dan tombol "✕ Tutup Hasil".
   - Grid kartu tautan. Tiap kartu berisi kategori, domain, judul, deskripsi, tombol "Buka Halaman Langsung", dan tombol "Salin" (berubah jadi "Tersalin" selama 2 detik).
   - Jika tidak ada tautan, yang tampil adalah teks jawaban.
   - Jawaban berasal dari AI dengan pencarian web. Jika AI tidak tersedia, sistem memakai jawaban cadangan (Lampiran C4).
4. **Linimasa terpadu**:
   - Judul berganti sesuai filter, dan penghitung "Menampilkan N agenda".
   - Garis waktu vertikal dengan titik penanda. Tiap agenda adalah kartu berisi:
     - baris meta: waktu, tahap, kategori, penyelenggara;
     - judul dan ringkasan;
     - "Hal Penting yang Perlu Diketahui" (3 poin);
     - "Tips";
     - tombol ke situs resmi.
   - Ketikan di kolom pencarian langsung menyaring linimasa (judul, ringkasan, bulan, penyelenggara, poin, tips) dalam dua bahasa, tanpa perlu menekan Cari.
   - **Kosong**: "Tidak ada agenda yang cocok", saran kata kunci, dan tombol "Reset Pencarian".
5. **Direktori Cepat Portal Resmi Kampus & Seleksi**: judul, kalimat pengantar, dan grid 12 kartu portal (singkatan, nama lengkap, keterangan). Seluruh kartu adalah tautan.

#### 6.3 AI Labs — AI Konselor BK

Dibuka dari tombol header "AI Labs". Layar obrolan sederhana:

- **Header**: tombol "← Kembali" (ke beranda; ini juga menghapus isian biodata dan jawaban) dan judul "AI Konselor BK".
- **Area pesan**:
  - Saat kosong, tampil sapaan pembuka.
  - Gelembung pesan siswa di kanan, gelembung jawaban AI di kiri.
  - Indikator "Mengetik..." saat menunggu jawaban.
  - Area otomatis bergulir ke pesan terbaru.
- **Kolom input**: placeholder "Tanyakan sesuatu tentang karier, jurusan, atau tips belajar...". Kirim lewat tombol atau Enter. Tombol kirim mati saat kolom kosong atau sedang memuat.
- **Galat**: saat ini berupa jendela peringatan browser ("Gagal mendapatkan tanggapan" / "Kesalahan saat mengirim pesan"). Di desain baru, ganti dengan pesan galat di dalam halaman.

#### 6.4 Verifikasi Sertifikat

Modal yang muncul di atas halaman mana pun. Bisa dibuka lewat tombol "Verifikasi Keaslian" di halaman hasil, atau lewat tautan/QR sertifikat berbentuk `/?verify=DH/EKS/2026/10/0001`. Format nomor: `DH/EKS/TAHUN/BULAN/NOMOR URUT`.

- Label "Verifikasi Resmi Keaslian" dan judul "Keabsahan Sertifikat Asesmen".
- Status memuat: "Memverifikasi keabsahan sertifikat...".
- **Sah**: "Dokumen Terverifikasi Sah di Basis Data", lalu Nama Siswa, Sekolah / Kelas, Profil Potensi Diri, dan Penandatangan Resmi.
- **Tidak ditemukan**: "Data sertifikat tidak ditemukan atau belum tercatat."
- Tombol "Tutup Verifikasi". Setelah ditutup, parameter verifikasi dihapus dari alamat halaman.

---

### 7. Status yang perlu dirancang

- Kosong / awal, sedang memuat, berhasil, dan galat untuk: formulir, tombol mulai, unduhan, kirim penilaian, verifikasi sertifikat, dan pencarian.
- Kartu pilihan: normal, hover/fokus, terpilih, dan laci Detail terbuka.
- Tombol Lanjutkan: aktif dan belum aktif.
- Banner "Lihat Hasil Sekarang" (muncul atau tidak).
- Konten yang berubah sesuai jenjang: SMP, Kelas 10–11, Kelas 12 / Gap Year.
- Info Kampus: belum mencari, sedang mencari, hasil berupa tautan, hasil berupa teks, linimasa kosong karena filter. AI Labs: obrolan kosong, mengetik, galat. Verifikasi: memuat, sah, tidak ditemukan.
- Semua teks dalam versi Indonesia dan Inggris. Perhatikan teks Inggris yang biasanya lebih panjang.

## Lampiran A — Daftar Lengkap 30 Pertanyaan & 240 Pilihan Jawaban

Urutan di bawah adalah urutan bank soal. Soal 1–10 selalu tampil dengan urutan ini (Tahap Inti).
Mulai soal ke-11, sistem memilih soal dari Bab 3–6 sesuai jawaban siswa, jadi urutan tampilnya bisa berbeda tiap siswa.
Setiap soal punya 8 pilihan (A–H). Di kartu hanya tampil **judul singkat**; kalimat lengkap dan penjelasan tampil saat tombol **Detail** dibuka.

### BAB 01 — APA YANG SECARA ALAMI MENARIK KAMU?
*Pemahaman Diri* · Eksplorasi kecenderungan dan pola pikir alami kamu saat menjumpai hal-hal menarik.
EN: WHAT NATURALLY ATTRACTS YOU?

#### Soal 01 (q01) · Tahap Inti — urutan tetap
**Pertanyaan:** Kalau sekolah memberimu satu hari bebas untuk mencoba hal baru, apa yang paling ingin kamu coba?
**Question (EN):** If your school gave you a free day to explore whatever you want, where would you most like to spend it?

**A. Uji campuran & reaksi kimia** · *Test mixtures & reactions*
- Kalimat lengkap: "Ruang percobaan untuk menguji campuran bahan dan melihat reaksi uniknya"
- Full option (EN): "Trial space to test mixtures and observe unexpected reactions"
- Detail — Maksudnya: Kamu tertarik melihat apa yang terjadi saat berbagai bahan dicampur atau diuji langsung, lalu mencari tahu alasan di balik perubahan yang muncul.
  - *EN:* You are drawn to hands-on experimentation—combining materials, watching unexpected reactions, and uncovering why those changes occur.
- Detail — Contoh sehari-hari: Saat ada waktu luang, kamu betah mencoba eksperimen dapur sederhana seperti mencampur soda kue dan cuka, atau penasaran mencoba alat praktik IPA di sekolah.
  - *EN:* In your free time, you enjoy simple kitchen experiments like mixing baking soda and vinegar or testing equipment in the school science lab.
- Detail — Catatan penting: Kamu tidak harus hafal nama senyawa kimia; cukup rasa penasaran ingin mencoba dan mengamati hasilnya.
  - *EN:* You do not need to memorize chemical formulas; curiosity to test and observe is enough.
- Detail — Kalimat penenang: Tidak perlu sudah jago pelajaran IPA—rasa penasaran untuk membuktikan "kalau ini dicampur itu, jadinya apa ya?" sudah jadi tanda awal yang kuat.
  - *EN:* You do not need top science grades—simply wondering "what happens if I mix these?" is already a strong starting signal.

**B. Bongkar pasang alat perkakas** · *Tinker & repair tools*
- Kalimat lengkap: "Sudut kerja perkakas untuk membongkar, merakit, atau memperbaiki peralatan"
- Full option (EN): "Workshop corner to take apart, assemble, or repair tools"
- Detail — Maksudnya: Kamu lebih senang belajar lewat sentuhan fisik—membuka komponen suatu benda, memahami cara bagian dalamnya bergerak, lalu merakitnya kembali.
  - *EN:* You prefer tactile learning—opening devices, seeing how internal parts interlock, and fixing or reassembling them.
- Detail — Contoh sehari-hari: Kamu suka membongkar kipas angin rusak, menyetel rantai sepeda sendiri, atau merangkai barang bekas di rumah supaya bisa dipakai lagi.
  - *EN:* You enjoy taking apart a broken fan, adjusting a bicycle chain yourself, or repurposing household hardware.
- Detail — Catatan penting: Tidak perlu punya kotak perkakas lengkap; keinginan memahami struktur fisik benda sudah mencerminkan hal ini.
  - *EN:* You do not need a full mechanic toolkit; wanting to understand physical mechanisms already counts.
- Detail — Kalimat penenang: Meskipun pernah gagal memasang ulang barang yang dibongkar, keberanianmu menyentuh dan mengutak-atik alat itu sangat berharga.
  - *EN:* Even if a reassembly did not work on the first try, your willingness to tinker hands-on is what matters.

**C. Menggambar & merangkai cerita** · *Sketch & tell stories*
- Kalimat lengkap: "Ruang berkarya untuk merekam cerita, menggambar, atau menyusun tata visual"
- Full option (EN): "Creative space to tell stories, sketch, or arrange visual aesthetics"
- Detail — Maksudnya: Kamu merasa hidup ketika bisa menuangkan imajinasi menjadi bentuk yang bisa dilihat atau didengar, seperti gambar, tata warna, atau alur cerita.
  - *EN:* You come alive when turning imagination into visual or narrative forms—sketches, color layouts, photography, or stories.
- Detail — Contoh sehari-hari: Kamu senang mendesain poster acara kelas, menggambar karakter di buku catatan, atau mengedit video pendek dengan pilihan musik yang pas.
  - *EN:* You enjoy designing class event posters, sketching characters in notebooks, or editing short videos with matching audio.
- Detail — Catatan penting: Karya visual tidak harus sempurna seperti seniman profesional; yang dilihat adalah doronganmu menata ekspresi.
  - *EN:* Visual work does not have to look studio-grade; what matters is your urge to express ideas visually.
- Detail — Kalimat penenang: Tidak harus jago melukis sejak kecil—kalau kamu suka mengatur tampilan supaya terlihat menarik dan bercerita, pilihan ini cocok untukmu.
  - *EN:* You do not have to be a lifelong painter—if you enjoy shaping visuals that tell a story, this option fits you.

**D. Ngobrol & cari titik temu** · *Discuss & align ideas*
- Kalimat lengkap: "Ruang kumpul santai untuk mengobrolkan gagasan dan mencari kesepakatan bersama"
- Full option (EN): "Discussion space to share ideas and seek common agreement"
- Detail — Maksudnya: Kamu mendapat energi dari bertukar pikiran langsung dengan orang lain dan menikmati proses menyatukan sudut pandang yang berbeda.
  - *EN:* You gain energy from open dialogue with others and enjoy finding common ground across differing viewpoints.
- Detail — Contoh sehari-hari: Saat memilih tujuan study tour atau tema pentas kelas, kamu senang duduk melingkar, mendengar usulan teman, lalu membantu merangkum keputusan bersama.
  - *EN:* When planning a class trip or school event, you enjoy sitting together, hearing everyone out, and helping reach consensus.
- Detail — Catatan penting: Menyukai ruang diskusi bukan berarti harus paling cerewet; pendengar yang mampu menengahi juga termasuk di sini.
  - *EN:* Enjoying group discussion does not mean talking the loudest; thoughtful mediators belong here too.
- Detail — Kalimat penenang: Kamu tidak perlu jago pidato di panggung—nyaman berdialog dan mencari jalan tengah bersama teman sudah merupakan kekuatan sosial.
  - *EN:* You do not need to be a stage orator—feeling energized by collaborative conversation is already a social strength.

**E. Otak-atik data & perangkat** · *Explore data & software*
- Kalimat lengkap: "Ruang kerja digital untuk mengamati alur data dan mencoba perangkat baru"
- Full option (EN): "Digital workspace to observe data flows and explore new systems"
- Detail — Maksudnya: Kamu tertarik mengeksplorasi cara kerja perangkat lunak, alur informasi digital, atau bagaimana sebuah aplikasi merespons perintah pengguna.
  - *EN:* You are intrigued by how software, digital workflows, and data pipelines operate behind the screen.
- Detail — Contoh sehari-hari: Kamu penasaran mencoba aplikasi baru, mengulik fitur pengaturan tersembunyi di komputer/HP, atau menyusun tabel otomatis agar pekerjaan lebih cepat.
  - *EN:* You like exploring new apps, digging into advanced device settings, or building automated spreadsheets to save time.
- Detail — Catatan penting: Memilih ini tidak berarti kamu harus sudah menguasai bahasa pemrograman.
  - *EN:* Choosing this does not require knowing how to code yet.
- Detail — Kalimat penenang: Cukup dengan rasa ingin tahu tentang cara kerja sistem digital dan teknologi sehari-hari, opsi ini sudah tepat untukmu.
  - *EN:* Curiosity about how digital tools and systems tick is more than enough for this choice.

**F. Amati tumbuhan & alam terbuka** · *Observe plants & nature*
- Kalimat lengkap: "Taman terbuka untuk mengamati kebiasaan tumbuhan, tanah, dan ekosistem sekitar"
- Full option (EN): "Open outdoor area to observe plants, soil, and living ecosystems"
- Detail — Maksudnya: Kamu merasa tenang sekaligus penasaran ketika mengamati langsung alam terbuka—pertumbuhan tanaman, serangga, cuaca, dan keseimbangan lingkungan.
  - *EN:* You feel both grounded and curious when observing the natural outdoors—plants, soil health, wildlife, and local ecosystems.
- Detail — Contoh sehari-hari: Kamu betah merawat tanaman di halaman, memperhatikan perubahan daun atau serangga di kebun sekolah, atau menikmati kegiatan alam terbuka.
  - *EN:* You enjoy tending garden plants, noticing insects or leaf changes in the schoolyard, or spending time in nature.
- Detail — Catatan penting: Tidak perlu tinggal di dekat hutan; taman sekolah atau pot tanaman di rumah pun bisa memicu ketertarikan ini.
  - *EN:* You do not need a wilderness nearby; a school garden or balcony plants can spark this same interest.
- Detail — Kalimat penenang: Ketertarikan sederhana pada makhluk hidup dan kondisi lingkungan sekitar adalah awal kepekaan ekologis yang sangat baik.
  - *EN:* A simple appreciation for living organisms and outdoor environments is a meaningful sign of ecological sensitivity.

**G. Baca kisah & sejarah lama** · *Explore stories & history*
- Kalimat lengkap: "Sudut hening berisi koleksi catatan untuk menelusuri kisah dan gagasan masa lalu"
- Full option (EN): "Quiet corner with records to explore stories and ideas of the past"
- Detail — Maksudnya: Kamu menikmati suasana hening untuk membaca catatan, menelusuri sejarah suatu peristiwa, dan merenungkan gagasan-gagasan besar manusia.
  - *EN:* You value quiet focus to read historical records, trace how past events unfolded, and reflect on enduring human ideas.
- Detail — Contoh sehari-hari: Di hari bebas, kamu lebih betah menyusuri rak perpustakaan, membaca kisah tokoh masa lalu, atau menonton dokumenter sejarah dengan tenang.
  - *EN:* On a free day, you gladly browse library shelves, read biographies of historical figures, or quietly watch history documentaries.
- Detail — Catatan penting: Suka suasana hening bukan berarti anti-sosial; itu tandanya kamu menyerap makna lebih dalam saat fokus sendiri.
  - *EN:* Preferring quiet reflection does not mean being antisocial; it means you process deep ideas best without noise.
- Detail — Kalimat penenang: Kamu tidak harus hafal tahun-tahun sejarah—yang penting adalah ketertarikanmu memahami akar cerita dan pemikiran manusia.
  - *EN:* You do not need to memorize historical dates—what counts is your curiosity about human stories and ideas.

**H. Rancang proyek bermanfaat** · *Plan an impactful project*
- Kalimat lengkap: "Ruang rencana bersama untuk merancang kegiatan baru yang memberi manfaat nyata"
- Full option (EN): "Collaborative planning room to design new initiatives with practical impact"
- Detail — Maksudnya: Kamu bersemangat ketika diajak merancang sebuah proyek nyata—memetakan ide, menghitung peluang, lalu mengajak teman mewujudkannya bersama.
  - *EN:* You feel energized when mapping out a fresh initiative, weighing practical opportunities, and rallying peers to make it happen.
- Detail — Contoh sehari-hari: Kamu terpikir membuka bazar makanan kecil saat acara sekolah, membuat jadwal promosi, dan membagi peran teman supaya kegiatan itu sukses.
  - *EN:* You imagine launching a small school bazaar booth, planning promotions, and organizing teammates to bring the project to life.
- Detail — Catatan penting: Tidak perlu bermodal uang besar; inisiatif sekecil acara kelas pun sudah menunjukkan naluri ini.
  - *EN:* No big budget is needed; even organizing a small class project reflects this initiative.
- Detail — Kalimat penenang: Kalau kamu senang mengubah ide menjadi rencana aksi yang bisa langsung dirasakan manfaatnya oleh orang sekitar, pilihlah opsi ini.
  - *EN:* If you love turning ideas into actionable plans that benefit people around you, this is your match.

#### Soal 02 (q02) · Tahap Inti — urutan tetap
**Pertanyaan:** Saat melihat sesuatu yang belum pernah kamu lihat sebelumnya, apa yang biasanya paling membuat kamu penasaran?
**Question (EN):** When you encounter something you have never seen before, what usually sparks your curiosity first?

**A. "Gimana cara kerjanya?"** · *"How does it work?"*
- Kalimat lengkap: ""Bagaimana cara kerjanya?""
- Full option (EN): ""How does this actually work?""
- Detail — Maksudnya: Pikiranmu langsung tertuju pada mekanisme di balik layar—bagian mana menggerakkan bagian mana sehingga benda atau fenomena itu bisa berjalan.
  - *EN:* Your mind immediately zooms in on the internal mechanics—which parts trigger what actions to make the thing function.
- Detail — Contoh sehari-hari: Saat pertama kali melihat mesin kopi otomatis atau pintu sensor di mal, kamu langsung mengintip cara sensor, tuas, atau alur kerjanya bergerak.
  - *EN:* When seeing an automatic coffee machine or sliding sensor door, you instinctively watch how the sensor and moving parts coordinate.
- Detail — Catatan penting: Pertanyaan "bagaimana" ini berfokus pada proses dan mekanisme kerja, bukan sekadar tampilan luarnya.
  - *EN:* This "how" focuses on functional mechanics rather than surface appearance.
- Detail — Kalimat penenang: Kamu tidak perlu langsung tahu jawaban teknisnya—kebiasaan bertanya cara kerja sesuatu adalah tanda pemikir sistem dan teknis.
  - *EN:* You do not need to know the technical answer right away—asking how things work is a hallmark of systems thinking.

**B. "Kenapa ini bisa terjadi?"** · *"Why did this happen?"*
- Kalimat lengkap: ""Kenapa hal ini bisa terjadi?""
- Full option (EN): ""Why did this happen in the first place?""
- Detail — Maksudnya: Kamu terdorong mencari akar penyebab dan hukum alam atau logika ilmiah yang membuat fenomena baru tersebut bisa muncul.
  - *EN:* You are driven to uncover root causes and the scientific or logical principles behind why a phenomenon occurs.
- Detail — Contoh sehari-hari: Melihat pelangi muncul setelah gerimis atau roti mengembang di oven, kamu langsung bertanya faktor fisika atau reaksi apa yang menyebabkannya.
  - *EN:* Seeing a rainbow after drizzle or dough rising in an oven, you wonder what physical or chemical cause triggered it.
- Detail — Catatan penting: Fokusnya bukan sekadar menerima fakta bahwa hal itu ada, melainkan menelusuri sebab-akibatnya.
  - *EN:* It goes beyond accepting that something exists—you want to trace its cause and effect.
- Detail — Kalimat penenang: Kebiasaan bertanya "kenapa bisa begitu?" merupakan modal utama bagi peneliti dan pemecah masalah.
  - *EN:* Habitually asking "why does that happen?" is the core engine of researchers and problem solvers.

**C. "Siapa pembuat & tujuannya?"** · *"Who made this & why?"*
- Kalimat lengkap: ""Siapa yang membuatnya dan untuk apa?""
- Full option (EN): ""Who created this and for what purpose?""
- Detail — Maksudnya: Hal pertama yang kamu tangkap dari sebuah temuan baru adalah sisi manusianya—niat si pembuat, cerita di baliknya, dan siapa yang terbantu.
  - *EN:* The first lens you use on something unfamiliar is human intent—who made it, what story shaped it, and who it serves.
- Detail — Contoh sehari-hari: Saat melihat bangunan tua, patung, atau aplikasi unik, kamu penasaran memikirkan siapa perancangnya dan masalah apa yang ingin ia selesaikan.
  - *EN:* When encountering an old landmark, sculpture, or clever app, you wonder who created it and what human need inspired them.
- Detail — Catatan penting: Ini menunjukkan kepekaanmu terhadap konteks manusia, sejarah, dan empati di balik sebuah karya.
  - *EN:* This reflects sensitivity to human context, history, and empathy behind an invention.
- Detail — Kalimat penenang: Memahami niat di balik ciptaan orang lain sangat berguna di bidang psikologi, desain manusia, hukum, dan humaniora.
  - *EN:* Understanding human intent behind creations is a gift in psychology, human-centered design, law, and humanities.

**D. "Bisa diubah jadi apa?"** · *"What can I remix?"*
- Kalimat lengkap: ""Apa yang bisa saya buat atau ubah dari benda ini?""
- Full option (EN): ""What could I build or modify out of this?""
- Detail — Maksudnya: Kamu melihat hal baru sebagai bahan baku imajinasi—langsung membayangkan versi modifikasi, fungsi tambahan, atau bentuk kreasi barunya.
  - *EN:* You view unfamiliar objects as raw creative material—immediately picturing how to remix, customize, or build something new from them.
- Detail — Contoh sehari-hari: Melihat barang unik atau fitur aplikasi baru, di kepalamu langsung muncul ide: "Wah, kalau dimodif begini pasti keren atau makin berguna!"
  - *EN:* Seeing a unique gadget or app feature, you immediately think, "What if I tweaked it like this to make it even cooler?"
- Detail — Catatan penting: Kamu tidak puas hanya menjadi penonton; kamu ingin ikut mencipta atau memodifikasi.
  - *EN:* You do not just observe passively; you itch to remix and invent.
- Detail — Kalimat penenang: Ide modifikasi yang terdengar nyeleneh sekalipun sering menjadi awal lahirnya inovasi kreatif yang segar.
  - *EN:* Even quirky modification ideas are often the starting spark of original innovation.

**E. "Bagaimana data & angkanya?"** · *"What do numbers show?"*
- Kalimat lengkap: ""Apa yang bisa dipelajari dari data atau angkanya?""
- Full option (EN): ""What can we learn from its numbers or measurable data?""
- Detail — Maksudnya: Rasa penasaranmu terpuaskan ketika melihat ukuran nyata—seberapa cepat, seberapa besar, berapa biayanya, atau pola statistik apa yang tercatat.
  - *EN:* Your curiosity locks onto concrete measurements—how fast, how big, how frequent, or what numerical trends lie behind it.
- Detail — Contoh sehari-hari: Saat melihat kendaraan listrik atau tren baru, kamu langsung mencari tahu jarak tempuhnya, konsumsi dayanya, atau perbandingan angkanya.
  - *EN:* When checking out an electric vehicle or new trend, you look up its range, energy consumption, or comparative stats.
- Detail — Catatan penting: Menyukai angka di sini berarti menyukai kejelasan bukti terukur, bukan berarti harus suka hafalan rumus.
  - *EN:* Liking numbers here means appreciating measurable evidence, not memorizing dry formulas.
- Detail — Kalimat penenang: Kebiasaan mengecek fakta dan ukuran konkret membuatmu sulit terkecoh oleh klaim yang hanya mengandalkan kata-kata manis.
  - *EN:* Checking measurable facts keeps you sharp and immune to vague hype.

**F. "Apa dampaknya ke sekitar?"** · *"How does it affect people?"*
- Kalimat lengkap: ""Bagaimana dampaknya bagi kehidupan orang banyak atau lingkungan sekitar?""
- Full option (EN): ""How does this affect everyday people and the environment?""
- Detail — Maksudnya: Kamu menimbang konsekuensi luas dari suatu hal baru—apakah ia membuat hidup masyarakat lebih baik atau justru menimbulkan masalah bagi lingkungan.
  - *EN:* You instinctively weigh the broader ripple effects—whether a new thing improves everyday community life or harms the surrounding environment.
- Detail — Contoh sehari-hari: Ketika mendengar ada teknologi otomatis atau pabrik baru di suatu daerah, kamu langsung memikirkan nasib pekerjanya atau kondisi sungai di sekitarnya.
  - *EN:* Hearing about a new automation tool or local facility, you immediately think about its impact on workers and nearby rivers.
- Detail — Catatan penting: Kamu melihat jauh ke depan terhadap dampak sosial dan ekologis, bukan cuma kegunaan sesaat.
  - *EN:* You look ahead to social and ecological consequences rather than short-term novelty.
- Detail — Kalimat penenang: Sudut pandang peduli dampak ini sangat dibutuhkan di dunia kebijakan publik, lingkungan, maupun teknologi berkelanjutan.
  - *EN:* This impact-conscious mindset is vital in public policy, sustainability, and responsible technology.

**G. "Apakah ini adil & etis?"** · *"Is it fair & ethical?"*
- Kalimat lengkap: ""Apa dampak atau nilai etis dari keberadaan hal ini bagi masyarakat?""
- Full option (EN): ""What is the ethical impact or moral value of this in society?""
- Detail — Maksudnya: Pertanyaan terbesarmu menyentuh sisi keadilan dan etika—apakah hal baru ini pantas, aman, dan menghormati hak setiap orang.
  - *EN:* Your deepest question centers on fairness and ethics—whether this innovation is safe, just, and respectful of everyone’s dignity.
- Detail — Contoh sehari-hari: Saat muncul tren AI atau aturan baru di sekolah, kamu langsung bertanya apakah hal itu adil bagi semua pihak dan tidak merugikan kelompok tertentu.
  - *EN:* When a new AI tool or school rule appears, you ask whether it is fair for everyone and protects vulnerable students.
- Detail — Catatan penting: Fokus opsi ini adalah kepekaan nilai moral dan tanggung jawab sosial, bukan sekadar pro-kontra teknis.
  - *EN:* This option centers on moral responsibility and fairness rather than technical specs.
- Detail — Kalimat penenang: Memiliki kompas etika sejak dini adalah ciri calon pemimpin, pendidik, dan pembuat kebijakan yang bijaksana.
  - *EN:* Having a strong ethical compass early on marks wise future leaders, educators, and policymakers.

**H. "Lebih hemat atau efektif?"** · *"Is it more efficient?"*
- Kalimat lengkap: ""Seberapa efektif dan efisien benda ini dibanding alternatif lain yang sudah ada?""
- Full option (EN): ""How effective and efficient is this compared to existing alternatives?""
- Detail — Maksudnya: Kamu otomatis melakukan perbandingan nilai—menilai apakah hal baru tersebut benar-benar lebih hemat waktu, biaya, atau tenaga dibanding cara lama.
  - *EN:* You naturally run a practical value check—comparing whether the new item truly saves more time, cost, or effort than existing options.
- Detail — Contoh sehari-hari: Melihat produk atau aplikasi yang lagi viral, kamu langsung membandingkannya dengan alat biasa: "Lebih praktis beneran atau cuma menang tampilan?"
  - *EN:* Seeing a viral gadget or app, you compare it against standard tools: "Does it actually work faster, or is it just flashy?"
- Detail — Catatan penting: Berpikir komparatif bukan berarti pelit atau sinis, melainkan cermat menilai efektivitas nyata.
  - *EN:* Comparative thinking does not mean cynicism; it means carefully evaluating real-world efficiency.
- Detail — Kalimat penenang: Kemampuan menimbang untung-rugi dan efisiensi sangat kuat untuk bidang teknik industri, manajemen, maupun keuangan.
  - *EN:* Evaluating trade-offs and efficiency is a major asset in industrial engineering, management, and finance.

#### Soal 03 (q03) · Tahap Inti — urutan tetap
**Pertanyaan:** Kalau kamu tiba-tiba menemukan video yang menarik di internet, video seperti apa yang paling mungkin kamu tonton sampai selesai?
**Question (EN):** If you stumble upon an intriguing video on the internet, what topic would you watch all the way to the end without skipping?

**A. Eksperimen pembuktian fakta** · *Myth-busting science trials*
- Kalimat lengkap: "Uji coba rasa ingin tahu yang membuktikan kebenaran sebuah tebakan atau fenomena"
- Full option (EN): "A curiosity experiment testing whether a myth or prediction is actually true"
- Detail — Maksudnya: Kamu betah menonton tayangan yang menguji dugaan secara nyata—dari hipotesis awal, proses pembuktian, hingga kesimpulan akhirnya.
  - *EN:* You stay hooked on videos that test a hypothesis in real life—from initial guess and trial setup to the surprising final result.
- Detail — Contoh sehari-hari: Kamu sering menonton kanal sains atau "mythbusters" yang menguji apakah suatu trik atau fenomena alam benar-benar terbukti secara eksperimen.
  - *EN:* You watch science or myth-testing channels that put popular claims to a real experimental test.
- Detail — Catatan penting: Kamu menikmati proses pembuktian fakta, bukan cuma mendengar klaim singkat tanpa bukti.
  - *EN:* You enjoy watching the proof unfold rather than accepting quick unverified claims.
- Detail — Kalimat penenang: Selera tontonan seperti ini menunjukkan pola pikir empiris yang kuat dan sehat.
  - *EN:* This viewing preference reveals a healthy, evidence-driven curiosity.

**B. Perakitan benda dari nol** · *Step-by-step hardware builds*
- Kalimat lengkap: "Proses langkah demi langkah saat sebuah benda rumit dirakit dan digerakkan dari nol"
- Full option (EN): "Step-by-step build of a complex object assembled and powered up from scratch"
- Detail — Maksudnya: Kamu terpesona oleh proses perakitan nyata—melihat bahan mentah atau ratusan komponen dirangkai rapi hingga akhirnya berfungsi sempurna.
  - *EN:* You are captivated by step-by-step fabrication—watching raw parts or intricate components come together until the machine runs.
- Detail — Contoh sehari-hari: Kamu betah menonton video timelapse merakit PC, merestorasi jam tangan rusak, atau membangun miniatur jembatan dari awal hingga selesai.
  - *EN:* You love watching timelapses of PC builds, vintage watch restorations, or miniature bridges constructed piece by piece.
- Detail — Catatan penting: Tidak harus langsung bisa membuat benda itu; cukup rasa kagum melihat urutan konstruksinya.
  - *EN:* You do not have to build them yourself yet; admiring the assembly sequence already signals this.
- Detail — Kalimat penenang: Ketertarikan pada proses konstruksi fisik menandakan kepekaan spasial dan ketekunan teknis yang baik.
  - *EN:* Being drawn to physical construction sequences reflects strong spatial awareness and technical patience.

**C. Di balik layar karya kreatif** · *Behind-the-scenes art craft*
- Kalimat lengkap: "Cerita di balik proses pembuatan karya kreasi, animasi, atau alur visual"
- Full option (EN): "Behind-the-scenes story of how an artwork, animation, or visual piece was crafted"
- Detail — Maksudnya: Kamu terpikat oleh dapur kreatif di balik sebuah karya—bagaimana seniman memilih warna, menyusun emosi cerita, hingga mencipta visual yang memukau.
  - *EN:* You are drawn behind the scenes of creative works—seeing how creators choose color palettes, craft storylines, and polish visual mood.
- Detail — Contoh sehari-hari: Setelah menonton film animasi atau video musik bagus, kamu langsung mencari video "making of" atau proses ilustrasi dan penyuntingannya.
  - *EN:* After watching a great animated film or music video, you immediately look up the "making-of" breakdown and editing process.
- Detail — Catatan penting: Yang membuatmu betah bukan hanya hasil akhirnya, melainkan sentuhan rasa dan keputusan artistik di baliknya.
  - *EN:* It is not just the finished clip—you love understanding the artistic choices behind it.
- Detail — Kalimat penenang: Menikmati proses di balik karya kreatif menandakan kepekaan estetika dan naluri berkarya yang hidup.
  - *EN:* Enjoying creative breakdowns points to a vibrant aesthetic instinct.

**D. Obrolan isu sosial sehari-hari** · *Everyday social issue talks*
- Kalimat lengkap: "Obrolan dua orang yang saling bertukar pandangan tentang kejadian sehari-hari di masyarakat"
- Full option (EN): "Two people exchanging thoughtful perspectives on everyday social issues"
- Detail — Maksudnya: Kamu senang menyimak percakapan bermakna antarmanusia—mendengar argumen yang saling bertukar tentang isu nyata di tengah masyarakat.
  - *EN:* You enjoy engaging human conversations—listening to people respectfully exchange perspectives on everyday social realities.
- Detail — Contoh sehari-hari: Kamu betah menyimak video podcast obrolan santai tapi berbobot tentang kehidupan sekolah, budaya anak muda, atau fenomena sosial di kota.
  - *EN:* You happily listen to thoughtful video podcasts unpacking school culture, youth life, or everyday community topics.
- Detail — Catatan penting: Kamu tertarik pada dinamika pendapat manusia dan cara orang memandang persoalan sosial.
  - *EN:* You are drawn to human viewpoints and how people interpret social issues.
- Detail — Kalimat penenang: Suka menyimak diskusi yang seimbang adalah tanda kematangan komunikasi dan kepedulian sosial.
  - *EN:* Enjoying balanced dialogue is a strong marker of communication maturity and social awareness.

**E. Data & angka di balik tren** · *Numbers behind viral trends*
- Kalimat lengkap: "Penjelasan sederhana tentang angka di balik tren yang sedang ramai dibicarakan"
- Full option (EN): "A clear breakdown of the numbers and data patterns behind a trending topic"
- Detail — Maksudnya: Kamu penasaran melihat data di balik kehebohan—grafik, statistik, dan perbandingan fakta yang menjelaskan mengapa suatu tren bisa meledak.
  - *EN:* You want to see the real numbers behind the buzz—charts, statistics, and clear factual breakdowns explaining why a trend took off.
- Detail — Contoh sehari-hari: Kamu suka video infografis animasi yang menjelaskan statistik ekonomi sederhana, peringkat kota, atau data di balik tren olahraga/game.
  - *EN:* You enjoy animated infographic videos breaking down simple economics, city rankings, or sports and gaming statistics.
- Detail — Catatan penting: Kamu tidak mencari gosipnya, melainkan pola terukur di balik topik yang sedang ramai.
  - *EN:* You look past gossip to spot the measurable pattern behind a popular story.
- Detail — Kalimat penenang: Ketertarikan pada analisis fakta membantu kamu melihat dunia dengan lebih jernih dan objektif.
  - *EN:* Gravitating toward data-backed explanations helps you see complex trends objectively.

**F. Kisah gotong-royong membantu** · *Stories of helping others*
- Kalimat lengkap: "Kisah sekelompok orang yang bahu-membahu menolong sesama yang kesulitan"
- Full option (EN): "Stories of ordinary people teaming up to help others through hardship"
- Detail — Maksudnya: Hati dan perhatianmu langsung tersentuh oleh kisah solidaritas—melihat orang-orang bergotong-royong membawa perubahan nyata bagi sesama.
  - *EN:* Your attention is deeply moved by stories of solidarity—watching everyday people unite to lift others out of difficulty.
- Detail — Contoh sehari-hari: Kamu betah menonton kisah relawan membangun jembatan desa, komunitas pemuda membersihkan pantai, atau aksi sosial yang menghangatkan hati.
  - *EN:* You watch stories of volunteers building village footbridges, youth groups restoring beaches, or grassroots community rescue efforts.
- Detail — Catatan penting: Bukan sekadar video sedih, melainkan semangat gotong-royong dan aksi nyatanya yang menggerakkanmu.
  - *EN:* Beyond emotion, it is the teamwork and real-world compassion that inspire you.
- Detail — Kalimat penenang: Tersentuh oleh aksi kemanusiaan menunjukkan kompas empati dan kepemimpinan sosial yang kuat.
  - *EN:* Being inspired by humanitarian teamwork reflects strong empathy and social leadership.

**G. Perjuangan hidup tokoh tangguh** · *Resilient life journeys*
- Kalimat lengkap: "Perjalanan hidup seseorang yang teguh memperjuangkan apa yang ia yakini"
- Full option (EN): "A personal biography of someone who stayed resilient for what they believed in"
- Detail — Maksudnya: Kamu menyukai kisah perjalanan hidup yang dalam—melihat bagaimana seseorang bertahan menghadapi cobaan dan menjaga prinsip hidupnya.
  - *EN:* You are drawn to biographical journeys—seeing how a person navigated adversity and stayed faithful to their core convictions.
- Detail — Contoh sehari-hari: Kamu betah menonton dokumenter biografi tokoh pejuang pendidikan, atlet yang bangkit dari cedera, atau pendiri gerakan sosial.
  - *EN:* You stick through documentaries about education pioneers, athletes recovering from setbacks, or founders of social movements.
- Detail — Catatan penting: Fokusmu tertuju pada pembentukan karakter, keteguhan hati, dan hikmah hidup seseorang.
  - *EN:* Your focus is on character resilience, moral courage, and life wisdom.
- Detail — Kalimat penenang: Menyerap inspirasi dari keteguhan tokoh lain menunjukkan kedalaman refleksi dan ketangguhan mental.
  - *EN:* Drawing strength from resilient life stories shows reflective depth and inner grit.

**H. Tutorial skill langkah demi langkah** · *Quick step-by-step skill guide*
- Kalimat lengkap: "Panduan tahap demi tahap untuk melatih suatu kebiasaan atau keterampilan baru"
- Full option (EN): "A structured step-by-step tutorial to practice a useful new skill right away"
- Detail — Maksudnya: Kamu paling suka tayangan yang jelas, ringkas, dan langsung bisa dipraktikkan langkah demi langkah untuk menambah keterampilan nyata.
  - *EN:* You prefer clear, practical tutorials structured step-by-step so you can immediately practice and master a new skill.
- Detail — Contoh sehari-hari: Kamu suka menonton video "Cara belajar desain presentasi dalam 15 menit", teknik manajemen waktu belajar, atau tutorial alat musik per langkah.
  - *EN:* You enjoy "Learn slide design in 15 minutes" tutorials, study-planning methods, or step-by-step instrument lessons.
- Detail — Catatan penting: Kamu menyukai efisiensi belajar yang terarah dan langsung membuahkan hasil keterampilan.
  - *EN:* You appreciate structured learning that leads straight to practical mastery.
- Detail — Kalimat penenang: Belajar lewat panduan bertahap menandakan orientasi aksi dan kemandirian belajar yang tinggi.
  - *EN:* Learning through actionable guides signals high self-direction and practical focus.

#### Soal 04 (q04) · Tahap Inti — urutan tetap
**Pertanyaan:** Dari kegiatan berikut, mana yang paling membuat kamu lupa waktu saat melakukannya?
**Question (EN):** Of the following activities, which one makes you lose track of time most easily?

**A. Baca & teliti topik baru** · *Deep-dive reading & research*
- Kalimat lengkap: "Membaca, meneliti, atau mencari tahu hal baru secara mendalam"
- Full option (EN): "Reading, researching, or digging deeply into a fascinating subject"
- Detail — Maksudnya: Begitu menemukan topik yang memancing rasa ingin tahu, kamu bisa tenggelam berjam-jam menelusuri artikel, buku, atau sumber lanjutan tanpa merasa bosan.
  - *EN:* Once a topic hooks you, you can immerse yourself for hours reading articles, books, or follow-up references without noticing the clock.
- Detail — Contoh sehari-hari: Niat awalnya cuma mencari satu istilah PR, tahu-tahu sudah membuka belasan halaman bacaan tentang astronomi, sejarah, atau biologi laut.
  - *EN:* You start by looking up one homework term and end up reading ten tabs deep into astronomy, history, or marine biology.
- Detail — Catatan penting: Ini bukan soal rajin menghafal pelajaran, melainkan asyik mengikuti jejak rasa penasaran sendiri.
  - *EN:* This is not forced studying—it is getting happily lost down a genuine curiosity trail.
- Detail — Kalimat penenang: Kemampuan masuk ke mode fokus mendalam ("deep dive") adalah modal mahal di dunia riset dan akademik.
  - *EN:* Entering deep-focus exploration is a rare superpower in research and specialized study.

**B. Menggambar, desain, atau nulis** · *Drawing, designing, or writing*
- Kalimat lengkap: "Menggambar, mendesain, atau menulis cerita kreatif"
- Full option (EN): "Sketching, designing, or crafting imaginative stories"
- Detail — Maksudnya: Saat menuangkan ide ke gambar, desain, atau tulisan cerita, waktumu terasa melesat cepat karena imajinasimu terus mengalir.
  - *EN:* When translating ideas into sketches, layouts, or creative writing, time flies because your imagination keeps flowing.
- Detail — Contoh sehari-hari: Kamu mulai menggambar ilustrasi atau menulis cerpen sepulang sekolah, lalu kaget saat sadar langit di luar sudah gelap.
  - *EN:* You start sketching or writing a short story after school and suddenly realize the sky outside has turned dark.
- Detail — Catatan penting: Kegiatan ini tidak harus menghasilkan karya untuk dipamerkan; keseruannya ada di proses menciptanya.
  - *EN:* It does not need to be for an exhibition; the joy is in the act of creating.
- Detail — Kalimat penenang: Mudah larut dalam proses kreatif berarti kamu punya energi alami untuk bidang seni, media, dan desain.
  - *EN:* Losing track of time while creating means you carry natural fuel for art, media, and design.

**C. Merakit atau bikin kerajinan** · *Building & handmade crafts*
- Kalimat lengkap: "Mengutak-atik barang, merakit komponen, atau membuat kerajinan tangan"
- Full option (EN): "Tinkering with tools, assembling parts, or making handmade crafts"
- Detail — Maksudnya: Tanganmu senang bergerak aktif—merangkai, memotong, menyambung, atau menyempurnakan benda nyata hingga bentuknya jadi.
  - *EN:* Your hands love staying busy—cutting, fitting, assembling, or refining physical materials until a real object takes shape.
- Detail — Contoh sehari-hari: Kamu betah merakit model miniatur, menjahit atau membuat kerajinan kulit/kayu, atau menyusun rangkaian elektronik sederhana di meja.
  - *EN:* You happily spend hours building scale models, crafting handmade accessories, or wiring simple circuits at your desk.
- Detail — Catatan penting: Kunci pilihan ini adalah kepuasan kerja tangan secara langsung (taktil), bukan cuma membayangkan di kepala.
  - *EN:* The core here is hands-on tactile satisfaction rather than purely mental planning.
- Detail — Kalimat penenang: Ketelatenan tangan dan kesabaran merakit benda adalah kekuatan khas pembuat, teknisi, dan desainer produk.
  - *EN:* Steady hands and building patience are hallmark traits of makers, engineers, and product designers.

**D. Ngobrol akrab dari hati** · *Deep talks with friends*
- Kalimat lengkap: "Mengobrol mendalam, mendengarkan curhat, atau berdiskusi dengan teman"
- Full option (EN): "Having deep conversations, listening to friends, or exchanging views"
- Detail — Maksudnya: Kamu merasa waktu berlalu tanpa terasa saat terlibat dalam percakapan hangat dari hati ke hati atau diskusi bermakna bersama teman.
  - *EN:* Hours slip away effortlessly when you are engaged in heartfelt conversations or meaningful exchanges with friends.
- Detail — Contoh sehari-hari: Duduk mengobrol sepulang sekolah bersama sahabat—saling mendengarkan cerita, menimbang masalah, dan tertawa bersama—membuat energimu penuh lagi.
  - *EN:* Sitting after school with close friends—listening deeply, talking through life choices, and laughing—recharges you completely.
- Detail — Catatan penting: Bukan sekadar bergosip; kamu menikmati kedalaman hubungan dan memahami perasaan lawan bicara.
  - *EN:* More than small talk, you value genuine emotional connection and understanding.
- Detail — Kalimat penenang: Kecerdasan interpersonal seperti ini sangat berharga untuk bidang konseling, psikologi, komunikasi, dan kepemimpinan tim.
  - *EN:* Strong interpersonal warmth shines in counseling, psychology, communications, and team leadership.

**E. Pecahkan teka-teki & catur** · *Logic puzzles & strategy*
- Kalimat lengkap: "Menyelesaikan teka-teki logika, catur, atau strategi analitis"
- Full option (EN): "Solving logic puzzles, playing chess, or mapping strategic moves"
- Detail — Maksudnya: Otakmu paling betah saat ditantang memecahkan teka-teki berpola, merancang strategi langkah demi langkah, atau mengalahkan tantangan logika.
  - *EN:* Your mind gets completely absorbed when tackling logic puzzles, planning multi-step chess moves, or outsmarting strategic challenges.
- Detail — Contoh sehari-hari: Kamu lupa waktu saat bermain catur, mengisi Sudoku/teka-teki detektif, atau memikirkan strategi terbaik dalam permainan taktis.
  - *EN:* Time vanishes while playing chess, cracking Sudoku or mystery riddles, or planning tactics in strategy games.
- Detail — Catatan penting: Kamu tidak takut soal yang rumit—justru kerumitan pola itulah yang membuatnya seru.
  - *EN:* Complexity does not intimidate you—the hidden puzzle pattern is what makes it fun.
- Detail — Kalimat penenang: Kesenangan memecahkan teka-teki logika sangat selaras dengan bidang komputasi, hukum analisis, ekonomi, dan matematika terapan.
  - *EN:* Enjoying strategic puzzles aligns naturally with computing, analytical law, economics, and applied math.

**F. Rapikan jadwal & rencana kerja** · *Organizing plans & schedules*
- Kalimat lengkap: "Merapikan jadwal, menyusun daftar rencana kerja, atau menata barang agar teratur"
- Full option (EN): "Organizing schedules, drafting action lists, or tidying up systems"
- Detail — Maksudnya: Kamu merasakan ketenangan dan kepuasan tinggi saat merapikan rencana yang berantakan menjadi jadwal, daftar tugas, atau sistem yang jelas.
  - *EN:* You feel deep calm and flow when transforming messy tasks into crisp schedules, checklists, and well-ordered workflows.
- Detail — Contoh sehari-hari: Kamu asyik membuat jadwal belajar mingguan berkode warna, merapikan folder file di laptop, atau menata barang kamar per kategori.
  - *EN:* You enjoy color-coding weekly study planners, organizing computer folders cleanly, or sorting room items by category.
- Detail — Catatan penting: Ini bukan berarti kaku; keteraturan membantumu melihat gambaran utuh dengan lebih jernih.
  - *EN:* This is not rigidity; clear structure helps you see the whole picture cleanly.
- Detail — Kalimat penenang: Kemampuan menata sistem dan jadwal membuatmu sangat diandalkan dalam manajemen proyek dan operasional organisasi.
  - *EN:* Structuring schedules and workflows makes you an anchor in project management and operations.

**G. Sortir & rapikan info barang** · *Sorting & cataloging neatly*
- Kalimat lengkap: "Mengatur, merapikan, dan mengkategorikan informasi atau barang agar teratur"
- Full option (EN): "Sorting, labeling, and categorizing messy information or items neatly"
- Detail — Maksudnya: Bagimu ada kenikmatan tersendiri saat menyortir hal-hal yang berserakan—baik data, catatan, maupun benda fisik—hingga mudah ditemukan lagi.
  - *EN:* You get genuine satisfaction from sorting scattered information, notes, or physical collections into neat, searchable categories.
- Detail — Contoh sehari-hari: Kamu senang mengarsipkan catatan pelajaran per bab, mengelompokkan foto atau buku berdasarkan tema, atau merapikan inventaris ekstrakurikuler.
  - *EN:* You enjoy archiving class notes by topic, sorting digital photos into albums, or cataloging club equipment.
- Detail — Catatan penting: Perbedaannya dengan sekadar rapi adalah fokusmu pada pengelompokan informasi agar mudah ditelusuri.
  - *EN:* Beyond neatness, you focus on smart categorization so anything can be found quickly.
- Detail — Kalimat penenang: Ketelitian mengklasifikasi informasi adalah bakat inti untuk arsiparis, kurator data, riset pustaka, dan tata kelola.
  - *EN:* Precision in categorizing information is a core strength for data curation, research, and administration.

**H. Bimbing teman belajar materi** · *Helping friends understand lessons*
- Kalimat lengkap: "Membimbing atau mengajari teman yang sedang kesulitan memahami materi pelajaran"
- Full option (EN): "Coaching or explaining tricky lessons to friends who are stuck"
- Detail — Maksudnya: Kamu merasa waktu berjalan cepat dan penuh arti saat membantu teman memahami materi sulit hingga wajah mereka berbinar karena akhirnya mengerti.
  - *EN:* Time flies meaningfully when you walk a struggling friend through a tough topic until the lightbulb clicks for them.
- Detail — Contoh sehari-hari: Sebelum ulangan, teman-teman sering berkumpul di mejamu meminta dijelaskan ulang cara memahami bab tertentu dengan bahasamu yang sederhana.
  - *EN:* Before exams, classmates gather around your desk asking you to explain tough chapters in your clear, patient way.
- Detail — Catatan penting: Kamu tidak perlu merasa paling pintar di kelas; kesabaran menyederhanakan penjelasan itulah intinya.
  - *EN:* You do not have to be top of the class; patient, clear explanation is what counts.
- Detail — Kalimat penenang: Energi saat melihat orang lain bertumbuh lewat bantuanmu adalah benih kuat bagi pendidik, mentor, maupun pemimpin tim.
  - *EN:* Feeling energized when others grow through your guidance is a true sign of a mentor, educator, or team leader.

#### Soal 05 (q05) · Tahap Inti — urutan tetap
**Pertanyaan:** Kalau boleh memilih satu proyek bebas selama sebulan, proyek mana yang paling ingin kamu coba?
**Question (EN):** If you were given a whole month to work on any open project of your choice, which one would excite you most?

**A. Catat pola unik di alam** · *Log hidden nature habits*
- Kalimat lengkap: "Mengamati dan mencatat suatu kebiasaan alam atau kejadian unik yang jarang disadari orang"
- Full option (EN): "Observing and logging an uncommon natural habit or phenomenon"
- Detail — Maksudnya: Dalam proyek sebulan penuh, kamu ingin menjadi pengamat alam yang sabar—mencatat perubahan harian dan menemukan pola yang jarang disadari orang.
  - *EN:* Given a month-long project, you want to act as a patient field observer—tracking subtle natural patterns others usually miss.
- Detail — Contoh sehari-hari: Kamu membuat jurnal pengamatan harian tentang pertumbuhan tanaman dengan cahaya berbeda, jalur migrasi burung di sekitar rumah, atau pola cuaca lokal.
  - *EN:* You keep a 30-day observation log on how plants react to different light, neighborhood bird visits, or local weather shifts.
- Detail — Catatan penting: Proyek ini menekankan ketekunan pengamatan jangka menengah dan pencatatan temuan asli.
  - *EN:* This project highlights patient ongoing observation and original field notes.
- Detail — Kalimat penenang: Kemauan mengamati secara konsisten selama sebulan merupakan ciri khas peneliti lapangan sejati.
  - *EN:* Sustained observation over weeks is a hallmark of genuine field researchers.

**B. Bikin karya cerita atau audio** · *Finish a story or podcast*
- Kalimat lengkap: "Membuat satu karya kreasi utuh (seperti kumpulan cerita bergambar atau rekaman audio pendek)"
- Full option (EN): "Producing one complete creative work such as an illustrated story or audio series"
- Detail — Maksudnya: Kamu ingin menuntaskan satu karya utuh dari ide awal sampai jadi karya yang bisa dinikmati orang lain—komik pendek, cerita berseri, atau siniar.
  - *EN:* You want to see a complete original creation from initial spark to finished release—such as a short comic, illustrated book, or audio series.
- Detail — Contoh sehari-hari: Selama empat minggu, kamu merancang karakter, membuat naskah, lalu menggambar zine cerita atau merekam tiga episode podcast buatanmu sendiri.
  - *EN:* Over four weeks, you design characters, script episodes, and finish a short illustrated zine or a three-part personal podcast.
- Detail — Catatan penting: Target utamanya bukan jadi terkenal, melainkan kepuasan menyelesaikan satu karya orisinal secara utuh.
  - *EN:* The goal is not fame, but the fulfillment of finishing a cohesive creative artifact.
- Detail — Kalimat penenang: Dorongan mewujudkan imajinasi menjadi karya utuh menunjukkan komitmen kreatif yang matang.
  - *EN:* Seeing an imaginative concept through to completion shows mature creative commitment.

**C. Rakit alat bantu praktis** · *Build a handy everyday tool*
- Kalimat lengkap: "Membuat alat bantu sederhana dari bahan sekitar untuk mempermudah kegiatan sehari-hari"
- Full option (EN): "Building a simple practical tool from everyday materials to make daily tasks easier"
- Detail — Maksudnya: Kamu tertarik menciptakan alat bantu konkret dari bahan yang ada di sekitar untuk memecahkan kerepotan kecil dalam kehidupan sehari-hari.
  - *EN:* You want to invent a tangible, practical gadget from accessible materials that solves an everyday annoyance.
- Detail — Contoh sehari-hari: Kamu merakit penyiram tanaman otomatis dari botol dan selang bekas, dudukan laptop ergonomis dari kayu, atau penyortir koin sederhana.
  - *EN:* You build a drip plant-waterer from recycled bottles, an ergonomic wooden laptop stand, or a handy desk organizer.
- Detail — Catatan penting: Alatnya tidak harus canggih bermesin; fungsi nyata yang memudahkan aktivitas adalah fokus utamanya.
  - *EN:* It does not need complex electronics; practical usefulness in daily life is the main goal.
- Detail — Kalimat penenang: Berpikir "bagaimana membuat benda sederhana agar hidup lebih mudah?" adalah pola pikir desainer produk dan insinyur terapan.
  - *EN:* Asking "how can I build something simple to solve this?" is the core mindset of engineers and product designers.

**D. Aksi sosial bantu sesama** · *Small action helping neighbors*
- Kalimat lengkap: "Mengajak teman-teman melakukan aksi kecil yang meringankan beban orang di sekitar"
- Full option (EN): "Mobilizing friends for a small community action that eases people’s daily burdens"
- Detail — Maksudnya: Proyek impianmu berfokus pada aksi kemanusiaan nyata—mengajak teman-teman turun langsung meringankan beban orang atau kelompok di sekitar.
  - *EN:* Your ideal month-long project centers on tangible community service—rallying friends to directly ease someone’s burden.
- Detail — Contoh sehari-hari: Kamu bersama teman sekelas mengumpulkan buku bacaan layak pakai untuk taman baca anak atau mengantar paket bantuan kecil bagi pekerja sekitar sekolah.
  - *EN:* You team up with classmates to collect books for a neighborhood reading corner or prepare care kits for local workers.
- Detail — Catatan penting: Skalanya boleh kecil dan dekat lingkungan sekitar; yang utama adalah empati yang diwujudkan menjadi aksi.
  - *EN:* Small neighborhood scale is wonderful; turning empathy into direct action is what counts.
- Detail — Kalimat penenang: Kemauan bergerak membantu sesama menandakan jiwa pengabdian dan kepedulian sosial yang tulus.
  - *EN:* Stepping up to organize helpful action reflects sincere empathy and civic spirit.

**E. Kumpul catatan jadi infografis** · *Turn real logs into visuals*
- Kalimat lengkap: "Mengumpulkan catatan pola kejadian lalu menyusun rangkumannya agar mudah dibaca"
- Full option (EN): "Gathering real-life trend logs and summarizing them into clear readable insights"
- Detail — Maksudnya: Kamu ingin mengumpulkan catatan fakta atau angka selama sebulan, lalu mengolahnya menjadi ringkasan visual yang mudah dipahami banyak orang.
  - *EN:* You want to gather real-world records over a month and distill them into clear charts or readable insights for others.
- Detail — Contoh sehari-hari: Kamu mencatat kebiasaan jajan atau jam tidur teman sekelas secara sukarela, lalu merangkumnya dalam infografis menarik di mading sekolah.
  - *EN:* You survey classmates’ study habits or commute times and turn the findings into a crisp, readable infographic.
- Detail — Catatan penting: Bukan untuk menghakimi data orang, melainkan belajar menemukan cerita di balik kumpulan catatan nyata.
  - *EN:* It is about discovering meaningful stories hidden inside real-world observations.
- Detail — Kalimat penenang: Kesabaran mencatat lalu menyederhanakan data adalah keahlian inti analis informasi dan jurnalis data.
  - *EN:* Gathering logs and making data readable is a core strength in analytics and data journalism.

**F. Jadi koordinator jadwal tim** · *Coordinate team & timelines*
- Kalimat lengkap: "Menjadi koordinator yang membagi tugas, menyusun jadwal, dan memastikan rencana berjalan rapi"
- Full option (EN): "Serving as coordinator who assigns roles, builds timelines, and keeps plans on track"
- Detail — Maksudnya: Dalam proyek tim sebulan, peran yang paling kamu nikmati adalah menjadi pengatur ritme kerja—memastikan tugas terbagi adil dan target selesai tepat waktu.
  - *EN:* In a month-long team effort, you enjoy coordinating the rhythm—assigning fair tasks, tracking timelines, and keeping everyone aligned.
- Detail — Contoh sehari-hari: Saat ada proyek kelompok besar, kamu otomatis membuat papan jadwal tenggat waktu, mengecek progres tiap teman, dan menyambungkan bagian yang macet.
  - *EN:* On a big group assignment, you naturally build the timeline, check in on teammates’ progress, and clear bottlenecks.
- Detail — Catatan penting: Menjadi koordinator bukan berarti jadi bos yang memerintah, melainkan menjaga kerja tim tetap harmonis dan selesai.
  - *EN:* Coordinating does not mean bossing people around; it means keeping teamwork smooth and on schedule.
- Detail — Kalimat penenang: Bakat mengatur alur kerja dan menyatukan tim sangat dibutuhkan hampir di seluruh bidang karier modern.
  - *EN:* Keeping people and schedules moving together is sought after in virtually every modern field.

**G. Tulis esai & catatan refleksi** · *Write personal essays & notes*
- Kalimat lengkap: "Menuliskan renungan dan catatan pandangan pribadi tentang hal-hal penting di sekitar"
- Full option (EN): "Writing thoughtful reflections and personal essays on meaningful things around you"
- Detail — Maksudnya: Kamu ingin memakai waktu sebulan untuk mengolah pikiran lewat tulisan—mengamati kejadian sekitar lalu menuangkan sudut pandangmu secara mendalam.
  - *EN:* You want to spend a month reflecting through writing—observing everyday life and crafting thoughtful essays about what matters.
- Detail — Contoh sehari-hari: Kamu menulis seri esai pendek di blog atau jurnal pribadi tentang budaya remaja, makna persahabatan, atau hal-hal kecil yang sering terlewat.
  - *EN:* You write a series of personal essays or blog pieces on youth culture, friendship, or subtle everyday moments.
- Detail — Catatan penting: Tulisanmu tidak harus memakai bahasa sastra tinggi; kejujuran sudut pandang dan ketajaman refleksimu yang paling utama.
  - *EN:* Your writing does not need fancy vocabulary; honest insight and clear reflection matter most.
- Detail — Kalimat penenang: Mengolah pemikiran menjadi tulisan yang jernih adalah kekuatan khas penulis, pemikir humaniora, dan komunikator.
  - *EN:* Shaping deep observations into clear prose is a signature gift of writers and humanities thinkers.

**H. Kampanye lingkungan bersih** · *Lead a clean-space campaign*
- Kalimat lengkap: "Membuat ajakan sederhana agar teman-teman lebih peduli pada kebersihan lingkungan dan kenyamanan bersama"
- Full option (EN): "Launching a friendly awareness campaign for a cleaner, kinder shared environment"
- Detail — Maksudnya: Kamu tertarik merancang kampanye kecil yang mengajak orang-orang di sekitarmu mengubah kebiasaan sehari-hari demi kenyamanan bersama.
  - *EN:* You want to lead a friendly local campaign inspiring peers to adopt better habits for a cleaner, kinder shared space.
- Detail — Contoh sehari-hari: Kamu membuat poster ajakan pilah sampah atau gerakan saling sapa di sekolah agar suasana kelas lebih bersih dan akrab.
  - *EN:* You launch a playful waste-sorting challenge or kindness campaign to make school hallways cleaner and friendlier.
- Detail — Catatan penting: Kampanye ini tidak harus besar seperti aksi nasional; mengajak satu kelas atau lingkungan rumah sudah sangat berarti.
  - *EN:* Campaigns do not have to be massive; shifting habits in one classroom or street is already impactful.
- Detail — Kalimat penenang: Keberanian mengajak kebaikan secara positif menunjukkan potensi kepemimpinan komunitas yang kuat.
  - *EN:* Inviting peers into positive habits demonstrates strong community leadership.

### BAB 02 — BAGAIMANA CARA KAMU BERPIKIR?
*Gaya Kognitif* · Menemukan caramu membedah informasi, memecahkan masalah, dan memahami pola baru.
EN: HOW DO YOU THINK AND REASON?

#### Soal 06 (q06) · Tahap Inti — urutan tetap
**Pertanyaan:** Kamu melihat pola urutan angka: 2 → 6 → 12 → 20 → ? Angka berikutnya adalah:
**Question (EN):** You observe a number sequence pattern: 2 → 6 → 12 → 20 → ? What is the next number and which reasoning feels most natural to you?

**A. 30 (selisihnya +4, +6, +8, +10)** · *30 (gaps grow by +2)*
- Kalimat lengkap: "30, karena selisih antardua angka selalu bertambah 2 (+4, +6, +8, +10)"
- Full option (EN): "30, because the gap between consecutive numbers increases by 2 (+4, +6, +8, +10)"
- Detail — Maksudnya: Cara otakmu membaca pola ini berfokus pada jarak lompatan antarangka—kamu melihat selisih +4, +6, +8 lalu menyimpulkan langkah berikutnya +10.
  - *EN:* Your mind cracks this sequence by tracking the step-by-step jump—spotting +4, +6, +8 and predicting the next jump is +10.
- Detail — Contoh sehari-hari: Saat memantau tabungan atau skor latihan yang naik terus, kamu otomatis menghitung pertambahan mingguan untuk menebak hasil bulan depan.
  - *EN:* When tracking savings or workout progress, you instinctively measure how much it grew week over week to predict the next milestone.
- Detail — Catatan penting: Meskipun beberapa pilihan sama-sama menjawab 30, pilihan ini mengukur *cara berpikirmu* (lewat selisih bertahap), bukan sekadar jawaban benar.
  - *EN:* Notice several options give 30—what matters here is *how* your brain spotted the step-by-step difference.
- Detail — Kalimat penenang: Tidak ada jawaban salah di soal pola ini; melihat selisih berurutan menunjukkan naluri analitis yang runtut.
  - *EN:* There is no wrong path here; spotting incremental differences shows clean sequential reasoning.

**B. 30 (pola kali 1×2, 2×3, ...)** · *30 (1×2, 2×3, ... 5×6)*
- Kalimat lengkap: "30, karena polanya adalah perkalian faktor bertingkat (1×2, 2×3, 3×4, 4×5, 5×6)"
- Full option (EN): "30, because it follows a nested product pattern (1×2, 2×3, 3×4, 4×5, 5×6)"
- Detail — Maksudnya: Kamu melihat angka bukan sebagai penjumlahan datar, melainkan struktur perkalian pasangan berurutan (1×2, 2×3, 3×4, 4×5, lalu 5×6).
  - *EN:* Instead of adding step by step, you recognize an underlying multiplicative structure inside each number (1×2, 2×3, 3×4, 4×5, 5×6).
- Detail — Contoh sehari-hari: Saat melihat jumlah ubin lantai atau formasi baris berbaris, kamu langsung membayangkannya sebagai perkalian panjang × lebar.
  - *EN:* Looking at floor tiles or marching formations, you instantly group them into neat length-by-width factors.
- Detail — Catatan penting: Pendekatan ini fokus pada struktur perkalian tersembunyi di balik tiap angka.
  - *EN:* This approach spots the hidden multiplicative structure inside each term.
- Detail — Kalimat penenang: Menemukan struktur perkalian di balik deret menunjukkan ketajaman pola aljabar dan abstraksi.
  - *EN:* Seeing underlying product structures reflects sharp algebraic pattern recognition.

**C. 30 (lewat coretan coba-coba)** · *30 (quick scratch-paper trials)*
- Kalimat lengkap: "30, setelah mencoba beberapa coretan kemungkinan di atas kertas"
- Full option (EN): "30, after jotting down a few quick scribbles and guesses on scratch paper"
- Detail — Maksudnya: Kamu paling nyaman berpikir dengan cara langsung mencoba di kertas—mencoret beberapa kemungkinan sampai menemukan angka yang terasa paling pas.
  - *EN:* You think best by testing ideas directly on paper—jotting down trial possibilities until the pattern clicks into place.
- Detail — Contoh sehari-hari: Saat mengerjakan soal sulit atau merancang desain, kamu langsung mengambil kertas buram untuk mencoret berbagai alternatif tanpa takut salah duluan.
  - *EN:* When stuck on a puzzle or design task, you grab scratch paper and test rough drafts until the right fit appears.
- Detail — Catatan penting: Mengandalkan coretan coba-coba bukan berarti kurang logis; itu adalah gaya pemecahan masalah iteratif yang tangguh.
  - *EN:* Using trial scribbles is not sloppy—it is resilient, hands-on iterative problem solving.
- Detail — Kalimat penenang: Banyak penemu hebat justru mengandalkan coretan coba-coba cepat untuk membuka jalan sebelum rumus rapinya ketemu.
  - *EN:* Many breakthrough inventors rely on rapid paper trials before formalizing clean rules.

**D. Bayangkan grafik kurva naik** · *Picture a rising curve*
- Kalimat lengkap: "Membayangkan grafik visual kurva naik untuk memperkirakan kelengkungan angkanya"
- Full option (EN): "Picturing a rising curve graph visually to estimate the next bend"
- Detail — Maksudnya: Alih-alih menghitung angka di kepala, kamu membayangkan titik-titik tersebut sebagai grafik yang melengkung naik secara visual.
  - *EN:* Rather than crunching isolated digits, you mentally picture the sequence as a smooth rising curve on a graph.
- Detail — Contoh sehari-hari: Saat membaca laporan nilai atau pertumbuhan pengikut media sosial, kamu jauh lebih cepat paham kalau melihat grafik garisnya dibanding deretan tabel angka.
  - *EN:* Reading grade reports or channel growth, you grasp trends far faster from a line chart than from raw tables.
- Detail — Catatan penting: Fokus opsi ini adalah intuisi visual-spasial dalam membaca tren, meski kamu tidak sedang menghitung persis.
  - *EN:* This reflects visual-spatial trend intuition rather than strict arithmetic calculation.
- Detail — Kalimat penenang: Membayangkan data sebagai bentuk kurva sangat kuat untuk desain informasi, arsitektur, dan analisis visual.
  - *EN:* Visualizing numbers as curves is a tremendous asset in architecture, data visualization, and engineering.

**E. Cek tabel selisih bertingkat** · *Build a difference check table*
- Kalimat lengkap: "Membuat tabel selisih tingkat dua untuk memastikan polanya terbukti konsisten"
- Full option (EN): "Building a two-tier difference table to double-check that the rule holds consistently"
- Detail — Maksudnya: Kamu tidak mudah puas dengan tebakan cepat; kamu menyusun tabel pengecekan bertingkat untuk memastikan aturan polanya konsisten dari awal sampai akhir.
  - *EN:* You are not satisfied with a quick hunch—you lay out a two-tier difference check to verify the pattern stays consistent everywhere.
- Detail — Contoh sehari-hari: Sebelum mengumpulkan tugas matematika atau kas bendahara, kamu selalu membuat tabel cek ulang agar tidak ada satu baris pun yang meleset.
  - *EN:* Before submitting club budgets or lab sheets, you run a double-check column so zero errors slip through.
- Detail — Catatan penting: Pilihan ini menggambarkan ketelitian pembuktian sistematis, bukan sekadar menebak cepat.
  - *EN:* This captures disciplined, methodical verification rather than fast guessing.
- Detail — Kalimat penenang: Kebiasaan memverifikasi pola secara tertib menjadikan hasil kerjamu sangat terpercaya dan akurat.
  - *EN:* Verifying consistency methodically makes your work remarkably reliable.

**F. Cari rumus umum n(n+1)** · *Find general rule n(n+1)*
- Kalimat lengkap: "Penasaran apakah angka ini dapat dirumuskan menjadi aturan matematika umum n(n+1)"
- Full option (EN): "Wondering whether the whole sequence can be generalized into a neat formula like n(n+1)"
- Detail — Maksudnya: Kamu tidak hanya mencari angka selanjutnya, tetapi penasaran merumuskan aturan umum yang bisa langsung memprediksi suku ke-100 sekalipun.
  - *EN:* You look past the next single term and wonder how to capture the entire sequence in one universal rule like n(n+1).
- Detail — Contoh sehari-hari: Saat bermain game atau belajar rumus baru, kamu suka mencari "rumus umum" atau pola induk supaya bisa dipakai ulang di situasi lain.
  - *EN:* When learning a new trick or mechanic, you look for the universal rule behind it so you can apply it anywhere.
- Detail — Catatan penting: Ketertarikan pada aturan umum menandakan pola pikir teoretis dan konseptual.
  - *EN:* Seeking a general rule signals strong conceptual and theoretical thinking.
- Detail — Kalimat penenang: Berpikir mencari hukum umum sangat mendukung bidang matematika murni, ilmu komputer, dan permodelan sistem.
  - *EN:* Generalizing rules is foundational for computer science, theoretical modeling, and mathematics.

**G. 30 (laju tambah naik +2)** · *30 (step jumps +2 steadily)*
- Kalimat lengkap: "30 — karena selisih antar-angkanya bertambah: +4, +6, +8, maka berikutnya +10"
- Full option (EN): "30 — noticing the step increases steadily: +4, +6, +8, so the next jump is +10"
- Detail — Maksudnya: Kamu menelusuri laju perubahan secara teratur: karena setiap jarak bertambah 2 (+4, +6, +8), maka lompatan keempat pasti +10 sehingga 20 + 10 = 30.
  - *EN:* You track the steady rate of change step by step (+4, +6, +8), logically deducing the fourth jump is +10 to reach 30.
- Detail — Contoh sehari-hari: Seperti mengamati anak tangga yang makin tinggi secara teratur, kamu membaca pola perubahan langkah demi langkah secara logis.
  - *EN:* Like climbing steps that grow evenly taller, you read sequential change step by step.
- Detail — Catatan penting: Pendekatan ini memadukan ketelitian berhitung berurutan dengan pembacaan laju perubahan.
  - *EN:* This combines neat sequential arithmetic with tracking how fast change accelerates.
- Detail — Kalimat penenang: Kemampuan membaca laju perubahan sangat terpakai dalam ekonomi, fisika gerak, maupun pemrograman algoritma.
  - *EN:* Reading rates of change transfers directly into economics, physics, and algorithmic thinking.

**H. 30 (bayangkan kotak 5×6)** · *30 (picture growing 5×6 dots)*
- Kalimat lengkap: "30 — dengan membayangkan persegi panjang: 1x2, 2x3, 3x4, 4x5, maka berikutnya 5x6"
- Full option (EN): "30 — picturing growing rectangles of dots: 1×2, 2×3, 3×4, 4×5, then 5×6"
- Detail — Maksudnya: Kamu menerjemahkan angka abstrak menjadi bentuk visual nyata—membayangkan susunan kotak 1×2, 2×3, 3×4, 4×5 hingga menjadi persegi panjang 5×6.
  - *EN:* You translate abstract numbers into physical shapes—picturing tiled rectangles growing from 1×2 up to a 5×6 grid.
- Detail — Contoh sehari-hari: Saat membayangkan hitungan luas kamar atau susunan kursi aula, kamu langsung memvisualisasikan baris dan kolomnya di kepala.
  - *EN:* When estimating room space or seating arrangements, you naturally picture neat rows and columns in your head.
- Detail — Catatan penting: Opsi ini memadukan logika matematika dengan imajinasi bentuk ruang (geometri visual).
  - *EN:* This blends mathematical logic with spatial geometric visualization.
- Detail — Kalimat penenang: Mengaitkan angka dengan bentuk bidang nyata merupakan jembatan hebat antara seni desain, arsitektur, dan sains.
  - *EN:* Connecting numbers with spatial shapes bridges design, architecture, and quantitative science.

#### Soal 07 (q07) · Tahap Inti — urutan tetap
**Pertanyaan:** Sebuah alat tiba-tiba tidak bekerja. Apa yang pertama kali ingin kamu lakukan?
**Question (EN):** A device suddenly stops working. What is the very first thing you instinctively want to do?

**A. Cek bagian fisik yang lepas** · *Inspect physical parts directly*
- Kalimat lengkap: "Membuka atau memeriksa bagian fisiknya untuk mencari bagian yang longgar atau patah"
- Full option (EN): "Inspect its physical body or open the casing to spot loose or broken parts"
- Detail — Maksudnya: Reaksi pertamamu saat alat macet adalah mengecek langsung wujud fisiknya—melihat apakah ada sekrup kendor, komponen bergeser, atau kabel lepas.
  - *EN:* When a device stalls, your first instinct is physical inspection—checking latches, joints, or internal parts for anything loose or snapped.
- Detail — Contoh sehari-hari: Saat ritsleting tas tersangkut atau kipas macet, kamu langsung mendekatkan mata untuk mengamati letak gesekan fisiknya.
  - *EN:* When a backpack zipper jams or a desk fan stalls, you immediately inspect where the physical parts are catching.
- Detail — Catatan penting: Kamu percaya bukti visual-fisik yang bisa disentuh langsung sebelum mencari penyebab abstrak.
  - *EN:* You trust direct physical observation before guessing hidden causes.
- Detail — Kalimat penenang: Naluri inspeksi fisik ini adalah kekuatan alami bagi teknisi, dokter bedah, maupun perancang mekanik.
  - *EN:* This physical diagnostic instinct is natural in engineering, mechanical crafts, and hands-on medicine.

**B. Cari buku petunjuk resmi** · *Check the official manual*
- Kalimat lengkap: "Mencari buku petunjuk resmi atau diagram alur perbaikan langkah demi langkah"
- Full option (EN): "Look up the official manual or follow a step-by-step troubleshooting flowchart"
- Detail — Maksudnya: Sebelum mengutak-atik sembarangan, kamu merasa lebih aman mengikuti panduan resmi dan urutan pengecekan yang sudah teruji dari pembuatnya.
  - *EN:* Before tinkering blindly, you prefer checking the official manual and following the manufacturer’s proven troubleshooting sequence.
- Detail — Contoh sehari-hari: Saat printer rumah error atau muncul kode peringatan di mesin cuci, kamu mencari buku petunjuknya untuk membaca arti kode tersebut.
  - *EN:* When a home printer flashes an error code, you pull up the manual to decode exactly what it means.
- Detail — Catatan penting: Mengikuti panduan bukan berarti tidak kreatif; itu tandanya kamu bekerja tertib dan meminimalkan risiko kerusakan lebih parah.
  - *EN:* Following procedures is not uncreative; it minimizes mistakes and keeps repairs safe.
- Detail — Kalimat penenang: Kepatuhan pada prosedur teruji sangat dihargai di bidang penerbangan, laboratorium medis, dan sistem keselamatan.
  - *EN:* Respecting tested procedures is essential in aviation, medical labs, and safety-critical systems.

**C. Telusuri kronologi sebelum mati** · *Trace what happened right before*
- Kalimat lengkap: "Menelusuri kronologi kejadian: apa yang terjadi tepat sebelum alat itu berhenti"
- Full option (EN): "Trace the timeline: what happened right before the device stopped working?"
- Detail — Maksudnya: Kamu bertindak layaknya detektif kronologi—merekonstruksi urutan kejadian sesaat sebelum alat mati untuk menemukan pemicu masalahnya.
  - *EN:* You act like a timeline detective—reconstructing every event right before the failure to pinpoint what triggered it.
- Detail — Contoh sehari-hari: Saat Wi-Fi rumah tiba-tiba putus atau HP mendadak lemot, kamu ingat-ingat lagi: "Tadi barusan pencet apa, atau kabel apa yang kesenggol?"
  - *EN:* When home Wi-Fi drops or a phone freezes, you trace back: "What did I just install, click, or unplug a minute ago?"
- Detail — Catatan penting: Fokusmu adalah hubungan sebab-akibat berbasis urutan waktu, bukan membongkar alatnya langsung.
  - *EN:* You focus on chronological cause and effect before touching hardware.
- Detail — Kalimat penenang: Kemampuan melacak akar masalah dari urutan waktu sangat tajam untuk pemrograman, investigasi kasus, dan analisis krisis.
  - *EN:* Tracing causal timelines is an invaluable skill in software debugging, investigation, and crisis analysis.

**D. Cari cara pengganti darurat** · *Improvise a clever workaround*
- Kalimat lengkap: "Mencari cara alternatif yang cerdas untuk menyelesaikan tugas tanpa alat itu"
- Full option (EN): "Think of a clever workaround so the task still gets done without that tool"
- Detail — Maksudnya: Daripada berlama-lama terpaku pada alat yang rusak, fokusmu langsung meloncat ke tujuan akhir: mencari cara kreatif pengganti supaya pekerjaan tetap jalan.
  - *EN:* Instead of stalling over the broken tool, your mind jumps to the goal—improvising a smart workaround so the job still gets done.
- Detail — Contoh sehari-hari: Jika penggaris patah atau proyektor kelas mati menjelang presentasi, kamu sigap memakai tepi buku lurus atau membagikan slide lewat grup chat siswa.
  - *EN:* If a classroom projector dies right before a talk, you quickly share the slides to classmates’ phones or use a whiteboard sketch.
- Detail — Catatan penting: Opsi ini menonjolkan kelincahan berpikir (resourcefulness) dan fokus pada solusi nyata di situasi darurat.
  - *EN:* This highlights quick resourcefulness and keeping the goal alive under constraints.
- Detail — Kalimat penenang: Kemampuan beradaptasi cepat saat rencana A macet adalah aset penting seorang wirausahawan dan koordinator lapangan.
  - *EN:* Adapting quickly when Plan A fails is a vital trait of entrepreneurs and field coordinators.

**E. Uji kabel & daya satu-satu** · *Test power & wires one-by-one*
- Kalimat lengkap: "Menguji suplai daya dan sambungan kabel satu demi satu dengan alat ukur"
- Full option (EN): "Test the power supply and each wire connection one by one with a tester"
- Detail — Maksudnya: Kamu menangani kerusakan secara logis dan terukur—menguji setiap komponen secara terpisah satu demi satu untuk mengisolasi letak gangguan yang pasti.
  - *EN:* You isolate the fault systematically—testing the power source, switches, and connections one by one until the exact culprit shows up.
- Detail — Contoh sehari-hari: Saat lampu belajar mati, kamu cek dulu stopkontaknya dengan charger HP, lalu cek bohlamnya, baru cek kabel sakelarnya secara berurutan.
  - *EN:* When a desk lamp stops lighting, you test the wall outlet with another plug, check the bulb, then inspect the switch in clear order.
- Detail — Catatan penting: Metode ini menggabungkan logika eliminasi dengan pengujian terukur.
  - *EN:* This combines logical elimination with step-by-step component testing.
- Detail — Kalimat penenang: Pola pikir eliminasi komponen ini adalah fondasi diagnostik di bidang elektronika, otomotif, maupun analisis sistem.
  - *EN:* Component isolation logic is the bedrock of electronics diagnostics, IT troubleshooting, and engineering.

**F. Tanya teman yang berpengalaman** · *Ask peers who fixed it*
- Kalimat lengkap: "Berdiskusi dengan rekan atau bertanya pada orang yang pernah mengalami hal serupa"
- Full option (EN): "Discuss with peers or ask someone who has faced this exact breakdown before"
- Detail — Maksudnya: Kamu memanfaatkan pengalaman kolektif—bertanya kepada teman atau orang yang pernah mengalami masalah serupa agar cepat mendapat petunjuk tepat.
  - *EN:* You tap into collective experience—asking friends or anyone who solved a similar breakdown before to learn the fastest fix.
- Detail — Contoh sehari-hari: Saat aplikasi tugas sekolah mendadak error, kamu langsung bertanya di grup teman atau mencari pengalaman pengguna lain di forum diskusi.
  - *EN:* When a school software tool crashes, you quickly ask classmates or check user forums to see how others fixed it.
- Detail — Catatan penting: Bertanya bukan tanda malas berpikir, melainkan cara cerdas menghemat waktu dengan berbagi pengetahuan sosial.
  - *EN:* Asking peers is not laziness; it is smart collaborative knowledge-sharing.
- Detail — Kalimat penenang: Kemampuan membangun dan memanfaatkan jejaring pengetahuan bersama membuatmu cepat belajar di tim mana pun.
  - *EN:* Leveraging shared knowledge helps you adapt rapidly in any collaborative workplace.

**G. Baca panduan resmi online** · *Read verified online support*
- Kalimat lengkap: "Membaca buku panduan (manual) atau menelusuri artikel solusi resmi di internet"
- Full option (EN): "Read the handbook or search verified official support articles online"
- Detail — Maksudnya: Kamu mengutamakan sumber tepercaya dan dokumentasi resmi agar langkah perbaikanmu aman serta tidak merusak bagian lain secara tidak sengaja.
  - *EN:* You prioritize verified documentation and official support guides so your fix stays accurate and avoids accidental damage.
- Detail — Contoh sehari-hari: Sebelum menyentuh pengaturan laptop yang bermasalah, kamu membaca halaman bantuan resmi dari mereknya untuk memastikan langkahnya aman.
  - *EN:* Before changing tricky laptop settings, you read the manufacturer’s official help article to verify the safe sequence.
- Detail — Catatan penting: Berbeda dengan bertanya ke teman, di sini kamu mengandalkan verifikasi tertulis dari sumber resmi.
  - *EN:* Unlike asking friends, here you rely on verified written authority.
- Detail — Kalimat penenang: Kebiasaan memeriksa referensi kredibel menghindarkanmu dari hoaks teknis dan kesalahan fatal.
  - *EN:* Checking credible sources protects you from bad advice and costly mistakes.

**H. Panggil ahli & ikut belajar** · *Call expert & watch closely*
- Kalimat lengkap: "Menghubungi orang yang lebih ahli untuk berkonsultasi dan mengamati cara mereka memperbaikinya"
- Full option (EN): "Call an experienced specialist and watch closely as they diagnose and fix it"
- Detail — Maksudnya: Selain agar alat cepat beres, kamu melihat kehadiran ahli sebagai kesempatan emas untuk belajar langsung dengan mengamati teknik kerja mereka.
  - *EN:* Beyond getting the tool fixed, you treat a specialist’s visit as a live apprenticeship—watching closely to pick up their craft.
- Detail — Contoh sehari-hari: Saat tukang servis AC atau teknisi komputer sekolah datang, kamu suka berdiri memperhatikan alat apa yang dipakai dan kenapa mereka mengecek bagian tertentu.
  - *EN:* When a technician repairs a school computer or appliance, you gladly watch their tools and ask how they spotted the issue.
- Detail — Catatan penting: Kamu menggabungkan kerendahan hati meminta bantuan ahli dengan rasa ingin tahu belajar lewat observasi langsung.
  - *EN:* This blends knowing when to call experts with learning through live observation.
- Detail — Kalimat penenang: Belajar langsung dari praktisi berpengalaman (mentorship) sering kali mempercepat penguasaan keahlian berkali-kali lipat.
  - *EN:* Learning directly alongside seasoned practitioners accelerates real-world mastery dramatically.

#### Soal 08 (q08) · Tahap Inti — urutan tetap
**Pertanyaan:** Kamu mendapat tugas: "Buat sesuatu yang bisa membantu orang lain." Apa yang pertama kali kamu lakukan?
**Question (EN):** You are tasked with: "Create something that helps other people." What is the first thing you do?

**A. Cari masalah paling mendesak** · *Spot the most urgent need*
- Kalimat lengkap: "Menyelidiki masalah paling mendesak yang sedang dihadapi oleh orang-orang di sekitar"
- Full option (EN): "Investigate the most urgent daily problem people around me are facing"
- Detail — Maksudnya: Sebelum sibuk membayangkan produk, kamu ingin memastikan karyamu menjawab masalah nyata yang paling mendesak bagi orang di sekitar.
  - *EN:* Before sketching solutions, you pause to pinpoint which real-world problem is actually causing the biggest headache nearby.
- Detail — Contoh sehari-hari: Kamu mengamati dulu apa yang paling sering dikeluhkan teman di sekolah—misalnya antrean kantin panjang atau barang sering tertukar—baru mencari idenya.
  - *EN:* You observe what classmates complain about most—like cramped lunch lines or lost water bottles—before picking what to build.
- Detail — Catatan penting: Fokusnya adalah ketepatan sasaran masalah (problem-finding), bukan asal membuat barang keren tapi tidak terpakai.
  - *EN:* The focus is finding the right problem first rather than building something flashy nobody needs.
- Detail — Kalimat penenang: Memulai dari akar masalah nyata adalah prinsip emas dalam desain inovasi dan kewirausahaan sosial.
  - *EN:* Starting with a genuine pain point is the golden rule of innovation and social impact.

**B. Kumpul data & fakta penyebab** · *Gather facts & root causes*
- Kalimat lengkap: "Mengumpulkan data, fakta, dan referensi tentang penyebab terjadinya persoalan tersebut"
- Full option (EN): "Gather data, facts, and background references on what causes the issue"
- Detail — Maksudnya: Kamu merasa mantap melangkah setelah mengumpulkan fakta pendukung, statistik, dan referensi tentang penyebab persoalan tersebut secara menyeluruh.
  - *EN:* You feel ready to build only after gathering solid facts, background studies, and evidence explaining why the problem exists.
- Detail — Contoh sehari-hari: Saat ingin membuat solusi sampah sekolah, kamu mencari tahu dulu jenis sampah terbanyak per hari dan bagaimana sekolah lain menanganinya.
  - *EN:* When tackling school waste, you first collect facts on daily waste volume and study what worked at other schools.
- Detail — Catatan penting: Kamu memilih pendekatan berbasis riset bukti sebelum memproduksi gagasan.
  - *EN:* You rely on solid background evidence before jumping into production.
- Detail — Kalimat penenang: Fondasi data dan referensi membuat karya yang kamu ciptakan jauh lebih akurat dan tahan uji.
  - *EN:* Building on research makes your eventual solution far stronger and better informed.

**C. Tampung ide kreatif bebas** · *Brainstorm wild fresh ideas*
- Kalimat lengkap: "Bertukar ide dengan bebas untuk menemukan berbagai kemungkinan solusi kreatif baru"
- Full option (EN): "Brainstorm freely to generate a wide variety of fresh creative ideas"
- Detail — Maksudnya: Langkah pertamamu adalah membuka keran imajinasi selebar mungkin—menampung puluhan ide unik dan liar tanpa menyaringnya terlalu cepat.
  - *EN:* Your first move is throwing open the creative floodgates—brainstorming dozens of playful, unexpected concepts before narrowing down.
- Detail — Contoh sehari-hari: Kamu mengambil papan tulis atau kertas besar lalu menuliskan berbagai ide gila mulai dari aplikasi pengingat, permainan papan, sampai pojok karya.
  - *EN:* You grab a large sheet or whiteboard and rapidly fill it with wild ideas—from mini-games to posters to helper gadgets.
- Detail — Catatan penting: Kamu percaya ide terbaik sering muncul setelah banyak gagasan segar berani dilontarkan terlebih dahulu.
  - *EN:* You trust that breakthrough concepts emerge when ideas flow freely without early criticism.
- Detail — Kalimat penenang: Keluwesan berpikir divergen ini sangat berharga di dunia periklanan, desain produk, seni, dan inovasi kreatif.
  - *EN:* Divergent brainstorming energy is prized in product design, advertising, arts, and creative startups.

**D. Bikin contoh awal cepat** · *Build a quick testable prototype*
- Kalimat lengkap: "Langsung membuat rancangan contoh awal atau prototipe sederhana yang bisa diuji"
- Full option (EN): "Build a rough prototype right away that people can test in real life"
- Detail — Maksudnya: Bagimu, cara tercepat memahami apakah suatu ide membantu adalah langsung membuat versi tiruan sederhananya agar bisa segera dicoba.
  - *EN:* For you, the fastest way to learn if an idea works is crafting a quick physical or digital mockup that people can actually test.
- Detail — Contoh sehari-hari: Alih-alih berteori lama, kamu langsung membuat maket dari kardus atau sketsa halaman di kertas lalu menunjukkannya ke teman: "Coba pakai ini, enak nggak?"
  - *EN:* Instead of endless planning, you tape together a cardboard mockup or sketch screens on paper and ask a friend to try it right away.
- Detail — Catatan penting: Prototipe awal tidak harus rapi; fungsinya justru untuk cepat belajar dari uji coba nyata.
  - *EN:* Early prototypes are meant to be rough—they exist so you can learn fast from real testing.
- Detail — Kalimat penenang: Bias action untuk segera membuat purwarupa membuatmu unggul dalam proyek teknik, desain UI/UX, dan rintisan karya.
  - *EN:* A bias toward rapid prototyping is a major strength in engineering, UX design, and maker projects.

**E. Ngobrol dengan calon pengguna** · *Listen to people needing help*
- Kalimat lengkap: "Berbicara langsung dengan calon penerima bantuan untuk memahami kebutuhan dan perasaan mereka"
- Full option (EN): "Talk directly with the people you want to help to understand their feelings and needs"
- Detail — Maksudnya: Kamu memulai dengan mendengarkan suara hati calon penerima manfaat—menggali rasa tidak nyaman, harapan, dan kebiasaan mereka secara langsung.
  - *EN:* You begin by listening directly to the people you hope to help—uncovering their daily frustrations, feelings, and wishes firsthand.
- Detail — Contoh sehari-hari: Kalau ingin membantu siswa baru cepat beradaptasi, kamu mewawancarai langsung beberapa anak kelas 10 tentang apa yang paling membuat mereka canggung di minggu pertama.
  - *EN:* If creating a guide for new students, you chat directly with incoming freshmen about what felt most overwhelming during week one.
- Detail — Catatan penting: Pendekatan ini berpusat pada empati manusia, bukan menebak-nebak kebutuhan mereka dari jauh.
  - *EN:* This puts human empathy first instead of guessing someone’s needs from afar.
- Detail — Kalimat penenang: Mendengar kebutuhan pengguna secara tulus adalah inti keahlian desain berpusat manusia (human-centered design) dan pelayanan publik.
  - *EN:* Listening deeply to end users is the heart of human-centered design, healthcare, and social service.

**F. Susun alur kerja dari nol** · *Map out the full workflow*
- Kalimat lengkap: "Menyusun sistem alur kerja dan pembagian tahapan eksekusi dari awal hingga akhir"
- Full option (EN): "Map out the workflow, step-by-step pipeline, and execution order from start to finish"
- Detail — Maksudnya: Supaya proyek sosial tidak berhenti di tengah jalan, hal pertama yang kamu susun adalah kerangka alur kerja dari awal hingga selesai.
  - *EN:* To ensure a helpful project does not stall halfway, your first instinct is laying out a clear end-to-end execution workflow.
- Detail — Contoh sehari-hari: Kamu membuat peta langkah: minggu 1 riset, minggu 2 pembuatan, minggu 3 uji coba, beserta siapa mengerjakan bagian mana agar tidak bentrok.
  - *EN:* You map out Week 1 research, Week 2 build, Week 3 testing, and clarify how every step connects without bottlenecks.
- Detail — Catatan penting: Perencanaan alur di sini menjamin ide baik bisa benar-benar terwujud rapi tanpa kekacauan di akhir.
  - *EN:* Mapping workflows ensures good intentions turn into smooth, reliable execution.
- Detail — Kalimat penenang: Kemampuan merancang arsitektur pengerjaan sangat penting dalam manajemen operasi, rekayasa sistem, dan organisasi.
  - *EN:* Architecting clear workflows is vital in operations, systems engineering, and leadership.

**G. Hitung biaya & bagi tugas** · *Plan realistic budget & roles*
- Kalimat lengkap: "Menyusun rencana anggaran, jadwal kerja, dan pembagian tugas yang realistis"
- Full option (EN): "Draft a realistic budget, schedule, and fair division of tasks"
- Detail — Maksudnya: Kamu percaya proyek yang membantu orang tetap butuh perhitungan sumber daya yang matang—biaya bahan, waktu pengerjaan, dan beban kerja tim yang masuk akal.
  - *EN:* You know even kind-hearted projects succeed best with realistic budgets, clear schedules, and balanced responsibilities across the team.
- Detail — Contoh sehari-hari: Kamu langsung menghitung kira-kira butuh dana berapa, alat apa yang sudah ada gratis di sekolah, dan berapa hari waktu yang realistis sebelum ujian.
  - *EN:* You immediately tally material costs, check what supplies are free at school, and set realistic deadlines around exam week.
- Detail — Catatan penting: Fokusmu di sini adalah tata kelola sumber daya dan kelayakan jadwal agar tidak kehabisan tenaga atau dana di tengah jalan.
  - *EN:* This centers on practical resource stewardship so the team never runs out of time or funds.
- Detail — Kalimat penenang: Ketelitian menghitung anggaran dan kapasitas tim menjadikanmu tulang punggung eksekusi proyek mana pun.
  - *EN:* Realistic budgeting and scheduling make you the dependable backbone of any project team.

**H. Ajak warga rancang bareng** · *Co-design together with locals*
- Kalimat lengkap: "Mengajak warga atau komunitas berdialog bersama untuk merumuskan solusi secara inklusif"
- Full option (EN): "Invite the community to co-design the solution together in an inclusive dialogue"
- Detail — Maksudnya: Alih-alih merasa paling tahu solusi bagi orang lain, kamu mengajak warga atau teman terlibat sejak awal merumuskan solusi bersama-sama.
  - *EN:* Instead of deciding for others alone, you bring community members into the circle so everyone co-creates a solution they genuinely own.
- Detail — Contoh sehari-hari: Saat ingin membenahi aturan kebersihan kelas, kamu mengajak seluruh teman sekelas urun ide agar semua merasa ikut memiliki kesepakatan tersebut.
  - *EN:* When improving classroom upkeep, you invite the whole class to shape the plan together so everyone feels proud to uphold it.
- Detail — Catatan penting: Opsi ini menekankan kepemimpinan partisipatif—membangun *bersama* orang lain, bukan sekadar *untuk* mereka.
  - *EN:* This emphasizes participatory leadership—building *with* people rather than merely *for* them.
- Detail — Kalimat penenang: Mengajak orang merasa memiliki sebuah solusi adalah keterampilan tingkat tinggi dalam kepemimpinan publik dan pemberdayaan.
  - *EN:* Inviting shared ownership is a signature skill in community development and inclusive leadership.

#### Soal 09 (q09) · Tahap Inti — urutan tetap
**Pertanyaan:** Kamu membaca sebuah artikel yang mengatakan, "Cara ini terbukti berhasil." Apa reaksi pertama kamu?
**Question (EN):** You read an article claiming, "This method is proven to solve the problem." What thought crosses your mind first?

**A. Cek kredibilitas sumber & pakar** · *Check source & expert credibility*
- Kalimat lengkap: "Percaya jika diterbitkan oleh institusi tepercaya dan didukung pakar bereputasi"
- Full option (EN): "Check if it was published by a reputable institution or backed by credible experts"
- Detail — Maksudnya: Saat membaca klaim keberhasilan, saringan pertamamu adalah melihat siapa yang berbicara—apakah sumbernya kredibel, resmi, dan dapat dipertanggungjawabkan.
  - *EN:* When reading a bold success claim, your first filter checks source authority—whether credible researchers or trusted institutions stand behind it.
- Detail — Contoh sehari-hari: Melihat tips kesehatan atau metode belajar viral, kamu mengecek apakah itu berasal dari jurnal universitas dan dokter resmi atau sekadar akun tanpa sumber.
  - *EN:* Seeing a viral health tip, you check whether it comes from a university hospital or a random unverified post.
- Detail — Catatan penting: Memeriksa reputasi sumber membantumu menyaring informasi tepercaya dengan cepat.
  - *EN:* Verifying source credibility helps you filter trustworthy information swiftly.
- Detail — Kalimat penenang: Kebiasaan mengecek asal-usul penulis dan lembaga penerbit adalah benteng literasi informasi yang sangat penting.
  - *EN:* Checking publication credibility is an essential pillar of modern media literacy.

**B. Periksa bukti data & sampel** · *Inspect study sample & data*
- Kalimat lengkap: "Mencari tahu bagaimana cara penelitian dilakukan, berapa banyak orang yang diamati, dan apa bukti datanya"
- Full option (EN): "Look closely at how the study was conducted, sample size, and actual data evidence"
- Detail — Maksudnya: Judul besar tidak langsung membuatmu percaya; kamu ingin membedah metodenya—berapa orang yang diuji, bagaimana pengukurannya, dan seberapa kuat datanya.
  - *EN:* Headlines never convince you on their own; you want to inspect the study method, how many people were tested, and what the raw numbers show.
- Detail — Contoh sehari-hari: Saat iklan produk menulis "9 dari 10 orang puas", kamu langsung bertanya: "Total yang disurvei cuma 10 orang atau 10.000 orang, dan siapa yang mendanai surveinya?"
  - *EN:* When an ad claims "9 out of 10 users agree," you ask: "How many total people were tested, and who funded the survey?"
- Detail — Catatan penting: Kamu menuntut kualitas bukti metodologis, bukan sekadar nama besar penulis.
  - *EN:* You inspect methodological evidence rather than relying on authority alone.
- Detail — Kalimat penenang: Ketajaman berpikir kritis berbasis metode dan data membuatmu cocok menjadi analis, ilmuwan, maupun peneliti kebijakan.
  - *EN:* Scrutinizing evidence and sample methods prepares you well for science, policy analysis, and journalism.

**C. Langsung uji coba sendiri** · *Test the method myself*
- Kalimat lengkap: "Langsung mencoba menerapkan cara tersebut secara mandiri untuk melihat efeknya"
- Full option (EN): "Test the method on myself right away to see if it truly works in practice"
- Detail — Maksudnya: Bagimu, ukuran kebenaran paling nyata adalah pengalaman langsung—kamu ingin segera menjajal cara tersebut sendiri untuk melihat efeknya.
  - *EN:* For you, direct personal testing is the ultimate proof—you want to try the method yourself right away and observe the real outcome.
- Detail — Contoh sehari-hari: Membaca teknik fokus belajar seperti metode Pomodoro, kamu langsung menyalakan penghitung waktu sore itu juga untuk merasakan cocok atau tidaknya.
  - *EN:* Reading about a study technique like Pomodoro, you immediately set a timer that afternoon to feel firsthand whether it helps you.
- Detail — Catatan penting: Pendekatan ini berfokus pada verifikasi praktis melalui pengalaman langsung.
  - *EN:* This emphasizes practical verification through firsthand trial.
- Detail — Kalimat penenang: Berani mencoba teori menjadi praktik nyata menjadikanmu pembelajar aktif yang tidak hanya berhenti di wacana.
  - *EN:* Turning read ideas into live personal experiments makes you an active, grounded learner.

**D. Pikirkan cara adaptasi barunya** · *Adapt it for new situations*
- Kalimat lengkap: "Memikirkan bagaimana cara ini bisa disesuaikan atau dimodifikasi untuk konteks lain"
- Full option (EN): "Think about how this method could be adapted or improved for a different context"
- Detail — Maksudnya: Saat melihat sesuatu berhasil di satu tempat, pikiranmu langsung kreatif membayangkan bagaimana cara tersebut dimodifikasi agar pas di situasi lain.
  - *EN:* Seeing a method succeed in one setting immediately sparks ideas on how to remix or tailor it for a completely different context.
- Detail — Contoh sehari-hari: Membaca cara mengatur antrean di taman hiburan, kamu langsung berpikir: "Wah, konsep ini bisa diadaptasi buat pembagian makanan katering atau kasir kantin sekolah!"
  - *EN:* Reading how theme parks manage queues, you immediately wonder how to adapt the trick for your school cafeteria line.
- Detail — Catatan penting: Kamu tidak menelan mentah-mentah satu cara; kamu melihat potensinya untuk dikembangkan lebih luas.
  - *EN:* You do not copy blindly; you see how successful patterns transfer across contexts.
- Detail — Kalimat penenang: Kemampuan mentransfer ide lintas bidang adalah salah satu ciri paling kuat dari inovator kreatif.
  - *EN:* Transferring winning patterns across unrelated fields is a signature trait of true innovators.

**E. Bandingkan dengan pendapat lawan** · *Compare with opposing views*
- Kalimat lengkap: "Membandingkannya dengan artikel lain yang mungkin memiliki kesimpulan bertolak belakang"
- Full option (EN): "Compare it against other articles that might reach the opposite conclusion"
- Detail — Maksudnya: Kamu terbiasa mencari sisi pembanding—sengaja membaca argumen tandingan agar tidak terjebak satu sudut pandang saja.
  - *EN:* You instinctively look for a second opinion—reading counterarguments or rival articles so you never get trapped in one-sided bias.
- Detail — Contoh sehari-hari: Saat satu artikel memuji habis-habisan suatu pola makan atau teknologi baru, kamu mencari tulisan lain yang mengkritisi kekurangan dan efek sampingnya.
  - *EN:* When one post raves about a new diet or gadget, you seek out critical reviews highlighting its drawbacks.
- Detail — Catatan penting: Membandingkan dua sisi bertentangan bukan berarti ragu-ragu, melainkan menjaga objektivitas yang adil.
  - *EN:* Checking opposing viewpoints is not indecision; it protects fair, balanced judgment.
- Detail — Kalimat penenang: Kebiasaan menguji bias dari dua arah sangat unggul di bidang hukum, jurnalisme investigasi, dan riset strategis.
  - *EN:* Cross-examining opposing evidence excels in law, investigative media, and strategic decision-making.

**F. Diskusikan bareng teman & guru** · *Discuss with peers & teachers*
- Kalimat lengkap: "Mendiskusikannya dengan teman atau guru untuk mendengarkan pandangan mereka"
- Full option (EN): "Discuss it with friends or teachers to hear how they react to the claim"
- Detail — Maksudnya: Kamu menguji keandalan sebuah gagasan lewat ruang dialog—mendengarkan pengalaman dan sudut pandang orang-orang tepercaya di sekitarmu.
  - *EN:* You stress-test an idea through conversation—bouncing the claim off friends or teachers to hear their real-life perspectives.
- Detail — Contoh sehari-hari: Saat membaca tips belajar atau berita menarik, kamu membawanya ke obrolan jam istirahat atau menanyakan pendapat guru di akhir kelas.
  - *EN:* After reading an intriguing claim, you bring it up at lunch with friends or ask a teacher for their take after class.
- Detail — Catatan penting: Dialog sosial membantumu menangkap nuansa praktis yang sering terlewat kalau hanya membaca sendirian.
  - *EN:* Dialogue uncovers practical nuances you might miss while reading alone.
- Detail — Kalimat penenang: Menguji pemikiran bersama komunitas adalah cara belajar kolaboratif yang memperkaya wawasan.
  - *EN:* Sounding out ideas with trusted people builds richer, socially grounded insight.

**G. Cek apakah adil untuk semua** · *Check fairness for everyone*
- Kalimat lengkap: ""Apakah metode ini bisa diterapkan dengan adil dan aman untuk semua orang tanpa diskriminasi?""
- Full option (EN): ""Can this method be applied fairly and safely for everyone without leaving people out?""
- Detail — Maksudnya: Reaksi pertamamu mempertanyakan sisi keadilan—apakah cara yang diklaim berhasil itu aman dan dapat dinikmati semua kalangan tanpa diskriminasi.
  - *EN:* Your first question checks fairness and safety—whether this celebrated method works safely and equitably for everyone, not just a privileged few.
- Detail — Contoh sehari-hari: Saat sekolah mendengar keberhasilan sistem belajar daring tertentu, kamu langsung teringat: "Bagaimana nasib teman yang sinyal atau perangkatnya terbatas?"
  - *EN:* When hearing praise for an online study program, you immediately ask: "Is it fair for students without fast internet at home?"
- Detail — Catatan penting: Fokusmu di sini adalah etika penerapan, inklusivitas akses, dan perlindungan bagi pihak yang rentan.
  - *EN:* Your focus is ethical fairness, accessibility, and protecting people who might be overlooked.
- Detail — Kalimat penenang: Kepekaan terhadap keadilan akses merupakan ciri penentu bagi pembuat kebijakan sosial, aktivis, dan pendidik yang inklusif.
  - *EN:* Spotting equity blind spots is vital for inclusive educators, social workers, and policymakers.

**H. Hitung biaya & tenaga skalanya** · *Check real cost & effort*
- Kalimat lengkap: ""Berapa biaya, waktu, dan energi yang dibutuhkan jika ingin menerapkannya dalam skala besar?""
- Full option (EN): ""How much cost, time, and effort would it take to apply this on a large scale?""
- Detail — Maksudnya: Kamu langsung menguji kelayakan nyatanya—apakah cara yang berhasil dalam skala kecil tetap masuk akal biayanya, waktunya, dan tenaganya jika dipakai banyak orang.
  - *EN:* You run a real-world feasibility check—asking whether a method that worked in a small test can realistically scale in cost, time, and energy.
- Detail — Contoh sehari-hari: Saat melihat program sekolah percontohan yang keren, kamu menghitung apakah guru dan anggarannya sanggup menjalankan cara itu setiap minggu sepanjang tahun.
  - *EN:* Seeing a flashy pilot program, you ask whether the budget and staff hours can actually sustain it every week all year.
- Detail — Catatan penting: Menimbang biaya dan tenaga tidak mematikan idealisme; justru memastikan solusi baik bisa bertahan lama.
  - *EN:* Checking cost and effort does not kill idealism; it ensures good solutions actually survive long term.
- Detail — Kalimat penenang: Keahlian menilai kelayakan operasional dan keberlanjutan sistem sangat dicari di bidang manajemen, ekonomi, dan rekayasa.
  - *EN:* Assessing operational feasibility is highly valued in management, economics, and systems design.

#### Soal 10 (q10) · Tahap Inti — urutan tetap
**Pertanyaan:** Kamu harus mempelajari sesuatu yang benar-benar baru. Cara mana yang paling nyaman bagi kamu?
**Question (EN):** You need to master a completely new subject. Which way feels most comfortable and effective for you?

**A. Lihat gambar, bagan, & video** · *Watch visuals & diagrams*
- Kalimat lengkap: "Melihat gambar, diagram, video, atau demonstrasi visual"
- Full option (EN): "Watching visuals, diagrams, videos, or live demonstrations"
- Detail — Maksudnya: Otakmu menyerap hal baru paling cepat lewat mata—melihat alur gambar, warna, skema visual, atau peragaan nyata sebelum membaca teks panjang.
  - *EN:* Your brain absorbs brand-new concepts fastest through sight—diagrams, color-coded charts, or live visual demonstrations.
- Detail — Contoh sehari-hari: Saat belajar materi biologi atau cara memakai aplikasi baru, kamu langsung mencari infografis atau video peragaan ketimbang membaca halaman penuh tulisan.
  - *EN:* When tackling new biology topics or software tools, you reach for diagrams or video walkthroughs before dense text.
- Detail — Catatan penting: Gaya belajar visual tidak berarti kamu tidak suka membaca; gambarlah yang membantumu membangun peta awal di kepala.
  - *EN:* Preferring visuals does not mean disliking books; images give your mind the clearest initial map.
- Detail — Kalimat penenang: Mengetahui kekuatan jalur visual membantu kamu belajar lebih cepat lewat mind-map dan ilustrasi.
  - *EN:* Knowing you learn best visually helps you study faster with mind maps and visual guides.

**B. Dengar penjelasan & audio** · *Listen to spoken lessons*
- Kalimat lengkap: "Mendengarkan penjelasan lisan, audio, atau rekaman diskusi"
- Full option (EN): "Listening to spoken explanations, audio lessons, or recorded discussions"
- Detail — Maksudnya: Kamu paling mudah memahami materi baru saat mendengarkan penjelasan verbal dengan intonasi, penekanan suara, dan alur tutur yang jelas.
  - *EN:* You grasp unfamiliar ideas most comfortably by hearing clear spoken explanations, audio stories, or verbal discussions.
- Detail — Contoh sehari-hari: Penjelasan guru di kelas atau rekaman podcast edukasi sering langsung menempel di ingatanmu bahkan sebelum kamu membuka catatan tertulis.
  - *EN:* A teacher’s spoken story or an educational podcast sticks in your memory even before you open the textbook.
- Detail — Catatan penting: Gaya auditori membuatmu peka terhadap penjelasan lisan dan irama penyampaian.
  - *EN:* Auditory learners pick up nuances quickly through spoken tone and dialogue.
- Detail — Kalimat penenang: Kamu bisa memaksimalkan belajar dengan merekam ringkasan suaramu sendiri atau berdiskusi lisan.
  - *EN:* You can supercharge studying by talking ideas aloud or listening to audio summaries.

**C. Langsung praktik pakai tangan** · *Jump in & practice hands-on*
- Kalimat lengkap: "Mencoba dan mempraktikkan secara langsung dengan tangan sendiri"
- Full option (EN): "Jumping in to try and practice it directly with my own hands"
- Detail — Maksudnya: Penjelasan teori terlalu lama justru membuatmu jenuh; kamu paling paham saat langsung menyentuh, menekan tombol, dan mempraktikkan sambil jalan.
  - *EN:* Long lectures lose you quickly; you learn fastest by diving in, touching the tools, and figuring things out through live practice.
- Detail — Contoh sehari-hari: Saat belajar bermain gitar, memasak resep baru, atau mengedit video, kamu langsung pegang alatnya dan mencoba sambil sesekali melihat panduan.
  - *EN:* Learning guitar, a recipe, or video editing, you pick up the instrument or software immediately and learn by doing.
- Detail — Catatan penting: Belajar lewat praktik (kinestetik) bukan berarti ceroboh; gerakan tangan dan pengalaman langsunglah yang mengunci pemahamanmu.
  - *EN:* Hands-on learning is not impatience; physical action locks concepts into your memory.
- Detail — Kalimat penenang: Pembelajar kinestetik biasanya sangat tangkas di bidang olahraga, seni pertunjukan, kedokteran praktik, dan teknik.
  - *EN:* Kinesthetic learners thrive in applied engineering, crafts, clinical practice, and performance.

**D. Baca buku & tulis ringkasan** · *Read & write tidy notes*
- Kalimat lengkap: "Membaca materi, menelaah buku, dan membuat catatan intisari ringkas"
- Full option (EN): "Reading the source material carefully and writing structured summary notes"
- Detail — Maksudnya: Kamu merasa paling mantap ketika bisa membaca bacaan utuh dengan tenang, menggarisbawahi poin kunci, lalu menuliskan ringkasannya dengan bahasamu sendiri.
  - *EN:* You feel most confident reading full source texts quietly, highlighting key points, and distilling them into crisp personal notes.
- Detail — Contoh sehari-hari: Sebelum mempelajari bab baru, kamu suka menyiapkan buku catatan rapi untuk menulis kerangka definisi dan intisari per sub-bagian.
  - *EN:* Starting a new topic, you neatly outline core terms and key takeaways in your notebook in your own words.
- Detail — Catatan penting: Menulis intisari membantumu menyusun peta konsep secara mandiri dan mendalam.
  - *EN:* Summarizing in writing helps you build a disciplined, deep mental outline.
- Detail — Kalimat penenang: Kekuatan literasi baca-tulis merupakan bekal luar biasa untuk riset, hukum, penulisan, dan studi lanjut.
  - *EN:* Strong reading-and-note-taking discipline is a tremendous asset in research, law, writing, and higher education.

**E. Diskusi & jelaskan ke teman** · *Discuss & teach it back*
- Kalimat lengkap: "Berdiskusi serta menjelaskan kembali konsep tersebut kepada orang lain"
- Full option (EN): "Discussing it with others and explaining the concept back in my own words"
- Detail — Maksudnya: Pemahamanmu baru terasa benar-benar terkunci saat kamu membicarakannya dengan orang lain dan mencoba menjelaskannya ulang secara sederhana.
  - *EN:* A new topic only truly locks in once you talk it through with peers and try explaining the idea back in your own plain words.
- Detail — Contoh sehari-hari: Setelah membaca materi baru, kamu langsung mengajak teman belajar bareng lalu bergantian menjelaskan bab tersebut seolah sedang mengajari.
  - *EN:* After studying a tough chapter, you team up with a friend and take turns teaching sections back to each other.
- Detail — Catatan penting: Teknik menjelaskan ulang (peer-teaching) menguji apakah kamu benar-benar paham atau sekadar hafal.
  - *EN:* Teaching it back instantly reveals whether you truly grasp the idea or just memorized words.
- Detail — Kalimat penenang: Belajar melalui dialog aktif tidak hanya mengasah pemahamanmu, tapi juga melatih kemampuan komunikasimu.
  - *EN:* Learning through active explanation strengthens both deep comprehension and communication fluency.

**F. Lihat contoh dulu baru teori** · *Spot patterns in examples first*
- Kalimat lengkap: "Mencari pola dari contoh nyata atau informasi yang terkumpul sebelum membaca teorinya"
- Full option (EN): "Scanning real examples and collected cases first to spot the pattern before theory"
- Detail — Maksudnya: Alih-alih menghafal aturan definisi di awal, kamu lebih cepat paham kalau melihat beberapa contoh kasus nyata terlebih dahulu lalu menarik kesimpulannya sendiri.
  - *EN:* Instead of starting with abstract definitions, you learn faster by examining several concrete examples first and inferring the pattern yourself.
- Detail — Contoh sehari-hari: Saat belajar tata bahasa asing atau rumus hitung, kamu melihat 4–5 contoh soal yang sudah terjawab dulu untuk menangkap polanya sebelum membaca penjelasannya.
  - *EN:* When tackling new grammar or math problems, you look at four solved examples first to spot the rule before reading the textbook definition.
- Detail — Catatan penting: Ini disebut pola belajar induktif—menemukan prinsip umum dari kumpulan contoh konkret.
  - *EN:* This inductive style discovers general principles from real examples.
- Detail — Kalimat penenang: Kemampuan menarik pola dari contoh nyata sangat kuat untuk analisis data, diagnostik, dan pemecahan masalah kompleks.
  - *EN:* Inferring patterns from real cases is ideal for data science, diagnostics, and complex problem solving.

**G. Pahami makna & kisah awalnya** · *Explore history & why it matters*
- Kalimat lengkap: "Merenungkan nilai filosofis, sejarah, dan relevansi makna konsep tersebut bagi hidup"
- Full option (EN): "Reflecting on the deeper purpose, history, and human meaning behind the topic"
- Detail — Maksudnya: Kamu paling bersemangat mempelajari hal baru ketika tahu cerita sejarahnya dan mengapa pengetahuan itu penting bagi kehidupan manusia.
  - *EN:* You connect best with new material when you understand its human backstory—why people discovered it and why it matters to life.
- Detail — Contoh sehari-hari: Saat belajar topik fisika atau ekonomi, kamu jauh lebih tertarik kalau tahu kisah masalah yang melatarbelakangi lahirnya gagasan itu serta dampaknya bagi dunia.
  - *EN:* When learning physics or economics, knowing the historical struggle behind a discovery and how it changed society keeps you hooked.
- Detail — Catatan penting: Memahami "mengapa ini penting" memberi bahan bakar makna yang membuatmu tahan belajar lebih lama.
  - *EN:* Knowing *why* something matters fuels deeper, longer-lasting curiosity.
- Detail — Kalimat penenang: Pencarian makna dan konteks sejarah membuat pembelajaranmu tidak kering dan kaya akan kebijaksanaan.
  - *EN:* Connecting ideas to human meaning turns dry facts into lasting wisdom.

**H. Pecahkan lewat kasus nyata** · *Learn by cracking real puzzles*
- Kalimat lengkap: "Menyelesaikan tantangan masalah nyata atau teka-teki logika yang belum terpecahkan"
- Full option (EN): "Solving a real problem or mystery puzzle that has not been cracked yet"
- Detail — Maksudnya: Teori terasa hidup bagimu justru saat langsung dilempar ke dalam sebuah tantangan nyata—belajar sambil berjuang memecahkan teka-teki kasusnya.
  - *EN:* New ideas come alive when wrapped inside a real challenge—learning actively as you hunt for a way to crack an unsolved puzzle.
- Detail — Contoh sehari-hari: Kamu lebih cepat menguasai fungsi Excel atau materi IPA ketika ada misi kasus nyata yang harus segera diselesaikan daripada sekadar mendengarkan ceramah teori.
  - *EN:* You master new spreadsheet tools or science concepts way faster when given a real mystery mission to solve.
- Detail — Catatan penting: Belajar berbasis masalah (problem-based learning) cocok untuk orang yang tertantang oleh misteri konkret.
  - *EN:* Problem-based learning thrives on concrete challenges and real mysteries.
- Detail — Kalimat penenang: Semangat belajar sambil memecahkan kasus nyata adalah bekal tangguh untuk dunia kerja modern yang penuh tantangan baru.
  - *EN:* Learning through real challenges prepares you wonderfully for dynamic modern careers.

### BAB 03 — KETIKA SESUATU TIDAK BERJALAN SESUAI RENCANA
*Resiliensi & Adaptasi* · Melihat caramu merespons kegagalan, kebuntuan, kritik, dan situasi tak terduga.
EN: WHEN THINGS DO NOT GO ACCORDING TO PLAN

#### Soal 11 (q11) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kamu sudah mengerjakan tugas selama dua jam, tetapi hasilnya ternyata salah. Apa yang paling mungkin kamu lakukan?
**Question (EN):** You have worked on a task for two hours, but the result still does not look right. What do you feel like doing?

**A. Rehat sebentar, baca ulang tenang** · *Pause, breathe, & reread*
- Kalimat lengkap: "Istirahat sejenak untuk menenangkan pikiran, lalu membaca ulang petunjuk dengan tenang"
- Full option (EN): "Take a short breather to calm down, then re-read the instructions with a clear head"
- Detail — Maksudnya: Kamu paham bahwa otak yang panik atau kesal mudah melewatkan petunjuk penting—jadi kamu menenangkan emosi dulu sebelum memeriksa ulang aturan soalnya.
  - *EN:* You recognize that an overwhelmed mind overlooks details, so you take a calming pause before rereading the instructions clearly.
- Detail — Contoh sehari-hari: Setelah dua jam mengerjakan soal fisika atau esai lalu sadar arahnya keliru, kamu menarik napas, minum air sebentar, lalu membaca ulang soal dari kalimat pertama.
  - *EN:* After two hours on a tough essay or math set, you sip water, take a calm breath, and reread the prompt from line one.
- Detail — Catatan penting: Berhenti sejenak bukan menyerah; itu strategi mengatur emosi supaya pemeriksaan ulangmu lebih jernih.
  - *EN:* Pausing is not quitting; it is emotional self-regulation so your next review stays sharp.
- Detail — Kalimat penenang: Kemampuan mengelola rasa kesal sebelum mengambil langkah lanjutan menandakan kematangan emosi yang baik.
  - *EN:* Steadying frustration before acting is a valuable sign of emotional maturity.

**B. Lacak langkah demi langkah** · *Trace every step from start*
- Kalimat lengkap: "Memeriksa langkah demi langkah untuk menemukan di mana letak kesalahan mulai terjadi"
- Full option (EN): "Check every step from top to bottom to pinpoint exactly where the mistake crept in"
- Detail — Maksudnya: Kamu menghadapi kesalahan seperti penyelidik proses—menelusuri setiap baris pengerjaan dari awal sampai akhir untuk menemukan titik keliru yang spesifik.
  - *EN:* You investigate the error step by step from the very beginning to locate the exact line where things went off track.
- Detail — Contoh sehari-hari: Saat hasil hitungan atau kode program salah, kamu mengecek baris demi baris dari langkah pertama ketimbang langsung menghapus semuanya.
  - *EN:* When a calculation or script gives the wrong answer, you trace each line from step one instead of deleting everything.
- Detail — Catatan penting: Fokusmu adalah menemukan letak kesalahan teknis secara akurat agar tidak mengulang dari nol.
  - *EN:* Your focus is isolating the exact error so you do not have to throw away good work.
- Detail — Kalimat penenang: Ketelitian melacak jejak proses kerja sangat kuat untuk bidang akuntansi, teknik perangkat lunak, dan audit sistem.
  - *EN:* Forensic step-by-step tracing shines in debugging, engineering, and auditing.

**C. Ganti cara baru sama sekali** · *Switch to a fresh approach*
- Kalimat lengkap: "Mencoba pendekatan baru yang sama sekali berbeda dari cara pertama"
- Full option (EN): "Switch to a completely fresh approach instead of forcing the first method"
- Detail — Maksudnya: Begitu sadar cara pertama menemui jalan buntu, kamu tidak ragu mengganti strategi secara total dengan pendekatan baru yang lebih menjanjikan.
  - *EN:* Once you see the first path is blocked, you do not stay stuck—you pivot cleanly to an entirely different method.
- Detail — Contoh sehari-hari: Kalau penjelasan berbentuk tabel membuat tugasmu salah terus, kamu langsung mencoba menggambar diagram alur atau memakai cara hitung lain.
  - *EN:* If writing an outline keeps tangling your ideas, you switch to mind-mapping or tackling the problem backwards.
- Detail — Catatan penting: Berpindah metode bukan tanda plin-plan; itu menunjukkan kelenturan strategi ketika cara lama terbukti kurang pas.
  - *EN:* Changing tactics is not inconsistency; it is strategic agility when the current path stalls.
- Detail — Kalimat penenang: Kemampuan melepaskan cara yang tidak efektif dan mencoba jalur baru sangat berguna dalam pemecahan masalah dinamis.
  - *EN:* Letting go of dead ends quickly is an essential strength in creative problem solving.

**D. Tanya cara teman atau mentor** · *Ask a peer or mentor*
- Kalimat lengkap: "Bertanya kepada teman atau mentor untuk melihat bagaimana cara mereka mengerjakannya"
- Full option (EN): "Ask a friend or mentor to see how they approached the same task"
- Detail — Maksudnya: Kamu terbuka mencari sudut pandang orang lain—bertanya kepada teman atau pembimbing bukan untuk menyontek, melainkan memahami letak beda pola pikirmu.
  - *EN:* You openly reach out to a peer or mentor to compare how they solved it and spot what your own perspective missed.
- Detail — Contoh sehari-hari: Setelah mentok dua jam, kamu memotret catatanmu dan bertanya ke teman atau kakak kelas: "Menurutmu, aku mulai kelirunya di bagian mana ya?"
  - *EN:* After hitting a wall, you share your draft with a classmate or tutor and ask: "Where do you think my logic drifted?"
- Detail — Catatan penting: Meminta masukan di tengah jalan menghemat waktu dan membuka titik buta yang sering tak terlihat sendiri.
  - *EN:* Asking for outside perspective uncovers blind spots you rarely see on your own.
- Detail — Kalimat penenang: Kerendahan hati untuk belajar dari perspektif lain membuatmu cepat berkembang dalam tim kerja.
  - *EN:* Openness to learning from others helps you grow rapidly in any team setting.

**E. Terus coba sampai ketemu** · *Push through until it clicks*
- Kalimat lengkap: "Terus mencoba tanpa menyerah sampai berhasil menemukan sendiri jawabannya"
- Full option (EN): "Keep pushing through persistently until I crack the right solution myself"
- Detail — Maksudnya: Kesalahan setelah dua jam justru memacu rasa penasaran dan tekadmu—kamu punya daya tahan tinggi untuk menaklukkan tantangan sampai ketemu sendiri.
  - *EN:* A two-hour setback fires up your determination—you possess high stamina to wrestle with the problem until you solve it yourself.
- Detail — Contoh sehari-hari: Walaupun sudah lelah, kamu masih penasaran mengutak-atik soal sulit atau teka-teki hingga akhirnya berteriak "Nah, ketemu!"
  - *EN:* Even when tired, you refuse to quit on a stubborn puzzle until that satisfying breakthrough moment arrives.
- Detail — Catatan penting: Ini mencerminkan kegigihan batin (grit) dan kepuasan menaklukkan hal sulit secara mandiri.
  - *EN:* This captures deep inner grit and pride in conquering tough puzzles.
- Detail — Kalimat penenang: Daya juang tinggi merupakan modal luar biasa untuk riset jangka panjang maupun proyek yang menantang.
  - *EN:* Relentless persistence is a major predictor of success in demanding long-term projects.

**F. Susun ulang rencana lebih rapi** · *Draft a cleaner action plan*
- Kalimat lengkap: "Menuliskan skema ulang rencana kerja agar langkah selanjutnya tidak acak-acakan"
- Full option (EN): "Draft a cleaner step-by-step plan so the next attempt stays organized"
- Detail — Maksudnya: Kamu menyimpulkan kesalahan terjadi karena alur kerja sebelumnya masih acak-acakan—jadi kamu merapikan struktur rencananya terlebih dahulu.
  - *EN:* You suspect the error came from a messy process, so you pause to write a cleaner, better-structured action plan before retrying.
- Detail — Contoh sehari-hari: Setelah gagal menyusun laporan atau proyek, kamu membuat daftar checklist urutan pengerjaan dari awal agar langkah ulangmu tidak melompat-lompat.
  - *EN:* After a messy draft goes wrong, you write a numbered checklist before restarting so every step stays in order.
- Detail — Catatan penting: Berbeda dengan mengecek baris kesalahan, fokusmu di sini adalah membenahi kerangka sistem kerjanya.
  - *EN:* Rather than only inspecting old lines, you rebuild a cleaner framework for the next run.
- Detail — Kalimat penenang: Membenahi sistem kerja setelah mengalami kekeliruan menunjukkan kedisiplinan manajerial yang baik.
  - *EN:* Reorganizing your workflow after an error reflects solid structural discipline.

**G. Jeda sejenak cari sudut segar** · *Take a break for fresh eyes*
- Kalimat lengkap: "Beristirahat sejenak untuk menyegarkan pikiran, lalu kembali melihatnya dengan sudut pandang baru"
- Full option (EN): "Step back for a strategic break, then revisit the task with fresh eyes"
- Detail — Maksudnya: Kamu sadar bahwa kelelahan membuat otak terjebak di pola pikir yang sama—istirahat terencana memberimu jarak untuk melihat solusi dengan sudut pandang baru.
  - *EN:* You recognize mental tunnel vision—taking a deliberate break lets your brain reset and return with fresh perspective.
- Detail — Contoh sehari-hari: Saat buntu mengerjakan tugas dua jam, kamu memilih jalan kaki sebentar atau tidur dulu, dan keesokan paginya langsung melihat letak kesalahannya dalam lima menit.
  - *EN:* After two frustrating hours, you go for a short walk or sleep on it—and the next morning spot the mistake in five minutes.
- Detail — Catatan penting: Berbeda dengan sekadar menenangkan emosi sesaat, di sini kamu sengaja mengambil jarak waktu untuk menyegarkan sudut pandang.
  - *EN:* More than calming down for a moment, this uses deliberate distance to unlock fresh insight.
- Detail — Kalimat penenang: Mengatur energi mental secara sadar mencegah burnout dan menjaga kualitas berpikirmu tetap tajam.
  - *EN:* Managing mental energy intentionally protects your creativity and long-term focus.

**H. Pecah jadi bagian lebih kecil** · *Slice into tiny easy steps*
- Kalimat lengkap: "Mengurai tugas tersebut menjadi bagian-bagian yang jauh lebih kecil dan mengerjakannya satu per satu"
- Full option (EN): "Break the huge task down into tiny bite-sized pieces and fix one piece at a time"
- Detail — Maksudnya: Saat merasa kewalahan melihat kesalahan besar, kamu memecah masalah raksasa menjadi potongan kecil yang jauh lebih ringan untuk ditangani satu per satu.
  - *EN:* Instead of feeling crushed by a giant mistake, you slice the daunting task into tiny, manageable pieces and solve them one by one.
- Detail — Contoh sehari-hari: Daripada bingung membetulkan makalah 10 halaman sekaligus, kamu mulai dari membetulkan paragraf pendahuluan saja dulu, lalu lanjut ke bagian data.
  - *EN:* Instead of panicking over a messy 10-page project, you fix just the introduction first, then move cleanly to the next section.
- Detail — Catatan penting: Teknik memecah masalah (dekomposisi) mengubah rasa kewalahan menjadi kemajuan kecil yang pasti.
  - *EN:* Breaking big problems into tiny chunks turns overwhelm into steady progress.
- Detail — Kalimat penenang: Keahlian mengurai tugas rumit menjadi langkah kecil sangat berharga dalam rekayasa maupun kepemimpinan proyek.
  - *EN:* Breaking down complex work into small wins is essential in engineering and project management.

#### Soal 12 (q12) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kelompokmu mendapat kritik bahwa hasil pekerjaan kalian kurang bagus. Apa reaksi pertama kamu?
**Question (EN):** Your team receives feedback that your group work lacks quality. What is your immediate reaction?

**A. Pilah fakta dari opini kritik** · *Sort facts from personal tone*
- Kalimat lengkap: "Membaca kritik dengan cermat untuk memisahkan poin fakta objektif dari opini subjektif"
- Full option (EN): "Read the critique carefully to separate objective facts from personal opinions"
- Detail — Maksudnya: Saat menerima kritik pedas, kamu tidak langsung tersinggung—kamu menyaring mana masukan fakta yang berguna untuk perbaikan dan mana sekadar komentar selera.
  - *EN:* When harsh feedback arrives, you keep a cool head—filtering out purely emotional remarks so you can extract actionable facts.
- Detail — Contoh sehari-hari: Jika juri atau guru memberi nilai rendah, kamu membaca komentarnya per kalimat: "Mana bagian yang memang kurang bukti, dan mana yang cuma soal gaya bahasa?"
  - *EN:* When a judge or teacher leaves critical notes, you calmly sort out which points are concrete flaws versus personal taste.
- Detail — Catatan penting: Sikap objektif ini melindungimu dari rasa patah semangat yang berlebihan.
  - *EN:* Objective filtering keeps you constructive without taking criticism too harshly.
- Detail — Kalimat penenang: Kemampuan memilah fakta di tengah kritik adalah ciri pemikir kritis yang dewasa.
  - *EN:* Separating valid evidence from tone is a hallmark of mature critical thinking.

**B. Langsung cari perbaikan konkret** · *Fix weak spots right away*
- Kalimat lengkap: "Langsung memikirkan solusi konkret untuk memperbaiki bagian yang dinilai kurang"
- Full option (EN): "Immediately brainstorm concrete fixes for the parts rated weakest"
- Detail — Maksudnya: Kamu tidak betah berlama-lama meratapi kritik; reaksimu langsung berorientasi tindakan—menemukan perbaikan nyata pada titik-titik yang dinilai lemah.
  - *EN:* You do not linger in disappointment; your mind immediately shifts into repair mode—targeting concrete upgrades for the weak spots.
- Detail — Contoh sehari-hari: Begitu poster kelompok dibilang kurang terbaca, kamu langsung mengganti ukuran huruf dan kontras warnanya tanpa banyak mengeluh.
  - *EN:* As soon as your group slide is called hard to read, you jump straight into fixing font sizes and contrast.
- Detail — Catatan penting: Reaksi tanggap berfokus pada solusi perbaikan secepat mungkin setelah masalah diketahui.
  - *EN:* This action-oriented response channels feedback straight into tangible improvements.
- Detail — Kalimat penenang: Kecepatan mengubah kritik menjadi aksi nyata membuat timmu cepat bangkit dan menghasilkan karya lebih baik.
  - *EN:* Turning criticism quickly into concrete upgrades keeps your whole team moving forward.

**C. Tanya standar yang diharapkan** · *Ask what standard is expected*
- Kalimat lengkap: "Mengajukan pertanyaan klarifikasi untuk memahami standar ekspektasi yang diinginkan pemberi kritik"
- Full option (EN): "Ask clarifying questions to understand the exact standard expected by the reviewer"
- Detail — Maksudnya: Daripada menebak-nebak maksud kritik yang masih kabur, kamu aktif bertanya langsung agar timmu tahu persis bagian mana dan ukuran bagusnya seperti apa.
  - *EN:* Instead of guessing what "not good enough" means, you politely ask specific follow-up questions to uncover the exact expectations.
- Detail — Contoh sehari-hari: Saat guru menulis "kurang mendalam", kamu langsung bertanya sopan setelah kelas: "Maaf Bu, apakah bagian analisis datanya yang perlu ditambah contoh?"
  - *EN:* When told a report "lacks depth," you politely ask: "Could you clarify whether we need more data examples or stronger conclusions?"
- Detail — Catatan penting: Bertanya klarifikasi mencegah timmu kerja dua kali di arah yang keliru.
  - *EN:* Clarifying expectations early prevents your team from fixing the wrong things.
- Detail — Kalimat penenang: Keberanian berkomunikasi untuk menyelaraskan ekspektasi sangat penting di dunia kerja profesional.
  - *EN:* Proactively clarifying expectations is a prized habit in every professional workplace.

**D. Ajak tim bagi revisi adil** · *Rally team & split fixes fairly*
- Kalimat lengkap: "Mengajak anggota kelompok berkumpul dan membagi tugas perbaikan bersama-sama secara adil"
- Full option (EN): "Gather the team together and divide the revision tasks fairly so nobody burns out"
- Detail — Maksudnya: Saat kelompok dikritik, kepedulianmu langsung tertuju pada kekompakan tim—merangkul teman-teman agar tidak saling menyalahkan dan membagi revisi secara adil.
  - *EN:* When group work is criticized, you step up to rally morale—preventing blame games and dividing the fixes fairly across everyone.
- Detail — Contoh sehari-hari: Ketika tugas tim dicoret guru, kamu langsung mengajak anggota rapat singkat di kantin: "Nggak apa-apa, yuk kita bagi revisinya per bab biar kelar sore ini."
  - *EN:* After harsh feedback on a group project, you huddle your teammates: "No worries—let’s split these fixes evenly and wrap up together."
- Detail — Catatan penting: Kamu memilih menjaga kebersamaan kelompok di momen yang rawan memicu saling tuduh.
  - *EN:* You protect team cohesion precisely when blame could easily split the group.
- Detail — Kalimat penenang: Kepemimpinan yang merangkul di saat sulit menumbuhkan kepercayaan tinggi dari rekan setim.
  - *EN:* Steady, inclusive leadership during setbacks earns deep trust from teammates.

**E. Jadikan bahan naik level karya** · *Use feedback to level up*
- Kalimat lengkap: "Melihat kritik sebagai masukan berharga yang akan membuat karya kami jauh lebih matang"
- Full option (EN): "Treat the critique as valuable fuel that will make our final work much stronger"
- Detail — Maksudnya: Cara pandangmu secara alami positif terhadap masukan—kamu melihat kritik bukan sebagai kegagalan, melainkan jalan pintas untuk menaikkan level karya.
  - *EN:* You naturally hold a growth mindset toward feedback—viewing critique not as failure, but as free coaching to elevate the work.
- Detail — Contoh sehari-hari: Meski teman sekelompok sempat murung mendengar kritik, kamu menyemangati: "Bagus dong dikasih tahu sekarang sebelum lomba, jadi bisa kita poles!"
  - *EN:* While teammates look discouraged, you cheer them on: "Good thing they caught this now before competition day—we can level it up!"
- Detail — Catatan penting: Fokus opsi ini adalah sikap mental bertumbuh (growth mindset) dalam memaknai kritik.
  - *EN:* This reflects a resilient growth mindset toward constructive criticism.
- Detail — Kalimat penenang: Kemampuan melihat peluang berkembang di balik kritik membuatmu terus bertumbuh tanpa takut dinilai.
  - *EN:* Treating feedback as fuel for growth helps you keep improving fearlessly.

**F. Buat daftar prioritas revisi** · *Build a prioritized fix list*
- Kalimat lengkap: "Membuat daftar prioritas revisi agar perbaikan berjalan teratur dan tepat waktu"
- Full option (EN): "Build a prioritized revision checklist so fixes happen neatly and on time"
- Detail — Maksudnya: Menghadapi banyak catatan revisi, langkahmu adalah mengurutkan mana yang paling mendesak hingga yang kecil agar perbaikan tuntas sebelum tenggat.
  - *EN:* Facing a pile of feedback notes, you rank fixes from highest impact to smallest polish so the team finishes neatly on deadline.
- Detail — Contoh sehari-hari: Kamu menulis daftar revisi dengan label prioritas: bagian inti yang wajib diperbaiki hari ini, dan detail kerapian tampilan untuk besok pagi.
  - *EN:* You sort revision notes into "must-fix today" core flaws and "polish tomorrow" details so deadlines stay safe.
- Detail — Catatan penting: Kamu mengubah kritik yang menumpuk menjadi urutan kerja yang tenang dan terkendali.
  - *EN:* You turn overwhelming critique into an orderly, calm action queue.
- Detail — Kalimat penenang: Kemampuan memprioritaskan perbaikan adalah keahlian inti manajemen kualitas dan produktivitas tim.
  - *EN:* Prioritizing revisions systematically is essential for quality management and team delivery.

**G. Pisahkan karya dari harga diri** · *Separate craft from self-worth*
- Kalimat lengkap: "Memisahkan kritik terhadap pekerjaan dari harga diri pribadi, lalu mencatat poin yang bisa diperbaiki"
- Full option (EN): "Separate criticism of the work from personal self-worth, then note what to improve"
- Detail — Maksudnya: Kamu punya batas mental yang sehat: karya yang masih kurang bagus bukan berarti dirimu bodoh atau gagal, sehingga kamu bisa mencatat perbaikannya dengan tenang.
  - *EN:* You maintain a healthy boundary between your work and your self-worth—knowing an imperfect draft never diminishes who you are.
- Detail — Contoh sehari-hari: Saat presentasimu dikritik tajam, kamu tidak merasa malu berlebihan, melainkan langsung mencatat poin masukannya untuk latihan berikutnya.
  - *EN:* Even after blunt feedback on a presentation, you do not spiral into self-doubt—you calmly jot down notes for next time.
- Detail — Catatan penting: Berbeda dengan memilah fakta opini, di sini kekuatan utamanya adalah ketahanan harga diri dan ketenangan batin.
  - *EN:* This focuses on inner emotional resilience—keeping self-confidence intact under critique.
- Detail — Kalimat penenang: Kematangan emosional memisahkan karya dari nilai diri membuatmu berani berkarya dan menerima masukan dengan lapang.
  - *EN:* Separating craft critique from self-worth gives you courage to keep creating and improving.

**H. Minta contoh acuan yang jelas** · *Ask for a clear benchmark*
- Kalimat lengkap: "Meminta contoh karya acuan atau standar ekspektasi yang jelas agar perbaikan berikutnya tepat sasaran"
- Full option (EN): "Request a clear benchmark example or rubric so the next revision hits the mark"
- Detail — Maksudnya: Kamu ingin melihat acuan kualitas yang nyata—contoh karya terbaik atau rubrik penilaian jelas—supaya usaha perbaikan kelompokmu langsung tepat sasaran.
  - *EN:* You ask for a concrete reference example or grading rubric so your team’s revision energy hits the exact target.
- Detail — Contoh sehari-hari: Sebelum mengulang makalah kelompok, kamu bertanya kepada pembimbing: "Boleh lihat contoh laporan tahun lalu yang sudah sesuai standar agar kami punya bayangan?"
  - *EN:* Before rewriting a group paper, you ask the instructor: "Could we see a strong sample report so we aim cleanly at the target?"
- Detail — Catatan penting: Meminta tolok ukur jelas menghindarkan tim dari kerja keras yang ternyata melenceng dari kriteria.
  - *EN:* Asking for clear benchmarks keeps the team from wasting effort in the wrong direction.
- Detail — Kalimat penenang: Fokus pada standar mutu dan acuan objektif sangat kuat di bidang desain industri, penjaminan mutu, dan riset.
  - *EN:* Calibrating to clear benchmarks is a key habit in quality assurance, design, and research.

#### Soal 13 (q13) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Saat sesuatu yang kamu buat mengalami kegagalan, sikap mana yang paling menggambarkan dirimu?
**Question (EN):** When something you created fails, which mindset best represents your outlook?

**A. Bongkar & cari penyebab ilmiah** · *Investigate why it broke*
- Kalimat lengkap: "Merasa tertantang untuk segera membongkar dan mencari tahu penyebab ilmiah kegagalan itu"
- Full option (EN): "Feel intrigued to open it up and investigate the scientific or root cause of why it failed"
- Detail — Maksudnya: Kegagalan justru memancing rasa ingin tahumu—alih-alih kecewa, kamu bersemangat menyelidiki hukum alam atau mekanisme apa yang membuat karya itu gagal.
  - *EN:* A failure sparks your investigative curiosity—instead of feeling defeated, you itch to dissect the exact mechanism that broke.
- Detail — Contoh sehari-hari: Saat kue buatanmu bantat atau roket air prakarya melenceng, kamu langsung menyelidiki suhu, takaran, atau sudut tekanannya dengan antusias.
  - *EN:* When baked bread turns dense or a science-fair bottle rocket veers sideways, you eagerly investigate the temperature, ratio, or angle.
- Detail — Catatan penting: Kamu memandang kegagalan sebagai fenomena menarik yang menuntut penjelasan logis.
  - *EN:* You treat failure as a fascinating puzzle demanding a logical explanation.
- Detail — Kalimat penenang: Rasa ingin tahu terhadap anomali dan penyebab kegagalan adalah ciri peneliti dan insinyur sejati.
  - *EN:* Curiosity triggered by unexpected failures is a classic trait of great scientists and engineers.

**B. Buat versi baru lebih berani** · *Build a bold new version*
- Kalimat lengkap: "Semangat membuat versi baru dengan ide-ide liar yang belum sempat dicoba sebelumnya"
- Full option (EN): "Get excited to build a bold new version using wild ideas I had not tried before"
- Detail — Maksudnya: Saat versi pertama gagal, pikiranmu langsung terbebas dari batasan lama dan bersemangat menciptakan versi baru yang lebih berani dan kreatif.
  - *EN:* When Version 1 flops, you feel liberated to rebuild from scratch using bold, unconventional ideas you held back earlier.
- Detail — Contoh sehari-hari: Saat desain poster atau konsep acaramu ditolak, kamu justru tersenyum: "Oke, sekalian saja aku coba konsep baru yang jauh lebih unik!"
  - *EN:* When an early poster or event theme falls flat, you bounce back excited: "Awesome—now I get to try my wildest concept!"
- Detail — Catatan penting: Kegagalan menjadi pintu pembuka kreativitas segar, bukan alasan untuk berhenti berkarya.
  - *EN:* Failure opens the door to bolder originality rather than shutting you down.
- Detail — Kalimat penenang: Energi untuk terus bereksperimen dengan gagasan baru sangat mahal di industri kreatif dan inovasi.
  - *EN:* Turning setbacks into fresh creative experiments is priceless in design and innovation.

**C. Tanya pengalaman teman mencobanya** · *Ask friends how it felt*
- Kalimat lengkap: "Meminta pendapat teman tentang apa yang mereka rasakan saat mencoba karya tersebut"
- Full option (EN): "Ask friends how it felt to try my creation so I understand their experience"
- Detail — Maksudnya: Kamu mengukur kegagalan lewat pengalaman orang yang memakainya—bertanya jujur apa yang membingungkan atau kurang nyaman bagi mereka.
  - *EN:* You diagnose what failed through the eyes of actual users—asking friends honestly what felt confusing, awkward, or unhelpful.
- Detail — Contoh sehari-hari: Jika permainan atau alat sederhana buatanmu kurang disukai, kamu meminta teman mencobanya di depanmu lalu bertanya bagian mana yang bikin mereka bingung.
  - *EN:* If a game or handout you made flops, you watch friends try it and ask exactly where they got confused.
- Detail — Catatan penting: Fokusmu ada pada empati terhadap pengguna/penerima karya, bukan membela diri.
  - *EN:* Your priority is understanding user experience rather than defending your work.
- Detail — Kalimat penenang: Keberanian menerima umpan balik langsung dari pengguna adalah kunci lahirnya produk dan layanan yang dicintai banyak orang.
  - *EN:* Listening openly to user experience is the secret behind beloved products and services.

**D. Terima tenang lalu bangkit lagi** · *Accept calmly & rise again*
- Kalimat lengkap: "Menerimanya sebagai bagian wajar dari belajar, lalu bangkit mencoba lagi dengan tekad baru"
- Full option (EN): "Accept it calmly as a natural step of learning and stand up with renewed resolve"
- Detail — Maksudnya: Kamu memaknai kegagalan sebagai bagian wajar dari perjalanan belajar—menerima kenyataan dengan lapang dada lalu bangkit lebih matang.
  - *EN:* You accept setbacks gracefully as a normal part of growing—processing the lesson calmly and standing back up stronger.
- Detail — Contoh sehari-hari: Ketika lomba atau audisi pertamamu belum berhasil, kamu memberi waktu diri sendiri menerima hasilnya, lalu kembali berlatih dengan semangat baru.
  - *EN:* After missing out in a competition or audition, you take the result in stride and return to practice with calm resolve.
- Detail — Catatan penting: Ini menekankan ketenangan batin dan penerimaan reflektif agar kegagalan tidak menggerogoti semangatmu.
  - *EN:* This emphasizes inner calm and reflective resilience so setbacks never break your spirit.
- Detail — Kalimat penenang: Ketangguhan mental menerima jatuh bangun proses belajar akan menjagamu tetap tegar menghadapi tantangan besar.
  - *EN:* Steady psychological resilience keeps you grounded through every big challenge ahead.

**E. Periksa ulang prosedur & ukuran** · *Audit specs & build steps*
- Kalimat lengkap: "Memeriksa kembali parameter dan prosedur pembuatan untuk memastikan tidak ada cacat teknis"
- Full option (EN): "Audit the specifications and step-by-step build procedure for technical flaws"
- Detail — Maksudnya: Kamu memeriksa ulang ketepatan ukuran, bahan, dan urutan prosedur pembuatan untuk memastikan apakah ada aturan teknis yang terlewat atau meleset.
  - *EN:* You audit every measurement, material spec, and build step to catch any missed technical standard or procedural slip.
- Detail — Contoh sehari-hari: Saat rangkaian prakarya atau aplikasi gagal dijalankan, kamu mengecek ulang setiap ukuran komponen dan memastikan urutan langkah tidak ada yang tertukar.
  - *EN:* When a craft build or software workflow breaks, you recheck every specification and step sequence for compliance.
- Detail — Catatan penting: Pendekatan ini berfokus pada kepatuhan prosedur dan akurasi standar mutu.
  - *EN:* This focuses on procedural discipline and quality-standard precision.
- Detail — Kalimat penenang: Ketelitian mengaudit detail teknis sangat dibutuhkan dalam manufaktur, arsitektur, farmasi, dan teknologi.
  - *EN:* Precision auditing is essential in engineering, architecture, pharmacy, and technical fields.

**F. Catat pelajaran biar tak terulang** · *Log lessons for next time*
- Kalimat lengkap: "Mencatat pelajaran penting yang didapat agar kesalahan yang sama tidak terulang di masa depan"
- Full option (EN): "Write down the key lessons learned so the exact same mistake never repeats"
- Detail — Maksudnya: Kamu memastikan kegagalan tidak terbuang percuma—kamu mencatat poin pelajaran pentingnya sebagai panduan pribadi di percobaan berikutnya.
  - *EN:* You make sure the setback pays off by logging the exact lessons learned as a personal playbook for next time.
- Detail — Contoh sehari-hari: Setelah acara kelas berantakan atau proyek gagal, kamu menulis catatan evaluasi: "Lain kali persiapan H-7, cek mic dulu sebelum mulai."
  - *EN:* After an event hiccup or failed project, you write a quick post-mortem note so future runs avoid the exact same trap.
- Detail — Catatan penting: Mendokumentasikan pelajaran membuat pengalaman pahit berubah menjadi aset pengetahuan jangka panjang.
  - *EN:* Documenting lessons turns painful trials into lasting personal wisdom.
- Detail — Kalimat penenang: Kebiasaan mencatat evaluasi membangun pertumbuhan diri yang konsisten dan terarah.
  - *EN:* Recording post-mortem insights builds steady, compounding personal growth.

**G. Anggap petunjuk bagian mana diubah** · *Use failure as honest feedback*
- Kalimat lengkap: ""Kegagalan ini adalah petunjuk berharga bahwa ada hal atau bagian yang perlu diubah dan diperbaiki.""
- Full option (EN): ""This failure is valuable practical feedback showing what specific part needs fixing.""
- Detail — Maksudnya: Kalimat ini menggambarkan cara berpikirmu yang objektif: gagal bukan berarti karyamu jelek seluruhnya, melainkan sinyal tepat tentang bagian mana yang perlu disempurnakan.
  - *EN:* This reflects an objective experimental outlook—failure is simply practical data highlighting which specific piece needs adjustment.
- Detail — Contoh sehari-hari: Saat presentasi atau percobaan gagal menarik perhatian, kamu tenang berpikir: "Oh, berarti bagian pembukaannya saja yang harus diganti, isinya sudah oke."
  - *EN:* When a pitch or experiment flops, you calmly diagnose: "Okay, the data shows it’s just the opening section that needs work."
- Detail — Catatan penting: Kamu memperlakukan kegagalan sebagai informasi umpan balik yang netral, bukan vonis pribadi.
  - *EN:* You treat failure as neutral diagnostic feedback rather than a personal verdict.
- Detail — Kalimat penenang: Pola pikir eksperimental seperti ini adalah fondasi riset ilmiah dan pengembangan produk modern.
  - *EN:* This experimental feedback mindset fuels modern scientific research and product iteration.

**H. Berani bangkit & coba lagi** · *Have courage to rise again*
- Kalimat lengkap: ""Setiap orang hebat pernah gagal berkali-kali. Yang membedakan adalah keberanian untuk bangkit lagi.""
- Full option (EN): ""Every great innovator fell repeatedly; what sets them apart is having the courage to rise again.""
- Detail — Maksudnya: Peganganmu saat gagal adalah daya juang dan keberanian moral—kamu percaya ketabahan bangkit berkali-kali adalah pembeda sejati menuju keberhasilan.
  - *EN:* What anchors you during setbacks is sheer grit and courage—believing the willingness to stand back up repeatedly defines true growth.
- Detail — Contoh sehari-hari: Meski sudah ditolak atau gagal berkali-kali dalam latihan, kamu mengingat kisah tokoh yang bangkit dari nol lalu tetap melangkah lagi esok hari.
  - *EN:* Even after multiple rejections or rough practices, you remind yourself of resilient builders and keep showing up.
- Detail — Catatan penting: Pilihan ini berpusat pada ketabahan motivasi batin dan semangat pantang menyerah.
  - *EN:* This centers on inner fortitude and refusal to give up when things get hard.
- Detail — Kalimat penenang: Keberanian untuk bangkit terus-menerus sering kali membawa seseorang melampaui bakat alami semata.
  - *EN:* Courage to keep getting back up often carries people further than raw talent alone.

#### Soal 14 (q14) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Dua orang dalam kelompokmu berbeda pendapat dan suasana mulai tegang. Apa yang paling mungkin kamu lakukan?
**Question (EN):** Two people in your project team disagree strongly and tension begins to rise. What role do you naturally assume?

**A. Dengar dua pihak & urai inti** · *Listen & untangle core clash*
- Kalimat lengkap: "Mendengarkan kedua pihak dan mengurai inti pokok perbedaan pandangan mereka secara jernih"
- Full option (EN): "Listen closely to both sides and untangle the exact core of their disagreement"
- Detail — Maksudnya: Di tengah debat panas, kamu berperan sebagai penjernih—mendengarkan kedua pihak dengan tenang lalu merumuskan inti perbedaannya secara objektif.
  - *EN:* Amid rising heat, you act as a calm clarifier—hearing both sides out and pinpointing the exact core issue dividing them.
- Detail — Contoh sehari-hari: Saat dua teman berdebat keras soal konsep acara, kamu menyimak keduanya lalu berkata: "Sebenarnya tujuan kalian sama, cuma beda di cara publikasinya saja."
  - *EN:* As two teammates argue loudly over an event plan, you step in: "Wait—you both want the same goal; you only disagree on timing."
- Detail — Catatan penting: Kekuatanmu memadukan empati mendengar dengan kejernihan menganalisis inti persoalan.
  - *EN:* This blends empathetic listening with sharp analytical clarity.
- Detail — Kalimat penenang: Kemampuan menengahi konflik dengan menjernihkan pokok masalah adalah bakat kunci mediator, konselor, dan pemimpin.
  - *EN:* Untangling heated disputes fairly is a rare gift in mediation, law, and leadership.

**B. Gabungkan kelebihan dua ide** · *Blend best of both ideas*
- Kalimat lengkap: "Mengusulkan solusi alternatif yang menggabungkan kelebihan dari ide kedua pihak"
- Full option (EN): "Propose a creative hybrid option that blends the best parts of both ideas"
- Detail — Maksudnya: Alih-alih memaksa memilih satu pemenang dan satu pihak kalah, kamu mencari jalan sintesis kreatif yang menggabungkan keunggulan dari kedua gagasan.
  - *EN:* Rather than picking one winner and one loser, you invent a clever hybrid that combines the strongest elements from both proposals.
- Detail — Contoh sehari-hari: Satu teman ingin poster berwarna cerah, satu lagi ingin teks informatif rapi; kamu mengusulkan poster dua sisi atau infografis modern yang memuat keduanya.
  - *EN:* One teammate wants bold visuals while the other wants deep facts; you pitch a clean split layout that showcases both.
- Detail — Catatan penting: Kamu mengubah pertentangan "A lawan B" menjadi kolaborasi kreatif "A ditambah B".
  - *EN:* You transform "A versus B" standoffs into win-win creative synthesis.
- Detail — Kalimat penenang: Kemampuan meramu solusi menang-menang sangat dihargai dalam negosiasi, desain kolaboratif, dan diplomasi.
  - *EN:* Crafting win-win hybrid solutions is highly valued in negotiation, diplomacy, and creative teams.

**C. Ingatkan target utama bersama** · *Refocus on shared team goal*
- Kalimat lengkap: "Mengingatkan kembali target bersama kelompok dan mengajak mereka fokus pada tujuan utama"
- Full option (EN): "Remind everyone of the shared team goal and refocus energy on the main objective"
- Detail — Maksudnya: Saat diskusi terjebak ego pribadi, kamu mengarahkan kompas kelompok kembali ke target utama agar perbedaan tidak membelokkan hasil akhir.
  - *EN:* When arguments drift into ego battles, you steer everyone’s focus back onto the team’s shared target and deadline.
- Detail — Contoh sehari-hari: Saat perdebatan mulai melenceng ke hal sepele, kamu mengingatkan: "Teman-teman, target kita presentasi hari Jumat—mana pilihan yang paling cepat dan kuat buat itu?"
  - *EN:* When debate stalls over minor details, you gently refocus: "Remember our deadline is Friday—which option gets us there strongest?"
- Detail — Catatan penting: Fokusmu adalah menjaga arah gerak kelompok tetap selaras dengan tujuan besar.
  - *EN:* Your focus is keeping group energy aligned with the mission.
- Detail — Kalimat penenang: Kemampuan menjaga fokus tim pada tujuan bersama adalah tanda kepemimpinan yang tegas namun konstruktif.
  - *EN:* Refocusing teams on shared objectives marks grounded, effective leadership.

**D. Catat argumen biar tenang** · *Map pros & cons calmly*
- Kalimat lengkap: "Mencatat argumen masing-masing secara tertulis agar bisa ditimbang bersama secara tenang"
- Full option (EN): "Write down each side’s arguments side by side so everyone can weigh them calmly"
- Detail — Maksudnya: Untuk meredakan emosi sesaat, kamu memindahkan perdebatan dari adu suara ke tulisan atau papan catatan agar kelebihan dan kekurangan tiap ide terlihat tenang.
  - *EN:* To cool down verbal sparring, you map both arguments cleanly onto paper or a board so everyone can compare pros and cons calmly.
- Detail — Contoh sehari-hari: Kamu mengambil kertas, membagi dua kolom pro-kontra dari usulan A dan B, lalu mengajak tim membaca bersama tanpa saling memotong pembicaraan.
  - *EN:* You draw two columns on paper listing pros and cons for each proposal so the group evaluates ideas instead of shouting.
- Detail — Catatan penting: Visualisasi argumen membantu semua pihak meninjau ide secara adil tanpa terbawa nada bicara yang tinggi.
  - *EN:* Putting points on paper lets people evaluate arguments fairly without heated tones.
- Detail — Kalimat penenang: Mengubah emosi lisan menjadi refleksi tertulis adalah metode fasilitasi diskusi yang sangat profesional.
  - *EN:* Translating heated debate into calm written comparison is a masterclass in facilitation.

**E. Sepakati kriteria nilai yang adil** · *Set fair scoring criteria*
- Kalimat lengkap: "Menetapkan tolok ukur atau kriteria penilaian yang jelas agar keputusan diambil secara objektif"
- Full option (EN): "Set clear, objective evaluation criteria so the decision feels fair to everyone"
- Detail — Maksudnya: Supaya keputusan tidak terasa memihak siapa-siapa, kamu mengajak kelompok menyepakati tolok ukur penilaian yang jelas terlebih dahulu.
  - *EN:* To keep choices from feeling personal, you help the group agree on transparent scoring criteria before picking a side.
- Detail — Contoh sehari-hari: Kamu mengusulkan: "Yuk kita nilai kedua ide pakai tiga syarat: biaya terjangkau, waktu cukup, dan sesuai tema—yang skornya lebih pas kita pakai."
  - *EN:* You suggest: "Let’s score both ideas by budget, prep time, and theme fit—then pick whichever passes best."
- Detail — Catatan penting: Penilaian berdasarkan aturan objektif mengurangi rasa sakit hati antaranggota tim.
  - *EN:* Objective criteria remove personal favoritism from tough team calls.
- Detail — Kalimat penenang: Menyelesaikan perbedaan lewat aturan yang adil dan terstruktur adalah keahlian manajemen dan tata kelola yang kuat.
  - *EN:* Resolving disagreements through fair criteria is a pillar of strong governance and management.

**F. Rehat sebentar cairkan suasana** · *Call a break & cool down*
- Kalimat lengkap: "Mengajak istirahat sejenak sambil mencairkan suasana dengan obrolan ringan agar emosi mereda"
- Full option (EN): "Suggest a quick break and lighten the mood with casual chat until tempers cool"
- Detail — Maksudnya: Kamu peka terhadap suhu emosional ruangan—tahu bahwa diskusi saat semua orang tegang tidak akan efektif, jadi kamu mencairkan suasana terlebih dahulu.
  - *EN:* You read the emotional temperature in the room—recognizing debate fails when tempers flare, so you call a friendly pause to reset.
- Detail — Contoh sehari-hari: Melihat suara teman mulai meninggi, kamu menyela ramah: "Eh, break 5 menit minum es dulu yuk, kepala kita lagi panas nih!"
  - *EN:* Sensing voices rising, you smile and suggest: "Hey, let’s grab a five-minute snack break before our heads overheat!"
- Detail — Catatan penting: Mencairkan suasana bukan menghindar dari masalah; kamu merawat kondisi psikologis tim agar siap berdiskusi sehat lagi.
  - *EN:* Lightening the mood does not dodge the issue; it restores psychological safety first.
- Detail — Kalimat penenang: Kecerdasan membaca suasana hati orang lain membuatmu jadi penyejuk yang sangat dibutuhkan di kelompok mana pun.
  - *EN:* Emotional awareness makes you a calming anchor in any intense group environment.

**G. Ingatkan nilai saling menghargai** · *Protect shared values & respect*
- Kalimat lengkap: "Mengingatkan kembali tujuan utama bersama dan nilai saling menghargai di dalam tim"
- Full option (EN): "Remind everyone of our shared values and mutual respect inside the team"
- Detail — Maksudnya: Saat tensi meninggi, kamu mengingatkan kembali nilai kebersamaan dan rasa saling menghargai agar perbedaan pendapat tidak merusak persahabatan.
  - *EN:* When tension spikes, you remind teammates of your shared mission and mutual respect so disagreement never harms personal dignity.
- Detail — Contoh sehari-hari: Kamu berkata tenang: "Kita boleh beda pendapat soal cara kerja, tapi jangan sampai saling menyakiti—kita satu tim yang saling jaga."
  - *EN:* You gently remind everyone: "It’s okay to clash on ideas, just keep respecting each other—we are still on the same side."
- Detail — Catatan penting: Berbeda dengan mengejar target tugas, di sini kamu menjaga kompas nilai moral dan kehormatan antaranggota.
  - *EN:* Unlike purely rushing deadlines, this protects mutual respect and shared team values.
- Detail — Kalimat penenang: Kepemimpinan berbasis nilai kemanusiaan membangun tim yang loyal dan aman secara emosional.
  - *EN:* Values-driven leadership builds deep trust and lasting team loyalty.

**H. Uji kedua ide skala mini** · *Mini-test both ideas side-by-side*
- Kalimat lengkap: "Membagi eksperimen kecil untuk menguji kedua ide tersebut secara paralel dalam skala mini"
- Full option (EN): "Split into two tiny pilot trials to test both ideas side by side and let evidence decide"
- Detail — Maksudnya: Daripada berdebat teori tanpa ujung, kamu mengusulkan uji coba mini untuk kedua ide sekaligus dalam skala kecil agar hasil nyata yang berbicara.
  - *EN:* Instead of arguing endlessly in theory, you propose running quick mini-tests of both ideas side by side and letting real results decide.
- Detail — Contoh sehari-hari: Dua teman bingung memilih dua desain kuesioner; kamu usulkan: "Coba masing-masing diuji ke 3 teman dulu hari ini, lihat mana yang paling cepat dipahami!"
  - *EN:* Two teammates clash over two flyer designs; you suggest: "Let’s show both to five classmates right now and see which works better!"
- Detail — Catatan penting: Kamu menggunakan eksperimen kecil yang cepat untuk mengakhiri perdebatan berkepanjangan secara adil.
  - *EN:* Small real-world trials settle deadlocks fairly through evidence.
- Detail — Kalimat penenang: Pola pikir menguji ide secara nyata sangat populer di dunia teknologi, riset desain, dan manajemen modern.
  - *EN:* Settling debates with rapid A/B micro-trials is a core practice in tech and modern product teams.

#### Soal 15 (q15) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kamu mendapat tugas yang belum pernah kamu lakukan sebelumnya dan tidak tahu harus mulai dari mana. Apa tindakanmu?
**Question (EN):** You are assigned a task you have never done before and the guidelines are ambiguous. How do you approach it?

**A. Cari contoh karya sejenis dulu** · *Study similar examples first*
- Kalimat lengkap: "Mencari contoh karya serupa yang pernah dibuat orang lain untuk dijadikan referensi awal"
- Full option (EN): "Search for similar past examples or references to learn what good output looks like"
- Detail — Maksudnya: Menghadapi tugas asing, langkah pertamamu adalah mencari contoh karya serupa yang sudah jadi untuk mempelajari struktur, gaya, dan standarnya.
  - *EN:* Facing an unfamiliar task, your first move is hunting down strong examples and precedents to understand the shape of the goal.
- Detail — Contoh sehari-hari: Pertama kali diminta membuat proposal lomba atau infografis, kamu mencari contoh proposal juara tahun lalu untuk dipelajari kerangkanya.
  - *EN:* When asked to write your first competition proposal, you look at winning samples from past years to study their structure.
- Detail — Catatan penting: Belajar dari referensi bukan menjiplak—kamu memetakan standar awal sebelum menyusun karyamu sendiri.
  - *EN:* Studying examples is not copying; it builds your initial mental blueprint.
- Detail — Kalimat penenang: Kebiasaan melakukan benchmarking membuatmu cepat menguasai format baru dengan percaya diri.
  - *EN:* Smart benchmarking helps you master unfamiliar formats quickly and accurately.

**B. Pecah jadi langkah kecil cepat** · *Break into quick small steps*
- Kalimat lengkap: "Memecah tugas besar tersebut menjadi tahapan-tahapan kecil yang bisa segera dieksekusi"
- Full option (EN): "Break the big unknown task down into small actionable steps I can start immediately"
- Detail — Maksudnya: Daripada terpaku bingung melihat tugas yang terasa besar dan asing, kamu langsung memecahnya menjadi langkah kecil berurutan mulai dari yang termudah.
  - *EN:* Instead of freezing before a daunting unknown task, you slice it into bite-sized mini-steps so you can act right away.
- Detail — Contoh sehari-hari: Diminta membuat video dokumenter untuk pertama kali, kamu langsung menulis daftar kecil: 1) Tentukan tema, 2) Tulis 5 pertanyaan wawancara, 3) Tes rekam suara.
  - *EN:* Asked to shoot a mini-documentary for the first time, you immediately list: 1) Pick topic, 2) Draft 5 questions, 3) Test audio.
- Detail — Catatan penting: Memecah tugas menjadi bagian kecil menghilangkan rasa takut memulai hal baru.
  - *EN:* Breaking big unknowns into tiny modules removes the fear of starting.
- Detail — Kalimat penenang: Kemampuan menyusun peta langkah di tengah ketidakpastian sangat kuat untuk rekayasa dan manajemen proyek.
  - *EN:* Decomposing vague challenges into clear steps is a superpower in engineering and management.

**C. Minta arahan guru atau senior** · *Ask an experienced guide*
- Kalimat lengkap: "Bertanya kepada orang yang berpengalaman atau guru untuk meminta bimbingan arah"
- Full option (EN): "Reach out to a teacher or someone experienced to ask for initial direction"
- Detail — Maksudnya: Kamu memilih jalur cepat dan aman: bertanya langsung kepada guru, kakak kelas, atau orang berpengalaman untuk mendapat kompas arah sebelum tersesat.
  - *EN:* You take the smart shortcut—asking a teacher, senior, or experienced friend for directional tips before spinning your wheels.
- Detail — Contoh sehari-hari: Saat ditunjuk jadi MC acara atau ketua panitia pertama kali, kamu langsung menemui kakak kelas yang pernah bertugas untuk menanyakan hal-hal penting.
  - *EN:* Chosen as event host or coordinator for the first time, you ask a senior who did it last year for their top pointers.
- Detail — Catatan penting: Bertanya arah di awal menunjukkan kecerdasan komunikasi dan kesiapan belajar dari pengalaman orang lain.
  - *EN:* Seeking guidance early shows communication smarts and respect for hard-won experience.
- Detail — Kalimat penenang: Tidak malu bertanya saat belum tahu akan membuatmu melangkah jauh lebih mantap dan efisien.
  - *EN:* Being willing to ask early helps you move faster with far fewer costly detours.

**D. Mulai bagian yang sudah paham** · *Start what I grasp best*
- Kalimat lengkap: "Langsung mulai mencoba mengerjakan bagian yang paling saya pahami terlebih dahulu"
- Full option (EN): "Jump right in and start working on whichever piece I already understand best"
- Detail — Maksudnya: Kamu memecah kebuntuan lewat aksi langsung—tidak menunggu paham 100%, kamu segera mengerjakan bagian yang paling masuk akal dulu sambil belajar sisanya.
  - *EN:* You break paralysis through momentum—starting immediately on whichever piece feels clearest so progress pulls the rest along.
- Detail — Contoh sehari-hari: Meski belum paham keseluruhan proyek baru, kamu langsung membuka dokumen dan mengerjakan bagian pengenalan atau merapikan bahan awal agar mesinnya jalan.
  - *EN:* Even if parts feel fuzzy, you open the file and start drafting the sections you already grasp to build momentum.
- Detail — Catatan penting: Tindakan berani memulai duluan membantu rasa ragu mencair perlahan.
  - *EN:* Taking the first small action melts away hesitation.
- Detail — Kalimat penenang: Inisiatif bergerak di awal tanpa menunggu sempurna sangat berharga dalam situasi dinamis dan penuh tantangan baru.
  - *EN:* Bias for action when facing unknowns thrives in fast-moving environments.

**E. Pahami dulu tujuan utamanya** · *Uncover the core purpose first*
- Kalimat lengkap: "Mencari tahu tujuan mendasar mengapa tugas ini penting sebelum memilih metode pengerjaan"
- Full option (EN): "Uncover the core purpose behind why this task matters before picking a method"
- Detail — Maksudnya: Sebelum sibuk mengeksekusi tekniknya, kamu perlu paham dulu tujuan besar dan makna di balik tugas tersebut supaya caramu tepat sasaran.
  - *EN:* Before picking tools or tactics, you pause to understand *why* this task exists and what real purpose it is meant to serve.
- Detail — Contoh sehari-hari: Saat diberi tugas membuat laporan kegiatan baru, kamu memikirkan dulu siapa pembacanya dan keputusan apa yang ingin dibantu lewat laporan itu.
  - *EN:* Asked to prepare a new kind of report, you first ask who will read it and what real decision it needs to support.
- Detail — Catatan penting: Memahami filosofi dan tujuan utama membantumu memilih cara pengerjaan yang paling bermakna.
  - *EN:* Understanding root purpose keeps your effort aligned with what truly matters.
- Detail — Kalimat penenang: Mencari makna di balik tugas menandakan pemikir strategis yang tidak bekerja seperti robot.
  - *EN:* Seeking purpose before mechanics marks thoughtful strategic thinkers.

**F. Tukar pikiran bareng satu tim** · *Brainstorm path with teammates*
- Kalimat lengkap: "Mengajak teman satu tim mengadakan sesi tukar pikiran bersama untuk menyamakan langkah"
- Full option (EN): "Gather teammates for a quick brainstorm session to align on our starting path"
- Detail — Maksudnya: Di tengah situasi yang belum jelas, kamu mengajak orang lain berdiskusi bersama agar kebingungan terpecah dan langkah awal disepakati bareng.
  - *EN:* When the path feels foggy, you gather your peers for a focused brainstorm so everyone pools clues and moves forward together.
- Detail — Contoh sehari-hari: Begitu mendapat tugas proyek baru yang agak membingungkan, kamu langsung mengajak teman sekelompok duduk bareng 15 menit menyamakan persepsi.
  - *EN:* Right after getting an unfamiliar group assignment, you pull everyone together for 15 minutes to align on what it means.
- Detail — Catatan penting: Mengajak tukar pikiran bersama menggabungkan banyak kepala untuk menerangi jalan yang masih gelap.
  - *EN:* Collective brainstorming lights up ambiguous problems faster than working isolated.
- Detail — Kalimat penenang: Kemampuan membangun keselarasan tim di tengah ketidakpastian adalah kualitas kolaborator yang sangat diandalkan.
  - *EN:* Aligning peers in ambiguity is a cornerstone of reliable collaborative leadership.

**G. Tanya batasan ke pemberi tugas** · *Clarify rules with the assignor*
- Kalimat lengkap: "Mengajukan pertanyaan klarifikasi kepada pemberi tugas untuk mempersempit ruang ambiguitas"
- Full option (EN): "Ask the person assigning the task clarifying questions to shrink ambiguity"
- Detail — Maksudnya: Alih-alih menebak-nebak keinginan pemberi tugas, kamu proaktif menanyakan batasan, format, dan kriteria keberhasilan sejak awal.
  - *EN:* Instead of guessing blindly, you ask crisp clarifying questions to the person who assigned the task to define scope and success.
- Detail — Contoh sehari-hari: Sebelum pulang sekolah, kamu mengacungkan tangan atau bertanya ke guru: "Pak, tugas ini lebih diutamakan kelengkapan datanya atau tampilan visualnya?"
  - *EN:* Before leaving class, you double-check with the teacher: "Should we prioritize deeper analysis or creative visual format here?"
- Detail — Catatan penting: Berbeda dengan meminta arahan langkah dari senior, di sini kamu langsung mengonfirmasi aturan main ke pemberi tugas.
  - *EN:* Specifically, you verify expectations straight with the stakeholder or teacher.
- Detail — Kalimat penenang: Kebiasaan mengonfirmasi ekspektasi sejak awal menghindarkanmu dari salah arah kerja keras.
  - *EN:* Confirming clear criteria upfront saves enormous time and prevents miscommunication.

**H. Jadikan kanvas bebas bereksperimen** · *Treat freedom as open canvas*
- Kalimat lengkap: "Melihat ketidakpastian sebagai kanvas kebebasan untuk bereksperimen dengan pendekatan unik"
- Full option (EN): "View the lack of rigid rules as a blank canvas to experiment with an original approach"
- Detail — Maksudnya: Ketika petunjuk tugas masih terbuka dan longgar, kamu tidak merasa cemas—justru senang karena bebas merancang cara dan ide yang segar serta unik.
  - *EN:* Where others freeze at loose instructions, you see exciting creative freedom—treating ambiguity as an open canvas for original ideas.
- Detail — Contoh sehari-hari: Saat guru bilang "Buat karya bebas tentang tema air", teman lain bingung minta format baku, sementara kamu senang bebas memilih bikin komik, lagu, atau alat peraga.
  - *EN:* When given an open prompt like "Present about water," others worry about rules while you excitedly invent a fresh comic or mini-demo.
- Detail — Catatan penting: Nyaman di ruang terbuka tanpa aturan kaku menandakan keberanian berinovasi.
  - *EN:* Thriving without rigid templates shows strong creative adaptability.
- Detail — Kalimat penenang: Mengubah ketidakpastian menjadi ruang kreativitas adalah kekuatan khas seniman, perintis, dan inovator.
  - *EN:* Turning open-ended ambiguity into creative opportunity is a gift of true pioneers.

### BAB 04 — KAMU DAN ORANG LAIN
*Interaksi & Kolaborasi* · Menemukan caramu berkomunikasi, bekerja dalam tim, dan memahami perspektif sesama.
EN: YOU AND OTHERS

#### Soal 16 (q16) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Dalam sebuah tugas kelompok, bagian mana yang paling membuat kamu bersemangat?
**Question (EN):** In a group project, which role brings you the most energy and satisfaction?

**A. Cetuskan ide & konsep awal** · *Pitch fresh big concepts*
- Kalimat lengkap: "Saat menyumbangkan ide-ide baru dan merancang konsep awal proyek"
- Full option (EN): "Pitching fresh ideas and sketching the big initial concept for the project"
- Detail — Maksudnya: Percikan semangat terbesarmu muncul di fase awal—ketika kertas masih kosong dan kamu bisa melontarkan gagasan unik serta merancang arah besar proyek.
  - *EN:* Your excitement peaks right at kickoff—brainstorming bold themes and shaping the overarching concept from a blank page.
- Detail — Contoh sehari-hari: Di rapat pertama kelompok, kamulah yang paling antusias menggambar peta ide di papan atau mengajukan konsep judul dan alur karya yang segar.
  - *EN:* In the first team huddle, you are buzzing with concepts—sketching themes, story hooks, and fresh angles on the whiteboard.
- Detail — Catatan penting: Peran konseptor sangat penting untuk memberi jiwa dan arah kreatif pada kelompok.
  - *EN:* Concept creators give group projects their spark and original direction.
- Detail — Kalimat penenang: Kekuatan menghasilkan ide segar di awal sangat cocok untuk peran perancang konsep, sutradara kreatif, dan inovator.
  - *EN:* Generating strong initial concepts suits creative directors, strategists, and product designers.

**B. Riset data & cek fakta akurat** · *Research & fact-check content*
- Kalimat lengkap: "Saat meneliti data, mencari referensi akurat, dan memvalidasi kebenaran materi"
- Full option (EN): "Researching data, hunting reliable references, and fact-checking our material"
- Detail — Maksudnya: Kamu paling menikmati bagian belakang layar yang krusial: menelusuri sumber tepercaya, mengumpulkan fakta kuat, dan memastikan isi karya tidak asal klaim.
  - *EN:* You come alive in the deep research phase—tracking down accurate references, checking stats, and making sure every claim holds water.
- Detail — Contoh sehari-hari: Saat teman lain sibuk menghias slide, kamu puas mencari jurnal, berita kredibel, dan angka akurat supaya isi presentasi tim tak bisa dibantah.
  - *EN:* While teammates decorate slides, you happily gather verified sources and hard facts so the group’s arguments stay bulletproof.
- Detail — Catatan penting: Menjadi pencari dan penguji fakta membuat karya kelompok punya bobot isi yang kuat.
  - *EN:* Fact-curators give group work real intellectual substance and credibility.
- Detail — Kalimat penenang: Ketajaman meneliti dan memverifikasi referensi sangat dicari di dunia akademik, jurnalistik, konsultasi, dan analisis kebijakan.
  - *EN:* Research rigor and fact verification excel in journalism, academia, consulting, and policy.

**C. Atur jadwal & bagi tugas tim** · *Assign roles & track deadlines*
- Kalimat lengkap: "Saat membagi tugas anggota, menyusun jadwal, dan memastikan target tercapai"
- Full option (EN): "Dividing tasks, mapping deadlines, and keeping everyone’s work flowing on track"
- Detail — Maksudnya: Kamu bersemangat saat memegang kendali alur kerja tim—mengatur pembagian peran yang pas, menentukan tenggat waktu, dan memastikan proyek selesai rapi.
  - *EN:* You thrive when orchestrating the team—matching roles to strengths, setting milestones, and keeping delivery smoothly on schedule.
- Detail — Contoh sehari-hari: Tanpa diminta pun kamu suka membuat daftar tugas di grup chat: "A pegang bab 1, B cari foto, hari Rabu kita gabungkan semua ya!"
  - *EN:* Without waiting to be asked, you coordinate the group chat: "Alex handles part 1, Maya gathers visuals, and Wednesday we merge!"
- Detail — Catatan penting: Mengatur alur kerja memastikan ide hebat tim benar-benar terwujud tepat waktu.
  - *EN:* Workflow coordination turns great ideas into finished work on time.
- Detail — Kalimat penenang: Bakat mengoordinasikan jadwal dan peran orang adalah kekuatan alami manajer proyek dan pemimpin tim.
  - *EN:* Coordinating people and timelines is the natural mark of project managers and team leads.

**D. Bikin slide & tampil presentasi** · *Design slides & present live*
- Kalimat lengkap: "Saat menyiapkan materi presentasi visual atau berbicara mewakili kelompok"
- Full option (EN): "Crafting the visual presentation slides or speaking in front as the team presenter"
- Detail — Maksudnya: Momen paling seru bagimu adalah merangkai cara penyampaian—menata tampilan presentasi agar memikat sekaligus membawakannya dengan penuh percaya diri.
  - *EN:* You shine during delivery—designing crisp presentation slides and stepping up to tell the team’s story clearly to the audience.
- Detail — Contoh sehari-hari: Saat teman lain gugup maju ke depan kelas, kamu justru menikmati momen merangkum kerja keras tim lewat slide rapi dan penjelasan yang hidup.
  - *EN:* When classmates dread standing at the front of the room, you enjoy bringing the team’s work to life with clear storytelling.
- Detail — Catatan penting: Peran komunikator menghubungkan hasil kerja keras tim agar dipahami dan diapresiasi audiens.
  - *EN:* Presenters turn hard group work into messages an audience genuinely remembers.
- Detail — Kalimat penenang: Keberanian merangkai pesan dan tampil mewakili tim sangat kuat di bidang komunikasi publik, pemasaran, hukum, dan pengajaran.
  - *EN:* Articulating ideas smoothly to an audience excels in communications, law, marketing, and teaching.

**E. Eksekusi prototipe atau teknis** · *Build prototype & technical work*
- Kalimat lengkap: "Saat membuat prototipe fisik atau mengeksekusi pengerjaan teknisnya secara teliti"
- Full option (EN): "Building the actual physical prototype or executing the hands-on technical work carefully"
- Detail — Maksudnya: Kamu paling menikmati tahap pembuatan nyata—mengolah bahan, menyusun komponen, atau mengeksekusi sisi teknis secara teliti sampai bendanya terwujud.
  - *EN:* You are happiest during hands-on fabrication—building the physical model, coding the core piece, or crafting the technical deliverable with care.
- Detail — Contoh sehari-hari: Saat proyek maket atau eksperimen IPA, kamu betah duduk fokus memotong, merekatkan, atau menyetel bagian teknis sampai berfungsi mulus.
  - *EN:* During a science build or model project, you happily focus on wiring, assembling, and fine-tuning until it works smoothly.
- Detail — Catatan penting: Kamu lebih suka bekerja langsung mewujudkan wujud nyatanya daripada berlama-lama rapat konsep.
  - *EN:* You prefer hands-on building over endless concept meetings.
- Detail — Kalimat penenang: Keahlian mengeksekusi pembuatan produk secara teliti adalah tulang punggung bidang teknik, kriya, desain industri, dan IT.
  - *EN:* Careful hands-on building forms the backbone of engineering, architecture, crafts, and technology.

**F. Hubungkan karya ke kebutuhan luar** · *Connect work to real users*
- Kalimat lengkap: "Saat menghubungkan karya tim dengan kebutuhan orang di luar kelompok"
- Full option (EN): "Connecting what the team built to real people’s needs outside our group"
- Detail — Maksudnya: Kamu paling bersemangat memikirkan bagaimana karya kelompokmu tidak berhenti di meja nilai—melainkan benar-benar bisa dipakai dan bermanfaat bagi orang luar.
  - *EN:* You get fired up thinking beyond grades—figuring out how to share your team’s project so real people outside class benefit from it.
- Detail — Contoh sehari-hari: Setelah membuat poster edukasi atau alat sederhana di kelas, kamu bersemangat mengusulkan agar dipajang di perpustakaan atau diujicobakan ke adik kelas.
  - *EN:* After finishing a class campaign or helper tool, you push to share it in the school hallway or test it with younger students.
- Detail — Catatan penting: Fokusmu adalah kemanfaatan nyata dan jembatan hubungan antara tim dengan masyarakat luar.
  - *EN:* Your focus is real-world impact—bridging team creations with the wider community.
- Detail — Kalimat penenang: Berorientasi pada dampak eksternal sangat cocok untuk bidang kewirausahaan sosial, hubungan masyarakat, dan pengembangan komunitas.
  - *EN:* Connecting projects to real community needs fits social entrepreneurship, outreach, and public advocacy.

**G. Cek akurasi & detail akhir** · *Review final accuracy & polish*
- Kalimat lengkap: "Memeriksa detail, akurasi, dan konsistensi seluruh hasil akhir sebelum dikumpulkan"
- Full option (EN): "Reviewing every fine detail, accuracy, and consistency right before submission"
- Detail — Maksudnya: Peran favoritmu adalah menjadi penjaga mutu terakhir—memeriksa salah ketik, keakuratan angka, kerapian format, dan keselarasan keseluruhan karya sebelum dikumpul.
  - *EN:* You love serving as final quality guardian—catching typos, verifying numbers, aligning layouts, and ensuring polish before hand-in.
- Detail — Contoh sehari-hari: Menjelang pengumpulan makalah atau video kelompok, kamulah yang mengecek ulang daftar pustaka, urutan halaman, dan kesesuaian instruksi tugas.
  - *EN:* Right before submission, you do the thorough sweep—checking citations, page numbers, audio levels, and rubric requirements.
- Detail — Catatan penting: Ketelitian di tahap akhir sering menyelamatkan nilai dan reputasi seluruh kelompok dari kesalahan kecil.
  - *EN:* Sharp final quality checks protect the whole team from careless last-minute slips.
- Detail — Kalimat penenang: Ketelitian tingkat tinggi adalah kualitas emas di bidang editing, kedokteran, farmasi, hukum kontrak, dan rekayasa mutu.
  - *EN:* Eagle-eyed quality control is priceless in editing, medicine, law, and software QA.

**H. Jaga tim akrab & saling hargai** · *Nurture warm team camaraderie*
- Kalimat lengkap: "Membangun suasana tim yang akrab, saling percaya, dan memastikan semua anggota merasa dihargai"
- Full option (EN): "Fostering warm camaraderie, trust, and making sure every teammate feels valued"
- Detail — Maksudnya: Semangatmu hadir saat merawat suasana kerja tim—membuat setiap anggota merasa didengar, akrab, dan nyaman sehingga semua bisa memberi kontribusi terbaik.
  - *EN:* What energizes you most is nurturing team spirit—building warmth, trust, and appreciation so nobody feels left out.
- Detail — Contoh sehari-hari: Kamu sering mengingatkan untuk mengapresiasi ide teman yang pemalu, membawa suasana santai saat kelompok lelah, dan menjaga kekompakan sampai akhir.
  - *EN:* You make sure quiet teammates get heard, celebrate small wins together, and keep everyone feeling respected and happy.
- Detail — Catatan penting: Menjaga kesehatan emosi kelompok sama pentingnya dengan pembagian tugas teknis.
  - *EN:* Emotional glue keeps teams resilient when workloads get heavy.
- Detail — Kalimat penenang: Kemampuan membangun rasa saling percaya antarmanusia adalah ciri pemimpin tim yang humanis dan disegani.
  - *EN:* Building psychological trust makes you a deeply respected, people-centered leader.

#### Soal 17 (q17) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Ada seorang teman yang sebenarnya punya ide bagus tetapi jarang berbicara dalam forum. Apa yang kamu lakukan?
**Question (EN):** A teammate has great ideas but rarely speaks up in group meetings. What do you usually do?

**A. Ajak ngobrol santai berdua** · *Chat casually one-on-one*
- Kalimat lengkap: "Mengajaknya mengobrol santai berdua di luar rapat untuk mendengarkan idenya tanpa tekanan"
- Full option (EN): "Chat with them casually one-on-one outside the meeting to hear their ideas pressure-free"
- Detail — Maksudnya: Kamu paham sebagian orang canggung berbicara di keramaian—jadi kamu menciptakan ruang pribadi berdua yang santai agar ide cemerlangnya bisa keluar alami.
  - *EN:* You understand stage fright in big meetings, so you catch up casually one-on-one afterward where they can share freely without pressure.
- Detail — Contoh sehari-hari: Selesai rapat kelompok, kamu menghampiri temanmu sambil jalan ke kantin: "Tadi kelihatannya kamu punya ide deh—menurutmu enaknya gimana?"
  - *EN:* Walking to lunch after a loud meeting, you ask gently: "You seemed thoughtful earlier—what’s your take on our plan?"
- Detail — Catatan penting: Kamu mendahulukan rasa aman psikologis teman sebelum mendorongnya tampil di forum ramai.
  - *EN:* You prioritize emotional safety before nudging someone into the spotlight.
- Detail — Kalimat penenang: Kepekaan mendekati orang secara personal dan hangat menandakan empati sosial yang tinggi.
  - *EN:* Gentle one-on-one outreach demonstrates high empathy and interpersonal care.

**B. Beri pancingan ramah di rapat** · *Pass a warm prompt in meeting*
- Kalimat lengkap: "Memberikan pertanyaan pembuka yang ramah saat rapat agar dia memiliki kesempatan berbicara"
- Full option (EN): "Offer a friendly opening prompt during the meeting so they get a comfortable spotlight"
- Detail — Maksudnya: Di tengah diskusi kelompok yang ramai, kamu sengaja membuka pintu secara halus—menyerahkan giliran bicara dengan pertanyaan ramah agar dia merasa diundang.
  - *EN:* Inside the live discussion, you intentionally pass them the mic gently—inviting their thought with a warm, low-pressure question.
- Detail — Contoh sehari-hari: Saat beberapa teman mendominasi rapat, kamu berkata ramah: "Eh, kita dengerin pendapat Raka juga yuk—kayaknya tadi Raka punya pandangan menarik!"
  - *EN:* When loud voices dominate, you smile and say: "Hey, let’s hear Sam’s view too—Sam usually spots great angles!"
- Detail — Catatan penting: Kamu memakai pengaruhmu di forum untuk memberi panggung bagi suara yang tenggelam.
  - *EN:* You use your voice in the group to make room for quieter voices.
- Detail — Kalimat penenang: Kemampuan memfasilitasi forum secara inklusif adalah tanda pemimpin dan moderator yang adil.
  - *EN:* Actively inviting quiet teammates in marks fair, inclusive facilitation.

**C. Bantu suarakan idenya seizinnya** · *Help voice their notes fairly*
- Kalimat lengkap: "Membaca catatannya dan membantunya mengutarakan gagasan tersebut di depan tim dengan izinnya"
- Full option (EN): "Read their notes and help voice their idea to the team with their permission"
- Detail — Maksudnya: Saat dia belum siap berbicara sendiri di depan banyak orang, kamu menjadi sekutu sekaligus jembatan suara—menyampaikan idenya dengan tetap menyebut namanya.
  - *EN:* If they prefer not to speak up directly, you become their ally—reading their notes and crediting their idea clearly to the group with their okay.
- Detail — Contoh sehari-hari: Setelah membaca catatan bagus di buku teman sebelahmu, kamu berbisik izin lalu berkata ke tim: "Guys, ini ada ide keren banget dari Dinda, coba dengerin deh!"
  - *EN:* After spotting a brilliant sketch in your seatmate’s notebook, you ask permission and announce: "Hey everyone, Mia came up with a smart idea!"
- Detail — Catatan penting: Pentingnya memberi kredit ke pemilik ide menunjukkan integritas dan sikap saling mendukung.
  - *EN:* Voicing their point while giving them full credit reflects integrity and teamwork.
- Detail — Kalimat penenang: Mengangkat potensi teman tanpa mengambil panggungnya menandakan kepemimpinan kolaboratif yang tulus.
  - *EN:* Amplifying peers while sharing credit warmly shows genuine collaborative leadership.

**D. Buat suasana forum makin ramah** · *Encourage warm welcoming culture*
- Kalimat lengkap: "Mendorong suasana kelompok agar lebih hangat dan mengapresiasi setiap pendapat yang muncul"
- Full option (EN): "Encourage a warmer group culture that celebrates every single suggestion openly"
- Detail — Maksudnya: Kamu sadar alasan orang diam sering kali karena takut ditertawakan—maka kamu membangun budaya tim yang ramah dan selalu mengapresiasi setiap gagasan.
  - *EN:* You know people stay silent when worried about mockery, so you foster a supportive group norm that welcomes every idea kindly.
- Detail — Contoh sehari-hari: Setiap kali ada teman ragu-ragu melontarkan pendapat sederhana, kamu langsung merespons positif: "Ide bagus tuh, bisa banget dikembangkan!"
  - *EN:* Whenever someone hesitates over a rough thought, you back them up right away: "That’s actually super helpful—let’s build on it!"
- Detail — Catatan penting: Fokusmu adalah memperbaiki budaya diskusi tim secara menyeluruh agar aman bagi siapa saja.
  - *EN:* Your focus is shaping a kind, welcoming culture for the entire team.
- Detail — Kalimat penenang: Membangun iklim saling menghargai membuat seluruh kelompok menjadi lebih kreatif dan berani bersuara.
  - *EN:* Creating psychological safety unlocks better ideas from the whole group.

**E. Usulkan aturan giliran bicara** · *Set fair turn-taking rule*
- Kalimat lengkap: "Mengusulkan aturan giliran bicara teratur agar setiap anggota memiliki alokasi waktu yang sama"
- Full option (EN): "Suggest a structured turn-taking rule so everyone gets equal speaking time"
- Detail — Maksudnya: Untuk mencegah diskusi dikuasai segelintir orang yang vokal, kamu mengusulkan aturan giliran bicara teratur supaya setiap anggota punya kesempatan setara.
  - *EN:* To stop a few loud voices from monopolizing the room, you propose a simple round-robin turn rule giving everyone equal airtime.
- Detail — Contoh sehari-hari: Kamu mengusulkan: "Biar adil, setiap orang boleh ngomong satu ide dulu memutar meja sebelum kita bahas mana yang dipilih."
  - *EN:* You suggest: "Let’s go around the table once so everyone shares one idea before we start debating."
- Detail — Catatan penting: Pendekatan ini menyelesaikan ketimpangan suara melalui struktur tata tertib yang adil.
  - *EN:* This ensures fair participation through clear, simple meeting structure.
- Detail — Kalimat penenang: Merancang aturan main yang menjamin keadilan adalah ciri pengelola organisasi dan pembuat kebijakan yang cermat.
  - *EN:* Designing fair rules of participation is a hallmark of organized governance and facilitation.

**F. Sediakan jalur ide lewat tulisan** · *Open a written idea board*
- Kalimat lengkap: "Menyediakan papan catatan digital atau kertas agar ide bisa disampaikan lewat tulisan"
- Full option (EN): "Set up a shared notebook or digital board so ideas can also be shared in writing"
- Detail — Maksudnya: Kamu menyediakan saluran komunikasi alternatif—karena banyak pemikir hebat lebih lancar menyusun ide lewat tulisan daripada adu cepat berbicara.
  - *EN:* You open an alternative written channel—recognizing many thoughtful peers express brilliant insights far better in writing than out loud.
- Detail — Contoh sehari-hari: Kamu membuat dokumen bersama atau kolom chat khusus ide kelompok sehingga teman yang pendiam bisa mengetik gagasannya dengan tenang dari rumah.
  - *EN:* You spin up a shared doc or group idea board so quieter teammates can write out thoughtful points at their own pace.
- Detail — Catatan penting: Menyediakan jalur tertulis memberi akses setara bagi teman dengan gaya komunikasi reflektif atau introvert.
  - *EN:* Written channels give equal footing to reflective and introverted thinkers.
- Detail — Kalimat penenang: Inklusivitas menyediakan beragam jalur komunikasi sangat dibutuhkan dalam tim kerja modern dan jarak jauh.
  - *EN:* Building multi-channel communication makes modern hybrid teams far stronger.

**G. Latihan berdua sebelum ke forum** · *Co-shape their idea beforehand*
- Kalimat lengkap: "Mengajaknya berkolaborasi berdua terlebih dahulu untuk menyusun idenya sebelum dibawa ke forum besar"
- Full option (EN): "Pair up with them beforehand to co-shape their idea before bringing it to the main group"
- Detail — Maksudnya: Kamu mendampingi teman tersebut secara bertahap—berlatih menyusun dan mematangkan idenya berdua terlebih dahulu agar ia lebih percaya diri saat mempresentasikannya.
  - *EN:* You team up beforehand as a supportive sounding board—helping refine their concept together so they feel confident pitching it to the whole group.
- Detail — Contoh sehari-hari: Sebelum rapat besar dimulai, kamu duduk bareng temanmu 10 menit membantu merapikan poin idenya supaya saat dia presentasi, rasanya sudah mantap.
  - *EN:* Before the big meeting, you spend ten minutes polishing their bullet points together so they feel ready to share.
- Detail — Catatan penting: Pendampingan bertahap (scaffolding) ini menumbuhkan rasa percaya diri temanmu sendiri secara jangka panjang.
  - *EN:* This gentle scaffolding builds their own confidence rather than speaking for them.
- Detail — Kalimat penenang: Kesabaran mendampingi teman hingga berani bersinar sendiri adalah kualitas mentor dan pendidik luar biasa.
  - *EN:* Coaching peers until they shine on their own is a rare gift of mentors and great leaders.

**H. Curah ide tertulis sticky notes** · *Use silent sticky-note voting*
- Kalimat lengkap: "Menyarankan metode curah gagasan tertulis (seperti sticky notes) agar semua orang punya hak suara setara"
- Full option (EN): "Recommend silent sticky-note brainstorming so every voice carries equal visual weight"
- Detail — Maksudnya: Kamu mengusulkan metode curah gagasan tertulis secara bersamaan (seperti menempel sticky notes), sehingga ide terbaik menang bukan karena suara paling keras.
  - *EN:* You introduce silent sticky-note brainstorming so every person’s idea hits the board together—letting merit win over volume.
- Detail — Contoh sehari-hari: Kamu membagikan kertas tempel kecil ke semua anggota: setiap orang menulis dua ide dalam diam selama 5 menit lalu ditempel bareng di papan.
  - *EN:* You hand sticky notes to everyone for five minutes of quiet writing, then place all ideas side by side on the wall.
- Detail — Catatan penting: Metode ini menggabungkan perancangan sistem partisipasi yang adil dengan visualisasi ide.
  - *EN:* This designs a fair participation system where good ideas stand equally on display.
- Detail — Kalimat penenang: Merancang arsitektur diskusi yang adil menandakan pemikir sistemik dan fasilitator kreatif yang matang.
  - *EN:* Designing equitable brainstorming systems marks skilled facilitators and UX/design thinkers.

#### Soal 18 (q18) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kamu harus menjelaskan sebuah konsep yang sulit kepada siswa SMP. Cara apa yang paling mungkin kamu pilih?
**Question (EN):** You need to explain a complex concept to junior students. What method would you use?

**A. Pakai analogi kejadian harian** · *Use fun everyday analogies*
- Kalimat lengkap: "Menghubungkannya dengan analogi sederhana dan contoh kejadian sehari-hari yang mereka kenal"
- Full option (EN): "Connect it to simple analogies and familiar everyday situations they already know"
- Detail — Maksudnya: Kekuatanmu terletak pada menerjemahkan istilah rumit menjadi perumpamaan sederhana yang akrab dengan kehidupan harian adik kelas.
  - *EN:* Your strength is translating dense jargon into lively everyday analogies that middle schoolers instantly recognize.
- Detail — Contoh sehari-hari: Saat menjelaskan arus listrik atau cara kerja memori komputer, kamu membandingkannya dengan aliran air di selang atau meja kerja dan lemari arsip.
  - *EN:* When explaining electric current or computer RAM, you compare it to water pressure in a hose or a desk versus a filing cabinet.
- Detail — Catatan penting: Analogi membumi membuat konsep abstrak langsung terasa masuk akal bagi pemula.
  - *EN:* Grounded analogies make abstract ideas click immediately for beginners.
- Detail — Kalimat penenang: Kemampuan menyederhanakan hal rumit tanpa menghilangkan maknanya adalah tanda pemahaman mendalam dan bakat komunikasi.
  - *EN:* Turning complex ideas into clear analogies shows both deep mastery and communication talent.

**B. Gambar sketsa & diagram warna** · *Draw colorful visual sketches*
- Kalimat lengkap: "Menggambar sketsa visual, diagram warna-warni, atau ilustrasi alur yang mudah dilihat"
- Full option (EN): "Draw colorful visual sketches, mind maps, or intuitive step-by-step diagrams"
- Detail — Maksudnya: Daripada berceramah panjang lebar, kamu langsung mengambil spidol atau tablet untuk menggambar bagan warna-warni yang membuat alur konsep langsung terlihat jelas.
  - *EN:* Instead of lecturing in walls of text, you grab markers to sketch colorful diagrams and visual flowcharts that make ideas visible.
- Detail — Contoh sehari-hari: Saat menerangkan siklus air atau struktur sel ke adik kelas, kamu menggambar sketsa panah warna-warni di kertas sehingga mereka langsung menangkap gambar besarnya.
  - *EN:* Teaching cell parts or water cycles, you sketch playful color-coded arrows on paper so younger kids grasp the big picture immediately.
- Detail — Catatan penting: Kamu memadukan kepekaan visual dengan komunikasi pedagogis yang ramah pemula.
  - *EN:* You blend visual clarity with beginner-friendly teaching.
- Detail — Kalimat penenang: Komunikasi visual yang intuitif sangat unggul di bidang pendidikan kreatif, desain informasi, dan produksi media edukasi.
  - *EN:* Intuitive visual explanation thrives in educational media, UX design, and science communication.

**C. Main peran atau simulasi seru** · *Run playful live role-play*
- Kalimat lengkap: "Membuat permainan peran interaktif atau simulasi mini agar mereka merasakannya langsung"
- Full option (EN): "Create an interactive role-play or mini-simulation so they experience it firsthand"
- Detail — Maksudnya: Kamu mengajak adik kelas bergerak dan merasakan konsepnya secara langsung lewat simulasi atau bermain peran agar pemahaman menempel lewat pengalaman.
  - *EN:* You get middle schoolers moving—building a quick role-play or live simulation so they feel how the concept works firsthand.
- Detail — Contoh sehari-hari: Saat menjelaskan sistem peredaran darah atau hukum permintaan ekonomi, kamu mengajak mereka berperan jadi sel darah atau penjual-pembeli di kelas.
  - *EN:* Teaching blood circulation or supply-and-demand, you turn the room into a playful simulation where students act out each role.
- Detail — Catatan penting: Pembelajaran aktif berbasis pengalaman membuat materi sulit berubah jadi seru dan tak terlupakan.
  - *EN:* Experiential role-play turns intimidating concepts into memorable fun.
- Detail — Kalimat penenang: Kreativitas merancang simulasi interaktif adalah kekuatan khas pengajar inovatif, fasilitator, dan perancang game edukasi.
  - *EN:* Designing live simulations suits innovative educators, facilitators, and learning game designers.

**D. Urai jadi 3–4 langkah runtut** · *Break into 3–4 clear steps*
- Kalimat lengkap: "Menguraikannya menjadi 3-4 poin langkah utama yang sangat runtut dan jelas"
- Full option (EN): "Break it down into 3–4 super clear, logically ordered key steps"
- Detail — Maksudnya: Kamu menaklukkan materi rumit dengan ketertiban—menyaring intinya menjadi tiga atau empat poin berurutan sehingga adik kelas tidak kewalahan informasi.
  - *EN:* You tame overwhelming topics with crisp structure—distilling the entire concept into three or four clean, sequential takeaways.
- Detail — Contoh sehari-hari: Kamu membuka penjelasan dengan kalimat: "Supaya gampang, konsep ini cuma punya 3 langkah utama: pertama..., kedua..., ketiga..."
  - *EN:* You open clearly: "To keep this simple, there are only three core steps—first this, then this, and finally this."
- Detail — Catatan penting: Penyampaian terstruktur membantu otak pemula menyusun kerangka pemahaman secara rapi.
  - *EN:* Structured steps help beginners file new knowledge neatly without overload.
- Detail — Kalimat penenang: Menyusun penjelasan secara runtut dan ringkas sangat berharga di bidang pengajaran, konsultasi, dan penulisan teknis.
  - *EN:* Clear, structured breakdown is invaluable in teaching, consulting, and technical writing.

**E. Pancing lewat tanya-jawab seru** · *Guide discovery via Q&A*
- Kalimat lengkap: "Mengajak mereka tanya-jawab interaktif dan membimbing mereka menemukan jawabannya sendiri"
- Full option (EN): "Guide them with playful Q&A so they discover the core answer themselves"
- Detail — Maksudnya: Kamu lebih suka memancing rasa ingin tahu adik kelas lewat pertanyaan berantai yang ramah hingga mereka sendiri berseru "Oh, berarti begitu ya!"
  - *EN:* Instead of handing over answers passively, you spark curiosity with gentle guiding questions until the students discover the insight themselves.
- Detail — Contoh sehari-hari: Daripada langsung mendefinisikan gaya gesek, kamu bertanya: "Kenapa ya kalau lari di lantai basah gampang kepeleset dibanding di aspal kasar?"
  - *EN:* Rather than defining friction immediately, you ask: "Why do sneakers slip on wet tiles faster than on rough pavement?"
- Detail — Catatan penting: Metode tanya-jawab (Sokratik) membuat siswa merasa aktif berpikir, bukan sekadar disuapi hafalan.
  - *EN:* Guided Q&A turns passive listeners into active thinkers.
- Detail — Kalimat penenang: Membimbing orang menemukan pemahaman secara mandiri adalah seni tertinggi seorang mentor dan pendidik.
  - *EN:* Helping learners uncover insights themselves is the highest craft of great mentors.

**F. Kemas jadi cerita petualangan** · *Wrap inside an adventure story*
- Kalimat lengkap: "Mengemas penjelasan ke dalam bentuk cerita petualangan yang memiliki karakter menarik"
- Full option (EN): "Wrap the explanation inside an engaging adventure story with memorable characters"
- Detail — Maksudnya: Kamu menyulap teori kering menjadi cerita petualangan berkarakter—karena manusia secara alami jauh lebih mudah mengingat alur kisah daripada daftar definisi.
  - *EN:* You weave tough theories into a lively adventure story with relatable characters—because stories stick far better than dry definitions.
- Detail — Contoh sehari-hari: Saat menerangkan sistem imun tubuh kepada anak SMP, kamu menceritakannya sebagai kisah pasukan penjaga benteng menghadapi penyusup virus yang menyamar.
  - *EN:* Explaining the immune system, you tell it as a story of castle guards spotting disguised virus intruders.
- Detail — Catatan penting: Kekuatan bercerita (storytelling) membungkus konsep sulit agar ramah di telinga dan imajinasi pendengar.
  - *EN:* Storytelling wraps complex mechanics in warmth and imagination.
- Detail — Kalimat penenang: Bakat bercerita untuk menjelaskan gagasan penting sangat kuat di dunia pendidikan kreatif, penulis sains populer, dan media.
  - *EN:* Using narrative storytelling to teach shines in science communication, creative education, and media.

**G. Bikin kuis atau game berpoin** · *Make an interactive mini-game*
- Kalimat lengkap: "Membuat permainan interaktif atau kuis berhadiah kecil yang menguji konsep secara menyenangkan"
- Full option (EN): "Design an interactive mini-game or quick quiz with fun challenges to test the idea"
- Detail — Maksudnya: Kamu memanfaatkan elemen permainan dan tantangan ringan supaya siswa SMP merasa tertantang seru, bukan tertekan oleh materi yang terasa berat.
  - *EN:* You gamify the tricky topic with playful challenges and rapid mini-quizzes so younger students stay excited rather than intimidated.
- Detail — Contoh sehari-hari: Kamu membuat tebak-tebakan cepat berpoin atau permainan kartu sederhana supaya adik kelas ikut antusias mencoba konsep yang baru dijelaskan.
  - *EN:* You build a fast-paced quiz round or card challenge so middle schoolers happily test the new concept.
- Detail — Catatan penting: Gamifikasi di sini bertujuan menurunkan rasa cemas terhadap materi sulit sambil menjaga keterlibatan aktif.
  - *EN:* Playful challenges lower anxiety around hard topics while boosting participation.
- Detail — Kalimat penenang: Kreativitas mengemas pembelajaran jadi interaktif dan menyenangkan sangat diminati di bidang edtech dan pelatihan modern.
  - *EN:* Turning learning into engaging play is highly valued in educational tech and youth coaching.

**H. Ajak amati fenomena di sekolah** · *Spot live examples at school*
- Kalimat lengkap: "Mengajak mereka mengamati fenomena di sekeliling sekolah yang sebenarnya mencerminkan konsep tersebut"
- Full option (EN): "Take them outside to spot everyday things around school that show the concept live"
- Detail — Maksudnya: Kamu menarik teori keluar dari halaman buku menuju dunia nyata di sekitar sekolah agar mereka melihat dengan mata kepala sendiri bahwa ilmu itu dekat dan hidup.
  - *EN:* You pull theory off the chalkboard and point out real examples around the schoolyard so students see the concept living right around them.
- Detail — Contoh sehari-hari: Saat menerangkan jenis pengungkit atau simetri, kamu mengajak mereka melihat jungkat-jungkit taman sekolah, engsel pintu, dan pola daun di halaman.
  - *EN:* To teach levers or symmetry, you walk them outside to inspect seesaws, door hinges, and leaf patterns in the courtyard.
- Detail — Catatan penting: Pendekatan kontekstual ini menghubungkan teori abstrak dengan lingkungan nyata yang akrab.
  - *EN:* Contextual observation links abstract ideas directly to familiar surroundings.
- Detail — Kalimat penenang: Kemampuan mengaitkan ilmu dengan realitas sehari-hari membuat pembelajaran terasa relevan dan bermakna.
  - *EN:* Connecting concepts to tangible everyday life makes learning deeply relevant.

#### Soal 19 (q19) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kamu mendengar seseorang menyampaikan pandangan yang sangat berbeda dengan keyakinanmu. Apa yang pertama kali muncul di benakmu?
**Question (EN):** You hear someone expressing a viewpoint completely opposite to yours. What is your first instinct?

**A. Penasaran pengalaman hidupnya** · *"What experience shaped that?"*
- Kalimat lengkap: ""Pengalaman hidup apa yang membuat dia bisa memiliki cara pandang seperti itu?""
- Full option (EN): ""What life experiences shaped them to see the world that way?""
- Detail — Maksudnya: Saat mendengar pendapat yang bertentangan, refleks pertamamu adalah rasa ingin tahu manusiawi—mencoba memahami cerita hidup yang membentuk sudut pandangnya.
  - *EN:* Facing a sharply opposing view, your first reflex is human curiosity—wondering what life path led that person to see things that way.
- Detail — Contoh sehari-hari: Saat ada teman punya pendapat jauh berbeda tentang pilihan hidup atau aturan sekolah, kamu tidak langsung marah, melainkan membayangkan latar pengalamannya.
  - *EN:* When someone holds a shocking opinion, instead of snapping back, you quietly wonder what personal background shaped their view.
- Detail — Catatan penting: Memahami latar pengalaman orang tidak berarti kamu langsung setuju; kamu hanya ingin memahaminya secara utuh sebagai manusia.
  - *EN:* Understanding someone’s backstory does not mean agreeing—it means seeing them as a whole person.
- Detail — Kalimat penenang: Rasa ingin tahu empatik terhadap kisah manusia adalah bekal berharga untuk psikologi, sosiologi, konseling, dan jurnalisme.
  - *EN:* Empathetic curiosity about human backstories excels in psychology, journalism, and counseling.

**B. Cek fakta & bukti pendapatnya** · *"What evidence backs that up?"*
- Kalimat lengkap: ""Data, bukti, dan fakta apa yang melandasi pendapatnya tersebut?""
- Full option (EN): ""What data, evidence, and facts actually support their argument?""
- Detail — Maksudnya: Pikiranmu langsung beralih ke mode uji bukti—mengabaikan nada bicaranya dan fokus memeriksa apakah ada fakta nyata serta argumen logis di balik pendapat tersebut.
  - *EN:* Your mind shifts straight to evidence mode—tuning out emotion to examine what real data, facts, or logic back up their claim.
- Detail — Contoh sehari-hari: Saat seseorang menyimpulkan suatu topik secara ekstrem, kamu langsung berpikir: "Tunggu, angka survei atau contoh nyatanya dari mana ya?"
  - *EN:* When someone states a bold opinion, you calmly think: "Hold on—what verified facts or real numbers actually support that?"
- Detail — Catatan penting: Fokus pada kekuatan bukti menjagamu tetap adil menilai isi gagasan, bukan siapa yang berbicara.
  - *EN:* Testing evidence keeps your judgment anchored to substance rather than volume.
- Detail — Kalimat penenang: Ketajaman menuntut landasan fakta di tengah perbedaan pendapat adalah ciri pemikir analitis dan periset yang tangguh.
  - *EN:* Evaluating claims by factual rigor marks sharp analytical thinkers and researchers.

**C. Cari tujuan sama di baliknya** · *"Do we share a core goal?"*
- Kalimat lengkap: ""Apakah ada bagian dari kedua pandangan kami yang sebenarnya memiliki tujuan sama?""
- Full option (EN): ""Is there any shared goal underneath both of our seemingly opposite views?""
- Detail — Maksudnya: Di balik kalimat yang terdengar bertolak belakang, nalurimu mencari titik temu—barangkali niat baik di dasarnya sama, hanya berbeda cara mencapainya.
  - *EN:* Beneath opposing surface arguments, your instinct searches for hidden common ground—seeing if both sides actually care about the same goal.
- Detail — Contoh sehari-hari: Satu teman ingin aturan ketat, satu lagi ingin kebebasan penuh; kamu berpikir: "Sebenarnya keduanya sama-sama ingin kelas kita nyaman dan berprestasi, kan?"
  - *EN:* One peer demands strict rules while another wants total freedom; you wonder: "Wait—don’t both just want a happier, thriving class?"
- Detail — Catatan penting: Mencari kesamaan tujuan membuka pintu dialog konstruktif di tengah perdebatan yang tampak buntu.
  - *EN:* Spotting shared underlying goals opens constructive dialogue in deadlocked debates.
- Detail — Kalimat penenang: Naluri menjembatani perbedaan sangat berharga di bidang diplomasi, hukum mediasi, dan kepemimpinan organisasi.
  - *EN:* Finding hidden common ground is a rare strength in diplomacy, mediation, and public leadership.

**D. Susun balasan jelas & sopan** · *"How to reply respectfully?"*
- Kalimat lengkap: ""Bagaimana saya bisa menjelaskan perspektif saya dengan bahasa yang runut dan tidak menyinggung?""
- Full option (EN): ""How can I explain my perspective clearly and respectfully without offending them?""
- Detail — Maksudnya: Meskipun pandanganmu berbeda, perhatianmu langsung tertuju pada etika dan seni komunikasi—memilih susunan kata yang jernih, runtut, namun tetap sopan.
  - *EN:* Even when you disagree strongly, you immediately think about communicative craft—how to articulate your stance clearly without burning bridges.
- Detail — Contoh sehari-hari: Sebelum menyanggah pendapat teman di diskusi kelas, kamu merangkai kalimat pembuka di kepala agar argumenmu tepat sasaran tanpa terdengar menyerang pribadi.
  - *EN:* Before replying in a class debate, you frame your opening carefully so your counterpoint lands respectfully without personal sting.
- Detail — Catatan penting: Menjaga kesantunan tidak melemahkan argumen; justru membuat lawan bicara jauh lebih bersedia mendengarkanmu.
  - *EN:* Respectful framing does not weaken your point—it makes people far more willing to listen.
- Detail — Kalimat penenang: Keahlian menyampaikan perbedaan pendapat secara elegan sangat penting dalam diplomasi, komunikasi publik, dan advokasi.
  - *EN:* Communicating disagreement gracefully is vital in law, public communication, and leadership.

**E. Cek celah pemikiranku sendiri** · *"Did I miss a blind spot?"*
- Kalimat lengkap: ""Mungkinkah sudut pandang ini justru menunjukkan celah yang terlewat dalam pemikiran saya?""
- Full option (EN): ""Could this opposing view actually reveal a blind spot I missed in my own thinking?""
- Detail — Maksudnya: Kamu memiliki kerendahan hati intelektual yang langka—memandang perbedaan pendapat sebagai cermin untuk menguji apakah keyakinanmu sendiri masih punya celah.
  - *EN:* You hold rare intellectual humility—treating an opposing viewpoint as a mirror to check whether your own thinking missed something.
- Detail — Contoh sehari-hari: Saat teman mengkritisi pendapat yang selama ini kamu yakini benar, kamu diam sejenak berpikir: "Jangan-jangan ada sudut pandang yang memang belum pernah kupikirkan?"
  - *EN:* When someone challenges a belief you held firmly, you pause genuinely: "Wait—could I actually have overlooked an angle here?"
- Detail — Catatan penting: Mempertanyakan asumsi pribadi tidak berarti kamu mudah goyah; justru membuat keyakinanmu makin teruji dan matang.
  - *EN:* Testing your own assumptions does not mean weakness; it sharpens and matures your judgment.
- Detail — Kalimat penenang: Keterbukaan menguji asumsi sendiri adalah kunci pertumbuhan intelektual dan kebijaksanaan sejati.
  - *EN:* Questioning your own blind spots is the hallmark of intellectual honesty and wisdom.

**F. Pahami pengaruh budaya sekitarnya** · *"How did culture shape that?"*
- Kalimat lengkap: ""Bagaimana nilai-nilai budaya dan lingkungan sekitarnya membentuk sudut pandang tersebut?""
- Full option (EN): ""How did their cultural background and community environment shape that viewpoint?""
- Detail — Maksudnya: Kamu melihat pemikiran manusia tidak lahir di ruang hampa—pikiranmu membaca konteks budaya, tradisi keluarga, dan lingkungan sosial yang membentuk pandangan itu.
  - *EN:* You recognize that opinions rarely form in a vacuum—reading the cultural traditions, upbringing, and social surroundings behind their view.
- Detail — Contoh sehari-hari: Mendengar kebiasaan atau pandangan berbeda dari teman beda daerah/latar belakang, kamu tertarik memahami nilai budaya apa yang mendasari pola pikir tersebut.
  - *EN:* Hearing an unfamiliar stance from someone from another region or background, you look at the cultural values shaping it.
- Detail — Catatan penting: Ini mencerminkan kepekaan sosiologis dan antropologis terhadap keragaman cara hidup manusia.
  - *EN:* This reflects sociological and cultural awareness of how communities shape thought.
- Detail — Kalimat penenang: Pemahaman lintas budaya sangat kuat di bidang hubungan internasional, antropologi, sosiologi, dan komunikasi global.
  - *EN:* Cross-cultural perspective is prized in international relations, anthropology, and global communications.

**G. Samakan dulu arti kata dasarnya** · *Check differing word definitions*
- Kalimat lengkap: "Mencari tahu apakah ada definisi kata atau asumsi dasar yang berbeda di antara kami berdua"
- Full option (EN): "Check whether we are actually defining key terms or core assumptions differently"
- Detail — Maksudnya: Kamu sering sadar bahwa dua orang bertengkar hanya karena mengartikan satu kata dengan makna berbeda—jadi kamu memeriksa definisi dasarnya terlebih dahulu.
  - *EN:* You often notice people clash simply because they use the same word to mean different things, so you check core definitions first.
- Detail — Contoh sehari-hari: Saat dua kubu ribut soal "sukses" atau "adil", kamu langsung bertanya: "Sebentar, definisi adil menurut kamu itu sama rata semua atau sesuai kebutuhan?"
  - *EN:* When people debate "fairness" or "success," you pause to ask: "Wait—are we even defining that word the same way?"
- Detail — Catatan penting: Membongkar perbedaan istilah (semantik) menyelesaikan banyak salah paham sebelum debat makin melebar.
  - *EN:* Clarifying definitions early solves half of misunderstandings before debates spiral.
- Detail — Kalimat penenang: Ketajaman mengurai asumsi dan makna kata sangat kuat di bidang filsafat, hukum, dan analisis kebijakan.
  - *EN:* Unpacking definitions and hidden assumptions excels in philosophy, law, and policy analysis.

**H. Cari titik tengah yang melengkapi** · *Blend strengths of both sides*
- Kalimat lengkap: "Mencari jalan tengah atau titik temu di mana kedua gagasan bisa saling melengkapi"
- Full option (EN): "Look for a balanced synthesis where both competing ideas can actually complement each other"
- Detail — Maksudnya: Kamu percaya kebenaran jarang berdiri di satu kutub ekstrem saja—refleksmu langsung meramu titik tengah di mana kedua pandangan saling melengkapi.
  - *EN:* You believe wisdom rarely lives at one rigid extreme—your instinct looks for a balanced middle ground where both ideas strengthen each other.
- Detail — Contoh sehari-hari: Dalam perdebatan "teori vs praktik" atau "disiplin vs kebebasan", kamu merangkum bagaimana keduanya justru harus berjalan beriringan agar hasilnya maksimal.
  - *EN:* In debates like "rules vs. freedom," you naturally show how combining both produces a far stronger balance.
- Detail — Catatan penting: Berbeda dengan sekadar mencari niat sama, di sini kamu aktif menggabungkan substansi kedua gagasan menjadi pandangan utuh.
  - *EN:* Here you synthesize substantive strengths from both viewpoints into one balanced stance.
- Detail — Kalimat penenang: Kemampuan berpikir dialektis dan merangkul sisi baik dari dua kubu adalah tanda pemikir bijaksana.
  - *EN:* Synthesizing competing ideas into balanced solutions reflects mature, integrative wisdom.

#### Soal 20 (q20) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kalau sebuah kelompok mulai merasa lelah dan kehilangan semangat kerja, tindakan apa yang paling mungkin kamu ambil?
**Question (EN):** When your team begins to feel exhausted and discouraged, what do you usually bring to the table?

**A. Ajak jeda ngobrol tanpa tugas** · *Take a friendly work-free chat*
- Kalimat lengkap: "Mengajak mereka rehat bersama sambil mengobrol santai dari hati ke hati tanpa membahas tugas"
- Full option (EN): "Invite everyone to take a breather and chat warmly heart-to-heart without mentioning tasks"
- Detail — Maksudnya: Saat baterai semangat tim habis, kamu memulihkannya lewat koneksi manusia yang tulus—berhenti sejenak dari pembicaraan target dan saling mendengar sebagai teman.
  - *EN:* When team batteries hit zero, you recharge everyone through warm human connection—pausing task talk to check in genuinely as friends.
- Detail — Contoh sehari-hari: Melihat teman sekelompok sudah lesu di sore hari, kamu mengajak duduk santai sebentar sambil bercerita ringan tanpa menyinggung tenggat tugas dulu.
  - *EN:* Seeing exhausted teammates late in the day, you call a pause to hang out and check how everyone is genuinely feeling—no work talk allowed.
- Detail — Catatan penting: Jeda obrolan hangat tanpa tekanan tugas memulihkan rasa nyaman dan persahabatan tim.
  - *EN:* A work-free breather restores emotional comfort and camaraderie.
- Detail — Kalimat penenang: Kepekaan merawat sisi manusiawi rekan kerja membuat orang betah dan loyal berada satu tim denganmu.
  - *EN:* Caring for teammates as human beings builds lasting loyalty and team warmth.

**B. Pecah target jadi cepat beres** · *Slice tasks into quick wins*
- Kalimat lengkap: "Menyederhanakan tugas dan membaginya menjadi target-target kecil yang mudah dicapai cepat"
- Full option (EN): "Simplify the remaining workload and chop it into quick, easy-to-finish mini-goals"
- Detail — Maksudnya: Kamu sadar kelelahan sering muncul karena target terasa menggunung—maka kamu meringkas beban menjadi kemenangan-kemenangan kecil yang cepat selesai.
  - *EN:* You know exhaustion often comes from feeling overwhelmed, so you trim and slice the remaining load into quick, motivating mini-wins.
- Detail — Contoh sehari-hari: Melihat tim lemas melihat daftar revisi panjang, kamu memotongnya: "Yuk kita selesaikan 3 poin gampang ini dulu dalam 15 menit biar kelihatan progresnya!"
  - *EN:* Seeing the team slump at a giant to-do list, you simplify: "Let’s knock out just these three tiny items in 15 minutes!"
- Detail — Catatan penting: Kemenangan kecil yang cepat dicapai langsung menyalakan kembali rasa percaya diri dan momentum tim.
  - *EN:* Quick small wins immediately revive confidence and forward momentum.
- Detail — Kalimat penenang: Kecerdasan menyederhanakan beban kerja saat tim kelelahan adalah keahlian taktis manajer proyek yang hebat.
  - *EN:* Restructuring overwhelming loads into quick wins is a classic skill of great project leads.

**C. Ingatkan visi besar & dampaknya** · *Remind everyone of the vision*
- Kalimat lengkap: "Mengingatkan kembali visi utama dan dampak positif yang akan dirasakan saat karya ini selesai"
- Full option (EN): "Remind everyone of the big vision and positive impact waiting once we finish"
- Detail — Maksudnya: Saat lelah mengaburkan alasan kenapa tim berjuang, kamu menyalakan ulang api inspirasi dengan mengingatkan visi besar dan arti penting karya kalian.
  - *EN:* When fatigue blurs why anyone started, you reignite inspiration by painting a vivid picture of the finished result and why it matters.
- Detail — Contoh sehari-hari: Di saat anggota tim mulai malas latihan atau menyusun acara, kamu mengingatkan bayangan serunya hari H nanti saat karya mereka dinikmati sekolah.
  - *EN:* When energy dips before a big showcase, you remind everyone how proud they will feel seeing the school enjoy what they built.
- Detail — Catatan penting: Mengingatkan visi memberi bahan bakar makna yang mengatasi rasa capek fisik sesaat.
  - *EN:* Reconnecting to the big vision fuels intrinsic drive past short-term fatigue.
- Detail — Kalimat penenang: Kemampuan mengobarkan semangat lewat visi adalah ciri pemimpin transformasional yang menginspirasi.
  - *EN:* Re-inspiring tired groups through vision is a defining trait of transformational leaders.

**D. Apresiasi kemajuan yang ada** · *Celebrate progress achieved so far*
- Kalimat lengkap: "Mengapresiasi kemajuan yang sudah berhasil diraih sejauh ini agar rekan tim merasa dihargai"
- Full option (EN): "Celebrate and appreciate every milestone already achieved so teammates feel seen"
- Detail — Maksudnya: Kamu melihat bahwa kelelahan sering datang saat kerja keras terasa tak dihargai—jadi kamu memberi pengakuan tulus atas kemajuan yang sudah berhasil tim raih.
  - *EN:* You recognize exhaustion worsens when effort feels invisible, so you spotlight and celebrate all the progress the team has already pulled off.
- Detail — Contoh sehari-hari: Kamu menunjuk hasil kerja sejauh ini lalu berkata jujur: "Eh lihat deh, kita sudah beres 70% lho dan bagian visual buatan kalian keren banget!"
  - *EN:* You point out how far the group has come: "Wait—look at everything we’ve already nailed! This section looks awesome!"
- Detail — Catatan penting: Afirmasi positif yang tulus (bukan pujian kosong) memulihkan harga diri dan semangat berkarya.
  - *EN:* Sincere recognition of real progress restores pride and motivation.
- Detail — Kalimat penenang: Kebiasaan mengapresiasi kontribusi orang lain menciptakan budaya tim yang sehat dan penuh penghargaan.
  - *EN:* Noticing and praising real effort builds deeply motivated, appreciative teams.

**E. Ambil alih bagian yang tersulit** · *Shoulder the toughest task*
- Kalimat lengkap: "Mengambil inisiatif mengerjakan bagian yang paling menantang agar beban rekan-rekan berkurang"
- Full option (EN): "Roll up my sleeves to tackle the toughest leftover part to lighten everyone else’s load"
- Detail — Maksudnya: Saat teman-teman mulai kehabisan tenaga, kamu memimpin lewat keteladanan nyata—langsung mengambil bagian tersulit untuk meringankan beban tim.
  - *EN:* When teammates run low on gas, you lead by example—stepping up to carry the heaviest leftover task so everyone can breathe.
- Detail — Contoh sehari-hari: Melihat semua anggota sudah mengantuk dan ada bagian penutup yang berat belum selesai, kamu sukarela menanganinya agar teman lain bisa menyelesaikan bagian ringan.
  - *EN:* Seeing everyone worn out with one tough final section left, you volunteer to take the heavy lift so others can wrap up.
- Detail — Catatan penting: Ini adalah kepemimpinan melayani (servant leadership)—tidak hanya memberi arahan, tapi ikut turun memikul beban terberat.
  - *EN:* This is servant leadership—stepping forward to shoulder the hardest piece yourself.
- Detail — Kalimat penenang: Kesediaan turun tangan meringankan beban orang lain membuatmu sangat dihormati sebagai pemimpin sejati.
  - *EN:* Leading by rolling up your sleeves earns unmatched respect from every teammate.

**F. Ubah cara kerja biar lebih seru** · *Add a fresh playful twist*
- Kalimat lengkap: "Mengubah format cara kerja dengan ide baru yang lebih seru dan tidak monoton"
- Full option (EN): "Shake up the monotonous routine with a fresh, playful twist in how we work"
- Detail — Maksudnya: Kamu sadar penyebab lelah bukan cuma beratnya tugas, melainkan kejenuhan cara kerja yang datar—jadi kamu membawa variasi baru agar suasana segar lagi.
  - *EN:* You spot that fatigue often stems from boring repetition, so you inject a fun new format or playful twist to wake up the room.
- Detail — Contoh sehari-hari: Saat diskusi terasa membosankan di ruang kelas, kamu mengusulkan pindah kerja ke taman sekolah, ganti format jadi kuis cepat, atau tukar pasangan kerja.
  - *EN:* When study group energy drags indoors, you suggest moving outside, turning prep into a mini-game, or switching up roles.
- Detail — Catatan penting: Inovasi cara kerja menyuntikkan energi baru tanpa mengurangi kualitas target akhir.
  - *EN:* Changing the routine injects fresh energy while keeping the goal intact.
- Detail — Kalimat penenang: Kreativitas menyegarkan suasana kerja yang monoton sangat berharga di tim kreatif maupun kepemimpinan muda.
  - *EN:* Refreshing stale routines keeps creative and dynamic teams thriving.

**G. Ingatkan manfaatnya bagi orang** · *Remember who it helps outside*
- Kalimat lengkap: "Mengingatkan bahwa hasil kerja kita akan sangat bermanfaat bagi orang lain yang menantikannya"
- Full option (EN): "Remind the team how much our finished work will truly help the people waiting for it"
- Detail — Maksudnya: Kamu mengisi ulang semangat tim dengan menghubungkan tugas yang melelahkan kepada wajah nyata orang-orang yang akan terbantu oleh hasil kerja kalian.
  - *EN:* You recharge the team by connecting tired daily effort to the real people outside who are counting on what you are building.
- Detail — Contoh sehari-hari: Saat panitia bakti sosial atau tim mading edukasi mulai lemas, kamu mengingatkan betapa senangnya adik-adik atau warga yang akan menerima manfaat acara itu.
  - *EN:* When volunteer prep gets exhausting, you remind the group how much the local kids or community will smile at the finished event.
- Detail — Catatan penting: Berbeda dengan membayangkan kebanggaan diri atau visi proyek, di sini penggeraknya adalah dampak kemanusiaan bagi orang lain.
  - *EN:* Here the fuel is empathy—remembering the real human beings your work will serve.
- Detail — Kalimat penenang: Kemampuan menjaga motivasi berbasis nilai kemanusiaan sangat kuat di bidang sosial, kesehatan, dan pendidikan.
  - *EN:* Anchoring tired teams in human impact shines in healthcare, education, and social leadership.

**H. Putar musik, camilan, & tawa** · *Share music, snacks, & laughs*
- Kalimat lengkap: "Memutar musik santai, membagikan camilan, dan memberi ruang jeda tawa sebelum lanjut"
- Full option (EN): "Put on relaxing music, share some snacks, and give everyone a good laugh before resuming"
- Detail — Maksudnya: Kamu memulihkan suasana kelompok lewat sentuhan keramahan sederhana yang menghangatkan hati—musik santai, camilan kecil, dan tawa sejenak untuk melepas penat.
  - *EN:* You nurture team morale through simple everyday hospitality—chilled music, shared snacks, and a good laugh before diving back in.
- Detail — Contoh sehari-hari: Saat kerja kelompok terasa tegang dan capek, kamu menyetel lagu ringan, mengeluarkan biskuit dari tas, dan melempar candaan hangat agar semua tersenyum lagi.
  - *EN:* When group prep turns stiff and drained, you put on light background music, pass around snacks, and crack a warm joke.
- Detail — Catatan penting: Perhatian kecil pada kenyamanan fisik dan tawa bersama membuat tim kembali kompak secara emosional.
  - *EN:* Small gestures of hospitality and shared laughter quickly warm a tired room.
- Detail — Kalimat penenang: Sentuhan keramahan sosial yang menghangatkan suasana adalah kekuatan alami pembangun komunitas yang solid.
  - *EN:* Warm hospitality is an underrated gift that turns classmates into close, resilient teams.

### BAB 05 — APA YANG SUKA KAMU CIPTAKAN?
*Kreativitas & Eksekusi* · Eksplorasi caramu merancang, membangun, dan memberi wujud pada sebuah gagasan.
EN: WHAT DO YOU LOVE TO CREATE?

#### Soal 21 (q21) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kalau diberi kesempatan memperbaiki atau mengembangkan satu hal di lingkungan sekitarmu (komunitas, lingkungan tempat tinggal, atau ruang publik), apa yang paling ingin kamu lakukan?
**Question (EN):** If given the opportunity to develop or improve something in your community, living environment, or public space, what would you most like to do?

**A. Ngobrol petakan keluhan warga** · *Talk with locals about hurdles*
- Kalimat lengkap: "Mengobrol dengan warga sekitar untuk memetakan kesulitan nyata yang sering mereka rasakan"
- Full option (EN): "Chat with neighbors to map out the real everyday difficulties they experience"
- Detail — Maksudnya: Sebelum merombak lingkungan sekitar, kamu ingin mendengar langsung cerita warga setempat agar perbaikan yang dibuat benar-benar menjawab kesulitan harian mereka.
  - *EN:* Before changing a neighborhood space, you want to talk with local residents first so any improvement tackles their real everyday hurdles.
- Detail — Contoh sehari-hari: Saat merencanakan kegiatan karang taruna atau OSIS lingkungan, kamu ngobrol dulu dengan warga dan penjaga sekolah menanyakan sudut mana yang paling sering merepotkan.
  - *EN:* Planning a neighborhood or school upgrade, you chat with residents and caretakers first to learn which daily spot frustrates them most.
- Detail — Catatan penting: Riset sosial partisipatif memastikan perubahan tidak hanya cantik di mata perencana, tapi berguna bagi penghuninya.
  - *EN:* Listening first ensures improvements genuinely serve the people who live there every day.
- Detail — Kalimat penenang: Mendahulukan suara warga adalah ciri perancang sosial, perencana kota, dan pekerja komunitas yang bijak.
  - *EN:* Putting local voices first marks wise urban planners, researchers, and community builders.

**B. Rapikan & percantik ruang publik** · *Repair & brighten shared space*
- Kalimat lengkap: "Memperbaiki dan mempercantik sudut ruang bersama agar lebih nyaman, bersih, dan enak dipakai"
- Full option (EN): "Repair and beautify a shared corner so it feels cleaner, safer, and inviting to use"
- Detail — Maksudnya: Kamu terpanggil memperbaiki wujud fisik ruang bersama—mengecat ulang, menata bangku, membersihkan sudut kumuh, agar orang betah berkumpul dengan nyaman.
  - *EN:* You want to physically fix up a neglected shared corner—repainting benches, clearing clutter, and redesigning the layout so people enjoy gathering.
- Detail — Contoh sehari-hari: Melihat pos ronda, taman RW, atau gazebo sekolah yang kusam, tanganmu langsung gatal ingin menata tanaman, memperbaiki bangku, dan membuatnya sedap dipandang.
  - *EN:* Spotting a worn-out school gazebo or neighborhood park bench, you itch to repair, repaint, and brighten up the space.
- Detail — Catatan penting: Fokusmu adalah transformasi tata ruang fisik yang langsung terlihat dan terasa manfaatnya.
  - *EN:* Your focus is tangible physical transformation that makes shared spaces welcoming.
- Detail — Kalimat penenang: Kepekaan menata ruang hidup nyata sangat selaras dengan arsitektur lanskap, desain interior, dan tata kota.
  - *EN:* Caring for physical shared spaces aligns naturally with architecture, urban design, and spatial crafts.

**C. Bikin kegiatan anak atau lansia** · *Host warm kid/senior activities*
- Kalimat lengkap: "Mengajak adik-adik atau lansia di sekitar berkegiatan bersama agar mereka merasa didampingi"
- Full option (EN): "Organize activities with local kids or elders so they feel connected and cared for"
- Detail — Maksudnya: Perbaikan lingkungan bagimu tidak hanya soal bangunan fisik, melainkan menghangatkan hati penghuninya—menemani anak-anak belajar atau lansia agar tidak merasa kesepian.
  - *EN:* Improving a neighborhood means caring for its people—creating warm activities for kids or seniors so nobody feels forgotten.
- Detail — Contoh sehari-hari: Kamu ingin mengadakan sore mendongeng untuk anak-anak komplek atau senam dan obrolan santai akhir pekan bersama warga lanjut usia di sekitar rumah.
  - *EN:* You picture hosting weekend reading circles for neighborhood kids or friendly tea-and-story mornings for local seniors.
- Detail — Catatan penting: Opsi ini menonjolkan pelayanan sosial antar-generasi dan kepedulian emosional pada warga rentan.
  - *EN:* This highlights intergenerational care and emotional warmth in community life.
- Detail — Kalimat penenang: Kepedulian terhadap kesejahteraan sosial warga menunjukkan panggilan kuat di bidang pekerjaan sosial, psikologi, dan pendidikan.
  - *EN:* Nurturing community well-being reflects strong instincts for social work, education, and care professions.

**D. Buat acara seni & kumpul warga** · *Organize local art gatherings*
- Kalimat lengkap: "Membuat acara kumpul warga dengan pertunjukan sederhana atau pameran karya kreasi"
- Full option (EN): "Host a lively neighborhood gathering with mini performances or a local craft showcase"
- Detail — Maksudnya: Kamu ingin menghidupkan ruang publik lewat acara seni dan ekspresi budaya sederhana yang mempertemukan warga untuk saling mengenal dan bergembira bersama.
  - *EN:* You want to bring shared spaces alive with cheerful local culture—organizing casual music nights, storytelling, or craft showcases.
- Detail — Contoh sehari-hari: Kamu membayangkan malam minggu kecil di balai warga atau lapangan sekolah berisi akustik musik remaja, baca puisi, dan pameran foto lingkungan.
  - *EN:* You envision a cozy neighborhood evening with student acoustic music, storytelling, and local photo displays.
- Detail — Catatan penting: Acara budaya menjadi jembatan sosial agar tetangga yang jarang menyapa jadi saling terhubung.
  - *EN:* Cultural gatherings turn distant neighbors into connected communities.
- Detail — Kalimat penenang: Energi menghidupkan suasana publik melalui seni sangat cocok untuk manajemen acara budaya, komunikasi publik, dan seni komunitas.
  - *EN:* Bringing communities together through creative events fits cultural curation, communications, and arts leadership.

**E. Tata jadwal bersih & pilah sampah** · *Organize waste-sorting routines*
- Kalimat lengkap: "Menata alur pemilahan sampah dan jadwal kerja bakti agar lingkungan selalu rapi"
- Full option (EN): "Organize waste-sorting flows and clean-up schedules so the neighborhood stays neat"
- Detail — Maksudnya: Kamu fokus membenahi sistem tata kelola harian lingkungan—mengatur tempat sampah terpilah, jadwal piket warga, dan alur kebersihan yang berjalan konsisten.
  - *EN:* You look at the operational backbone—setting up clear waste-sorting stations and dependable clean-up schedules so upkeep lasts.
- Detail — Contoh sehari-hari: Melihat kerja bakti sering kacau atau sampah tercampur terus, kamu tergerak membuat jadwal giliran blok yang jelas plus papan petunjuk pemilahan sampah.
  - *EN:* Seeing messy trash bins or chaotic clean-up days, you design clear sorting labels and a rotating block schedule.
- Detail — Catatan penting: Kunci pilihan ini adalah membangun sistem operasional yang tertib agar lingkungan tetap bersih dalam jangka panjang.
  - *EN:* This builds dependable operational habits so the neighborhood stays tidy long term.
- Detail — Kalimat penenang: Kemampuan merancang sistem tata kelola yang rapi sangat dibutuhkan di bidang teknik lingkungan, logistik, dan manajemen publik.
  - *EN:* Building reliable upkeep systems is vital in environmental engineering, logistics, and operations.

**F. Ajak sebaya gotong-royong rawat** · *Rally youth clean-up crew*
- Kalimat lengkap: "Mengajak teman sebaya bergotong-royong merawat lingkungan sekitar"
- Full option (EN): "Rally peers and youth around the area to team up in caring for the environment"
- Detail — Maksudnya: Kekuatan utamamu adalah menggerakkan orang sebaya—mengajak teman-teman turun tangan bergotong-royong merawat lingkungan sebagai gerakan anak muda yang seru.
  - *EN:* Your strength is mobilizing peers—turning neighborhood care into an energetic youth teamwork movement.
- Detail — Contoh sehari-hari: Kamu mengajak teman-teman sekolah atau tetangga seusia membuat tim bersih sungai atau tanam pohon bersama di hari Minggu pagi.
  - *EN:* You rally classmates and neighborhood teens for a Sunday morning tree-planting or river-cleanup crew.
- Detail — Catatan penting: Fokusnya pada mengorganisasi partisipasi dan semangat gotong-royong anak muda.
  - *EN:* The focus is mobilizing peer enthusiasm and shared action.
- Detail — Kalimat penenang: Bakat mengajak teman bergerak bersama menandakan potensi kepemimpinan komunitas yang nyata.
  - *EN:* Mobilizing peers into collective action reflects natural grassroots leadership.

**G. Pajang karya kreatif warga sekitar** · *Showcase neighbors’ local crafts*
- Kalimat lengkap: "Memajang karya kreasi warga agar bisa dinikmati dan diapresiasi bersama"
- Full option (EN): "Display local residents’ creative works so everyone can enjoy and feel proud together"
- Detail — Maksudnya: Kamu ingin mengangkat karya warga sendiri—lukisan anak, kerajinan ibu-ibu, atau foto sejarah kampung—agar terpajang rapi dan menumbuhkan kebanggaan lokal.
  - *EN:* You want to spotlight everyday residents’ creations—kids’ drawings, handmade crafts, or local history photos—to spark shared neighborhood pride.
- Detail — Contoh sehari-hari: Kamu mengusulkan dinding kosong gang atau lorong sekolah dijadikan galeri mini yang memajang karya gambar dan tulisan warga sekitar.
  - *EN:* You picture turning a blank alley wall or school corridor into a proud mini-gallery of local residents’ art.
- Detail — Catatan penting: Berbeda dengan acara pertunjukan sesaat, di sini kamu membangun pameran karya permanen atau berkala untuk apresiasi warga.
  - *EN:* More than a one-night show, this curates neighbors’ own crafts to build lasting local pride.
- Detail — Kalimat penenang: Memadukan seni publik dengan kebanggaan komunitas sangat kuat di bidang kuratorial, desain komunikasi, dan pengembangan budaya.
  - *EN:* Curating public art for community pride suits curation, creative direction, and cultural development.

**H. Olah sisa organik jadi bermanfaat** · *Turn scraps into useful compost*
- Kalimat lengkap: "Mengolah kembali sisa bahan organik dan sampah rumah tangga agar bisa bermanfaat kembali"
- Full option (EN): "Turn household organic scraps and waste into useful compost or recycled materials"
- Detail — Maksudnya: Kamu melihat potensi tersembunyi di balik sisa rumah tangga—tertarik membangun sistem kompos atau pengolahan ulang sampah agar kembali berguna bagi alam.
  - *EN:* You see hidden value in everyday scraps—wanting to launch neighborhood composting or circular recycling so waste becomes useful again.
- Detail — Contoh sehari-hari: Kamu tertarik membuat tong komposter bersama di sudut taman dari sisa sayur dapur dan daun kering untuk menyuburkan tanaman warga.
  - *EN:* You want to set up a shared compost bin from kitchen scraps and dry leaves to nourish neighborhood greenery.
- Detail — Catatan penting: Pilihan ini berorientasi pada kelestarian lingkungan dan inovasi daur ulang berkelanjutan.
  - *EN:* This focuses on circular sustainability and practical ecological stewardship.
- Detail — Kalimat penenang: Kepedulian terhadap ekonomi sirkular dan kelestarian alam sangat relevan dengan tantangan masa depan bumi.
  - *EN:* Building circular sustainability habits prepares you for green innovation and environmental science.

#### Soal 22 (q22) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kamu mendapat sebuah ruangan kosong yang luas. Apa yang pertama kali terlintas di pikiranmu?
**Question (EN):** You are handed a vast, empty room. What is the first thing you imagine?

**A. Bagi zonasi & alur gerak ruang** · *Map smart room zones & flow*
- Kalimat lengkap: ""Bagaimana membagi zonasi ruangan ini agar efisien dan setiap sudut punya fungsi jelas?""
- Full option (EN): ""How should we divide the zones so movement flows well and every corner has a clear job?""
- Detail — Maksudnya: Saat menatap ruangan kosong, otakmu langsung menggambar denah fungsi—memikirkan jalur lalu-lalang, batas area kerja, tempat simpan, dan efisiensi ruang.
  - *EN:* Looking at an empty room, your mind draws a crisp floor plan—mapping walking paths, storage zones, and clear functions for every corner.
- Detail — Contoh sehari-hari: Saat ikut menata stan bazar atau kelas baru, kamu langsung mengukur: "Meja daftar di depan pintu biar nggak macet, tempat barang di pojok kanan."
  - *EN:* Setting up a school booth or new classroom, you map it instantly: "Sign-in desk near the entrance for smooth flow, storage at the back corner."
- Detail — Catatan penting: Kamu berpikir tentang geometri tata letak dan kelancaran sirkulasi manusia di dalam ruang.
  - *EN:* You prioritize spatial geometry and smooth human traffic flow.
- Detail — Kalimat penenang: Naluri zonasi ruang yang efisien adalah kekuatan utama arsitek, perencana pameran, dan desainer tata letak.
  - *EN:* Spatial zoning instincts are the bedrock of architecture, exhibition design, and ergonomics.

**B. Pilih tema warna & suasana seni** · *Pick bold colors & visual mood*
- Kalimat lengkap: ""Tema visual, palet warna, dan atmosfer artistik apa yang akan membuatnya memukau?""
- Full option (EN): ""What visual theme, color palette, and artistic mood will make this space unforgettable?""
- Detail — Maksudnya: Yang langsung muncul di kepalamu adalah atmosfer visualnya—perpaduan warna dinding, gaya dekorasi, pencahayaan artistik, dan kesan pertama saat orang melangkah masuk.
  - *EN:* Your mind leaps straight to atmosphere and aesthetic story—wall colors, lighting accents, textures, and the emotional wow when someone steps in.
- Detail — Contoh sehari-hari: Masuk ke kamar atau aula kosong, kamu langsung membayangkan warna cat hangat, poster bingkai kayu, dan tata lampu yang bikin suasana terasa hidup.
  - *EN:* Walking into a bare room, you picture warm wall tones, framed prints, and cozy lighting that transform the mood.
- Detail — Catatan penting: Fokusmu adalah rasa keindahan (estetika) dan suasana artistik ruangan.
  - *EN:* Your priority is visual storytelling and artistic ambiance.
- Detail — Kalimat penenang: Kepekaan membangun mood visual ruang sangat kuat untuk desain interior, set panggung teater/film, dan seni rupa.
  - *EN:* Shaping visual ambiance excels in interior design, stage/film production design, and visual arts.

**C. Pastikan nyaman untuk berkumpul** · *Make people feel cozy & social*
- Kalimat lengkap: ""Siapa yang akan beraktivitas di sini dan bagaimana membuat mereka merasa nyaman dan terhubung?""
- Full option (EN): ""Who will spend time here, and how do I make them feel welcome and connected?""
- Detail — Maksudnya: Ruangan kosong bagimu adalah wadah kehidupan manusia—kamu memikirkan kenyamanan duduk, jarak antar-kursi yang akrab, dan rasa betah bagi para penggunanya.
  - *EN:* To you, an empty room is a home for human moments—picturing who uses it, comfy seating clusters, and how the layout sparks warm conversation.
- Detail — Contoh sehari-hari: Saat menata ruang sekretariat atau ruang belajar bersama, kamu memastikan ada area duduk melingkar yang hangat agar orang mudah ngobrol dan tidak canggung.
  - *EN:* Arranging a club room or study lounge, you group chairs warmly so newcomers feel invited to sit and talk.
- Detail — Catatan penting: Prioritasmu adalah kenyamanan emosional dan interaksi antarmanusia di dalam ruang tersebut.
  - *EN:* Your priority is human comfort and social connection inside the room.
- Detail — Kalimat penenang: Merancang ruang yang berpusat pada kenyamanan manusia cocok untuk desain hospitality, layanan publik, dan psikologi lingkungan.
  - *EN:* Human-centered spatial thinking thrives in hospitality, community design, and environmental psychology.

**D. Pakai perabot fleksibel serbaguna** · *Use modular flexible furniture*
- Kalimat lengkap: ""Bagaimana membuat perabotannya modular dan fleksibel untuk berbagai kebutuhan kegiatan?""
- Full option (EN): ""How can we make the furniture modular and flexible for all kinds of different activities?""
- Detail — Maksudnya: Kamu langsung memikirkan kecerdasan fungsi jangka panjang—memilih meja lipat, sekat geser, atau perabot modular agar satu ruangan bisa berubah fungsi dengan cepat.
  - *EN:* You think immediately about multi-purpose adaptability—rolling tables, foldable seating, or movable dividers so one room transforms effortlessly.
- Detail — Contoh sehari-hari: Melihat aula serbaguna, kamu membayangkan meja beroda yang pagi bisa dipakai rapat kelompok, lalu siang tinggal digeser jadi ruang latihan tari atau seminar.
  - *EN:* In an open hall, you picture stackable chairs and rolling tables that turn from morning workshop to afternoon rehearsal in minutes.
- Detail — Catatan penting: Fokusnya adalah efisiensi fungsi dan fleksibilitas sistem ruang untuk beragam skenario.
  - *EN:* This focuses on modular versatility across many different uses.
- Detail — Kalimat penenang: Merancang ruang yang adaptif dan serbaguna menandakan pemikiran desain produk dan sistem yang sangat praktis.
  - *EN:* Modular adaptability marks practical product designers and systems architects.

**E. Atur cahaya alami & aliran angin** · *Optimize daylight & airflow*
- Kalimat lengkap: ""Bagaimana pencahayaan alami, aliran sirkulasi udara, dan efisiensi energinya?""
- Full option (EN): ""How do natural daylight, fresh airflow, and energy efficiency work in this room?""
- Detail — Maksudnya: Perhatianmu langsung tertuju pada sisi teknis-ekologis bangunan—arah cahaya matahari dari jendela, jalur angin silang agar sejuk tanpa boros listrik, dan kenyamanan termal.
  - *EN:* Your eye immediately checks building physics and sustainability—where daylight enters, how fresh air circulates naturally, and how to save energy.
- Detail — Contoh sehari-hari: Saat memasuki kelas baru, kamu langsung memperhatikan posisi jendela, arah matahari siang yang silau, serta apakah ventilasi udara cukup membuat nyaman.
  - *EN:* Entering a new classroom, you quickly notice window orientation, afternoon glare, and whether cross-breezes keep it cool.
- Detail — Catatan penting: Ini memadukan kepekaan fisika bangunan dengan prinsip arsitektur hijau berkelanjutan.
  - *EN:* This blends building science with eco-friendly architectural thinking.
- Detail — Kalimat penenang: Memperhatikan pencahayaan, aliran udara, dan hemat energi adalah kekuatan arsitek hijau dan insinyur bangunan.
  - *EN:* Reading light, airflow, and energy efficiency is essential in green architecture and building engineering.

**F. Hitung anggaran isi ruang optimal** · *Plan smart quality-to-cost budget*
- Kalimat lengkap: ""Bagaimana estimasi anggaran pengadaan barang agar mendapatkan kualitas terbaik dengan biaya optimal?""
- Full option (EN): ""How can we budget the furnishing carefully to get top quality without overspending?""
- Detail — Maksudnya: Pikiranmu langsung menyusun hitungan cerdas—memperkirakan kebutuhan barang esensial, membandingkan harga bahan, dan mengatur anggaran pengadaan seoptimal mungkin.
  - *EN:* Your mind moves straight to smart resource planning—estimating essential furnishings, comparing material prices, and stretching quality per rupiah.
- Detail — Contoh sehari-hari: Jika diberi uang kas untuk mengisi ruang OSIS, kamu langsung membuat tabel kebutuhan utama dulu, mencari perbandingan harga, dan menghindari belanja barang pajangan mahal.
  - *EN:* Given a budget to outfit a club room, you list essentials first, compare suppliers, and ensure funds deliver maximum lasting value.
- Detail — Catatan penting: Mengatur anggaran sejak awal mencegah ruangan kehabisan dana sebelum benar-benar nyaman dipakai.
  - *EN:* Smart budgeting ensures a project actually finishes within real limits.
- Detail — Kalimat penenang: Kemampuan menyeimbangkan kualitas dan efisiensi biaya sangat kuat di bidang manajemen proyek, keuangan, dan pengadaan.
  - *EN:* Balancing quality with cost discipline is a superpower in finance, procurement, and operations.

**G. Sudut hening nyaman & kedap suara** · *Quiet sound-cozy focus nook*
- Kalimat lengkap: "Ruang hening dengan peredam suara yang nyaman untuk berkonsentrasi atau bercerita"
- Full option (EN): "A quiet, sound-insulated corner cozy enough for deep focus or recording stories"
- Detail — Maksudnya: Kamu membayangkan ruangan sebagai tempat tenang yang ramah suara—peredam gema yang nyaman untuk membaca mendalam, berkonsentrasi, atau merekam suara dengan jernih.
  - *EN:* You picture transforming part of the space into a calm acoustic sanctuary—cozy for deep reading, quiet focus, or crystal-clear voice recording.
- Detail — Contoh sehari-hari: Melihat ruangan luas yang bergema, kamu terbayang memasang karpet, rak buku peredam suara, dan mikrofon sudut untuk siaran radio sekolah atau belajar tenang.
  - *EN:* Hearing echo in an empty room, you imagine soft rugs, acoustic panels, and a cozy corner for podcasting or quiet study.
- Detail — Catatan penting: Fokusmu di sini adalah kenyamanan akustik, ketenangan konsentrasi, dan kualitas audio ruang.
  - *EN:* Your focus is acoustic comfort, deep focus, and audio quality.
- Detail — Kalimat penenang: Kepekaan terhadap suara dan atmosfer tenang cocok untuk bidang penyiaran audio, teknik akustik, dan desain perpustakaan.
  - *EN:* Sensitivity to acoustics and quiet focus suits audio production, acoustic engineering, and serene learning spaces.

**H. Sudut hijau penuh tanaman segar** · *Lush indoor greenery corner*
- Kalimat lengkap: "Sudut hijau dengan tanaman rindang dan aliran udara alami yang menyegarkan"
- Full option (EN): "A lush green corner filled with indoor plants and refreshing natural air"
- Detail — Maksudnya: Kamu langsung membayangkan membawa napas alam masuk ke dalam ruangan—tanaman hijau rindang, sudut taman kecil, dan kesegaran alami yang menenangkan pikiran.
  - *EN:* You instinctively picture bringing nature indoors—leafy greenery corners, living planters, and fresh natural elements that soothe the mind.
- Detail — Contoh sehari-hari: Melihat sudut ruangan yang terkena sinar matahari, kamu langsung terpikir menaruh rak tanaman hias gantung dan bangku kayu santai untuk melepas stres.
  - *EN:* Spotting a sunlit corner, you immediately picture hanging plants, potted greenery, and a peaceful wooden bench to unwind.
- Detail — Catatan penting: Ini disebut pendekatan biofilik—menyatukan ruang buatan manusia dengan unsur ekosistem hidup.
  - *EN:* This biophilic vision reconnects indoor spaces with living nature.
- Detail — Kalimat penenang: Memadukan arsitektur dengan kesegaran alam sangat kuat untuk desain biofilik, hortikultura kota, dan ruang kesehatan.
  - *EN:* Blending living greenery into architecture thrives in biophilic design, urban horticulture, and wellness spaces.

#### Soal 23 (q23) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Sebuah karya sedang kamu buat. Bagian mana dari proses pembuatan yang paling kamu nikmati?
**Question (EN):** You are crafting a piece of work. Which part of the creative process do you enjoy the most?

**A. Saat percikan ide awal muncul** · *That first big idea spark*
- Kalimat lengkap: "Saat percikan ide pertama kali muncul dan konsep imajinatif mulai terbayang"
- Full option (EN): "That thrilling spark when the first fresh concept clicks in my imagination"
- Detail — Maksudnya: Bagian paling memabukkan bagimu adalah momen kelahiran ide—saat berbagai inspirasi menyatu menjadi sebuah konsep orisinal yang bikin matamu berbinar.
  - *EN:* Your favorite moment is the creative big bang—when scattered inspirations snap together into a bold, original concept.
- Detail — Contoh sehari-hari: Saat menulis cerita atau membuat konsep video, momen paling bikin senyum sendiri adalah ketika tiba-tiba menemukan twist judul atau ide utamanya.
  - *EN:* When planning a short film or story, your peak rush is that sudden "Aha!" spark when the core concept clicks.
- Detail — Catatan penting: Kekuatanmu berada di hulu penciptaan—mencetuskan orisinalitas yang membedakan karyamu dari yang biasa.
  - *EN:* Your spark burns brightest at the origin—inventing fresh concepts from zero.
- Detail — Kalimat penenang: Kemampuan melahirkan konsep awal yang kuat adalah ciri khas konseptor kreatif dan inovator.
  - *EN:* Originating fresh concepts is the defining signature of creative directors and inventors.

**B. Saat uji coba & perbaiki celah** · *Testing & refining rough versions*
- Kalimat lengkap: "Saat menguji coba prototipe, menemukan kekurangan, dan melakukan perbaikan berulang"
- Full option (EN): "Testing the rough version, discovering flaws, and refining it round after round"
- Detail — Maksudnya: Kamu justru paling menikmati tahap "bongkar-pasang"—menguji purwarupa, melihat apa yang masih macet, lalu memperbaikinya berulang kali hingga makin canggih.
  - *EN:* You love the gritty workshop phase—running early drafts, spotting glitches, and iterating round after round until it performs cleanly.
- Detail — Contoh sehari-hari: Saat membuat presentasi interaktif, kode game kecil, atau alat prakarya, kamu betah menguji berkali-kali dan memperhalus setiap bug atau bagian yang seret.
  - *EN:* Building a small game or science contraption, you happily run ten test cycles tweaking tiny glitches until it runs smoothly.
- Detail — Catatan penting: Iterasi bukan hal yang menyebalkan bagimu; itulah cara kamu mengubah ide kasar menjadi karya tangguh.
  - *EN:* Iterating never bores you; it is how you forge rough drafts into reliable creations.
- Detail — Kalimat penenang: Menikmati proses uji coba berulang adalah sifat wajib insinyur produk, pengembang perangkat lunak, dan periset.
  - *EN:* Loving rapid test-and-refine loops is essential for engineers, developers, and designers.

**C. Saat memoles detail akhir presisi** · *Polishing crisp final details*
- Kalimat lengkap: "Saat menyempurnakan detail akhir hingga karyanya rapi, presisi, dan sempurna"
- Full option (EN): "Polishing the final details until everything looks crisp, accurate, and complete"
- Detail — Maksudnya: Kepuasan terbesarmu datang di tahap penyempurnaan akhir—merapikan pinggiran, menyamakan jarak, memeriksa ketepatan detail hingga karya terasa nyaris tanpa cela.
  - *EN:* Your deepest satisfaction arrives in the final polish—aligning edges, refining transitions, and perfecting tiny details until the craft shines.
- Detail — Contoh sehari-hari: Saat poster, laporan, atau kerajinan tanganmu hampir selesai, kamu meluangkan waktu ekstra menyetel simetri, memilih kata paling pas, dan membersihkan noda kecil.
  - *EN:* When a poster, craft, or essay is nearly done, you happily spend extra time perfecting symmetry, wording, and crisp finishing touches.
- Detail — Catatan penting: Ketelitian terhadap detail akhir mencerminkan rasa bangga terhadap kualitas karya (craftsmanship).
  - *EN:* Polishing final details reflects genuine pride in high craftsmanship.
- Detail — Kalimat penenang: Dedikasi pada presisi dan kerapian sangat berharga di bidang desain grafis, arsitektur, bedah presisi, dan editing.
  - *EN:* Precision craftsmanship elevates careers in design, architecture, publishing, and fine engineering.

**D. Saat karya dipakai & membantu** · *Seeing people find it useful*
- Kalimat lengkap: "Saat karya itu dicoba atau dilihat orang lain dan memberi manfaat bagi mereka"
- Full option (EN): "Seeing other people actually try or use my work and finding it genuinely helpful"
- Detail — Maksudnya: Lelahmu selama proses pembuatan langsung terbayar lunas begitu karya tersebut keluar dari mejamu dan nyata membantu atau berguna bagi orang lain.
  - *EN:* All your late-night effort pays off the second your work leaves the desk and genuinely helps someone in real life.
- Detail — Contoh sehari-hari: Saat teman memakai catatan rangkuman yang kamu buat atau warga memakai papan informasi buatan kelompokmu, kamu merasakan kebahagiaan paling tulus.
  - *EN:* Watching classmates actually use your study guide or neighbors rely on your bulletin board gives you the warmest rush.
- Detail — Catatan penting: Ukuran keberhasilan karyamu adalah kegunaan dan manfaat nyatanya bagi hidup orang lain.
  - *EN:* You measure creative success by real-world usefulness to others.
- Detail — Kalimat penenang: Berorientasi pada kemanfaatan pengguna adalah kompas utama desainer layanan, pendidik, dan wirausahawan sosial.
  - *EN:* Measuring success by usefulness drives great educators, service designers, and social builders.

**E. Saat bagian terpisah kerja selaras** · *Syncing parts into one system*
- Kalimat lengkap: "Saat merangkai bagian-bagian terpisah menjadi satu kesatuan sistem yang bekerja selaras"
- Full option (EN): "Assembling separate pieces together into one unified system that clicks smoothly"
- Detail — Maksudnya: Momen paling memuaskan bagimu adalah tahap integrasi—saat potongan-potongan terpisah mulai disambungkan dan tiba-tiba seluruh mesin atau bagian bergerak selaras.
  - *EN:* Your favorite moment is system integration—connecting separate modules and watching the whole creation lock together and run harmoniously.
- Detail — Contoh sehari-hari: Menyatukan klip video, musik latar, dan narasi menjadi film pendek yang pas, atau menyambung roda, motor, dan sensor robot hingga berjalan serempak.
  - *EN:* Syncing video clips, music, and narration into one seamless film, or wiring motors and sensors so a mini-bot moves smoothly.
- Detail — Catatan penting: Kamu menikmati melihat hubungan antarbagian membentuk satu kesatuan sistem yang utuh.
  - *EN:* You love seeing separate pieces harmonize into one living whole.
- Detail — Kalimat penenang: Kepuasan menyatukan komponen terpisah menjadi sistem selaras adalah ciri arsitek sistem, produser, dan integrator teknologi.
  - *EN:* Harmonizing separate components is the signature thrill of systems architects and producers.

**F. Saat tuntas melewati bagian rumit** · *Finishing strong past hurdles*
- Kalimat lengkap: "Saat berhasil bertahan melewati proses rumit dan menyelesaikannya sampai tuntas"
- Full option (EN): "Pushing past the messy, complicated middle and proudly finishing what I started"
- Detail — Maksudnya: Bagian tersulit dari karya sering kali adalah rasa bosan atau macet di tengah jalan—dan kebanggaan terbesarmu adalah berhasil bertahan menuntaskannya sampai garis akhir.
  - *EN:* Your proudest thrill is conquering the messy, tiring middle stretch and proving to yourself you can finish what you started.
- Detail — Contoh sehari-hari: Meskipun di minggu kedua pengerjaan tugas besar rasanya sempat ingin menyerah, kamu merasa lega dan bangga luar biasa saat akhirnya menekan tombol kumpul.
  - *EN:* Even when a huge project hits a frustrating middle slump, hitting "submit" on the finished piece brings deep pride.
- Detail — Catatan penting: Fokus opsi ini adalah daya tahan komitmen (follow-through) menyelesaikan proses yang rumit.
  - *EN:* This highlights sheer follow-through and perseverance across tough execution.
- Detail — Kalimat penenang: Banyak orang pintar berhenti di tengah jalan; kemampuan menuntaskan karya sampai selesai adalah pembeda keberhasilan nyata.
  - *EN:* Many bright ideas stall halfway; finishing what you start is a massive real-world differentiator.

**G. Melihat senyum haru penikmatnya** · *Watching eyes light up first*
- Kalimat lengkap: "Melihat reaksi emosional dan senyuman orang saat pertama kali menikmati hasil karyamu"
- Full option (EN): "Watching someone’s eyes light up with emotion the very first time they experience my work"
- Detail — Maksudnya: Karya baru terasa selesai bagimu saat menyentuh perasaan manusia—melihat senyum, rasa haru, atau tawa tulus di wajah orang yang pertama kali menikmatinya.
  - *EN:* A creation feels complete only when it stirs real human emotion—seeing someone smile, pause in awe, or tear up on first experience.
- Detail — Contoh sehari-hari: Memberikan kado ilustrasi buatan sendiri ke sahabat, atau melihat penonton bertepuk tangan hangat usai pementasan drama yang kamu tulis naskahnya.
  - *EN:* Handing a handmade comic gift to a friend, or watching an audience smile and applaud after a skit you helped stage.
- Detail — Catatan penting: Berbeda dengan sekadar alat yang berguna praktis, di sini kamu mengejar getaran emosi dan koneksi batin.
  - *EN:* Beyond practical utility, you cherish emotional resonance and human connection.
- Detail — Kalimat penenang: Kemampuan menggerakkan emosi melalui karya adalah jantung seni pertunjukan, perfilman, sastra, dan desain pengalaman.
  - *EN:* Stirring genuine emotion lies at the heart of storytelling, music, film, and experience design.

**H. Catat proses biar bisa ditiru** · *Document build so others learn*
- Kalimat lengkap: "Mendokumentasikan seluruh proses pembuatan agar orang lain bisa meniru dan belajar dari langkahmu"
- Full option (EN): "Documenting every step of the build so anyone else can learn from and recreate it"
- Detail — Maksudnya: Keseruan karyamu tidak berhenti saat ia selesai—kamu suka mencatat resep, tutorial, atau pola pembuatannya agar pengetahuan itu bisa dibagi terbuka untuk orang lain.
  - *EN:* Making something is twice as rewarding when you document the recipe, blueprint, or tutorial so anyone else can learn and build on it.
- Detail — Contoh sehari-hari: Setelah berhasil merakit karya atau menemukan trik belajar bagus, kamu langsung membuat panduan langkah demi langkah atau membagikannya di blog/grup teman.
  - *EN:* Right after figuring out a cool craft or software trick, you write up a clean guide so classmates can replicate it easily.
- Detail — Catatan penting: Semangat berbagi terbuka (open-source) ini melipatgandakan dampak satu karya menjadi banyak pembelajaran.
  - *EN:* This open-knowledge spirit multiplies one creation into learning for everyone.
- Detail — Kalimat penenang: Kebiasaan mendokumentasikan proses untuk berbagi sangat berharga di dunia teknologi terbuka, pengajaran, dan riset kolaboratif.
  - *EN:* Documenting workflows for shared learning is prized in open-source tech, teaching, and research.

#### Soal 24 (q24) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Sebuah benda mekanik atau elektronik di rumah mengalami kerusakan. Mana yang paling menggambarkan dirimu?
**Question (EN):** A mechanical or electronic item at home breaks down. How do you usually respond?

**A. Buka bodi lihat kerusakan fisik** · *Open casing & inspect parts*
- Kalimat lengkap: "Ingin segera membukanya untuk melihat susunan bagian dalamnya dan mencari letak kerusakan fisik"
- Full option (EN): "Want to open it up right away to examine the inner layout and spot physical damage"
- Detail — Maksudnya: Begitu ada perangkat rumah rusak, tanganmu gatal mencari obeng untuk mengintip "isi perutnya"—penasaran melihat susunan gir, kabel, atau bagian fisik yang patah.
  - *EN:* The moment a home gadget breaks, you grab a screwdriver—curious to peek inside its mechanical anatomy and spot what snapped.
- Detail — Contoh sehari-hari: Saat mainan bermotor, kipas meja, atau mouse komputer macet, kamu langsung membuka sekrup bodinya untuk melihat roda gigi atau sambungan di dalamnya.
  - *EN:* When a desk fan, toy motor, or mouse jams, you pop off the casing to see the gears, springs, or soldered joints inside.
- Detail — Catatan penting: Naluri membongkar langsung menunjukkan ketertarikan kuat pada struktur mekanikal nyata.
  - *EN:* Hands-on disassembly curiosity reflects natural mechanical intuition.
- Detail — Kalimat penenang: Banyak insinyur hebat mengawali minat mereka dari hobi membongkar barang elektronik di rumah sejak remaja.
  - *EN:* Countless great engineers discovered their spark by taking household appliances apart as teens.

**B. Tonton video tutorial servis dulu** · *Watch repair guide before opening*
- Kalimat lengkap: "Mencari video tutorial atau buku panduan perbaikan sebelum menyentuh komponennya"
- Full option (EN): "Look up repair tutorials or service guides before touching a single part"
- Detail — Maksudnya: Kamu menggabungkan keberanian memperbaiki dengan kehati-hatian—menonton video cara bongkar yang aman terlebih dahulu supaya tidak mematahkan klip plastik atau korslet.
  - *EN:* You combine curiosity with smart caution—watching teardown tutorials or repair guides first so you do not snap hidden clips.
- Detail — Contoh sehari-hari: Sebelum mencongkel casing laptop atau setrika yang rusak, kamu mencari dulu video tutorial merek dan seri yang persis sama di YouTube.
  - *EN:* Before prying open a broken controller or laptop hinge, you look up the exact model’s teardown tutorial first.
- Detail — Catatan penting: Mengikuti panduan reparasi meminimalkan kerusakan tambahan saat memperbaiki barang rumit.
  - *EN:* Checking repair guides first keeps delicate fixes safe and accurate.
- Detail — Kalimat penenang: Belajar teknik perbaikan terstruktur dari rujukan tepercaya membuatmu cepat mahir menangani alat baru.
  - *EN:* Studying repair sequences before touching tools leads to clean, confident troubleshooting.

**C. Olah komponen jadi barang baru** · *Repurpose parts into new DIY*
- Kalimat lengkap: "Memikirkan apakah suku cadangnya bisa dialihfungsikan menjadi barang kreasi yang lain"
- Full option (EN): "Imagine whether its working spare parts can be repurposed into a totally new creation"
- Detail — Maksudnya: Di matamu, barang rusak bukan sampah—dinamo kipas kecil, lensa kamera lama, atau kabelnya langsung memicu imajinasi untuk disulap menjadi karya baru.
  - *EN:* You never see broken electronics as plain junk—working motors, lenses, or housings spark ideas for brand-new DIY inventions.
- Detail — Contoh sehari-hari: Dari mobil remote rusak, kamu mengambil dinamo dan tempat baterainya untuk membuat kipas mini portabel atau lampu belajar unik.
  - *EN:* Salvaging a tiny motor and battery pack from a broken toy, you build a mini desk fan or custom nightlight.
- Detail — Catatan penting: Fokus opsi ini adalah imajinasi kreatif mengalihfungsikan bentuk dan komponen.
  - *EN:* This focuses on creative reconstruction and inventive tinkering.
- Detail — Kalimat penenang: Kreativitas merakit ulang barang menjadi fungsi baru sangat cocok untuk seniman instalasi, pembuat alat kreatif, dan desainer.
  - *EN:* Repurposing spare parts into fresh creations suits creative technologists, artists, and makers.

**D. Perbaiki bareng ahli sambil belajar** · *Learn alongside a handy expert*
- Kalimat lengkap: "Mengajak orang yang lebih ahli untuk memperbaikinya bersama agar bisa belajar dari pengalamannya"
- Full option (EN): "Team up with an experienced relative or technician so I can learn hands-on alongside them"
- Detail — Maksudnya: Kamu melihat momen kerusakan barang sebagai kesempatan belajar langsung bareng orang yang jago—ikut memegang alat sambil menyimak alasan setiap langkah mereka.
  - *EN:* You treat a broken home appliance as a live workshop session—fixing it side by side with a handy family member or technician to learn their tricks.
- Detail — Contoh sehari-hari: Saat ayah atau teknisi memperbaiki pompa air atau sepeda, kamu ikut duduk di sebelahnya memegang senter sambil bertanya cara membedakan komponen rusak dan normal.
  - *EN:* When a handy relative fixes a bike or kitchen mixer, you pull up a stool to help hold tools and learn how they diagnose faults.
- Detail — Catatan penting: Kamu belajar paling cepat lewat pendampingan langsung sambil ikut mempraktikkan bersama ahli.
  - *EN:* Apprenticeship-style side-by-side practice helps skills stick faster for you.
- Detail — Kalimat penenang: Terbuka belajar langsung dari pengalaman praktisi adalah cara tercepat menguasai keahlian teknis lapangan.
  - *EN:* Side-by-side mentorship accelerates hands-on mastery far faster than reading alone.

**E. Uji jalur listrik pakai alat tes** · *Test circuits with meter tools*
- Kalimat lengkap: "Memeriksa jalur rangkaian listrik atau komponennya dengan alat tes untuk mendeteksi anomali"
- Full option (EN): "Test the electrical circuits or components using measuring tools to locate the exact fault"
- Detail — Maksudnya: Kamu lebih suka diagnosis ilmiah yang presisi—menggunakan alat ukur seperti multimeter atau penguji tegangan untuk menemukan titik aliran yang terputus.
  - *EN:* You prefer scientific precision diagnostics—using test meters or step-by-step circuit checks to pinpoint the exact electrical break.
- Detail — Contoh sehari-hari: Daripada menebak-nebak, kamu mengecek apakah adaptor masih mengeluarkan daya, lalu menguji jalur kabel satu per satu dengan tespen atau multimeter.
  - *EN:* Rather than guessing, you test if the power adapter outputs voltage and trace each wire section systematically.
- Detail — Catatan penting: Berbeda dengan sekadar melihat fisik yang patah, di sini kamu mengandalkan pengukuran instrumen.
  - *EN:* Beyond visual inspection, this relies on accurate measurement tools.
- Detail — Kalimat penenang: Pendekatan diagnosis terukur adalah inti dari teknik elektro, mekatronika, dan instrumentasi medis.
  - *EN:* Instrument-based fault finding is core to electrical engineering, robotics, and diagnostics.

**F. Cari solusi darurat biar tetap jalan** · *Improvise a safe quick fix*
- Kalimat lengkap: "Mencari solusi alternatif darurat agar fungsi terpenting dari benda itu tetap bisa dipakai"
- Full option (EN): "Improvise a safe quick workaround so the household can still get the job done right away"
- Detail — Maksudnya: Prioritas utamamu adalah menjaga aktivitas rumah tetap lancar—mencari solusi pengganti darurat yang cerdas sebelum perbaikan permanen sempat dilakukan.
  - *EN:* Your priority is keeping daily life running smoothly—improvising a safe temporary workaround so the essential job still gets done.
- Detail — Contoh sehari-hari: Saat gagang panci lepas atau tombol power macet di pagi sibuk, kamu segera mencari cara darurat yang aman agar keluarga tetap bisa beraktivitas tanpa panik.
  - *EN:* When a kettle switch or bag strap snaps on a busy morning, you rig a safe temporary fix so everyone gets out the door.
- Detail — Catatan penting: Ketangkasan taktis memastikan kendala alat tidak melumpuhkan kegiatan penting.
  - *EN:* Tactical quick-thinking keeps a broken tool from derailing the whole day.
- Detail — Kalimat penenang: Kemampuan berpikir cepat memulihkan fungsi penting sangat berharga di situasi darurat dan manajemen lapangan.
  - *EN:* Restoring essential functions quickly is a prized asset in field operations and emergency response.

**G. Riset suku cadang & banding harga** · *Compare spare parts & pricing*
- Kalimat lengkap: "Mencari komponen pengganti secara daring dan membandingkan harga serta kualitasnya"
- Full option (EN): "Research replacement spare parts online and compare prices, durability, and specs"
- Detail — Maksudnya: Kamu menangani kerusakan secara cermat dan ekonomis—menelusuri nomor seri suku cadang yang tepat, membandingkan kualitas ulasan, dan menimbang biaya perbaikan dibanding beli baru.
  - *EN:* You handle repairs smartly and economically—looking up exact replacement part specs, checking reviews, and weighing repair cost versus buying new.
- Detail — Contoh sehari-hari: Saat tombol keyboard laptop atau bantalan headset rusak, kamu mencari kode spare part-nya di toko daring dan memilih komponen terbaik dengan harga paling masuk akal.
  - *EN:* When a headphone pad or laptop key breaks, you look up exact replacement parts online and compare durability versus price.
- Detail — Catatan penting: Fokusmu di sini adalah analisis spesifikasi komponen dan efisiensi biaya yang cerdas.
  - *EN:* Your focus is technical part verification and smart cost-benefit judgment.
- Detail — Kalimat penenang: Ketelitian membandingkan spesifikasi dan keandalan barang sangat kuat untuk bidang teknik pengadaan dan analisis produk.
  - *EN:* Evaluating component specs and value ratios excels in engineering procurement and tech analysis.

**H. Daur ulang bagian yang masih bagus** · *Upcycle durable parts at home*
- Kalimat lengkap: "Mengamati apakah ada peluang mendaur ulang bagian yang masih bagus menjadi benda bermanfaat lain"
- Full option (EN): "Check if durable parts still inside can be upcycled into something useful for the home"
- Detail — Maksudnya: Kamu memadukan kepedulian lingkungan dengan insting kerajinan—memilah bagian kokoh seperti kayu, logam, atau kaca yang masih bagus untuk didaur ulang jadi barang bernilai.
  - *EN:* You blend eco-awareness with crafty resourcefulness—rescuing sturdy wood, metal, or glass parts from broken items to upcycle at home.
- Detail — Contoh sehari-hari: Dari rak rusak atau speaker tua yang mati total, kamu memanfaatkan papan kayunya menjadi rak buku dinding atau kotak penyimpanan rapi.
  - *EN:* From an irreparable wooden shelf or speaker box, you rescue the clean boards to craft a neat wall organizer.
- Detail — Catatan penting: Berbeda dengan merakit gadget elektronik baru, fokus di sini adalah penghematan sumber daya dan kreativitas kriya berkelanjutan.
  - *EN:* Here the focus is sustainable upcycling so good materials never go to landfill.
- Detail — Kalimat penenang: Insting upcycling mendukung gaya hidup berkelanjutan dan desain ramah lingkungan masa depan.
  - *EN:* Upcycling instincts align strongly with sustainable product craft and circular design.

#### Soal 25 (q25) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Ketika kamu dan teman-teman ingin menyelesaikan sebuah masalah bersama, langkah awal mana yang paling membuatmu penasaran untuk kamu mulai?
**Question (EN):** When you and friends want to solve a shared problem together, which initial step sparks your curiosity most?

**A. Sketsa tampilan & alur pakainya** · *Sketch look & smooth user flow*
- Kalimat lengkap: "Membayangkan bentuk tampilan visual atau alur pengalaman yang mudah dirasakan orang"
- Full option (EN): "Sketching the look, layout, or smooth user journey people will experience"
- Detail — Maksudnya: Untuk memecahkan masalah bersama, tanganmu paling gatal menggambar tampilan visual dan alur penggunaannya terlebih dahulu supaya semua teman bisa langsung membayangkannya.
  - *EN:* To kick off problem-solving, you itch to sketch how the solution looks and flows step by step so the whole team can picture it clearly.
- Detail — Contoh sehari-hari: Saat kelompok berencana membuat aplikasi informasi sekolah atau poster panduan, kamu langsung menggambar tata letak menu dan tombolnya di kertas.
  - *EN:* Planning a school info page or guide tool, you quickly sketch the screen layout and buttons on paper for teammates to see.
- Detail — Catatan penting: Merancang pengalaman interaksi di awal membantu menyamakan bayangan seluruh tim.
  - *EN:* Visualizing the interface early aligns everyone’s picture of the finished tool.
- Detail — Kalimat penenang: Naluri memvisualisasikan alur pengalaman pengguna adalah kekuatan inti perancang UI/UX dan arsitek informasi.
  - *EN:* Sketching intuitive user flows is the core gift of UI/UX and interaction designers.

**B. Ngobrol pahami keluhan penggunanya** · *Listen to people facing it*
- Kalimat lengkap: "Mengobrol dengan orang-orang yang menghadapi masalah itu untuk memahami perasaan dan kebutuhan mereka"
- Full option (EN): "Talking with the people facing the problem to uncover their true feelings and pain points"
- Detail — Maksudnya: Sebelum merancang solusi apa pun, kamu ingin mengobrol dengan orang yang mengalami masalahnya langsung supaya fitur yang dibuat tidak meleset dari kebutuhan nyata.
  - *EN:* Before designing any feature, you sit down with the people experiencing the problem so your team builds what they genuinely need.
- Detail — Contoh sehari-hari: Saat ingin membenahi jadwal pinjam ruang olahraga sekolah, kamu bertanya langsung kepada pengurus ekskul dan siswa tentang kendala apa yang paling bikin ribet.
  - *EN:* Before redesigning gym booking rules, you interview sports captains and students about what actually frustrates them.
- Detail — Catatan penting: Riset empati di awal mencegah tim membuang tenaga membuat solusi yang tidak dipakai orang.
  - *EN:* Empathy interviews prevent teams from building clever solutions nobody actually wants.
- Detail — Kalimat penenang: Kemampuan menggali kebutuhan pengguna secara mendalam sangat dibutuhkan di bidang riset UX, psikologi terapan, dan layanan publik.
  - *EN:* Deep user empathy is indispensable in UX research, healthcare innovation, and social design.

**C. Bedah aturan main & sebab-akibat** · *Dissect rules & logic flow*
- Kalimat lengkap: "Membedah aturan main, alur logika, dan hubungan sebab-akibat di balik masalah tersebut"
- Full option (EN): "Dissecting the rules, logic flow, and cause-and-effect behind how the problem works"
- Detail — Maksudnya: Kamu langsung membedah "mesin logika" di balik persoalan—menelusuri aturan main, hubungan sebab-akibat, dan bagaimana data atau informasi harus mengalir rapi.
  - *EN:* You dive straight into the underlying logic engine—mapping rules, edge cases, and cause-and-effect so every step connects cleanly.
- Detail — Contoh sehari-hari: Saat memecahkan masalah keterlambatan atau sistem poin kelas, kamu menyusun bagan "Jika kondisi A terjadi maka hasilnya B, kalau tidak maka C."
  - *EN:* Fixing a messy sign-up or point system, you map out exact rules: "If condition A happens, trigger B; otherwise handle C."
- Detail — Catatan penting: Fokusmu adalah struktur logika sistem yang kokoh dan bebas celah.
  - *EN:* Your focus is building watertight logic and clean cause-and-effect architecture.
- Detail — Kalimat penenang: Berpikir struktural tentang alur logika adalah fondasi utama pemrograman, analisis bisnis, dan perancangan sistem.
  - *EN:* Dissecting logical rules is foundational in software engineering, law, and systems architecture.

**D. Bandingkan contoh solusi yang ada** · *Compare existing solutions first*
- Kalimat lengkap: "Mencari referensi dan membandingkan bagaimana situasi serupa pernah diatasi sebelumnya"
- Full option (EN): "Searching for similar existing solutions to compare what worked and what failed"
- Detail — Maksudnya: Kamu memulai dengan studi banding cerdas—melihat bagaimana sekolah lain, kota lain, atau aplikasi yang sudah ada mengatasi masalah serupa, lalu belajar dari kelebihan kekurangannya.
  - *EN:* You start with smart comparative research—studying how other schools, communities, or existing tools solved similar problems and where they stumbled.
- Detail — Contoh sehari-hari: Saat tim ingin membuat program bank sampah atau buletin digital, kamu membandingkan 3 contoh sukses dari sekolah lain sebelum merancang versi timmu.
  - *EN:* Before launching a school newsletter or recycling drive, you review three existing models to adopt their strengths and dodge their flaws.
- Detail — Catatan penting: Analisis preseden membuat timmu belajar dari sejarah tanpa mengulang kesalahan orang lain.
  - *EN:* Studying existing benchmarks helps your team leap ahead without repeating rookie mistakes.
- Detail — Kalimat penenang: Kemampuan mengevaluasi dan membandingkan model yang sudah ada sangat kuat untuk strategi produk, riset pasar, dan konsultasi.
  - *EN:* Comparative benchmarking is a core skill in product strategy, market research, and consulting.

**E. Buat percobaan mini langsung tes** · *Build a tiny working sample*
- Kalimat lengkap: "Langsung mencoba merakit contoh percobaan kecil untuk melihat apakah cara itu bisa bekerja"
- Full option (EN): "Putting together a tiny testable sample right away to check if the core idea actually works"
- Detail — Maksudnya: Kamu paling penasaran membuktikan inti idenya bekerja di dunia nyata—langsung membuat versi percobaan paling mini hari itu juga untuk melihat reaksinya.
  - *EN:* You itch to prove the core idea works in reality—whipping up the smallest working test sample right away rather than debating on paper.
- Detail — Contoh sehari-hari: Saat teman masih berdebat apakah formulir digital akan diisi siswa, kamu membuat formulir percobaan dalam 10 menit dan langsung mengujinya ke 5 orang.
  - *EN:* While teammates debate if students will scan a QR poll, you build a 10-minute mini-poll and test it on five classmates.
- Detail — Catatan penting: Eksperimen cepat menguji kelayakan ide paling awal sebelum tim menghabiskan banyak waktu.
  - *EN:* Rapid mini-prototypes test core assumptions early before big commitments.
- Detail — Kalimat penenang: Semangat menguji ide lewat purwarupa cepat sangat cocok untuk inovator teknologi, wirausaha muda, dan rekayasa eksperimental.
  - *EN:* Testing ideas through rapid mini-trials suits tech builders, founders, and experimental engineers.

**F. Kumpul tim bagi peran yang jelas** · *Align teammates & split roles*
- Kalimat lengkap: "Mengumpulkan teman untuk bertukar pikiran dan membagi siapa mengerjakan bagian mana"
- Full option (EN): "Bringing the team together to align ideas and split who tackles which piece"
- Detail — Maksudnya: Langkah paling penting di matamu adalah menyamakan frekuensi kelompok—mengumpulkan semua kepala untuk bertukar gagasan lalu membagi peran secara jelas sejak awal.
  - *EN:* For you, the crucial first step is aligning people—bringing everyone around one table to merge ideas and assign clear ownership.
- Detail — Contoh sehari-hari: Begitu ada masalah bersama di kelas, kamu langsung mengajak teman duduk bareng 10 menit menyepakati tujuan dan membagi siapa mencari bahan apa.
  - *EN:* As soon as a shared problem pops up, you gather teammates for a crisp huddle to agree on direction and split ownership.
- Detail — Catatan penting: Penyelarasan tim di awal mencegah dua orang mengerjakan hal yang sama atau ada tugas terbengkalai.
  - *EN:* Early alignment prevents duplicated effort and dropped tasks later.
- Detail — Kalimat penenang: Kemampuan mengorganisasi sinergi kelompok sejak garis start adalah kualitas pemimpin tim yang andal.
  - *EN:* Aligning teammates from minute one marks dependable team organizers and project leads.

**G. Tulis cerita keseharian pengguna** · *Write an everyday user story*
- Kalimat lengkap: "Menulis cerita atau skenario tentang bagaimana perubahan kecil bisa mempermudah kebiasaan sehari-hari"
- Full option (EN): "Writing a relatable story of how a tiny change makes someone’s everyday routine easier"
- Detail — Maksudnya: Kamu mendekati pemecahan masalah lewat narasi hidup manusia—membayangkan adegan nyata bagaimana solusi itu mengubah pagi, belajar, atau keseharian seseorang menjadi lebih ringan.
  - *EN:* You approach problem-solving through human storytelling—picturing a vivid real-life scene of how your solution eases someone’s daily routine.
- Detail — Contoh sehari-hari: Sebelum merancang program atau alat bantu belajar, kamu menulis skenario pendek: "Bayangkan siswa baru di pagi hari bingung cari kelas, lalu lewat kartu saku ini..."
  - *EN:* Before designing a campus tool, you sketch a scene: "Picture a rushed freshman hunting for a room—how does our map rescue their morning?"
- Detail — Catatan penting: Skenario cerita membuat solusi tetap membumi pada kehidupan nyata penggunanya, bukan sekadar fitur canggih.
  - *EN:* Story scenarios keep solutions grounded in real human moments rather than cold features.
- Detail — Kalimat penenang: Merancang solusi lewat skenario empati sangat kuat di bidang penulisan kreatif, desain pengalaman, dan komunikasi.
  - *EN:* Scenario storytelling shines in experience design, brand strategy, and human-centered media.

**H. Cek risiko & keamanan sejak awal** · *Spot privacy & safety risks early*
- Kalimat lengkap: "Memeriksa risiko tersembunyi dan memastikan solusi tersebut aman serta tidak merugikan siapa pun"
- Full option (EN): "Checking hidden risks early so the solution stays safe, private, and fair for everyone"
- Detail — Maksudnya: Saat semua bersemangat membuat terobosan cepat, kamulah penjaga kewaspadaan—memeriksa celah bahaya, keamanan data pribadi, atau potensi dampak buruk yang tidak sengaja muncul.
  - *EN:* While others rush ahead, you act as the wise safety check—spotting hidden risks, privacy traps, or unintended harm before anyone gets hurt.
- Detail — Contoh sehari-hari: Ketika kelompok ingin membuat daftar pengaduan daring atau mengumpulkan data teman, kamu langsung mengecek: "Siapa saja yang bisa lihat data ini supaya privasi aman?"
  - *EN:* When classmates suggest a public student feedback sheet, you immediately ask: "How do we protect names so nobody gets embarrassed or exposed?"
- Detail — Catatan penting: Mengantisipasi risiko di awal bukan sikap penakut; itu tanggung jawab etis melindungi pengguna.
  - *EN:* Spotting risks early protects people and makes solutions genuinely trustworthy.
- Detail — Kalimat penenang: Kepekaan terhadap keamanan, privasi, dan mitigasi risiko sangat dicari di era digital dan AI saat ini.
  - *EN:* Risk awareness and privacy protection are crucial strengths across modern tech, law, and AI governance.

### BAB 06 — KE MANA RASA PENASARAN MEMBAWA KAMU?
*Aspirasi Masa Depan* · Menelusuri topik-topik besar dunia yang secara alami memanggil minat dan energi terbaikmu.
EN: WHERE DOES YOUR CURIOSITY LEAD YOU?

#### Soal 26 (q26) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Jika kamu diberi waktu luang untuk mencari tahu satu hal secara mendalam dari awal sampai tuntas, pertanyaan mana yang paling ingin kamu temukan jawabannya?
**Question (EN):** If given free time to explore one topic thoroughly from start to finish, which question would you most want to answer?

**A. Cara tubuh pulih & jaga sehat** · *How bodies heal & stay strong*
- Kalimat lengkap: "Bagaimana cara tubuh dan makhluk hidup bertahan, pulih, dan merawat daya tahan tubuhnya"
- Full option (EN): "How the human body and living organisms survive, heal, and maintain resilience"
- Detail — Maksudnya: Rasa ingin tahumu terpikat pada keajaiban kehidupan biologis—bagaimana sel, organ, dan sistem kekebalan tubuh bekerja sama memulihkan diri dan menjaga kesehatan.
  - *EN:* Your deepest curiosity gravitates toward living biology—how cells, organs, and immune defenses heal injury and sustain life.
- Detail — Contoh sehari-hari: Kamu betah membaca artikel tentang bagaimana luka bisa menutup sendiri, cara kerja vaksin, atau bagaimana tidur dan nutrisi memulihkan tubuh.
  - *EN:* You happily dive deep into how wounds knit shut, how vaccines train immunity, or how sleep repairs the human body.
- Detail — Catatan penting: Ketertarikan ini membuka pintu ke bidang kesehatan, kedokteran, farmasi, gizi, dan bioteknologi.
  - *EN:* This points toward medicine, nursing, pharmacology, nutrition, and life sciences.
- Detail — Kalimat penenang: Kekaguman pada mekanisme penyembuhan makhluk hidup adalah awal panggilan ilmu kesehatan dan hayati.
  - *EN:* Fascination with healing and living systems is the heart of healthcare and biomedical curiosity.

**B. Cara struktur & mesin berdiri kokoh** · *How structures & tools hold firm*
- Kalimat lengkap: "Bagaimana benda-benda fisik, struktur bangunan, dan alat kerja bisa dirangkai hingga berfungsi kokoh"
- Full option (EN): "How physical materials, towering structures, and tools lock together to stay sturdy"
- Detail — Maksudnya: Kamu terpesona oleh hukum fisika benda nyata—bagaimana jembatan menahan ribuan ton beban, mesin bekerja presisi, dan material modern diciptakan agar kuat.
  - *EN:* You are drawn to the physics of tangible creations—how bridges hold colossal loads, engines transfer motion, and materials are engineered to endure.
- Detail — Contoh sehari-hari: Kamu betah menonton dokumenter tentang cara membangun terowongan bawah laut, desain sayap pesawat, atau cara kerja mesin jam mekanik.
  - *EN:* You get lost in documentaries about undersea tunnels, aircraft wing design, or mechanical clockwork.
- Detail — Catatan penting: Minat ini berkaitan erat dengan rekayasa teknik sipil, mesin, dirgantara, material, dan arsitektur struktur.
  - *EN:* This connects strongly to civil, mechanical, aerospace, and structural engineering.
- Detail — Kalimat penenang: Rasa penasaran terhadap kekuatan benda dan rancang bangun adalah fondasi para insinyur dunia fisik.
  - *EN:* Wondering how physical structures endure marks future builders and engineers.

**C. Cara algoritma & data atasi rumit** · *How code & data crack puzzles*
- Kalimat lengkap: "Bagaimana susunan aturan instruksi, pola angka, dan alur informasi otomatis bisa memecahkan persoalan rumit"
- Full option (EN): "How structured rules, number patterns, and automated data flows solve complex problems"
- Detail — Maksudnya: Kamu tertarik membongkar rahasia kecerdasan logika—bagaimana instruksi kode, algoritma matematika, dan jaringan data otomatis mampu memecahkan persoalan raksasa.
  - *EN:* You want to master the invisible engine of logic—how algorithms, mathematical rules, and automated information flows crack huge problems.
- Detail — Contoh sehari-hari: Kamu penasaran bagaimana aplikasi peta menghitung rute tercepat di tengah kemacetan jutaan kendaraan, atau bagaimana AI mengenali pola gambar.
  - *EN:* You wonder how navigation apps compute the fastest route through city traffic in milliseconds or how AI learns patterns.
- Detail — Catatan penting: Minat ini selaras dengan ilmu komputer, kecerdasan buatan, sains data, dan matematika komputasi.
  - *EN:* This aligns closely with computer science, data science, AI, and computational systems.
- Detail — Kalimat penenang: Kekaguman pada alur instruksi dan pola informasi otomatis adalah gerbang menuju dunia komputasi modern.
  - *EN:* Curiosity about algorithms and automated logic opens doors across modern computing.

**D. Keseimbangan alam & ekosistem bumi** · *How nature balances Earth alive*
- Kalimat lengkap: "Bagaimana keseimbangan tanah, air, tumbuhan, dan ekosistem alam saling menjaga kelangsungan bumi"
- Full option (EN): "How soil, water, plants, and natural ecosystems balance one another to keep Earth alive"
- Detail — Maksudnya: Perhatian mendalammu tertuju pada jaring kehidupan planet bumi—bagaimana hutan, lautan, iklim, dan keanekaragaman hayati saling bergantung menjaga keseimbangan.
  - *EN:* Your curiosity explores Earth’s interconnected web—how soil microbes, water cycles, forests, and climate sustain a living planet.
- Detail — Contoh sehari-hari: Kamu betah menelusuri bagaimana hutan bakau melindungi pesisir, hubungan terumbu karang dengan ikan laut, atau cara pertanian menjaga kesuburan tanah.
  - *EN:* You love learning how mangrove forests shield coastlines, how coral reefs support ocean life, or how soil restores biodiversity.
- Detail — Catatan penting: Opsi ini terhubung ke ilmu lingkungan, kehutanan, kelautan, geografi, biologi konservasi, dan agronomi.
  - *EN:* This connects to environmental science, marine biology, forestry, geology, and agronomy.
- Detail — Kalimat penenang: Keinginan memahami keseimbangan ekosistem alam adalah modal berharga menjaga masa depan bumi.
  - *EN:* Understanding planetary ecosystems is vital work for Earth’s sustainable future.

**E. Cara cerita & visual gerakkan hati** · *How stories move human hearts*
- Kalimat lengkap: "Bagaimana cerita, gambar, dan cara bertutur bisa menyentuh perasaan dan menggerakkan banyak orang"
- Full option (EN): "How stories, imagery, and language move human hearts and unite large communities"
- Detail — Maksudnya: Kamu ingin menyelami kekuatan ekspresi manusia—bagaimana sebuah novel, film, pidato, atau karya seni mampu menyentuh emosi jutaan orang melampaui batas waktu.
  - *EN:* You want to explore the power of human expression—how a story, photograph, song, or speech stirs emotions and moves whole societies.
- Detail — Contoh sehari-hari: Kamu penasaran menganalisis mengapa sebuah lagu atau adegan film bisa membuat ribuan penonton merinding, atau bagaimana kata-kata mengubah sejarah.
  - *EN:* You love unpacking why a single movie scene gives chills or how memorable speeches shift public culture.
- Detail — Catatan penting: Minat ini dekat dengan ilmu komunikasi, sastra, perfilman, desain visual, seni, dan kajian media.
  - *EN:* This connects with communications, literature, film, visual design, and cultural studies.
- Detail — Kalimat penenang: Ketertarikan pada kekuatan narasi dan seni menandakan kepekaan mendalam terhadap jiwa dan budaya manusia.
  - *EN:* Studying how stories move people reflects deep sensitivity to culture and human meaning.

**F. Cara perdagangan majukan daerah** · *How trade helps communities thrive*
- Kalimat lengkap: "Bagaimana kesepakatan, pertukaran nilai, dan pengelolaan sumber daya diatur agar kelompok berkembang maju"
- Full option (EN): "How agreements, value exchange, and resource planning help communities thrive"
- Detail — Maksudnya: Kamu penasaran pada cara dunia manusia mengatur kemakmuran—bagaimana perdagangan, insentif, kerja sama usaha, dan pengelolaan sumber daya mendorong kemajuan bersama.
  - *EN:* You are curious about how societies organize prosperity—how trade, smart incentives, enterprise, and resource stewardship lift communities forward.
- Detail — Contoh sehari-hari: Kamu tertarik memahami mengapa sebuah daerah wisata atau UMKM lokal bisa maju pesat sementara yang lain sepi, dan bagaimana aturan bisnisnya bekerja.
  - *EN:* You wonder why some local businesses and towns flourish economically while others stall, and how smart planning makes the difference.
- Detail — Catatan penting: Ketertarikan ini mengarah pada bidang ekonomi, manajemen bisnis, kewirausahaan, dan ekonomi pembangunan.
  - *EN:* This points toward economics, business management, entrepreneurship, and development.
- Detail — Kalimat penenang: Memahami pertukaran nilai dan tata kelola sumber daya adalah kunci menciptakan organisasi serta ekonomi yang sehat.
  - *EN:* Grasping value exchange and resource planning underpins thriving enterprises and public welfare.

**G. Alasan psikologis di balik pilihan** · *What drives human behavior*
- Kalimat lengkap: "Apa yang membuat seseorang mengambil keputusan tertentu dan bagaimana lingkungan membentuk pilihan mereka"
- Full option (EN): "What drives a person to make certain choices and how their environment shapes behavior"
- Detail — Maksudnya: Misteri terbesar yang ingin kamu kupas adalah pikiran dan perilaku manusia—apa yang mendorong seseorang memilih, takut, termotivasi, atau berubah di lingkungannya.
  - *EN:* The mystery you most want to unravel is the human mind—what motivates choices, sparks habits, shapes emotions, and drives behavior.
- Detail — Contoh sehari-hari: Kamu senang membaca topik psikologi populer tentang mengapa orang mudah terbawa arus teman, cara kebiasaan terbentuk, atau bagaimana ingatan bekerja.
  - *EN:* You enjoy exploring psychology questions like why peer pressure works, how habits form, or what shapes confidence.
- Detail — Catatan penting: Minat ini selaras erat dengan psikologi, ilmu perilaku, konseling, bimbingan, dan sosiologi.
  - *EN:* This aligns naturally with psychology, behavioral science, counseling, and education.
- Detail — Kalimat penenang: Rasa penasaran pada dinamika batin manusia adalah bekal berharga untuk memahami diri sendiri dan membantu sesama.
  - *EN:* Exploring human behavior equips you deeply to understand and support people.

**H. Cara hukum & musyawarah adil** · *How fair laws settle disputes*
- Kalimat lengkap: "Bagaimana aturan bersama dan musyawarah disepakati secara adil untuk menyelesaikan perselisihan warga"
- Full option (EN): "How shared laws and fair negotiations are forged to resolve conflicts peacefully"
- Detail — Maksudnya: Kamu ingin menelusuri arsitektur keadilan manusia—bagaimana hukum disusun, hak warga dilindungi, dan diplomasi antarnegara mencegah konflik menjadi kekacauan.
  - *EN:* You want to study how societies build justice—how fair laws, civic rights, and peaceful diplomacy resolve disputes before they turn chaotic.
- Detail — Contoh sehari-hari: Kamu penasaran mengikuti berita tentang bagaimana perjanjian internasional dibuat, bagaimana sidang memutuskan perkara secara adil, atau cara kerja tata negara.
  - *EN:* You find yourself intrigued by how treaties are negotiated, how courts weigh evidence fairly, or how constitutions protect rights.
- Detail — Catatan penting: Pilihan ini terhubung langsung dengan ilmu hukum, hubungan internasional, ilmu politik, dan tata kelola publik.
  - *EN:* This connects directly with law, international relations, political science, and public governance.
- Detail — Kalimat penenang: Ketertarikan pada hukum dan musyawarah adil menandakan kepedulian kuat pada keteraturan dan keadilan peradaban.
  - *EN:* Caring about fair laws and peaceful negotiation marks future advocates, diplomats, and civic leaders.

#### Soal 27 (q27) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Dari persoalan-persoalan besar berikut, mana yang paling memanggil kepedulianmu untuk dipecahkan?
**Question (EN):** Of the following global and societal challenges, which one stirs the strongest urge in you to help solve?

**A. Pulihkan sungai & ekosistem rusak** · *Restore polluted rivers & nature*
- Kalimat lengkap: "Bagaimana memulihkan sungai yang tercemar dan menghentikan kerusakan ekosistem alami"
- Full option (EN): "Restoring polluted rivers and stopping the destruction of natural ecosystems"
- Detail — Maksudnya: Hati dan tenagamu terpanggil saat melihat alam rusak—air sungai keruh oleh limbah, sampah plastik di laut, atau hutan gundul yang mengancam makhluk hidup.
  - *EN:* Your urgency sparks around ecological healing—cleaning polluted waterways, reversing habitat loss, and protecting fragile natural ecosystems.
- Detail — Contoh sehari-hari: Setiap melihat selokan penuh sampah atau sungai berubah warna, kamu langsung gelisah membayangkan nasib ikan dan sumber air bersih bagi warga.
  - *EN:* Seeing plastic-choked streams or smoggy skies instantly stirs your urge to help restore clean water and living habitats.
- Detail — Catatan penting: Fokus masalah ini adalah pemulihan krisis ekologi dan konservasi alam nyata.
  - *EN:* This problem centers on environmental restoration and conservation science.
- Detail — Kalimat penenang: Kepedulian tulus pada pemulihan bumi adalah bahan bakar utama karier teknik lingkungan, ekologi, dan konservasi.
  - *EN:* Passion for ecological recovery fuels impactful careers in environmental science and sustainability.

**B. Ciptakan energi bersih & murah** · *Build clean affordable energy*
- Kalimat lengkap: "Bagaimana menciptakan sumber energi terbarukan yang bersih, murah, dan efisien"
- Full option (EN): "Developing clean, affordable, and efficient renewable energy technologies"
- Detail — Maksudnya: Kamu tertantang memecahkan persoalan krisis energi lewat inovasi teknologi—menciptakan listrik tenaga surya, angin, atau baterai yang murah dan ramah lingkungan.
  - *EN:* You feel called to solve energy challenges through clean tech innovation—making solar, wind, and storage efficient and affordable for all.
- Detail — Contoh sehari-hari: Kamu antusias membaca kabar panel surya yang makin tipis, mobil listrik murah, atau turbin angin kecil yang bisa menerangi desa terpencil.
  - *EN:* You get excited reading about next-gen solar tiles, clean battery breakthroughs, or micro-grids powering remote towns.
- Detail — Catatan penting: Masalah ini menggabungkan kepedulian iklim dengan inovasi rekayasa fisika dan teknologi masa depan.
  - *EN:* This merges climate urgency with engineering and clean energy innovation.
- Detail — Kalimat penenang: Bidang energi terbarukan adalah salah satu sektor pertumbuhan paling pesat dan berdampak besar bagi abad ini.
  - *EN:* Renewable energy engineering is one of the most vital, fast-growing frontiers of this century.

**C. Bantu kesehatan mental anak muda** · *Heal youth loneliness & stress*
- Kalimat lengkap: "Mengapa banyak generasi muda merasa kesepian dan bagaimana memulihkan kesehatan mental mereka"
- Full option (EN): "Understanding youth loneliness and finding real ways to restore mental well-being"
- Detail — Maksudnya: Kamu sangat peka melihat luka batin yang sering tersembunyi—banyak remaja merasa kesepian, cemas, atau tertekan, dan kamu ingin membantu memulihkan kesehatan mental mereka.
  - *EN:* You feel deeply moved by invisible struggles—noticing how many young people quietly battle loneliness or burnout, and wanting to help them heal.
- Detail — Contoh sehari-hari: Kamu sering memperhatikan teman yang tampak ceria tapi sebenarnya kelelahan mental, dan ingin ada ruang dukungan psikologis yang hangat tanpa stigma.
  - *EN:* You notice quiet signs when peers feel overwhelmed and wish schools had warmer, stigma-free mental health support.
- Detail — Catatan penting: Kepedulianmu menyasar kesejahteraan batin, empati psikologis, dan dukungan kesehatan jiwa generasi muda.
  - *EN:* Your calling targets emotional well-being, empathy, and youth mental health care.
- Detail — Kalimat penenang: Kepekaan terhadap kesehatan mental adalah panggilan mulia di bidang psikologi klinis, konseling, dan psikiatri.
  - *EN:* Caring deeply about mental well-being is a noble calling in psychology, counseling, and care.

**D. Media kreatif penggugah empati** · *Media sparking public empathy*
- Kalimat lengkap: "Bagaimana membuat karya media kreatif yang mampu menggerakkan empati dan kepedulian masyarakat luas"
- Full option (EN): "Creating powerful creative media that sparks public empathy and social awareness"
- Detail — Maksudnya: Kamu percaya masalah sosial besar baru bergerak kalau hati orang tersentuh—dan kamu ingin memakai film, desain, musik, atau cerita untuk membangkitkan kepedulian luas.
  - *EN:* You believe big change begins when hearts are moved—wanting to use film, visual storytelling, music, or media to awaken broad empathy.
- Detail — Contoh sehari-hari: Kamu merasa sebuah film pendek atau kampanye visual yang menyentuh bisa mengubah cara pandang ribuan orang jauh lebih cepat daripada ribuan halaman laporan.
  - *EN:* You know one unforgettable short film or photo story can shift thousands of minds faster than a dry hundred-page report.
- Detail — Catatan penting: Kamu melihat karya seni dan media sebagai alat penyadaran sosial yang kuat.
  - *EN:* You wield creative media as a bridge for public empathy and awareness.
- Detail — Kalimat penenang: Memadukan kreativitas media dengan misi sosial sangat berpengaruh dalam jurnalisme dokumenter, periklanan sosial, dan seni.
  - *EN:* Pairing creative storytelling with social purpose thrives in documentary media, advocacy, and design.

**E. Teknologi cerdas deteksi bencana** · *Smart tech for disaster alerts*
- Kalimat lengkap: "Bagaimana memanfaatkan teknologi cerdas untuk deteksi dini bencana dan mitigasi darurat"
- Full option (EN): "Using smart data systems and technology for early disaster warning and emergency safety"
- Detail — Maksudnya: Kamu ingin mengerahkan kekuatan teknologi cerdas—sensor banjir, analisis data gempa, pemetaan evakuasi cepat—untuk menyelamatkan nyawa saat bencana mengancam.
  - *EN:* You want to harness smart sensors, real-time data analytics, and intelligent systems to warn communities early and save lives in emergencies.
- Detail — Contoh sehari-hari: Sebagai pelajar di negara rawan gempa dan banjir, kamu terinspirasi membayangkan sistem peringatan dini berbasis sensor dan aplikasi peta jalur aman.
  - *EN:* Living in a disaster-prone region, you imagine smart flood sensors and real-time evacuation apps protecting neighborhoods.
- Detail — Catatan penting: Fokusnya adalah menerapkan analitika data dan rekayasa cerdas demi keselamatan jiwa manusia.
  - *EN:* This applies smart data engineering directly to human safety and disaster resilience.
- Detail — Kalimat penenang: Menggabungkan teknologi cerdas dengan mitigasi bencana adalah bidang yang sangat dibutuhkan khususnya di Indonesia.
  - *EN:* Smart disaster mitigation technology is profoundly needed across Indonesia and the world.

**F. Tata ruang kota ramah semua** · *Design inclusive safe cities*
- Kalimat lengkap: "Bagaimana menata fasilitas publik dan ruang kota agar ramah, tertata, dan inklusif bagi semua kalangan"
- Full option (EN): "Designing public spaces and cities to be safer, cleaner, and accessible for everyone"
- Detail — Maksudnya: Setiap berjalan di kota, matamu menyoroti ketimpangan ruang fisik—trotoar rusak, kurangnya jalur kursi roda, atau minimnya taman aman bagi anak dan lansia.
  - *EN:* Walking around town, you notice physical barriers—broken sidewalks, missing wheelchair ramps, or cramped streets lacking safe parks for kids and seniors.
- Detail — Contoh sehari-hari: Kamu membayangkan menata ulang halte, trotoar ramah disabilitas, dan taman kota terang agar siapa saja bisa bergerak aman dan nyaman.
  - *EN:* You picture safer crosswalks, wheelchair-friendly stations, and welcoming public parks where every citizen moves comfortably.
- Detail — Catatan penting: Persoalan ini menekankan keadilan tata kota, aksesibilitas universal, dan desain infrastruktur publik.
  - *EN:* This highlights inclusive urban planning, universal accessibility, and civic architecture.
- Detail — Kalimat penenang: Memikirkan tata ruang yang ramah semua kalangan adalah jiwa sejati arsitek kota dan perencana wilayah.
  - *EN:* Designing inclusive cities for everyone is the heart of urban planning and civil architecture.

**G. Meratakan akses belajar ke pelosok** · *Equal learning access everywhere*
- Kalimat lengkap: "Ketimpangan kesempatan pendidikan dan akses teknologi bagi siswa di daerah terpencil"
- Full option (EN): "Closing the gap in education quality and technology access for students in remote areas"
- Detail — Maksudnya: Kamu merasa tidak adil ketika kesempatan bermimpi anak bangsa ditentukan oleh letak kota tinggalnya—kamu ingin memeratakan akses belajar berkualitas ke pelosok.
  - *EN:* It bothers you when a student’s opportunities depend on zip code—you feel called to bring quality books, mentors, and tech to remote schools.
- Detail — Contoh sehari-hari: Melihat berita anak-anak di daerah terpencil berjuang menyeberangi sungai ke sekolah atau kekurangan buku, hatimu terpanggil mencari cara membantu pendidikan merata.
  - *EN:* Reading about students in remote islands lacking books or labs sparks your drive to help equalize learning opportunities.
- Detail — Catatan penting: Kepedulianmu menyentuh keadilan sosial di bidang pendidikan dan pemerataan kesempatan generasi muda.
  - *EN:* Your focus is educational equity and widening opportunities for rural youth.
- Detail — Kalimat penenang: Semangat memeratakan akses ilmu adalah penggerak utama inovator pendidikan dan pemimpin kebijakan publik.
  - *EN:* Fighting for educational access drives impactful teachers, edtech builders, and policy leaders.

**H. Jaga teknologi tetap aman & etis** · *Keep new tech safe & ethical*
- Kalimat lengkap: "Bagaimana memastikan alat dan teknologi baru digunakan dengan bijak serta tidak merugikan orang lain"
- Full option (EN): "Ensuring powerful new technologies and AI are used ethically without harming people"
- Detail — Maksudnya: Di tengah pesatnya AI dan otomatisasi, kamu mengingatkan pertanyaan penting: apakah teknologi baru itu menjaga privasi, keadilan, dan martabat manusia?
  - *EN:* Amid booming AI and automation, you guard the human boundary—ensuring powerful new tools protect privacy, fairness, and human dignity.
- Detail — Contoh sehari-hari: Saat orang kagum oleh kecanggihan AI atau media sosial, kamu kritis memikirkan bahaya penyebaran berita bohong, pelanggaran data pribadi, atau bias algoritma.
  - *EN:* While others celebrate shiny AI tools, you think ahead about deepfakes, data privacy leaks, and unfair algorithmic bias.
- Detail — Catatan penting: Persoalan ini memadukan pemahaman teknologi masa depan dengan etika kemanusiaan dan regulasi hukum.
  - *EN:* This bridges cutting-edge technology with ethics, law, and human protection.
- Detail — Kalimat penenang: Penjaga etika teknologi dan AI governance adalah profesi masa depan yang semakin krusial secara global.
  - *EN:* AI ethics and responsible technology governance are among the most critical emerging fields globally.

#### Soal 28 (q28) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Di antara misteri dan cara kerja hal-hal berikut, mana yang paling membuat kamu penasaran?
**Question (EN):** Among the following mysteries and mechanisms, which one do you find most fascinating to dissect?

**A. Cara sel menyembuhkan penyakit** · *How cells heal body illness*
- Kalimat lengkap: "Mengapa tubuh manusia bisa sakit dan bagaimana mekanisme sel menyembuhkannya"
- Full option (EN): "Why the human body falls ill and how microscopic cells coordinate to heal it"
- Detail — Maksudnya: Misteri yang paling memikatmu ada di dalam tubuh manusia sendiri—pertarungan mikroskopis antara virus/bakteri dengan jutaan sel imun yang bekerja tanpa kita sadari.
  - *EN:* The mystery that grips you most unfolds inside our own bodies—how tiny cells detect invaders and orchestrate complex biological healing.
- Detail — Contoh sehari-hari: Kamu penasaran bagaimana demam bisa membantu melawan infeksi, mengapa sel kanker bisa muncul, atau bagaimana otak mengirim sinyal rasa sakit.
  - *EN:* You wonder how fever helps fight germs, how vaccines train memory cells, or how neurons spark thoughts in milliseconds.
- Detail — Catatan penting: Ketertarikan ini mengarah pada biologi sel, kedokteran, imunologi, dan ilmu kesehatan.
  - *EN:* This curiosity connects directly to medicine, cellular biology, and biomedical research.
- Detail — Kalimat penenang: Rasa takjub terhadap cara kerja tubuh manusia adalah benih paling alami seorang peneliti medis dan tenaga kesehatan.
  - *EN:* Wonder at human biology is the natural spark of medical scientists and clinicians.

**B. Cara struktur bergerak tahan beban** · *How moving structures bear loads*
- Kalimat lengkap: "Bagaimana rancangan fisik yang rumit dan struktur bergerak bisa menahan beban serta bekerja selaras"
- Full option (EN): "How intricate physical designs and moving parts bear heavy loads smoothly in sync"
- Detail — Maksudnya: Kamu kagum saat membayangkan bagian-bagian logam, roda gigi, pegas, atau struktur rangka raksasa bisa menahan beban ekstrem sambil bergerak harmonis tanpa patah.
  - *EN:* You marvel at physical mechanics—how gears, suspensions, bridges, or robotic joints absorb colossal forces while moving in smooth precision.
- Detail — Contoh sehari-hari: Kamu betah mengamati sistem suspensi kendaraan saat melewati jalan berlubang, engsel lengan robot, atau menara pencakar langit yang lentur menahan gempa.
  - *EN:* You love watching shock absorbers smooth out bumpy roads, robotic arms pivot cleanly, or skyscrapers sway safely in wind.
- Detail — Catatan penting: Misteri ini fokus pada kekuatan material dan harmoni gerak rekayasa mekanikal.
  - *EN:* This mystery centers on mechanical motion, structural forces, and physical engineering.
- Detail — Kalimat penenang: Kekaguman pada keajaiban rekayasa fisik sangat selaras dengan teknik mesin, teknik sipil, robotika, dan mekatronika.
  - *EN:* Admiring synchronized physical mechanics aligns naturally with mechanical, civil, and robotics engineering.

**C. Cara data & AI kenali kebiasaan** · *How data learns human habits*
- Kalimat lengkap: "Bagaimana pola logika dan alur data bisa mengenali kebiasaan dan memberi petunjuk tanpa diarahkan satu per satu"
- Full option (EN): "How logic and data streams learn human habits and generate smart hints automatically"
- Detail — Maksudnya: Kamu penasaran melihat bagaimana deretan angka dan kode komputer bisa "belajar" mengenali pola kebiasaan tanpa diprogram satu per satu secara manual.
  - *EN:* You are intrigued by machine intelligence—how mathematical models and data flows spot habits and predict smart answers without manual rules.
- Detail — Contoh sehari-hari: Kamu heran sekaligus kagum bagaimana aplikasi musik tahu lagu yang cocok dengan suasana hatimu atau kamera HP langsung mengenali tulisan tangan.
  - *EN:* You wonder how music apps predict songs you will love or how phone cameras instantly read handwriting.
- Detail — Catatan penting: Fokus rasa penasaran ini adalah kecerdasan komputasional, pembelajaran mesin (machine learning), dan sains data.
  - *EN:* This explores machine learning, computational intelligence, and pattern recognition.
- Detail — Kalimat penenang: Penasaran cara mesin mengenali pola adalah gerbang langsung menuju rekayasa AI dan ilmu komputer.
  - *EN:* Wondering how systems learn patterns leads directly into AI and computer science.

**D. Mengapa budaya komunitas bergeser** · *Why community customs evolve*
- Kalimat lengkap: "Mengapa kebiasaan bersama dalam sebuah komunitas bisa bergeser dan berubah seiring waktu"
- Full option (EN): "Why shared community habits and social norms gradually shift across generations"
- Detail — Maksudnya: Bagimu, perilaku kolektif manusia jauh lebih misterius dari mesin—mengapa tren bahasa, norma sopan santun, atau tradisi suatu masyarakat bisa berubah dari generasi ke generasi.
  - *EN:* Collective human culture intrigues you more than machines—how slang, customs, and unspoken social rules evolve dramatically over decades.
- Detail — Contoh sehari-hari: Kamu penasaran mengamati mengapa cara bergaul generasi orang tua berbeda jauh dengan generasi sekarang, atau bagaimana tradisi daerah bertahan di era modern.
  - *EN:* You enjoy noticing why youth culture shifts every decade or how ancient local traditions adapt inside modern cities.
- Detail — Catatan penting: Misteri ini menyentuh antropologi, sosiologi, kajian budaya, dan sejarah sosial.
  - *EN:* This explores sociology, cultural anthropology, and collective human change.
- Detail — Kalimat penenang: Kepekaan membaca pergeseran budaya masyarakat sangat berharga dalam riset sosial, pemasaran budaya, dan kebijakan publik.
  - *EN:* Reading shifting social norms excels in cultural research, sociology, and strategic communications.

**E. Cara arus berita bentuk keyakinan** · *How daily news shapes belief*
- Kalimat lengkap: "Bagaimana informasi yang tersebar setiap hari bisa membentuk apa yang dipercaya dan dirasakan orang banyak"
- Full option (EN): "How daily information flows shape what millions of people believe and feel"
- Detail — Maksudnya: Kamu terpesona oleh kekuatan narasi dan media—bagaimana sebuah berita, potongan video, atau pilihan kata tertentu bisa membentuk opini publik dalam hitungan jam.
  - *EN:* You are fascinated by information currents—how headlines, viral clips, and framing shape what millions believe, fear, or rally behind overnight.
- Detail — Contoh sehari-hari: Kamu penasaran membedah mengapa dua media memberitakan satu kejadian yang sama dengan sudut pandang sangat berbeda dan memengaruhi emosi pembacanya.
  - *EN:* You notice how two news outlets cover the exact same event with totally different framing and steer public mood.
- Detail — Catatan penting: Misteri ini berkaitan dengan psikologi media, wacana publik, jurnalisme, dan literasi informasi.
  - *EN:* This unpacks media framing, public opinion, and narrative power.
- Detail — Kalimat penenang: Memahami bagaimana arus informasi membentuk keyakinan massa adalah keahlian kritis dunia komunikasi dan media modern.
  - *EN:* Understanding narrative influence is vital across modern media, journalism, and public communications.

**F. Cara perdagangan hidupkan kota** · *How trade revives local towns*
- Kalimat lengkap: "Bagaimana perputaran pertukaran barang, kebutuhan orang, dan peluang baru bisa menghidupkan sebuah daerah"
- Full option (EN): "How flows of trade, local needs, and new ventures bring a sleepy town to life"
- Detail — Maksudnya: Kamu penasaran membongkar mekanisme kehidupan ekonomi daerah—bagaimana satu pasar, jalur transportasi, atau inovasi usaha lokal menghidupkan perekonomian banyak warga.
  - *EN:* You wonder about the hidden engine of regional prosperity—how trade links, local demand, and fresh businesses spark growth across a whole town.
- Detail — Contoh sehari-hari: Kamu tertarik mengamati mengapa membuka jalan baru atau festival kuliner lokal tiba-tiba membuat warung, penginapan, dan petani sekitar ikut berkembang.
  - *EN:* You enjoy tracing how a new harbor, rail stop, or local market suddenly lifts farmers, shops, and families nearby.
- Detail — Catatan penting: Fokusnya pada mekanisme pertukaran nilai, rantai pasok, dan pertumbuhan ekonomi nyata.
  - *EN:* This examines real-world trade flows, local enterprise, and economic vitality.
- Detail — Kalimat penenang: Penasaran melihat bagaimana ekonomi menghidupkan masyarakat adalah bekal kuat untuk ilmu ekonomi dan pembangunan.
  - *EN:* Tracing how trade revitalizes communities prepares you well for economics and business.

**G. Hikmah sejarah peradaban bertahan** · *How past civilizations endured*
- Kalimat lengkap: "Bagaimana kisah perjalanan kelompok manusia di masa lalu bisa bertahan dan meninggalkan jejak nilai hingga hari ini"
- Full option (EN): "How past civilizations endured crises and left behind timeless values we still live by today"
- Detail — Maksudnya: Kamu terpikat oleh jejak panjang peradaban—penasaran menggali hikmah dari masa lalu agar manusia hari ini memahami jati dirinya dan tidak mengulangi kesalahan sejarah.
  - *EN:* You are drawn to the long arc of history—uncovering how past societies survived crises and passed down values that still guide us today.
- Detail — Contoh sehari-hari: Saat mendengar kisah kerajaan kuno, jalur rempah Nusantara, atau krisis masa silam, kamu mencari pelajaran bijak apa yang masih relevan dengan zaman sekarang.
  - *EN:* Reading about the spice routes or ancient crises, you love discovering human lessons that still mirror today’s world.
- Detail — Catatan penting: Ini bukan sekadar menghafal tahun perang, melainkan menyingkap kebijaksanaan sejarah dan filsafat manusia.
  - *EN:* Beyond memorizing dates, this uncovers timeless civilizational wisdom.
- Detail — Kalimat penenang: Kedalaman perspektif sejarah melahirkan pemikir, penulis, dan pemimpin yang belajar jauh ke belakang untuk melangkah ke depan.
  - *EN:* Historical perspective equips wise thinkers, writers, and leaders to see further ahead.

**H. Psikologi kepercayaan gerakkan pasar** · *How trust moves money markets*
- Kalimat lengkap: "Bagaimana harapan, rasa percaya, dan perkiraan risiko orang-orang bisa memengaruhi naik turunnya nilai suatu hal"
- Full option (EN): "How collective trust, hope, and fear of risk make markets and currency values swing"
- Detail — Maksudnya: Kamu penasaran menyingkap misteri psikologi di balik uang—mengapa selembar kertas atau angka di layar punya nilai, dan bagaimana kepercayaan manusia mengguncang pasar global.
  - *EN:* You want to crack the psychology of money—how collective confidence, panic, and risk expectations move trillions across financial markets.
- Detail — Contoh sehari-hari: Kamu penasaran mengapa harga saham, emas, atau nilai tukar rupiah bisa naik turun hanya karena satu pengumuman berita atau rumor kepercayaan.
  - *EN:* You wonder why stock prices, gold, or exchange rates jump in seconds just from shifting investor confidence.
- Detail — Catatan penting: Misteri ini memadukan matematika keuangan, ekonomi makro, dan psikologi keputusan massa.
  - *EN:* This blends financial logic, macroeconomics, and crowd psychology.
- Detail — Kalimat penenang: Ketertarikan pada dinamika moneter dan psikologi risiko adalah modal utama analis keuangan dan ekonom modern.
  - *EN:* Curiosity about market risk and monetary behavior points toward finance and macroeconomics.

#### Soal 29 (q29) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Ketika membayangkan kesibukan sehari-hari yang paling memuaskan bagi dirimu, kamu merasa paling bermakna saat menghabiskan waktu untuk...
**Question (EN):** When envisioning your most fulfilling day-to-day engagement, you feel most purposeful spending time...

**A. Menguji dugaan lewat eksperimen** · *Run careful discovery experiments*
- Kalimat lengkap: "Menguji dugaan dan mencari jawaban atas hal-hal yang belum terbukti melalui percobaan teliti"
- Full option (EN): "Testing hypotheses and hunting answers to unknowns through careful experiments"
- Detail — Maksudnya: Kesibukan idealmu diisi petualangan pencarian ilmu—merumuskan dugaan, menjalankan percobaan terkontrol dengan tekun, dan menemukan bukti baru yang memperluas pengetahuan.
  - *EN:* Your ideal daily rhythm centers on scientific discovery—forming hypotheses, running careful trials, and uncovering verified new answers.
- Detail — Contoh sehari-hari: Kamu membayangkan dirimu betah mengenakan jas lab atau bekerja di pusat riset—mengamati sampel, mencatat hasil, dan memecahkan teka-teki alam.
  - *EN:* You picture yourself thriving in a research lab or field station—testing samples, logging results, and cracking unanswered questions.
- Detail — Catatan penting: Dedikasi pada riset berarti mencintai proses mencari kebenaran secara sabar dan teliti.
  - *EN:* Research dedication means loving patient, rigorous truth-seeking.
- Detail — Kalimat penenang: Kesenangan bereksperimen secara tekun adalah panggilan utama ilmuwan murni dan peneliti R&D.
  - *EN:* Finding fulfillment in methodical experiments marks future scientists and R&D pioneers.

**B. Merangkai karya fisik yang nyata** · *Design & build tangible objects*
- Kalimat lengkap: "Merancang, membentuk, atau merangkai karya nyata yang wujud fisiknya bisa dilihat dan diraba langsung"
- Full option (EN): "Designing, shaping, or assembling real physical creations you can see and touch"
- Detail — Maksudnya: Hari kerja paling memuaskan bagimu adalah ketika di akhir hari ada wujud benda fisik nyata yang berhasil kamu bentuk, bangun, atau rakit dengan tangan dan rancanganmu.
  - *EN:* Your most satisfying workday ends with something tangible in front of you—a physical structure, device, or craft shaped by your own design.
- Detail — Contoh sehari-hari: Kamu membayangkan kesibukan merancang maket bangunan, merakit komponen perangkat keras, membuat produk fungsional, atau memahat karya di studio bengkel.
  - *EN:* You picture spending your days drafting real structures, assembling hardware prototypes, or crafting durable products in a studio.
- Detail — Catatan penting: Kepuasan terbesar datang dari melihat hasil karya berwujud fisik hadir di dunia nyata.
  - *EN:* Your fulfillment comes from bringing concrete, touchable objects into the world.
- Detail — Kalimat penenang: Dorongan membangun artefak nyata sangat kuat untuk arsitek, desainer produk industri, dan insinyur konstruksi.
  - *EN:* Loving tangible building fuels architects, industrial designers, and hands-on engineers.

**C. Dengar kisah & dampingi sesama** · *Listen & nurture people’s growth*
- Kalimat lengkap: "Mendengarkan kisah sesama, memahami kesulitan mereka, dan mendampingi orang lain agar berkembang"
- Full option (EN): "Listening closely to people’s journeys, understanding hurdles, and helping them grow"
- Detail — Maksudnya: Kesibukan paling bermakna bagimu adalah hadir seutuhnya bagi sesama manusia—mendengar keluh kesah, mendampingi proses pemulihan, dan melihat orang lain bertumbuh kuat.
  - *EN:* Your deepest daily purpose is human presence—listening empathetically to people’s struggles and walking beside them as they heal or grow.
- Detail — Contoh sehari-hari: Kamu merasa hari penuh arti saat bekerja sebagai pendamping, konselor, guru pembimbing, dokter keluarga, atau pendidik yang menyentuh hidup orang satu per satu.
  - *EN:* You picture days filled with meaningful one-on-one care—teaching, counseling, healthcare, or mentoring people through life hurdles.
- Detail — Catatan penting: Fokus utamanya adalah pelayanan dan pendampingan manusia secara hangat dan langsung.
  - *EN:* The core here is direct, compassionate service to human growth.
- Detail — Kalimat penenang: Panggilan mendampingi manusia sangat kuat di profesi kedokteran, psikologi, keperawatan, pendidikan, dan pekerjaan sosial.
  - *EN:* Walking beside people as they grow shines in medicine, therapy, teaching, and social work.

**D. Berkarya lewat visual, tulis, nada** · *Express ideas via art & stories*
- Kalimat lengkap: "Mencurahkan gagasan lewat visual, tulisan, nada, atau cerita yang membangkitkan imajinasi orang"
- Full option (EN): "Pouring ideas into visuals, words, sound, or stories that awaken imagination"
- Detail — Maksudnya: Kamu merasa paling hidup saat rutinitasmu berkutat dengan penciptaan ekspresi—merangkai warna, melodi, kalimat, atau cerita visual yang memperkaya batin orang banyak.
  - *EN:* You feel most alive when daily life revolves around creative expression—weaving images, words, music, or stories that stir imagination.
- Detail — Contoh sehari-hari: Kamu membayangkan studio kerja penuh sketsa, alat musik, kamera, atau naskah cerita tempatmu melahirkan karya komunikasi dan budaya setiap hari.
  - *EN:* You picture a bright studio filled with sketches, scripts, music gear, or cameras where every day births fresh stories.
- Detail — Catatan penting: Ekspresi kreatif menjadi bahasa utamamu untuk berdialog dengan dunia.
  - *EN:* Creative craft is your native voice for connecting with the world.
- Detail — Kalimat penenang: Menghabiskan waktu menciptakan karya imajinatif sangat cocok untuk seniman, penulis, desainer, pembuat film, dan musisi.
  - *EN:* Turning daily life into imaginative craft fits artists, writers, designers, filmmakers, and musicians.

**E. Temukan pola di balik data angka** · *Spot patterns inside data logs*
- Kalimat lengkap: "Menemukan pola di balik kumpulan angka atau catatan informasi untuk membantu mengambil langkah yang tepat"
- Full option (EN): "Spotting patterns inside data and records to guide smart, clear decisions"
- Detail — Maksudnya: Kesibukan impianmu adalah mengurai kerumitan angka dan catatan informasi—menemukan sinyal tersembunyi di balik tumpukan data untuk membantu keputusan besar yang tepat.
  - *EN:* Your ideal workday turns messy numbers and raw records into crystal-clear insights that guide big, wise decisions.
- Detail — Contoh sehari-hari: Kamu membayangkan dirimu asyik menganalisis grafik tren, model perkiraan, atau pola statistik agar organisasi tidak salah melangkah.
  - *EN:* You enjoy diving into trend charts, forecasting models, and statistical clues so teams make sharp, evidence-backed calls.
- Detail — Catatan penting: Fokusnya adalah menggunakan nalar data sebagai kompas navigasi keputusan.
  - *EN:* This uses analytical clarity as a compass for smart decisions.
- Detail — Kalimat penenang: Kenyamanan mengolah data menjadi wawasan keputusan sangat dibutuhkan di seluruh industri modern.
  - *EN:* Turning complex data into clear decisions is prized across tech, finance, policy, and research.

**F. Atur rencana & jaga target tim** · *Organize plans & team goals*
- Kalimat lengkap: "Mengatur pembagian langkah, menyusun rencana kerja, dan menjaga agar sebuah tujuan bersama tercapai rapi"
- Full option (EN): "Structuring steps, coordinating plans, and guiding shared goals smoothly to completion"
- Detail — Maksudnya: Kamu paling puas saat menjadi pengatur orkestra kerja—menyusun rencana rapi, menyelaraskan jadwal banyak orang, dan memastikan tujuan bersama tercapai mulus.
  - *EN:* You thrive orchestrating the big picture—mapping structured plans, aligning teams smoothly, and guiding shared goals cleanly across the finish line.
- Detail — Contoh sehari-hari: Kamu membayangkan dirimu mengelola proyek berskala besar, memimpin rapat koordinasi yang ringkas, dan memastikan setiap divisi bergerak serempak.
  - *EN:* You picture leading project huddles, clearing blockers for teammates, and keeping complex schedules gliding on time.
- Detail — Catatan penting: Kepemimpinan manajerial ini menggabungkan keteraturan sistem dengan kemampuan mengarahkan orang.
  - *EN:* This managerial rhythm blends structured planning with steady team leadership.
- Detail — Kalimat penenang: Bakat mengorkestrasi rencana dan tim menjadikanmu aset pemimpin operasional dan manajer proyek unggulan.
  - *EN:* Orchestrating plans and people cleanly defines top project leads and operations executives.

**G. Kerja mandiri sambil menjelajah** · *Work flexibly & explore freely*
- Kalimat lengkap: "Bekerja secara mandiri dengan ritme leluasa, menjelajah tempat baru sambil tetap menyelesaikan tanggung jawab"
- Full option (EN): "Working autonomously on a flexible rhythm, exploring new places while delivering results"
- Detail — Maksudnya: Nilai terpenting dalam kesibukanmu adalah kemandirian dan ruang bergerak—bisa mengatur jam fokus sendiri serta menjelajah tempat atau suasana baru tanpa terkekang meja kaku.
  - *EN:* You prize high autonomy and freedom of movement—setting your own focus rhythm and exploring fresh places while still delivering strong work.
- Detail — Contoh sehari-hari: Kamu membayangkan bekerja secara mandiri sebagai peneliti lapangan, kreator digital, konsultan lepas, atau jurnalis perjalanan yang berpindah-pindah tempat.
  - *EN:* You picture thriving as a field researcher, independent creative, remote developer, or travel journalist crafting your own pace.
- Detail — Catatan penting: Fleksibilitas tidak berarti malas tanggung jawab; kamu tetap menuntaskan target dengan gaya kerja mandiri.
  - *EN:* Autonomy still delivers high accountability—just without rigid desk routines.
- Detail — Kalimat penenang: Kemandirian mengelola ritme diri sendiri sangat sesuai dengan pola kerja fleksibel dan proyek independen masa kini.
  - *EN:* Self-directed discipline thrives in independent consulting, field work, and remote modern careers.

**H. Bela hak kelompok yang membutuhkan** · *Stand up for fair opportunities*
- Kalimat lengkap: "Mengabdikan tenaga untuk mendampingi kelompok yang membutuhkan perhatian agar mendapatkan hak dan kesempatan yang layak"
- Full option (EN): "Devoting energy to stand up for underserved communities so they gain fair opportunities"
- Detail — Maksudnya: Makna hidup terbesarmu muncul saat tenagamu berpihak kepada yang sering terpinggirkan—memperjuangkan hak, akses pendidikan, kesehatan, atau keadilan bagi masyarakat lemah.
  - *EN:* Your daily work feels deeply meaningful when devoted to a clear moral mission—advocating for underserved groups so they receive fair dignity and opportunity.
- Detail — Contoh sehari-hari: Kamu membayangkan terlibat di lembaga bantuan hukum, yayasan pemberdayaan desa, relawan kemanusiaan, atau advokasi akses disabilitas.
  - *EN:* You picture working with legal aid clinics, grassroots empowerment teams, humanitarian missions, or disability advocacy.
- Detail — Catatan penting: Penggerak utamanya adalah kompas moral, keberpihakan kemanusiaan, dan keadilan sosial.
  - *EN:* The core fuel here is moral conviction and compassionate social advocacy.
- Detail — Kalimat penenang: Panggilan membela hak dan martabat sesama melahirkan pembawa perubahan sosial yang tangguh dan berhati besar.
  - *EN:* Standing up for underserved communities marks courageous changemakers and public advocates.

#### Soal 30 (q30) · Bank adaptif — urutan menyesuaikan
**Pertanyaan:** Kalau tidak ada yang menilai atau membatasi kamu, mana yang paling ingin kamu coba lakukan?
**Question (EN):** If no one was judging you and there were no expectations, what kind of path or contribution would you most want to explore?

**A. Cari rahasia alam semesta raya** · *Uncover nature’s hidden laws*
- Kalimat lengkap: "Mencari rahasia tentang bagaimana alam sekitar bekerja dari hal paling kecil sampai yang terluas"
- Full option (EN): "Investigate the hidden laws of nature from tiny microscopic worlds to the vast cosmos"
- Detail — Maksudnya: Jika semua batas biaya dan penilaian dihapus, hasrat murnimu adalah menyelidiki rahasia semesta—dari partikel mikroskopis dan sel hidup hingga bintang di galaksi jauh.
  - *EN:* With zero limits or grades holding you back, pure curiosity pulls you to uncover nature’s hidden laws—from subatomic atoms to distant galaxies.
- Detail — Contoh sehari-hari: Kamu membayangkan bebas menjelajah observatorium bintang, menyelami palung laut dalam, atau meneliti misteri fisika dan biologi yang belum terpecahkan.
  - *EN:* You daydream about gazing through deep-space telescopes, exploring ocean trenches, or unlocking unsolved mysteries of physics and life.
- Detail — Catatan penting: Opsi ini mencerminkan kehausan murni pada penemuan ilmu pengetahuan tanpa pamrih nilai.
  - *EN:* This reflects pure, joyful thirst for scientific discovery.
- Detail — Kalimat penenang: Rasa takjub tulus terhadap cara kerja alam adalah api abadi yang menyalakan para penemu besar sepanjang sejarah.
  - *EN:* Pure wonder at how the universe works has sparked history’s greatest discoveries.

**B. Cipta karya murni dari nol** · *Create original works from zero*
- Kalimat lengkap: "Menciptakan karya orisinal dari nol yang sepenuhnya lahir dari ide saya sendiri"
- Full option (EN): "Create an original work from scratch born purely out of my own imagination"
- Detail — Maksudnya: Tanpa takut dicibir atau disalahkan, impianmu adalah melahirkan sesuatu yang 100% asli dari kepalamu sendiri—dunia cerita, desain, musik, atau konsep baru tanpa meniru siapa pun.
  - *EN:* Free from judgment or rules, you long to bring something completely original into existence—born entirely from your own imagination.
- Detail — Contoh sehari-hari: Kamu ingin punya ruang bebas menciptakan karya seni, novel fantasi, gim indie, atau koleksi desain unik yang sepenuhnya mencerminkan suaramu.
  - *EN:* You dream of crafting an indie game, fantasy novel, original album, or signature design collection that sounds purely like you.
- Detail — Catatan penting: Kunci pilihan ini adalah kebebasan berkreasi orisinal tanpa terikat aturan baku.
  - *EN:* This captures pure, unboxed creative originality.
- Detail — Kalimat penenang: Keinginan kuat mencipta karya orisinal menandakan jiwa kreator sejati yang kaya imajinasi.
  - *EN:* Longing to invent original worlds from scratch is the signature of a true creator.

**C. Taklukkan masalah dianggap mustahil** · *Crack "impossible" complex puzzles*
- Kalimat lengkap: "Memecahkan tantangan rumit yang banyak orang anggap mustahil untuk diselesaikan"
- Full option (EN): "Tackle an ultra-complex puzzle that most people assume is impossible to crack"
- Detail — Maksudnya: Semakin banyak orang bilang "itu mustahil", justru semakin berbinar matamu—kamu menikmati tantangan intelektual terberat untuk menaklukkan teka-teki rumit yang belum terpecahkan.
  - *EN:* The phrase "that’s impossible" acts like a magnet for you—you relish wrestling with stubborn, ultra-complex problems nobody else has cracked.
- Detail — Contoh sehari-hari: Kamu terpesona membayangkan diri mencoba memecahkan teka-teki matematika terbuka, merancang obat penyakit langka, atau menyelesaikan masalah teknik tersulit.
  - *EN:* You thrill at the thought of tackling unsolved math conjectures, tricky engineering deadlocks, or breakthrough medical puzzles.
- Detail — Catatan penting: Daya tariknya ada pada keberanian intelektual menghadapi tantangan super rumit.
  - *EN:* The thrill is intellectual courage against seemingly impossible complexity.
- Detail — Kalimat penenang: Tidak gentar menghadapi masalah yang dianggap mustahil adalah sifat khas perintis terobosan besar.
  - *EN:* Being energized rather than scared by "impossible" challenges marks true breakthrough solvers.

**D. Mengabdi bantu orang & alam** · *Serve people & heal nature*
- Kalimat lengkap: "Mengabdikan diri membantu orang banyak dan memperbaiki kondisi lingkungan sekitar"
- Full option (EN): "Dedicate myself to helping huge numbers of people and healing the surrounding world"
- Detail — Maksudnya: Jika bebas memilih tanpa beban ekspektasi, hatimu langsung memilih pengabdian—turun melayani masyarakat luas dan memperbaiki kondisi hidup serta lingkungan sekitar.
  - *EN:* If free from outside pressure, your heart chooses pure service—lifting everyday people’s lives and repairing the communities and nature around you.
- Detail — Contoh sehari-hari: Kamu membayangkan mendirikan pusat belajar gratis, klinik keliling, atau gerakan perbaikan desa agar makin banyak orang hidup layak dan tersenyum.
  - *EN:* You picture founding free learning hubs, mobile community clinics, or green neighborhood revivals that bring real relief.
- Detail — Catatan penting: Ini menggambarkan panggilan kemanusiaan yang tulus dan berorientasi manfaat luas.
  - *EN:* This expresses sincere altruism dedicated to serving humanity and the Earth.
- Detail — Kalimat penenang: Keinginan tulus mengabdi pada kebaikan bersama adalah kompas kehidupan yang penuh makna dan mulia.
  - *EN:* A heartfelt wish to serve others builds a deeply meaningful, impactful life path.

**E. Tinggalkan karya dikenang lintas zaman** · *Leave timeless inspiring works*
- Kalimat lengkap: "Menghasilkan karya yang bisa dilihat, dinikmati, dan dikenang oleh generasi berikutnya"
- Full option (EN): "Leave behind timeless works that future generations can still see, enjoy, and remember"
- Detail — Maksudnya: Kamu ingin berkarya melampaui zamannya—menciptakan bangunan, tulisan, film, atau warisan budaya yang tetap menginspirasi dan dinikmati jauh setelah hari ini berlalu.
  - *EN:* You hope to craft something enduring—books, films, music, architecture, or ideas that still inspire and delight generations decades from now.
- Detail — Contoh sehari-hari: Kamu membayangkan karya tulis, film dokumenter, atau monumen karyamu dibaca dan dikenang anak cucu kelak sebagai pengingat hal-hal indah dan penting.
  - *EN:* You imagine your books, designs, films, or music still touching young minds fifty years in the future.
- Detail — Catatan penting: Fokusnya adalah warisan inspirasi lintas waktu yang tahan uji sejarah.
  - *EN:* This focuses on crafting an enduring cultural or creative legacy across generations.
- Detail — Kalimat penenang: Memikirkan warisan jangka panjang membuatmu berkarya dengan kesungguhan, kedalaman makna, dan cinta pada kualitas.
  - *EN:* Thinking in generational legacy inspires careful, soulful, timeless craftsmanship.

**F. Pahami keterhubungan sistem dunia** · *Map giant interlocking systems*
- Kalimat lengkap: "Mempelajari bagaimana sistem-sistem besar di dunia saling terhubung dan memengaruhinya"
- Full option (EN): "Study how the world’s giant systems interlock and shape the fate of everything together"
- Detail — Maksudnya: Penasaranmu membentang seluas peta dunia—ingin memahami bagaimana ekonomi global, iklim, teknologi, sejarah, dan budaya saling tarik-menarik membentuk peradaban.
  - *EN:* Your curiosity zooms out to planetary scale—wanting to understand how global economies, climate, technology, and history interlock and shape our world.
- Detail — Contoh sehari-hari: Kamu suka menghubungkan titik-titik besar: bagaimana perubahan cuaca di satu samudra memengaruhi harga pangan, kebijakan negara, hingga kebiasaan masyarakat.
  - *EN:* You love connecting massive dots: how ocean currents shift harvests, trade routes, national laws, and daily life worldwide.
- Detail — Catatan penting: Pilihan ini mencerminkan wawasan holistik dan pemikiran sistemik skala makro.
  - *EN:* This reflects holistic macro-level systems thinking across civilizations.
- Detail — Kalimat penenang: Kemampuan melihat keterhubungan sistem raksasa sangat langka dan berharga bagi pemikir strategis dan perumus kebijakan dunia.
  - *EN:* Seeing how giant global systems interlock is a rare strength of strategists and global thinkers.

**G. Bangkitkan percaya diri orang lain** · *Spark confidence in others*
- Kalimat lengkap: "Mendampingi dan membuka jalan bagi orang-orang yang belum menemukan rasa percaya diri mereka"
- Full option (EN): "Stand beside people who doubt themselves and help them discover their own confidence"
- Detail — Maksudnya: Kebebasan impianmu adalah menjadi cahaya pendorong bagi sesama—mendampingi mereka yang minder, tersesat, atau belum percaya diri sampai mereka melihat potensi hebat dalam dirinya.
  - *EN:* Your dream freedom is becoming a steady lantern for others—walking beside people who feel lost or self-doubting until they recognize their own worth.
- Detail — Contoh sehari-hari: Kamu merasa bahagia tak ternilai saat bisa meyakinkan teman yang minder bahwa dia berharga dan membantunya berani melangkah mengejar mimpinya.
  - *EN:* Nothing beats seeing a friend who once doubted themselves stand tall and chase their dream because you believed in them.
- Detail — Catatan penting: Fokusnya adalah pemberdayaan batin dan membangkitkan harapan pada diri manusia lain.
  - *EN:* This focuses on empowering self-belief and lighting hope inside other people.
- Detail — Kalimat penenang: Panggilan menyalakan kepercayaan diri orang lain adalah jiwa seorang guru hebat, konselor, dan pemimpin yang menginspirasi.
  - *EN:* Helping others believe in their potential is the soul of extraordinary teachers, mentors, and leaders.

**H. Rintis jalan baru belum tersentuh** · *Blaze brand-new untraveled trails*
- Kalimat lengkap: "Mencoba rute atau gagasan baru yang belum pernah disentuh oleh orang lain sebelumnya"
- Full option (EN): "Blaze brand-new trails and explore bold ideas that nobody has ever touched before"
- Detail — Maksudnya: Jika tak ada rasa takut gagal, jiwamu adalah seorang perintis sejati—tertarik melangkah ke wilayah pengetahuan atau terobosan baru yang belum punya peta sebelumnya.
  - *EN:* With fear removed, your spirit is a true trailblazer—drawn toward uncharted frontiers where no roadmap exists yet to prove new possibilities.
- Detail — Contoh sehari-hari: Kamu tertarik menggabungkan dua bidang yang belum pernah disatukan orang atau merintis konsep baru yang awalnya dianggap aneh oleh lingkungan sekitar.
  - *EN:* You get thrilled by combining two unrelated fields or pioneering fresh ideas that conventional people have never even tried.
- Detail — Catatan penting: Opsi ini menggambarkan keberanian pionir menjelajah batas terdepan inovasi manusia.
  - *EN:* This embodies the fearless frontier spirit of pioneers and trailblazers.
- Detail — Kalimat penenang: Keberanian merintis jalan baru yang belum dilalui orang adalah kekuatan pengubah zaman.
  - *EN:* Courage to walk untraveled paths is what pushes human horizons forward.

## Lampiran B — Teks Lengkap Halaman Tentang Kami & Riset PISA

Urutan sama dengan tampilan. Teks Inggris ditulis miring di bawah teks Indonesia.

### B1. Bilah atas
- Tombol: "← Kembali ke Halaman Utama" · *"← Back to Exploration Portal"*
- Label saklar: "Bahasa:" · *"Language:"* — ID / EN

### B2. Pembuka
- Label: **TENTANG DERMAGA HARAPAN** · *ABOUT DERMAGA HARAPAN*
- Judul: **Sebelum Menentukan Arahmu** · *Before Choosing Your Direction.*
- Kutipan: "Kami tidak mendikte siswa harus menjadi siapa. Kami membantu mereka menemukan ruang di mana mereka dapat bertumbuh dan menjadi versi terbaik dari diri mereka sendiri."
  - *"We do not tell students who they must become. We help them discover where they can grow and become their best selves."*
- Paragraf: Dermaga Harapan adalah platform digital gratis, inklusif, dan berorientasi pada pengabdian sosial yang dirancang untuk membantu siswa memahami minat, kemampuan, pengalaman, pola berpikir, gaya belajar, dan potensi yang belum disadari sebelum menentukan arah pendidikan dan masa depan.
  - *Dermaga Harapan is a free, inclusive, socially driven digital platform created to assist students in understanding their interests, abilities, experiences, thinking styles, learning modes, and latent potentials before deciding on education pathways and life directions.*

### B3. Landasan Masalah & Data Pendukung
- Judul: **Landasan Masalah & Data Pendukung** · *The Problem Context & Supporting Data*
- Subjudul: Berpijak pada riset pendidikan, realitas sosial, dan temuan empiris · *Grounded in educational research, social realities, and empirical findings*

#### B3.1 PISA 2025
- Label: **PISA 2025 • Data Terbaru** · *PISA 2025 • Latest Results* — label kedua: **OECD Partner Country**
- Judul: **Tantangan Kualitas Pendidikan di Indonesia (PISA 2025)** · *Educational Quality Challenges in Indonesia (PISA 2025)*
- Paragraf: Hasil PISA 2025 menunjukkan bahwa kemampuan siswa Indonesia dalam sains dan membaca telah meningkat. Namun, capaian Indonesia masih tertinggal dari beberapa negara di Asia Tenggara. Indonesia bukan anggota OECD, namun termasuk negara mitra yang dilibatkan dalam studi PISA global.
  - *Results from PISA 2025 indicate that Indonesian students' competencies in science and reading have improved. However, Indonesia's overall achievement still lags behind neighboring countries in Southeast Asia. Although Indonesia is not an OECD member, it actively participates as a key partner economy in the international assessment.*

**Tabel 1. Perkembangan Skor Indonesia, 2022 ke 2025** · *Indonesia Score Progression (2025 vs 2022)*

| Bidang Pembelajaran · *Domain / Subject* | PISA 2025 | PISA 2022 | Perubahan sejak 2022 · *Change vs 2022* |
|---|---|---|---|
| Sains · *Science* | 389 | 383 | ▲ +6 poin |
| Membaca · *Reading Literacy* | 365 | 358 | ▲ +7 poin |
| Matematika · *Mathematics* | 364 | 366 | ▼ −2 poin |

**Tabel 2. Perbandingan Kawasan Asia Tenggara** · *Southeast Asia Regional Benchmark*

| Negara · *Country* | Sains | Membaca | Matematika |
|---|---|---|---|
| Thailand | 432 | 392 | 407 |
| Malaysia | 419 | 393 | 397 |
| **Indonesia** (baris disorot) | 389 | 365 | 364 |

- Catatan (📌): Di antara Indonesia, Malaysia, Thailand, Vietnam, dan Filipina, Indonesia berada di posisi terendah dalam membaca dan matematika. Untuk sains, Indonesia hanya berada di atas Filipina.
  - *Among Indonesia, Malaysia, Thailand, Vietnam, and the Philippines, Indonesia holds the lowest ranking in reading and mathematics. In science, Indonesia ranks only above the Philippines.*

**3. Distribusi Proporsi Kemampuan Siswa** · *Student Performance Distribution Breakdown*

| Kartu | Angka besar | Pembanding | Penjelasan |
|---|---|---|---|
| Di Bawah Level 2 (Kemampuan Rendah) · *Below Level 2 (Low Achievers)* | **60,9%** | vs Rata-rata OECD: 19,7% | Sebanyak 60,9 persen siswa Indonesia berada di bawah Level 2 dalam sains, membaca, dan matematika. Sebagian besar masih bergulat dengan kemampuan dasar. · *60.9% of Indonesian students perform below Level 2 across science, reading, and mathematics, compared to the OECD benchmark average of 19.7%.* |
| Kelompok Berprestasi Tinggi · *High Achievers (Top Tier)* | **0,1%** | Rata-rata OECD: 11,9% | Sebaliknya, hanya 0,1 persen siswa Indonesia yang termasuk dalam kelompok berprestasi tinggi, jauh di bawah rata-rata OECD sebesar 11,9 persen. · *Only 0.1% of Indonesian students reach the high-performing threshold, highlighting a major opportunity gap compared to the OECD average of 11.9%.* |

- Kotak **Perspektif Edukatif Dermaga Harapan** · *Our Educational Perspective at Dermaga Harapan*: Di tengah tantangan ini, pendidikan tidak cukup hanya berfokus pada hafalan atau latihan soal ujian formal. Siswa sangat membutuhkan ruang refleksi yang aman dan terarah untuk memahami diri, mengenali potensi nalar alaminya, dan mengeksplorasi pilihan pendidikan tinggi serta karier masa depan tanpa rasa tertekan.
  - *Amidst these systemic quality challenges, education must not reduce young people solely to rote scores or uniform test drilling. Students urgently require reflective spaces to discover their unique intrinsic strengths, map out genuine curiosities, and explore higher education and vocation pathways with clarity and agency.*
- Sumber: Sumber rujukan: OECD, Laporan Hasil PISA 2025 (Dokumen 73451bc5-en.pdf) & Data Asesmen Siswa OECD · *Source reference: OECD, PISA 2025 Results Report (73451bc5-en.pdf) & OECD Student Assessment Data*

#### B3.2 Fenomena Merasa Salah Jurusan · *Mismatched Majors Research*
- Dalam sebuah penelitian terhadap 1.283 mahasiswa dari berbagai perguruan tinggi di Indonesia, hampir 30% responden menyatakan bahwa mereka merasa telah memilih jurusan yang salah.
  - *In a research study involving 1,283 university students across multiple campuses in Indonesia, nearly 30% of respondents stated they felt they had chosen the wrong major.*
- **Faktor pendorong yang kerap muncul** · *Contributing factors often explored*:
  1. Pengaruh tren dan gengsi jurusan · *Social hype and major prestige*
  2. Harapan orang tua dan pengaruh teman sebaya · *Parental expectations & peer influence*
  3. Takut tertinggal (fear of missing out, FOMO)
  4. Kurang menjelajahi minat dan potensi diri · *Lack of structured self-discovery before choosing*
- Penutup: Data ini menunjukkan bahwa keputusan memilih jurusan sering kali belum lahir dari pemahaman diri yang matang.
  - *This underscores that education choices are frequently made under rush or limited information rather than mature self-understanding.*

#### B3.3 Akses Bimbingan & Peran Guru BK · *Equitable Access & BK Teachers*
- Pendidikan adalah hak seluruh warga negara Indonesia. Namun, akses terhadap bimbingan karier, konseling individual, dan informasi dunia kerja belum merata bagi seluruh siswa.
  - *Education is the fundamental right of every Indonesian citizen. Yet, access to personalized career guidance, individual counseling, and comprehensive college information is not evenly available to all students.*
- **Mendukung Kerja Guru BK:** Ketika jumlah siswa yang harus didampingi sangat besar, proses pemetaan minat, potensi, kebutuhan, dan aspirasi setiap siswa tidak selalu dapat dilakukan secara mendalam. Dermaga Harapan hadir untuk membantu menyediakan data awal dan ruang eksplorasi yang dapat mendukung kerja Guru BK.
  - *Supporting BK Teachers: When the number of students to guide is vast, mapping each student's aspirations and needs cannot always be done deeply. Dermaga Harapan exists to provide initial exploration data and reflective material that actively supports BK teachers.*
- Penegasan: Kami hadir sebagai mitra kolaboratif, bukan pengganti peran guru dan konselor. · *We stand as a collaborative ally, not a replacement for human educators.*

### B4. Akar Keresahan & Filosofi Pendiri · *Founding Roots & Core Philosophy*
- Subjudul: Lahir dari pengalaman pribadi, studi Sosiologi, dan riset lapangan yang mempertemukan dengan ketimpangan · *Born from personal journeys, sociological studies, and field social research*
- Pengantar: Pendiri Dermaga Harapan merumuskan platform ini berangkat dari delapan keresahan mendalam yang dihadapi pelajar di berbagai daerah:
  - *The founder of Dermaga Harapan formulated this platform out of eight central concerns observed across Indonesian schools:*

| No | Keresahan | *EN* |
|---|---|---|
| 1 | Pilihan jurusan kerap dipengaruhi tren sesaat dan gengsi sosial. | *Major choices are often dictated by fleeting hype and social prestige.* |
| 2 | Siswa merasa takut tertinggal (FOMO) saat melihat pilihan teman sebaya, tanpa menengok potensi dirinya. | *Students experience FOMO following peer choices without looking inward.* |
| 3 | Beban harapan orang tua membatasi ruang eksplorasi anak. | *Parental expectations that restrict healthy exploration and dialogue.* |
| 4 | Siswa dituntut menentukan masa depan pada usia yang masih sangat muda. | *Pressure to fixate on lifelong paths at a very early and vulnerable age.* |
| 5 | Potensi anak dinilai terlalu sempit, hanya dari angka ujian akademik. | *Human potential being narrowly judged solely through academic exam scores.* |
| 6 | Akses ke bimbingan karier dan konseling individual belum merata antarsekolah. | *Unequal access to career guidance and individual counseling across schools.* |
| 7 | Sebagian besar siswa belum memiliki ruang yang cukup untuk memahami dirinya. | *Most students lack a dedicated, judgment-free space to understand themselves.* |
| 8 | Banyak siswa berpotensi besar belum memperoleh kesempatan untuk mengenali potensinya. | *Vast numbers of talented students who lack opportunities to recognize their latent strengths.* |

**Makna Nama "Dermaga Harapan"** · *The Meaning Behind "Dermaga Harapan"*
- **"Dermaga":** Dermaga dipilih karena merupakan ruang transisi—tempat berhenti sejenak, mempersiapkan perjalanan, menentukan bekal, dan menyelaraskan kompas. Dermaga bukan tujuan akhir. Dermaga adalah titik awal sebelum seseorang berlayar menuju kemungkinan yang lebih luas.
  - *"Dermaga" (The Harbor): A harbor is a space of transition—a place to pause, gather provisions, calibrate the compass, and prepare before setting sail. A harbor is never the final destination; it is the vital springboard where courage and clarity are forged before voyaging into vast oceans.*
- **"Harapan":** Merepresentasikan keyakinan bahwa setiap siswa memiliki kemungkinan untuk berkembang, termasuk siswa yang belum memperoleh kesempatan yang cukup untuk mengenali potensinya.
  - *"Harapan" (Hope): Represents the conviction that every single student possesses immense potential to grow, especially those who have not yet had sufficient platforms or mentors to discover it.*

### B5. Positioning Platform · *Platform Positioning*
- Subjudul: Batas-batas etika dan komitmen kami · *Clear boundaries and principled commitments*

| ❌ Dermaga Harapan BUKAN · *What Dermaga Harapan IS NOT* | ✅ Dermaga Harapan ADALAH · *What Dermaga Harapan IS* |
|---|---|
| Bukan penentu mutlak masa depanmu · *Not a judge of your future or life decree* | Ruang refleksi dan titik awal eksplorasi diri · *A safe space for reflection and self-exploration* |
| Bukan tes yang menetapkan satu jurusan secara pasti · *Not an exam that outputs one single rigid major* | Jembatan antara potensi dan kesempatan belajar · *A bridge connecting natural potential with opportunities* |
| Bukan pengganti guru BK atau psikolog profesional · *Not a replacement for BK Teachers or counselors* | Alat bantu untuk mendukung guru BK dan orang tua · *A collaborative companion tool for BK Teachers* |
| Bukan alat diagnosis klinis atau kejiwaan · *Not a clinical psychological diagnostic tool* | Sumber informasi tentang berbagai jalur pendidikan dan dunia kerja · *A source of educational & multi-pathway career literacy* |
| Bukan sistem yang mengotak-ngotakkan jurusan ke dalam satu profesi · *Not a system that limits one major to one job only* | Sarana untuk memperluas kemungkinan dan harapan siswa · *A catalyst to broaden students' horizons and curiosity* |
| Bukan platform berbayar yang membatasi siswa · *Not a paywalled platform that restricts access* | 100% gratis sebagai pengabdian sosial di bidang pendidikan · *100% free and dedicated to social empowerment* |

### B6. Hubungan Antara Pekerjaan dan Jurusan · *Multi-Major Pathways to Professions*
- Subjudul: Satu bidang pekerjaan dapat ditempuh melalui berbagai latar belakang pendidikan · *One career field can be accessed through multiple academic backgrounds*
- Pengantar: Kami menepis anggapan bahwa satu profesi hanya dapat diisi oleh satu jurusan tunggal. Sebagai contoh, bidang Pengelolaan Talenta dan SDM (Human Resources) dapat dimasuki dari berbagai latar belakang, masing-masing dengan kekuatan khasnya:
  - *We dismantle the myth that a profession is exclusively tied to one specific degree. For instance, the domain of People Operations (Human Resources) flourishes with diverse perspectives:*

| Latar Belakang Jurusan · *Academic Background* | Kompetensi & Perspektif Khas · *Unique Strength & Perspective* |
|---|---|
| Psikologi · *Psychology* | Perilaku individu, dinamika kognitif, asesmen psikologis, dan kesehatan mental. · *Individual behavior, cognitive dynamics, and psychological well-being.* |
| Sosiologi · *Sociology* | Relasi sosial, budaya organisasi, keadilan kerja, dan dinamika kelompok. · *Social structures, organizational culture, diversity, and collective harmony.* |
| Manajemen · *Management / Business* | Strategi bisnis, produktivitas, efisiensi operasional, dan perencanaan organisasi. · *Strategic alignment, performance metrics, operations, and organizational scaling.* |
| Hukum · *Law* | Hukum ketenagakerjaan, hubungan industrial, regulasi hak cipta, dan kepatuhan hukum. · *Labor regulations, industrial dispute resolution, and contractual ethics.* |
| Bimbingan dan Konseling · *Guidance & Counseling* | Pendampingan personal, pembinaan potensi, mediasi, dan pengembangan kapasitas diri. · *Personal mentoring, coaching, career transitions, and continuous self-growth.* |

- Catatan kaki: *Perbandingan ini menegaskan bahwa tidak ada satu jurusan yang mutlak lebih unggul; setiap disiplin ilmu menyumbangkan kekuatan yang saling melengkapi.
  - *This comparison demonstrates that no single major is universally superior; each brings distinct value to the workplace.*

### B7. Pesan
| Kartu | Pesan | *EN* |
|---|---|---|
| 🎒 Untuk Siswa · *For Students* | "Pendidikan adalah hak setiap warga negara. Sebelum menentukan ke mana kamu ingin melangkah, berikan dirimu kesempatan untuk mengenal siapa dirimu, apa yang kamu inginkan, dan potensi apa yang masih dapat kamu kembangkan." | *"Education is your fundamental right. Before deciding where to step next, give yourself the opportunity to understand who you are, what excites you, and what potentials you can still develop."* |
| 🏡 Untuk Orang Tua · *For Parents* | "Kami ingin membantu anak Bapak dan Ibu menemukan tempatnya di dunia. Caranya dengan memberikan ruang untuk mengenali dirinya, memahami pilihannya, dan menjelajahi kemungkinan yang tersedia, tanpa menentukan masa depannya." | *"We want to help your child find their place in the world—not by dictating their future, but by giving them space to understand themselves, evaluate choices, and explore real possibilities."* |
| 🍎 Untuk Guru BK · *For BK Teachers* | "Kami tidak ingin menggantikan peran guru BK. Kami ingin membantu guru BK memperoleh gambaran awal mengenai siswa, memperluas ruang eksplorasi, dan mendukung proses pendampingan yang sudah dilakukan." | *"We do not wish to replace your vital role. We want to help BK teachers gain rich initial baseline data about each student, expand exploration horizons, and empower your ongoing guidance."* |

### B8. Visi Jangka Panjang, GEDSI & Etika Perlindungan Data · *Long-Term Vision, GEDSI & Data Ethics*
- Visi: Dermaga Harapan diharapkan berkembang menjadi ekosistem eksplorasi potensi generasi muda Indonesia yang dapat diterapkan di sekolah, mendukung peran guru BK di tingkat SMP, SMA, dan SMK, serta berkolaborasi dengan institusi pendidikan dan pemerintah.
  - *Dermaga Harapan aims to evolve into an empowering youth potential exploration ecosystem that can be implemented across junior high (SMP), high school (SMA), and vocational school (SMK) tiers nationwide, collaborating with educational institutions and government initiatives.*
- **Komitmen Jangka Panjang untuk Kesetaraan dan Inklusi (GEDSI)** · *Our Long-Term GEDSI Commitment*
  - Paragraf 1: Kami percaya setiap siswa berhak memiliki ruang untuk mengenali diri dan mengeksplorasi jalur pendidikan maupun karier. Dalam jangka panjang, kami ingin mengembangkan Dermaga Harapan agar semakin mampu merespons kebutuhan siswa yang beragam, termasuk siswa di wilayah tertinggal, terdepan, dan terluar (3T), siswa penyandang disabilitas, serta siswa dari berbagai gender. Kami ingin eksplorasi pendidikan dan karier bertolak dari minat dan cita-cita setiap siswa, dan tidak dibatasi oleh stereotip gender, hambatan aksesibilitas, atau ketimpangan akses informasi.
    - *We believe every student deserves space to understand themselves and explore educational and career pathways. Over the long term, we aim to develop Dermaga Harapan so it can better respond to learners' diverse circumstances, including students in remote, outermost, and disadvantaged areas (3T), students with disabilities, and students of every gender. We want educational and career exploration to be guided by each student's interests and aspirations—not narrowed by gender stereotypes, accessibility barriers, or unequal access to information.*
  - Paragraf 2: GEDSI (Kesetaraan Gender, Disabilitas, dan Inklusi Sosial) menjadi nilai yang mengarahkan pengembangan kami ke depan. Ini adalah komitmen jangka panjang, bukan klaim bahwa seluruh kebutuhan aksesibilitas telah terpenuhi saat ini. Dermaga Harapan masih bertumbuh; kami terus belajar, membangun kapasitas, dan ingin mewujudkan visi ini secara bertahap seiring perkembangan sumber daya serta kolaborasi yang tersedia.
    - *GEDSI—Gender Equality, Disability, and Social Inclusion—is a guiding value for our future development. This is a long-term commitment, not a claim that every accessibility need is already met today. Dermaga Harapan is still growing; we are learning, building our capacity, and aim to advance this vision step by step as our resources and partnerships develop.*
- **Prinsip Perlindungan Data Pribadi** · *Data Protection Principles*
  1. Kami mengumpulkan data seminimal mungkin (nama sekolah, jenjang, dan nama panggilan). · *We collect minimal data (school name, education level, and self-chosen name).*
  2. Nama siswa dan hasil individual tidak pernah ditampilkan secara publik. · *Individual student names or private results are never displayed publicly.*
  3. Nama sekolah dikumpulkan untuk meninjau ulang hasil, memantau sebaran peserta, dan membantu evaluasi pendampingan sekolah. · *School names are collected to review results, see how widely the tool is used, and help evaluate counselling support at schools.*
  4. Hasil asesmen adalah bahan refleksi, bukan diagnosis psikologis atau vonis masa depan. · *Assessment results are exploratory reflections, not psychiatric diagnoses or final decrees.*

### B9. Ajakan penutup
- Judul: **Siap Mengenali Kompas Potensi Dirimu?** · *Ready to Uncover Your Compass?*
- Kalimat: Ikuti simulator interaktif 30 pertanyaan sekarang. 100% gratis, bebas jawaban salah, lengkap dengan analisis SWOT dan rekomendasi multijalur.
  - *Take the 30-question interactive simulator now. 100% free, no wrong answers, and equipped with personalized SWOT and multi-major insights.*
- Tombol: **Mulai Eksplorasi Sekarang →** · *Start Exploring Now →*

## Lampiran C — Isi Lengkap Info Kampus

### C1. Linimasa 2026 (14 agenda, urut sesuai tampilan)

Rekap kategori: Jadwal Seleksi PTN = 6 · Peluang Beasiswa = 6 · Kabar & Tips Kampus = 2

#### 1. Pembuatan Akun Siswa & Sekolah SNPMB
*EN: SNPMB Student & School Account Registration*

- Waktu: Januari – Februari 2026 · *January – February 2026*
- Tahap: Tahap 1: Awal Tahun · *Phase 1: Early Year*
- Kategori: Jadwal Seleksi PTN · *State University Intake* · bertanda jalur nasional
- Penyelenggara: BPPP Kemendikbudristek
- Ringkasan: Langkah wajib bagi seluruh siswa kelas 12 untuk mengikuti seleksi masuk PTN, baik jalur SNBP (rapor) maupun UTBK-SNBT (tes tulis).
  - *EN:* Mandatory registration step for all 12th-grade students wishing to participate in state university admissions, both merit track (SNBP) and written test (UTBK-SNBT).
- Hal Penting yang Perlu Diketahui:
  - Sekolah mengisi pangkalan data siswa (PDSS) dan menentukan kuota eligible
    - *EN:* Schools populate the student performance database (PDSS) and establish eligibility quotas
  - Siswa wajib melakukan registrasi dan Simpan Permanen Akun sebelum batas akhir
    - *EN:* Students must complete registration and permanently finalize their account before the deadline
  - Foto akun harus memenuhi standar resmi (formal, latar polos, wajah jelas)
    - *EN:* Account photo must strictly follow official requirements (formal, plain background, clear face)
- Tips: Simpan bukti permanen akun dalam format PDF dan cetak sebagai arsip cadangan.
  - *EN:* Download your permanent account confirmation PDF and print a backup physical copy.
- Tombol: "Buka Portal Akun SNPMB" · *"Open SNPMB Portal"* → https://snpmb.bppp.kemdikbud.go.id/

#### 2. Pendaftaran Akun KIP Kuliah 2026
*EN: 2026 KIP Kuliah Account Registration*

- Waktu: Februari – November 2026 · *February – November 2026*
- Tahap: Tahap 1: Awal Tahun · *Phase 1: Early Year*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity* · bertanda jalur nasional
- Penyelenggara: Puslapdik Kemendikbudristek
- Ringkasan: Bantuan biaya kuliah penuh (UKT 100%) dan tunjangan biaya hidup bulanan untuk siswa berprestasi dari keluarga dengan keterbatasan ekonomi.
  - *EN:* Full tuition coverage (100% UKT waiver) and monthly living stipends for high-achieving students from economically challenged backgrounds.
- Hal Penting yang Perlu Diketahui:
  - Bebas biaya pendaftaran UTBK (Rp 200.000) dan bebas UKT sampai sarjana (8 semester)
    - *EN:* Exemption from UTBK test fees (IDR 200,000) and zero UKT tuition throughout undergraduate study (up to 8 semesters)
  - Uang saku bulanan Rp 800.000 – Rp 1.400.000 disesuaikan dengan klaster biaya hidup daerah kampus
    - *EN:* Monthly living allowance ranging from IDR 800,000 to IDR 1,400,000 based on campus regional cost clusters
  - Sinkronisasi akun KIP Kuliah dibuka secara bertahap mengikuti jalur SNBP, SNBT, dan Mandiri
    - *EN:* KIP Kuliah account synchronization opens in stages aligned with SNBP, SNBT, and Independent pathways
- Tips: Pastikan NIK dan data keluarga sudah terdaftar atau terpadan dengan data Kemensos (DTKS / P3KE).
  - *EN:* Ensure your National ID (NIK) and family data are verified in the Ministry of Social Affairs database (DTKS / P3KE).
- Tombol: "Daftar KIP Kuliah" · *"Register for KIP Kuliah"* → https://kip-kuliah.kemdikbud.go.id/

#### 3. Pendaftaran SNBP (Seleksi Nasional Berdasarkan Prestasi)
*EN: SNBP Registration (National Merit-Based Selection)*

- Waktu: Februari 2026 · *February 2026*
- Tahap: Tahap 1: Awal Tahun · *Phase 1: Early Year*
- Kategori: Jadwal Seleksi PTN · *State University Intake* · bertanda jalur nasional
- Penyelenggara: Panitia SNPMB · *SNPMB Committee*
- Ringkasan: Jalur seleksi bebas tes tulis menggunakan nilai rapor semester 1–5 serta portofolio untuk program studi seni dan keolahragaan.
  - *EN:* Non-exam admission pathway evaluated via Semester 1–5 academic report card grades and arts/sports portfolios.
- Hal Penting yang Perlu Diketahui:
  - Hanya untuk siswa yang dinyatakan "Eligible" oleh sekolah masing-masing
    - *EN:* Restricted to students designated as "Eligible" by their respective high schools
  - Dapat memilih maksimal 2 program studi di 1 atau 2 PTN
    - *EN:* May select up to 2 study programs across 1 or 2 state universities
  - Aturan resmi: Siswa yang dinyatakan lolos SNBP TIDAK DIPERBOLEHKAN mendaftar SNBT maupun Seleksi Mandiri
    - *EN:* Strict National Regulation: Admitted SNBP candidates are BARRED from participating in UTBK-SNBT and all Independent Intakes
- Tips: Pilihlah program studi yang benar-benar kamu minati di Pilihan 1 agar tidak menyesal saat diterima.
  - *EN:* Place your genuine dream major as Choice 1 so you will have no regrets when admitted.
- Tombol: "Cek Panduan SNBP" · *"Check SNBP Guidelines"* → https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/

#### 4. Beasiswa Bank Indonesia (Komunitas Generasi Baru Indonesia)
*EN: Bank Indonesia Scholarship (GenBI Community)*

- Waktu: Februari – April 2026 · *February – April 2026*
- Tahap: Tahap 2: Semester Berjalan · *Phase 2: Ongoing Semester*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity*
- Penyelenggara: Bank Indonesia · *Bank Indonesia (Central Bank)*
- Ringkasan: Program bantuan biaya perkuliahan serta wadah pengembangan kepemimpinan dan jejaring karir nasional di lingkungan Bank Sentral.
  - *EN:* Tuition support program combined with national leadership training and career networking opportunities within Bank Indonesia.
- Hal Penting yang Perlu Diketahui:
  - Bantuan dana perkuliahan sebesar Rp 12.000.000 per tahun
    - *EN:* Annual tuition aid of IDR 12,000,000
  - Terbuka untuk mahasiswa aktif program D4/S1 di perguruan tinggi mitra resmi Bank Indonesia
    - *EN:* Open to active D4/S1 students at official Bank Indonesia partner universities
  - Kesempatan bergabung dalam komunitas GenBI dengan pelatihan kepemimpinan langsung
    - *EN:* Opportunity to join the GenBI community with direct leadership and public policy workshops
- Tips: Pendaftaran biasanya dikoordinasikan melalui Direktorat Kemahasiswaan di kampus masing-masing.
  - *EN:* Applications are typically coordinated through your campus Student Affairs Directorate (Direktorat Kemahasiswaan).
- Tombol: "Info Beasiswa BI" · *"Bank Indonesia Scholarship Info"* → https://www.bi.go.id/

#### 5. Pengumuman SNBP & Pendaftaran UTBK-SNBT 2026
*EN: SNBP Results Announcement & UTBK-SNBT 2026 Registration*

- Waktu: Maret – April 2026 · *March – April 2026*
- Tahap: Tahap 2: Ujian Tulis · *Phase 2: Written Examination*
- Kategori: Jadwal Seleksi PTN · *State University Intake* · bertanda jalur nasional
- Penyelenggara: Panitia SNPMB · *SNPMB Committee*
- Ringkasan: Pengumuman hasil jalur rapor dan pembukaan pendaftaran ujian tulis serentak bagi siswa yang belum lolos SNBP maupun lulusan gap year (2024 & 2025).
  - *EN:* Release of merit track results and simultaneous opening of national computer-based test registration for non-qualifiers and gap-year graduates (2024 & 2025).
- Hal Penting yang Perlu Diketahui:
  - Biaya pendaftaran UTBK sebesar Rp 200.000 (gratis bagi pemilik nomor registrasi KIP Kuliah)
    - *EN:* UTBK test fee is IDR 200,000 (waived for verified KIP Kuliah account holders)
  - Peserta dapat memilih kombinasi program sarjana akademik (S1) dan sarjana terapan (D4 Vokasi)
    - *EN:* Applicants can mix academic bachelor (S1) and applied science/vocational bachelor (D4) programs
  - Memilih lokasi pusat UTBK terdekat dengan domisili tanpa harus bepergian ke kampus tujuan
    - *EN:* Select the UTBK testing center nearest to your current residence without needing to travel to your destination campus
- Tips: Segera lakukan pembayaran pendaftaran agar slot waktu dan lokasi ujian yang kamu inginkan tidak kehabisan kuota.
  - *EN:* Complete payment immediately to secure your preferred exam session time and testing venue before slots fill up.
- Tombol: "Jadwal Resmi SNBT" · *"Official SNBT Schedule"* → https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/

#### 6. Pendaftaran Djarum Beasiswa Plus
*EN: Djarum Beasiswa Plus Application*

- Waktu: Maret – Mei 2026 · *March – May 2026*
- Tahap: Tahap 2: Beasiswa Prestasi · *Phase 2: Merit Scholarship*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity*
- Penyelenggara: Djarum Foundation
- Ringkasan: Salah satu beasiswa kepemimpinan paling bergengsi di Indonesia dengan pelatihan karakter (Nation Building, Character Building, Leadership).
  - *EN:* One of the most prestigious leadership scholarships in Indonesia offering character building, nation building, and executive leadership development.
- Hal Penting yang Perlu Diketahui:
  - Dana tunjangan Rp 1.000.000 per bulan selama satu tahun penuh
    - *EN:* Monthly stipend of IDR 1,000,000 for one full academic year
  - Pelatihan soft skills kelas nasional dengan sertifikasi dan jaringan alumni luas
    - *EN:* Certified national-level soft skills workshops with an extensive nationwide alumni network
  - Terbuka bagi mahasiswa aktif semester 4 dengan IPK minimal 3.00
    - *EN:* Open to active 4th-semester students with a minimum cumulative GPA of 3.00
- Tips: Siapkan esai diri dan bukti keaktifan berorganisasi sejak dini sebelum formulir daring ditutup.
  - *EN:* Prepare your personal motivation essay and extracurricular leadership evidence early before the portal closes.
- Tombol: "Situs Djarum Beasiswa" · *"Djarum Scholarship Site"* → https://djarumbeasiswaplus.org/

#### 7. Pelaksanaan Ujian Tulis Berbasis Komputer (UTBK)
*EN: Computer-Based Written Test (UTBK) Examination*

- Waktu: Akhir April – Mei 2026 · *Late April – May 2026*
- Tahap: Tahap 3: Ujian Nasional · *Phase 3: National Exam*
- Kategori: Jadwal Seleksi PTN · *State University Intake* · bertanda jalur nasional
- Penyelenggara: Panitia SNPMB & 74 Pusat UTBK PTN · *SNPMB Committee & 74 State University UTBK Centers*
- Ringkasan: Pelaksanaan ujian tes tulis nasional secara serentak di 74 pusat UTBK universitas negeri di seluruh penjuru Indonesia.
  - *EN:* Nationwide standardized computer-based exam administered across 74 state university test centers throughout Indonesia.
- Hal Penting yang Perlu Diketahui:
  - Materi ujian: Tes Potensi Skolastik (TPS), Literasi dalam Bahasa Indonesia & Inggris, dan Penalaran Matematika
    - *EN:* Exam sections: Scholastic Aptitude Test (TPS), Indonesian & English Literacy, and Mathematical Reasoning
  - Ujian dibagi menjadi Gelombang I dan Gelombang II dengan pengawasan berbasis komputer yang ketat
    - *EN:* Conducted in Wave I and Wave II under strict computer-proctored supervision
  - Peserta wajib membawa kartu ujian, identitas diri, dan surat keterangan kelas 12 / ijazah
    - *EN:* Examinees must bring exam participant card, formal identification, and 12th-grade certificate / graduation diploma
- Tips: Lakukan survei lokasi ruangan dan alur transportasi satu hari sebelum ujian agar tidak gugup pada hari-H.
  - *EN:* Survey your testing room and transit route one day prior to avoid being late or anxious on test day.
- Tombol: "Ketentuan Hari Ujian" · *"Exam Day Guidelines"* → https://snpmb.bppp.kemdikbud.go.id/

#### 8. Kabar Kebijakan: Fleksibilitas Pilihan S1 Akademik & Vokasi D4
*EN: Policy Update: Flexibility to Combine Academic S1 & Applied D4 Majors*

- Waktu: Mei 2026 · *May 2026*
- Tahap: Tahap 3: Kabar Kampus · *Phase 3: Campus Policy*
- Kategori: Kabar & Kebijakan Kampus · *Campus News & Policy*
- Penyelenggara: Kemendikbudristek · *Kemendikbudristek RI*
- Ringkasan: Sistem seleksi nasional memberikan ruang lebih leluasa bagi siswa untuk memadukan pilihan prodi sarjana akademik dan sarjana terapan.
  - *EN:* The national admissions framework provides greater flexibility for students to blend academic bachelor (S1) and vocational applied bachelor (D4) majors.
- Hal Penting yang Perlu Diketahui:
  - Siswa dapat memilih hingga 4 prodi dengan kombinasi program S1 dan D4 (Vokasi)
    - *EN:* Candidates may select up to 4 programs combining S1 academic and D4 applied vocational tracks
  - Lulusan D4 memiliki kompetensi terapan langsung kerja yang setara dengan gelar Sarjana (S1)
    - *EN:* D4 graduates earn an applied bachelor degree legally equivalent to standard academic S1, with strong industrial job-readiness
  - Peluang lolos seleksi meningkat bila menyertakan prodi vokasi dengan daya tampung sehat
    - *EN:* Admission chances improve significantly when pairing competitive academic majors with high-demand vocational programs
- Tips: Pertimbangkan program D4 unggulan yang memiliki kerja sama industri langsung jika ingin cepat masuk dunia kerja.
  - *EN:* Explore premier D4 programs with direct corporate industry partnerships if your goal is immediate career entry.
- Tombol: "Baca Panduan Pilihan Prodi" · *"Read Program Selection Guide"* → https://snpmb.bppp.kemdikbud.go.id/

#### 9. Pengumuman Hasil SNBT & Unduh Sertifikat Nilai UTBK
*EN: SNBT Results Announcement & Official UTBK Score Certificate Download*

- Waktu: Juni 2026 · *June 2026*
- Tahap: Tahap 4: Hasil & Sertifikat · *Phase 4: Results & Scorecards*
- Kategori: Jadwal Seleksi PTN · *State University Intake* · bertanda jalur nasional
- Penyelenggara: Panitia SNPMB · *SNPMB Committee*
- Ringkasan: Momen pengumuman kelolosan mahasiswa baru jalur ujian tulis nasional serta pembagian sertifikat skor resmi nilai UTBK.
  - *EN:* Official release of admissions results for test-takers and distribution of standardized UTBK score certificates.
- Hal Penting yang Perlu Diketahui:
  - Sertifikat nilai dapat diunduh oleh seluruh peserta ujian, baik yang lolos maupun belum lolos
    - *EN:* Score certificates can be downloaded by all examinees, regardless of whether they were admitted or not
  - Skor resmi UTBK sangat berharga karena banyak Seleksi Mandiri PTN menerima siswa HANYA dengan nilai UTBK tanpa tes ulang
    - *EN:* Official UTBK scores are crucial: many top state universities admit students to Independent pathways SOLELY on UTBK scores without re-testing
  - Bagi siswa yang lolos, langsung lanjut ke tahap verifikasi berkas dan registrasi ulang kampus
    - *EN:* Admitted students immediately proceed to document verification and campus tuition enrollment
- Tips: Segera unduh dan simpan sertifikat nilai UTBK dalam beberapa salinan cloud sebelum masa unduh ditutup.
  - *EN:* Download and archive multiple cloud backup copies of your UTBK scorecard before the download window closes.
- Tombol: "Portal Pengumuman SNBT" · *"SNBT Results Portal"* → https://pengumuman-snbt-snpmb.bppp.kemdikbud.go.id/

#### 10. Pendaftaran Beasiswa BCA Finance Peduli
*EN: BCA Finance Peduli Scholarship Application*

- Waktu: Juni – Juli 2026 · *June – July 2026*
- Tahap: Tahap 4: Peluang Finansial · *Phase 4: Financial Opportunity*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity*
- Penyelenggara: PT BCA Finance
- Ringkasan: Dukungan dana perkuliahan semesteran bagi mahasiswa aktif berprestasi di perguruan tinggi negeri maupun swasta.
  - *EN:* Semester tuition support for high-achieving active undergraduate students at accredited state and private universities.
- Hal Penting yang Perlu Diketahui:
  - Bantuan biaya kuliah sebesar Rp 3.500.000 per semester hingga semester 8
    - *EN:* Tuition support of IDR 3,500,000 per semester through the 8th semester
  - Pelatihan persiapan karir kerja, kepemimpinan, dan bimbingan mental profesional
    - *EN:* Career readiness bootcamps, executive leadership workshops, and professional mentoring
  - Terbuka bagi mahasiswa minimal semester 4 dengan standar IPK minimal 3.20
    - *EN:* Open to active students from semester 4 onwards with a minimum GPA of 3.20
- Tips: Pastikan transkrip akademik resmi dan surat rekomendasi dari dekanat fakultas telah siap dilegalisir.
  - *EN:* Ensure your official academic transcript and faculty dean recommendation letter are signed and certified.
- Tombol: "Situs Beasiswa BCA Finance" · *"BCA Finance Scholarship Site"* → https://bcafinance.co.id/beasiswa/

#### 11. Pembukaan Jalur Seleksi Mandiri PTN Favorit
*EN: Opening of Top State Universities Independent Admission Tracks*

- Waktu: Juni – Juli 2026 · *June – July 2026*
- Tahap: Tahap 5: Seleksi Mandiri · *Phase 5: Independent Intake*
- Kategori: Jadwal Seleksi PTN · *State University Intake*
- Penyelenggara: Masing-masing Perguruan Tinggi Negeri · *Individual State Universities (PTN)*
- Ringkasan: Jalur masuk yang dikelola secara independen oleh masing-masing kampus negeri (misal: SIMAK UI, UM UGM CBT, SM-ITB, SMUP Unpad, SM-ITS).
  - *EN:* Institutional admissions managed independently by each state university (e.g., SIMAK UI, UM UGM CBT, SM-ITB, SMUP Unpad, SM-ITS).
- Hal Penting yang Perlu Diketahui:
  - Jadwal dan persyaratan pendaftaran diatur langsung oleh masing-masing universitas
    - *EN:* Schedules and criteria are established directly by each individual university
  - Tersedia jalur Nilai UTBK (tanpa ujian tertulis ulang), jalur Ujian Mandiri Kampus, serta jalur Prestasi/Kemitraan
    - *EN:* Tracks include UTBK score-only admission (no extra exam), campus-administered written tests, and achievement/partnership tracks
  - Aturan nasional: Siswa yang sudah diterima di jalur SNBP dilarang mendaftar jalur mandiri PTN mana pun
    - *EN:* National regulation: Students admitted through SNBP are barred from registering for any state university independent track
- Tips: Prioritaskan kampus yang menggunakan jalur nilai UTBK murni untuk menghemat energi dan biaya perjalanan tes.
  - *EN:* Prioritize universities using pure UTBK score screening to conserve study energy and avoid travel expenses.
- Tombol: "Direktori Kampus PTN" · *"State University Directory"* → https://pddikti.kemdikbud.go.id/

#### 12. Kebijakan Biaya: Jalur Nasional (SNBP & SNBT) Bebas Uang Pangkal
*EN: Tuition Policy: National Tracks (SNBP & SNBT) 100% Free of Institutional Fees*

- Waktu: Juni – Juli 2026 · *June – July 2026*
- Tahap: Tahap 5: Kabar Finansial · *Phase 5: Tuition Policy*
- Kategori: Kabar & Kebijakan Kampus · *Campus News & Policy*
- Penyelenggara: Kemendikbudristek RI
- Ringkasan: Aturan resmi penetapan biaya kuliah di seluruh Perguruan Tinggi Negeri Badan Hukum (PTNBH) dan PTN Satker/BLU se-Indonesia.
  - *EN:* Official tuition framework across Indonesian autonomous public universities (PTNBH) and state institutions (PTN Satker/BLU).
- Hal Penting yang Perlu Diketahui:
  - Mahasiswa jalur SNBP dan UTBK-SNBT bebas 100% dari Iuran Pengembangan Institusi (Uang Pangkal / IPI Rp 0)
    - *EN:* Students admitted via SNBP and UTBK-SNBT are 100% exempt from institutional admission fees (Uang Pangkal / IPI is IDR 0)
  - Hanya membayar UKT per semester yang dibagi dalam Golongan 1 (Rp 500.000) hingga Golongan tertinggi sesuai kemampuan orang tua
    - *EN:* Students only pay progressive single tuition (UKT) tiered from Tier 1 (IDR 500,000) to higher brackets based on family financial capacity
  - Jika penetapan golongan UKT dirasa tidak sesuai kondisi ekonomi keluarga, tersedia mekanisme resmi Banding UKT dan permohonan cicilan
    - *EN:* Formal UKT Appeal (Banding UKT) and installment schemes exist if assigned tiers exceed actual family ability
- Tips: Siapkan slip penghasilan orang tua, rekening listrik 3 bulan terakhir, dan foto rumah secara jujur saat proses verifikasi.
  - *EN:* Prepare parents salary slips, the last 3 months of utility bills, and residential photos accurately during verification.
- Tombol: "Contoh Skema UKT PTN" · *"Sample University UKT Scheme"* → https://penerimaan.ui.ac.id/page/biaya-pendidikan

#### 13. Pendaftaran Beasiswa Unggulan Kemendikbudristek
*EN: Kemendikbudristek Beasiswa Unggulan Application*

- Waktu: Juli – Agustus 2026 · *July – August 2026*
- Tahap: Tahap 6: Beasiswa Akhir Tahun · *Phase 6: Year-End Scholarship*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity*
- Penyelenggara: Puslapdik Kemendikbudristek
- Ringkasan: Beasiswa penuh bagi mahasiswa baru jenjang S1/D4 yang memiliki prestasi akademik atau non-akademik minimal tingkat nasional.
  - *EN:* Full government scholarship for incoming freshmen in S1/D4 programs with outstanding national-level academic or non-academic achievements.
- Hal Penting yang Perlu Diketahui:
  - Pembiayaan penuh biaya kuliah (UKT) per semester sampai tuntas lulus sarjana
    - *EN:* Full semester UKT tuition coverage through undergraduate graduation
  - Dukungan biaya hidup bulanan serta bantuan biaya pengadaan buku perkuliahan
    - *EN:* Monthly living allowance and annual book procurement allowance
  - Terbuka bagi mahasiswa baru yang sudah mengantongi Surat Tanda Diterima (Letter of Acceptance / LoA) di PTN atau PTS akreditasi A
    - *EN:* Open to accepted freshmen holding a Letter of Acceptance (LoA) at grade-A accredited public or private universities
- Tips: Tulis esai kontribusi untuk Indonesia dengan narasi yang fokus pada pemecahan masalah konkret di daerah asalmu.
  - *EN:* Write your contribution essay with a sharp focus on solving concrete socio-economic problems in your home region.
- Tombol: "Daftar Beasiswa Unggulan" · *"Beasiswa Unggulan Portal"* → https://beasiswaunggulan.kemdikbud.go.id/

#### 14. Program TELADAN Tanoto Foundation
*EN: Tanoto Foundation TELADAN Leadership Program*

- Waktu: Agustus – September 2026 · *August – September 2026*
- Tahap: Tahap 6: Beasiswa Akhir Tahun · *Phase 6: Year-End Scholarship*
- Kategori: Peluang Beasiswa · *Scholarship Opportunity*
- Penyelenggara: Tanoto Foundation
- Ringkasan: Program pembinaan kepemimpinan transformasional dan bantuan dana perkuliahan penuh untuk mahasiswa baru semester 1 di universitas mitra.
  - *EN:* Transformational leadership coaching and full tuition support for incoming first-semester freshmen at partner universities.
- Hal Penting yang Perlu Diketahui:
  - Biaya kuliah penuh 100% dibayarkan langsung ke kampus mitra + tunjangan uang saku bulanan
    - *EN:* 100% tuition paid directly to partner university plus monthly living stipend
  - Program pengembangan soft skills berkelanjutan selama 3 tahun (Lead, Grow, Fly)
    - *EN:* Continuous 3-year structured soft skills development cycle (Lead, Grow, Fly)
  - Tersedia di 9 PTN mitra ternama (UI, ITB, UGM, IPB, Undip, Unair, UB, UNS, dan USU)
    - *EN:* Available at 9 prestigious partner universities (UI, ITB, UGM, IPB, Undip, Unair, UB, UNS, USU)
- Tips: Program ini mencari calon pemimpin berkarakter kuat; tonjolkan integritas dan komitmen sosialmu saat wawancara.
  - *EN:* The program seeks visionary future leaders; highlight integrity, grit, and community impact during your interview.
- Tombol: "Situs Tanoto TELADAN" · *"Tanoto TELADAN Website"* → https://tanotofoundation.org/id/teladan/

### C2. Direktori Cepat Portal Resmi Kampus & Seleksi (12 kartu)

| Singkatan | Nama | Keterangan (ID) | Keterangan (EN) | Tautan |
|---|---|---|---|---|
| SNPMB | Portal SNPMB Kemdikbud | Pusat Akun SNBP & UTBK | SNBP & UTBK Official Account Portal | https://snpmb.bppp.kemdikbud.go.id/ |
| KIP-K | KIP Kuliah Kemdikbud | Bantuan Kuliah Gratis 100% | 100% Free Tuition & Living Aid | https://kip-kuliah.kemdikbud.go.id/ |
| UI | Universitas Indonesia | Penerimaan Mahasiswa UI | UI Student Admissions Portal | https://penerimaan.ui.ac.id/ |
| ITB | Institut Teknologi Bandung | Admisi Mahasiswa ITB | ITB Undergraduate Admissions | https://admission.itb.ac.id/ |
| UGM | Universitas Gadjah Mada | Ujian Mandiri & Admisi UGM | UGM Independent Exam & Admissions | https://um.ugm.ac.id/ |
| Unpad | Universitas Padjadjaran | Portal Seleksi Masuk SMUP | Unpad SMUP Admissions Portal | https://smup.unpad.ac.id/ |
| ITS | Institut Teknologi Sepuluh Nopember | Admisi Sarjana & Vokasi | ITS Bachelor & Vocational Admissions | https://admission.its.ac.id/ |
| Unair | Universitas Airlangga | Pusat Penerimaan PPMB Unair | Unair PPMB Admissions Center | https://ppmb.unair.ac.id/ |
| Undip | Universitas Diponegoro | Penerimaan Mahasiswa Undip | Undip Student Admissions | https://pmb.undip.ac.id/ |
| IPB | IPB University | Portal Pendaftaran Mahasiswa IPB | IPB University Admissions Portal | https://admisi.ipb.ac.id/ |
| UB | Universitas Brawijaya | Seleksi Masuk Brawijaya | UB Selma Admissions System | https://selma.ub.ac.id/ |
| UNS | Universitas Sebelas Maret | Sistem Penerimaan Mahasiswa | UNS SPMB Admissions System | https://spmb.uns.ac.id/ |

### C3. Bank tautan resmi untuk hasil pencarian (41 tautan)

Tautan ini muncul sebagai kartu hasil pencarian (kategori, domain, judul, deskripsi, tombol "Buka Halaman Langsung" dan "Salin") sesuai kata kunci yang diketik siswa.

| Kategori | Judul | Deskripsi | Tautan |
|---|---|---|---|
| Seleksi Nasional | Portal Resmi SNPMB BPPP Kemendikbudristek | Pusat registrasi akun SNPMB siswa, verifikasi nilai rapor PDSS, dan pendaftaran UTBK. | https://snpmb.bppp.kemdikbud.go.id/ |
| Halaman Jadwal Resmi | Linimasa Resmi Jadwal SNBP & SNBT 2026 | Kalender lengkap pendaftaran SNBP (Prestasi), registrasi UTBK, dan pengunduhan sertifikat skor. | https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/ |
| Daya Tampung Nasional | Pengumuman Kuota Sekolah & Siswa Eligible SNBP | Cek kuota akreditasi sekolah (Akreditasi A: 40%, B: 25%) dan status keabsahan PDSS. | https://snpmb.bppp.kemdikbud.go.id/kuota-sekolah/ |
| Basis Data Akreditasi | Pangkalan Data Pendidikan Tinggi (PDDikti Kemdikbud) | Cek akreditasi resmi program studi, profil kampus, dan rasio dosen-mahasiswa se-Indonesia. | https://pddikti.kemdikbud.go.id/ |
| Beasiswa Pemerintah | Portal Pendaftaran KIP Kuliah 2026 | Pendaftaran pembebasan biaya kuliah 100% dan bantuan uang saku bulanan dari Kemendikbudristek. | https://kip-kuliah.kemdikbud.go.id/ |
| Halaman Jadwal Beasiswa | Jadwal & Panduan Pendaftaran KIP Kuliah 2026 | Alur registrasi akun siswa baru dan tata cara sinkronisasi nomor KIP Kuliah di portal SNPMB. | https://kip-kuliah.kemdikbud.go.id/panduan |
| Halaman Syarat Beasiswa | Kriteria & Syarat Kelayakan Ekonomi KIP Kuliah | Ketentuan penerima DTKS Kemensos, desil 1-3 P3KE, dan batas pendapatan kotor orang tua. | https://kip-kuliah.kemdikbud.go.id/syarat-pendaftaran |
| Beasiswa Pemerintah | Portal Resmi Beasiswa Unggulan Kemendikbud | Beasiswa penuh biaya kuliah S1 untuk mahasiswa baru berprestasi nasional/internasional. | https://beasiswaunggulan.kemdikbud.go.id/ |
| Beasiswa Mitra | Portal Djarum Beasiswa Plus | Bantuan dana perkuliahan Rp 1.000.000/bulan dan pembekalan kepemimpinan nasional Djarum Foundation. | https://djarumbeasiswaplus.org/ |
| Beasiswa Mitra | Program TELADAN Tanoto Foundation | Beasiswa penuh UKT, tunjangan bulanan, dan program kepemimpinan berjangka di universitas mitra. | https://tanotofoundation.org/id/teladan/ |
| Beasiswa Mitra | Portal Beasiswa BCA Finance Peduli | Bantuan pembiayaan semesteran dan persiapan karier dari BCA Finance. | https://bcafinance.co.id/beasiswa/ |
| Beasiswa Lembaga | Informasi Beasiswa Bank Indonesia (GenBI) | Bantuan pendidikan untuk mahasiswa reguler PTN mitra dan komunitas kepemimpinan GenBI. | https://www.bi.go.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri SIMAK UI 2026 | Kalender resmi pembukaan pendaftaran SIMAK UI, PPKB, dan Talent Scouting. | https://penerimaan.ui.ac.id/id/period/index/ |
| Halaman Biaya UKT | Rincian Biaya UKT Jalur Mandiri & Nasional UI | Tabel nominal UKT Golongan 1 s.d. 11 dan skema Iuran Pengembangan Institusi (IPI) SIMAK UI. | https://penerimaan.ui.ac.id/page/biaya-pendidikan |
| Admisi Kampus | Pusat Penerimaan Mahasiswa Baru SIMAK UI | Portal pendaftaran online resmi program Sarjana dan Vokasi Universitas Indonesia. | https://penerimaan.ui.ac.id/ |
| Website Universitas | Website Resmi Universitas Indonesia (UI) | Profil fakultas, riset, fasilitas kampus Depok & Salemba, dan akreditasi internasional. | https://www.ui.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri ITB (SM-ITB) 2026 | Linimasa pendaftaran SM-ITB, tanggal pelaksanaan Ujian Daring Matematika ITB, dan pengumuman. | https://admission.itb.ac.id/sarjana/seleksi-mandiri/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & Pendidikan ITB | Daftar UKT semesteran dan Iuran Pengembangan Institusi (IPI) fakultas teknik dan sains ITB. | https://admission.itb.ac.id/biaya-pendidikan/ |
| Halaman Daya Tampung | Daya Tampung & Kuota Fakultas STEI, FTTM, SBM ITB | Alokasi kursi mahasiswa baru jalur SNBP, SNBT, dan SM-ITB pada setiap fakultas. | https://admission.itb.ac.id/sarjana/daya-tampung/ |
| Website Universitas | Website Resmi Institut Teknologi Bandung (ITB) | Informasi kurikulum TPB ITB, riset rekayasa dan teknologi, serta akreditasi IABEE/ASIIN. | https://www.itb.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri UM-UGM CBT 2026 | Jadwal pelaksanaan Ujian Mandiri Komputer (UM UGM CBT) di Yogyakarta, Jakarta, dan kota mitra. | https://um.ugm.ac.id/jadwal-kegiatan/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & Pendidikan Unggul UGM | Besaran UKT Pendidikan Unggul Bersubsidi 100%, 75%, 50%, dan 25% Universitas Gadjah Mada. | https://um.ugm.ac.id/biaya-pendidikan/ |
| Halaman Daya Tampung | Daya Tampung & Kuota Jurusan UGM 2026 | Keketatan dan kuota kursi program Sarjana dan Sarjana Terapan Sekolah Vokasi UGM. | https://um.ugm.ac.id/daya-tampung/ |
| Website Universitas | Website Resmi Universitas Gadjah Mada (UGM) | Informasi 18 fakultas, Sekolah Vokasi, dan Sekolah Pascasarjana di Bulaksumur Yogyakarta. | https://ugm.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Masuk Unpad (SMUP) 2026 | Kalender pendaftaran SMUP Jalur Nilai UTBK, Jalur Ujian Mandiri Daring, dan Jalur Prestasi. | https://smup.unpad.ac.id/jadwal-kegiatan/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & IPI Universitas Padjadjaran | Rincian penetapan UKT semesteran dan Iuran Pengembangan Institusi (IPI) SMUP Unpad. | https://smup.unpad.ac.id/biaya-pendidikan/ |
| Admisi Kampus | Portal Seleksi Masuk Universitas Padjadjaran (SMUP) | Pusat informasi dan pendaftaran mahasiswa baru program Sarjana dan Sarjana Terapan Unpad. | https://smup.unpad.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri ITS Surabaya 2026 | Jadwal pendaftaran Seleksi Mandiri Beasiswa, Mandiri Prestasi, dan Kemitraan ITS. | https://admission.its.ac.id/sarjana/seleksi-mandiri/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & Sumbangan SPI ITS | Struktur nominal UKT per semester dan Sumbangan Pengembangan Institusi (SPI) ITS Surabaya. | https://admission.its.ac.id/biaya-pendidikan/ |
| Admisi Kampus | Portal Admission Institut Teknologi Sepuluh Nopember | Pusat pendaftaran mahasiswa baru program Sarjana dan Vokasi Terapan ITS Surabaya. | https://admission.its.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri PPMB Unair 2026 | Jadwal pendaftaran Seleksi Mandiri Prestasi, UTBK Plus, dan Ujian Tulis Mandiri Unair. | https://ppmb.unair.ac.id/jadwal-seleksi/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & UKA Universitas Airlangga | Tarif UKT semesteran dan Uang Kuliah Awal (UKA) Kedokteran, Farmasi, dan Bisnis Unair. | https://ppmb.unair.ac.id/biaya-pendidikan/ |
| Admisi Kampus | Pusat Penerimaan Mahasiswa Baru Universitas Airlangga | Portal pendaftaran daring jalur seleksi nasional dan jalur mandiri Universitas Airlangga. | https://ppmb.unair.ac.id/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Ujian Mandiri (UM) Undip 2026 | Jadwal pembukaan pendaftaran UM Undip Semarang, ujian online, dan pengumuman. | https://pmb.undip.ac.id/jalur-sarjana/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & SPI Universitas Diponegoro | Golongan UKT 1-8 dan Sumbangan Pengembangan Institusi (SPI) Sarjana Undip. | https://pmb.undip.ac.id/biaya-studi/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Admisi IPB University 2026 | Linimasa Jalur Ketua OSIS, Jalur PIN Prestasi Internasional/Nasional, dan SM-IPB. | https://admisi.ipb.ac.id/jadwal-masuk/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & BPIF IPB University | Besaran UKT dan Biaya Pengembangan Institusi dan Fasilitas (BPIF) program Sarjana IPB. | https://admisi.ipb.ac.id/biaya-pendidikan/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri SELMA UB 2026 | Jadwal jalur Seleksi Mandiri Nilai Rapor dan Nilai UTBK Universitas Brawijaya Malang. | https://selma.ub.ac.id/jadwal-kegiatan/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & IPI Universitas Brawijaya | Daftar UKT per semester dan Iuran Pengembangan Institusi (IPI) SELMA UB Malang. | https://selma.ub.ac.id/biaya-pendidikan/ |
| Halaman Jadwal Seleksi | Jadwal Pendaftaran Seleksi Mandiri SPMB UNS 2026 | Linimasa Seleksi Mandiri Jalur Ujian (SMJU) dan Jalur Prestasi UNS Solo. | https://spmb.uns.ac.id/jadwal-seleksi/ |
| Halaman Biaya UKT | Biaya UKT Jalur Mandiri & SPI UNS Solo | Tabel golongan UKT dan Sumbangan Pengembangan Institusi SPMB Universitas Sebelas Maret. | https://spmb.uns.ac.id/biaya-pendidikan/ |

### C4. Jawaban cadangan pencarian

Teks ini tampil sebagai jawaban pencarian saat layanan AI pencarian tidak tersedia (kuota habis, jaringan putus, atau kunci API belum diisi). Ada versi khusus untuk 10 kampus (jadwal dan biaya UKT) dan satu versi umum untuk kata kunci lain.

#### Kata kunci: "jadwal UI"

```
INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI UNIVERSITAS INDONESIA (SIMAK UI 2026)

Jadwal resmi seleksi penerimaan mahasiswa baru Universitas Indonesia diselenggarakan melalui 3 tahapan:

1. Linimasa Seleksi Mandiri SIMAK UI 2026:
• Registrasi Akun SIMAK UI: Dibuka Mei hingga pertengahan Juni di portal penerimaan.ui.ac.id.
• Ujian Tertulis Daring (Online Test): Pertengahan Juni s.d. Awal Juli.
• Pengumuman Hasil Kelulusan Resmi: Akhir Juli.

2. Jalur Prestasi PPKB & Talent Scouting:
• Pembukaan Jalur PPKB (Rapor Sarjana & Vokasi): Februari – Maret bagi sekolah yang mengajukan permohonan.
• Talent Scouting (Kelas Internasional): Terbuka bagi siswa berprestasi dengan sertifikat bahasa Inggris (TOEFL/IELTS).

3. Tautan Langsung ke Halaman Relevan:
• Halaman Kalender Jadwal Seleksi UI 2026: https://penerimaan.ui.ac.id/id/period/index/
• Portal Pendaftaran SIMAK UI: https://penerimaan.ui.ac.id/
```

#### Kata kunci: "biaya UKT UI"

```
INFORMASI PRESISI BIAYA UKT JALUR MANDIRI UNIVERSITAS INDONESIA (SIMAK UI 2026)

Universitas Indonesia menerapkan sistem Biaya Operasional Pendidikan (BOP) berkeadilan dan transparan:

1. Ketentuan Uang Pangkal / Iuran Pengembangan Institusi (IPI):
• Mahasiswa jalur SNBP (Prestasi) dan SNBT (UTBK Nasional): 100% BEBAS Uang Pangkal (Rp 0).
• Mahasiswa jalur Seleksi Mandiri SIMAK UI: Dikenakan UKT semesteran dan Iuran Pengembangan Institusi (IPI) yang besarannya disesuaikan pilihan saat registrasi pendaftaran.

2. Rincian Golongan Tarif UKT Semesteran UI:
• Golongan 1: Rp 0 s.d. Rp 500.000 per semester (subsidi penuh negara).
• Golongan 2: Rp 500.000 s.d. Rp 1.000.000 per semester.
• Golongan 3 s.d. 5: Rp 2.500.000 s.d. Rp 7.500.000 per semester (rumpun Soshum & Sains).
• Golongan 6 s.d. 11 (Tertinggi): Rp 10.000.000 s.d. Rp 20.000.000 per semester (khusus Kedokteran dan Teknik untuk penanggung biaya berpenghasilan tinggi).

3. Tautan Langsung ke Halaman Relevan:
• Halaman Rincian Biaya Pendidikan & UKT UI: https://penerimaan.ui.ac.id/page/biaya-pendidikan
• Halaman Pendaftaran SIMAK UI: https://penerimaan.ui.ac.id/
```

#### Kata kunci: "jadwal ITB"

```
INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI INSTITUT TEKNOLOGI BANDUNG (SM-ITB 2026)

Institut Teknologi Bandung menyelenggarakan Seleksi Mandiri ITB (SM-ITB) sebagai alternatif jalur SNBP dan SNBT:

1. Jadwal Tahapan Seleksi Mandiri ITB:
• Pendaftaran Akun Peserta: Akhir Mei hingga pertengahan Juni di admission.itb.ac.id.
• Ujian Daring Matematika ITB Terpusat: Akhir Juni (wajib diikuti seluruh pendaftar SM-ITB).
• Ujian Gambar (khusus FSRD): Dilaksanakan daring setelah ujian matematika.
• Pengumuman Hasil Kelulusan SM-ITB: Pertengahan Juli.

2. Tautan Langsung ke Halaman Relevan:
• Halaman Resmi Jadwal Seleksi Mandiri ITB: https://admission.itb.ac.id/sarjana/seleksi-mandiri/
• Halaman Kuota & Daya Tampung STEI ITB: https://admission.itb.ac.id/sarjana/daya-tampung/
```

#### Kata kunci: "biaya UKT ITB"

```
INFORMASI PRESISI BIAYA UKT JALUR MANDIRI INSTITUT TEKNOLOGI BANDUNG (SM-ITB 2026)

Institut Teknologi Bandung menetapkan skema UKT berkeadilan serta Iuran Pengembangan Institusi (IPI) bagi jalur mandiri:

1. Rincian Golongan UKT ITB:
• UKT 1: Rp 0 per semester (subsidi penuh).
• UKT 2: Rp 1.000.000 per semester.
• UKT 3 s.d. 4: Rp 5.000.000 s.d. Rp 8.000.000 per semester.
• UKT 5 (Tertinggi): Rp 12.500.000 per semester untuk seluruh fakultas rekayasa sains (FMIPA, FTTM, STEI, FTI).

2. Ketentuan IPI Jalur Mandiri (SM-ITB):
• Jalur SNBP & SNBT: Bebas uang pangkal (Rp 0 IPI).
• Jalur Mandiri SM-ITB: Dikenakan IPI minimal Rp 25.000.000 yang dapat dibayar bertahap. Siswa pemegang KIP Kuliah terverifikasi dapat dibebaskan dari IPI.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Resmi Biaya Pendidikan UKT ITB: https://admission.itb.ac.id/biaya-pendidikan/
• Halaman Seleksi Mandiri ITB: https://admission.itb.ac.id/sarjana/seleksi-mandiri/
```

#### Kata kunci: "jadwal UGM"

```
INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI UNIVERSITAS GADJAH MADA (UM-UGM 2026)

Jadwal resmi Seleksi Mandiri Ujian Tulis Berbasis Komputer (UM-UGM CBT):

1. Linimasa Ujian Mandiri UGM CBT:
• Pendaftaran Akun Daring: Dibuka Mei hingga pertengahan Juni melalui portal um.ugm.ac.id.
• Pelaksanaan Ujian CBT di Berbagai Kota: Akhir Juni s.d. Awal Juli (Yogyakarta, Jakarta, Medan, Surabaya, Balikpapan, Kupang).
• Pengumuman Hasil Seleksi Mandiri: Minggu kedua Juli.

2. Tautan Langsung ke Halaman Relevan:
• Halaman Kalender Jadwal Seleksi UM-UGM CBT: https://um.ugm.ac.id/jadwal-kegiatan/
• Halaman Kuota & Daya Tampung Program Studi UGM: https://um.ugm.ac.id/daya-tampung/
```

#### Kata kunci: "biaya UKT UGM"

```
INFORMASI PRESISI BIAYA UKT JALUR MANDIRI UNIVERSITAS GADJAH MADA (UGM 2026)

Universitas Gadjah Mada menerapkan kebijakan UKT Pendidikan Unggul:

1. Struktur Skema UKT Pendidikan Unggul UGM:
• UKT Pendidikan Unggul Bersubsidi 100%: Rp 0 per semester (bebas biaya kuliah).
• UKT Pendidikan Unggul Bersubsidi 75%: Mahasiswa hanya membayar 25% dari nominal UKT penuh.
• UKT Pendidikan Unggul Bersubsidi 50%: Mahasiswa hanya membayar 50% dari tarif nominal.
• UKT Pendidikan Unggul Bersubsidi 25%: Mahasiswa membayar 75% dari tarif nominal.
• UKT Pendidikan Unggul (Penuh): Rp 7.500.000 s.d. Rp 24.700.000 per semester (disesuaikan dengan klaster keilmuan dan kemampuan finansial orang tua).

2. Tautan Langsung ke Halaman Relevan:
• Halaman Khusus Biaya Pendidikan & UKT UGM: https://um.ugm.ac.id/biaya-pendidikan/
• Halaman Pendaftaran UM-UGM CBT: https://um.ugm.ac.id/jadwal-kegiatan/
```

#### Kata kunci: "jadwal Unpad"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI UNIVERSITAS PADJADJARAN (UNPAD) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT Unpad"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI UNIVERSITAS PADJADJARAN (UNPAD)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal ITS"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI INSTITUT TEKNOLOGI SEPULUH NOPEMBER (ITS) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT ITS"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI INSTITUT TEKNOLOGI SEPULUH NOPEMBER (ITS)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal Unair"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI UNIVERSITAS AIRLANGGA (UNAIR) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT Unair"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI UNIVERSITAS AIRLANGGA (UNAIR)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal Undip"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI UNIVERSITAS DIPONEGORO (UNDIP) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT Undip"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI UNIVERSITAS DIPONEGORO (UNDIP)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal IPB"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI IPB UNIVERSITY 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT IPB"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI IPB UNIVERSITY

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal UB"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI UNIVERSITAS BRAWIJAYA (UB) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT UB"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI UNIVERSITAS BRAWIJAYA (UB)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "jadwal UNS"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI UNIVERSITAS SEBELAS MARET (UNS) 2026

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Kata kunci: "biaya UKT UNS"

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: BIAYA UKT JALUR MANDIRI UNIVERSITAS SEBELAS MARET (UNS)

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

#### Versi umum (contoh kata kunci: "SNBP", "KIP Kuliah", "beasiswa", nama jurusan)

Judul baris pertama menyesuaikan kata kunci; isi selebihnya sama.

```
PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: JADWAL PENDAFTARAN SELEKSI SNBP SNBT 2026 PORTAL SNPMB BPPP KEMENDIKBUD

Informasi jadwal pendaftaran dan biaya kuliah diatur resmi oleh panitia seleksi mandiri perguruan tinggi dan BPPP Kemendikbudristek:

1. Ketentuan Jadwal Seleksi Masuk PTN:
• Jalur Nasional SNBP: Registrasi akun siswa (Januari – Februari), Pengumuman hasil kelulusan (Akhir Maret).
• Jalur Nasional SNBT (UTBK): Pendaftaran (Maret – April), Pelaksanaan ujian UTBK dua gelombang (April – Mei), Pengumuman nilai skor resmi (Juni).
• Jalur Seleksi Mandiri Kampus: Dibuka Mei hingga Juli melalui ujian komputer mandiri atau portofolio sertifikat skor UTBK.

2. Ketentuan Biaya Kuliah UKT:
• Mahasiswa jalur nasional SNBP dan SNBT bebas dari Uang Pangkal (IPI Rp 0).
• UKT Golongan 1 & 2 disubsidi maksimal oleh negara (Rp 0 s.d. Rp 1.000.000 per semester).
• Pemegang KIP Kuliah terverifikasi bebas biaya kuliah 100% dan bebas biaya tes UTBK.

3. Tautan Langsung ke Halaman Relevan:
• Halaman Jadwal Resmi SNPMB Kemendikbud: https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/
• Portal Pendaftaran KIP Kuliah 2026: https://kip-kuliah.kemdikbud.go.id/
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/
```

## Lampiran D — Teks Lengkap AI Labs & Verifikasi Sertifikat

### D1. AI Labs — AI Konselor BK
| Elemen | Indonesia | Inggris |
|---|---|---|
| Tombol kembali | ← Kembali | ← Back |
| Judul | AI Konselor BK | AI Career Counselor |
| Sapaan saat obrolan kosong | Halo! Saya adalah AI konselor. Ada yang bisa saya bantu tentang sekolah atau kariermu? | Hello! I am your AI career and education counselor. How can I help you explore your future horizons? |
| Placeholder input | Tanyakan sesuatu tentang karier, jurusan, atau tips belajar... | Ask something about majors, career pathways, or study tips... |
| Indikator memuat | Mengetik... | Typing... |
| Galat jawaban kosong | Gagal mendapatkan tanggapan | Failed to get response |
| Galat jaringan | Kesalahan saat mengirim pesan | Error sending message |

Perilaku AI saat ini: berperan sebagai konselor BK dan selalu menjawab dalam bahasa Indonesia. Setiap pesan dijawab terpisah, karena riwayat obrolan sebelumnya tidak ikut dikirim.

### D2. Verifikasi Sertifikat
| Elemen | Indonesia | Inggris |
|---|---|---|
| Label | VERIFIKASI RESMI KEASLIAN | OFFICIAL VERIFICATION |
| Judul | Keabsahan Sertifikat Asesmen | Certificate Authenticity |
| Memuat | Memverifikasi keabsahan sertifikat... | Verifying certificate authenticity... |
| Status sah | Dokumen Terverifikasi Sah di Basis Data | Authentic & Verified in Dermaga Harapan Database |
| Kolom 1 | Nama Siswa | Student Name |
| Kolom 2 | Sekolah / Kelas | School & Grade |
| Kolom 3 | Profil Potensi Diri | Potential Profile |
| Penandatangan | Penandatangan Resmi: Muhammad Jodi Avansyah — Founder; Muhammad Haykal Ardiaz — Co-Founder | Authorized Signatories: (nama sama) |
| Tidak ditemukan | Data sertifikat tidak ditemukan atau belum tercatat. | Certificate record not found or format unrecognized. |
| Tombol | Tutup Verifikasi | Close Verification |

Format nomor sertifikat: `DH/EKS/TAHUN/BULAN/NOMOR` (contoh `DH/EKS/2026/10/0001`). Tautan verifikasi: `{alamat situs}/?verify={nomor}`.

---

## Catatan untuk kamu (bukan bagian prompt)

Saat membaca code, saya menemukan beberapa hal yang tidak konsisten. Sebaiknya diputuskan dulu sebelum desain final, karena menyangkut alur:

1. **"Simpan & Jeda" sebenarnya menghapus progres.** Tombol ini memanggil fungsi kembali ke beranda, dan fungsi itu menghapus jawaban yang tersimpan. Tidak ada juga alur untuk melanjutkan tes. Tombol "Simpan" hanya menyimpan tanpa ada cara memakainya kembali. Perlu diputuskan apakah fitur jeda dan lanjut memang mau ada.
2. **Jumlah soal tidak seragam.** Beranda dan footer menulis "30 soal". Panduan menulis "24–30 soal". Label soal terakhir selalu "30 / 30" meskipun siswa bisa selesai di soal 24. Ini juga terkait keputusanmu sebelumnya bahwa 30 soal wajib.
3. **"7 bab" vs 6 bab.** Subjudul beranda menyebut "7 bab interaktif", padahal asesmen berisi 6 bab.
4. **Penomoran bab di hasil kacau.** Kartu 1 berlabel "Bab 01", Kartu 2 juga "Bab 01", Kartu 3 "Bab 02", Kartu 4 "Bab 03", dan Kartu 5 "Bab 04". Di desain baru sebaiknya diseragamkan menjadi 5 kartu.
5. **Tips 02 tentang soal pola/gambar** merujuk ke jenis soal puzzle (pola angka, spasial, anomali data, debugger sistem, slider). Komponennya ada di code, tetapi **ke-30 soal saat ini semuanya kartu pilihan biasa**. Hanya q06 (pola angka 2 → 6 → 12 → 20 → ?) yang bernuansa logika, dan itu pun ditampilkan sebagai kartu pilihan.
6. **Zip ini berbeda dari repo kita di GitHub.** Versi ini punya beberapa hal yang belum ada di repo, seperti Kilas Cerita, Ringkasan Orang Tua, Cek Target, Kartu Diskusi, dan versi sendiri dari "3 Jenis Aktivitas" (RIASEC). Sebaliknya, heksagon RIASEC yang saya buat belum ada di zip ini. Nanti perlu disatukan.
7. **Verifikasi sertifikat belum benar-benar memverifikasi.** Ini perlu diperbaiki sebelum dipakai di sekolah. Jika nomor tidak ada di perangkat siswa itu sendiri, server menyatakan **semua nomor yang formatnya benar** sebagai sah, walaupun sertifikat itu tidak pernah diterbitkan. Layar lalu menampilkan "Dokumen Terverifikasi Sah" dengan **data contoh**: nama "Siswa Terverifikasi Dermaga Harapan", sekolah "SMA Terdaftar", profil "Syahbandar Pengayom". Data sertifikat di server juga hanya disimpan di memori, sehingga hilang setiap kali server dimulai ulang. Di desain baru, status "sah" sebaiknya hanya muncul untuk sertifikat yang benar-benar tercatat.
8. **Tabel PISA Asia Tenggara tidak cocok dengan kalimatnya.** Kalimatnya membandingkan 5 negara (termasuk Vietnam dan Filipina), tetapi tabelnya hanya memuat 3 negara: Thailand, Malaysia, Indonesia. Angka PISA 2025 dan sumbernya ("73451bc5-en.pdf") juga belum saya cocokkan dengan laporan resmi OECD. Mohon dicek sebelum dipublikasikan.
9. **Riset "salah jurusan" tidak punya sumber.** Angka 1.283 mahasiswa dan hampir 30% tidak disertai nama peneliti atau tahun.
10. **Prinsip perlindungan data tidak sesuai formulir.** Halaman Tentang Kami menyebut data yang dikumpulkan hanya "nama sekolah, jenjang, dan nama panggilan". Formulir biodata sebenarnya juga mengumpulkan kelas, aspirasi, dan seluruh jawaban.
11. **AI Labs.** Ada empat masalah:
    - Jawabannya selalu berbahasa Indonesia walaupun bahasa situs Inggris.
    - AI tidak mengingat pesan sebelumnya.
    - Tanpa kunci API, setiap pesan berakhir dengan jendela galat browser.
    - Tombol "Kembali" menghapus biodata dan jawaban yang sedang diisi.
12. **Info Kampus perlu diperbarui rutin.** Isinya berupa data tetap untuk tahun 2026: tanggal, nominal beasiswa, dan golongan UKT. Pencarian memakai AI dengan pencarian web. Jika AI tidak tersedia, pencarian memakai jawaban cadangan (Lampiran C4) yang juga tertulis tetap. Kalau desainmu menampilkan tanggal atau nominal, sebaiknya ada keterangan "per [tanggal pembaruan]".