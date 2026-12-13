"""Plain-Indonesian badge text (Dec 2026). Replaces the old poetic badge wording in the app source
and in the bundled assets/data/engine.js, so no esbuild rebuild is needed. Safe to re-run."""
import sys, os
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
M = [
 # navigator
 ('Mualim Arah', 'Navigator Ulung'),
 ('Pakar Strategi & Arah Nalar', 'Si Ahli Strategi & Pemecah Masalah'),
 ('Nalar Logis & Presisi Analitis', 'Berpikir Logis & Teliti'),
 ('Dominan pada penalaran analitis, logika terstruktur, dan pemecahan masalah sistematis.', 'Paling menonjol di berpikir logis, menganalisis, dan memecahkan masalah langkah demi langkah.'),
 ('Dianugerahkan secara eksklusif bagi penjelajah dengan nalar kritis yang tajam dalam membedah data rumit, membaca pola tersembunyi, dan merancang kompas tindakan yang akurat.', 'Untuk kamu yang suka mengurai soal rumit, cepat melihat pola, lalu menyusun langkah yang tepat untuk menyelesaikannya.'),
 # starfinder
 ('Pengemban Visi Kreatif & Orisinalitas', 'Si Penuh Ide Baru & Punya Visi Kreatif'),
 ('Imajinasi Cipta & Kepekaan Rasa', 'Kreatif & Peka Rasa'),
 ('Dominan pada orisinalitas ide, daya cipta seni, dan kepekaan ekspresi manusiawi.', 'Paling menonjol di ide-ide orisinal, berkarya seni, dan peka terhadap perasaan orang.'),
 ('Dianugerahkan bagi penjelajah yang berani berimajinasi di luar batasan baku, melahirkan gagasan inovatif, dan menenun estetika serta empati dalam tiap karya.', 'Untuk kamu yang berani berimajinasi di luar kebiasaan, punya banyak ide baru, dan membuat karya yang indah sekaligus menyentuh.'),
 # explorer
 ('Pemberani Cakrawala Multidisiplin', 'Si Serba Bisa & Penasaran Banyak Bidang'),
 ('Rasa Ingin Tahu Luas & Adaptif', 'Serba Ingin Tahu & Mudah Beradaptasi'),
 ('Dominan pada rasa ingin tahu yang luas, adaptabilitas tinggi, dan keterbukaan lintas bidang.', 'Paling menonjol di rasa ingin tahu, cepat menyesuaikan diri, dan terbuka pada banyak bidang.'),
 ('Dianugerahkan bagi pribadi petualang yang haus ilmu, antusias menghubungkan berbagai disiplin ilmu yang berbeda, dan tidak ragu mencoba teritori baru.', 'Untuk kamu yang senang belajar banyak hal, suka menghubungkan ilmu yang berbeda-beda, dan tidak ragu mencoba hal baru.'),
 # helmsman
 ('Juru Mudi Tangguh', 'Penggerak Lapangan'),
 ('Penerjang Ombak & Eksekusi Nyata', 'Si Sat-set, Praktis & Eksekutor Andal'),
 ('Kegigihan, Daya Lenting & Fokus', 'Gigih, Tahan Banting & Fokus'),
 ('Dominan pada ketahanan menghadapi rintangan, pragmatisme eksekusi, dan konsistensi juang.', 'Paling menonjol di pantang menyerah, cekatan bertindak, dan konsisten sampai selesai.'),
 ('Dianugerahkan bagi sosok berkepribadian kokoh yang memegang teguh kemudi di tengah gelombang tantangan, mampu mengubah hambatan menjadi batu loncatan nyata.', 'Untuk kamu yang tetap tenang saat ada masalah, langsung bergerak, dan bisa mengubah hambatan menjadi kesempatan.'),
 # cartographer
 ('Pemeta Cakrawala', 'Perancang Rute'),
 ('Arsitek Sistem & Perancang Rute', 'Si Terstruktur & Suka Merancang Sistem'),
 ('Struktur, Rencana & Visi Masa Depan', 'Rapi, Terencana & Berpikir Jauh ke Depan'),
 ('Dominan pada pemikiran sistemik, perencanaan jangka panjang, dan pengorganisasian kompleks.', 'Paling menonjol di melihat gambaran besar, membuat rencana jangka panjang, dan mengatur banyak hal sekaligus.'),
 ('Dianugerahkan bagi perancang masa depan yang piawai memetakan ekosistem kompleks, melihat gambaran makro, dan menyusun peta jalan strategis yang kokoh.', 'Untuk kamu yang pandai melihat bagaimana semua bagian saling terhubung, lalu menyusun rencana langkah demi langkah yang matang.'),
 # harbor master
 ('Syahbandar Pengayom', 'Penjaga Dermaga'),
 ('Pemimpin Kolaborasi & Dampak Sosial', 'Si Paling Ngemong & Jago Kerja Bareng'),
 ('Empati Sosial, Komunikasi & Pengayoman', 'Peduli, Pandai Bergaul & Suka Membantu'),
 ('Dominan pada kecerdasan sosial, empati mendalam, komunikasi persuasif, dan pemberdayaan sesama.', 'Paling menonjol di memahami perasaan orang, pandai berkomunikasi, dan senang membantu sesama.'),
 ('Dianugerahkan bagi pribadi yang berjiwa pengayom dan mampu menyatukan berbagai insan menjadi satu irama kerja sama yang harmonis dan bermakna.', 'Untuk kamu yang suka merangkul orang lain dan bisa menyatukan teman-teman yang berbeda menjadi satu tim yang kompak.'),
 # deep diver
 ('Penyelam Palung Nalar', 'Penyelam Fakta'),
 ('Pakar Riset & Eksplorasi Keilmuan', 'Si Kritis, Teliti & Suka Riset Mendalam'),
 ('Konsentrasi Mendalam & Refleksi Kritis', 'Fokus Mendalam & Suka Merenung'),
 ('Dominan pada kedalaman investigasi keilmuan, refleksi mendalam, dan fokus spesialisasi.', 'Paling menonjol di menyelidiki sesuatu sampai tuntas, merenungkannya, dan menekuni satu bidang.'),
 ('Dianugerahkan bagi penjelajah yang tidak puas dengan permukaan, melainkan menyelam ke dasar kebenaran ilmu demi menemukan pemahaman yang sejati.', 'Untuk kamu yang tidak puas dengan jawaban di permukaan dan terus menggali sampai benar-benar paham.'),
 # pioneer
 ('Inisiator Berani & Katalis Perubahan', 'Si Berani Beda & Pembawa Perubahan'),
 ('Inisiatif Tinggi, Keberanian & Aksi', 'Banyak Inisiatif, Berani & Gesit'),
 ('Dominan pada inisiatif mandiri, jiwa kewirausahaan, dan dorongan berani membuka rute baru.', 'Paling menonjol di memulai sesuatu sendiri, jiwa wirausaha, dan berani mencoba cara baru.'),
 ('Dianugerahkan bagi pribadi perintis yang tidak menunggu orang lain membuka jalan, tetapi berani melangkah pertama kali dengan penuh inisiatif dan keyakinan.', 'Untuk kamu yang tidak menunggu disuruh, berani melangkah duluan, dan yakin dengan ide sendiri.'),
 # captain
 ('Nakhoda Harmoni', 'Nakhoda Penyeimbang'),
 ('Nakhoda Integratif & Keseimbangan Holistik', 'Si Tenang, Adil & Penjaga Harmoni Tim'),
 ('Keseimbangan Menyeluruh Antar Dimensi', 'Seimbang di Banyak Hal'),
 ('Menunjukkan profil seimbang dengan kompetensi merata di ranah nalar, cipta, sosial, dan aksi.', 'Kemampuanmu merata: berpikir, berkarya, bergaul, dan bertindak sama kuatnya.'),
 ('Dianugerahkan bagi penjelajah dengan profil holistik seimbang yang mampu memadukan strategi nalar, empati manusiawi, serta ketangguhan eksekusi secara selaras.', 'Untuk kamu yang bisa memadukan berpikir jernih, peduli pada orang lain, dan tekun bekerja, sehingga sering jadi penengah di tim.'),
]
# names of strengths, learning styles, thinking styles and chapter subtitles: everyday words
M += [
 ('Penalaran Kuantitatif & Matematis', 'Jago Angka & Matematika'),
 ('Penalaran Spasial & Rekayasa', 'Membayangkan Bentuk & Merakit'),
 ('Berpikir Sistem & Algoritmik', 'Berpikir Runtut & Sistematis'),
 ('Inkuiri Ilmiah & Alam', 'Penasaran pada Sains & Alam'),
 ('Eksplorasi Kreatif & Konseptual', 'Kreatif & Kaya Ide'),
 ('Kecerdasan Sosial & Empati', 'Peka & Mudah Berempati'),
 ('Komunikasi & Artikulasi Gagasan', 'Pandai Menyampaikan Ide'),
 ('Ketekunan & Eksekusi Terstruktur', 'Tekun & Rapi Bekerja'),
 ('Refleksi Diri & Nilai Etis', 'Mengenal Diri & Memegang Nilai'),
 ('Adaptabilitas & Kelenturan', 'Mudah Menyesuaikan Diri'),
 ('Persistensi & Daya Juang', 'Pantang Menyerah'),
 ('Keingintahuan & Eksplorasi', 'Rasa Ingin Tahu Tinggi'),
 ('Pemecahan Masalah Strategis', 'Pintar Mencari Jalan Keluar'),
 ('Kepemimpinan & Visi Organisasi', 'Memimpin & Mengarahkan Tim'),
 ('Kolaborasi & Kemitraan', 'Kerja Sama Tim'),
 ('Literasi & Sintesis Teks', 'Membaca & Merangkum'),
 ('Kolaboratif & Pengajaran Sejawat', 'Belajar Bareng Teman'),
 ('Reflektif & Sintesis Konseptual', 'Merenung & Mencari Makna'),
 ('Nalar Logika & Sains', 'Logika & Sains'),
 ('Ideasi Kreatif & Eksplorasi', 'Ide Kreatif & Eksplorasi'),
 ('Sistematika & Eksekusi Teliti', 'Teratur & Teliti'),
 ('"Gaya Kognitif"', '"Cara Berpikir"'), ("'Gaya Kognitif'", "'Cara Berpikir'"),
 ('"Resiliensi & Adaptasi"', '"Daya Tahan & Beradaptasi"'), ("'Resiliensi & Adaptasi'", "'Daya Tahan & Beradaptasi'"),
]
import glob as _g
FILES = [os.path.relpath(f, ROOT) for f in _g.glob(os.path.join(ROOT, '_dev/app-source/src/**/*.ts'), recursive=True)] + ['assets/data/engine.js', 'assets/data/questions.js']
for rel in FILES:
    p = os.path.join(ROOT, rel); s = open(p, encoding='utf8').read(); n = 0
    for a, b in M:
        c = s.count(a)
        if c: s = s.replace(a, b); n += c
    open(p, 'w', encoding='utf8').write(s); print(rel, n, 'replacements')
