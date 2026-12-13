import { FieldRecommendation, InterdisciplinaryPair, CompetencyId } from '../types';

export const FIELD_RECOMMENDATIONS: FieldRecommendation[] = [
  // --- SAINTEK: ILMU KESEHATAN & MEDIS ---
  {
    id: 'rec_health_med',
    title: 'Ilmu Kesehatan & Kedokteran',
    category: 'Saintek',
    cluster: 'Kesehatan & Medis',
    headline: 'Mendiagnosis, merawat, dan mengembangkan keilmuan untuk kesejahteraan fisik manusia.',
    matchReason: 'Kombinasi antara rasa ingin tahu saintifik, ketelitian analitis, dan dorongan sosial/empati yang tinggi membuatmu sangat cocok di garis depan pelayanan kesehatan atau riset medis.',
    matchScore: 90,
    alignedSignals: ['scientific', 'analytical', 'social', 'problem_solving', 'collaboration'],
    whatMaySuitYou: [
      'Berinteraksi dengan manusia riil dan memberikan dampak langsung pada kualitas hidup mereka.',
      'Membedah masalah dari gejala (simtoma) menjadi diagnosis sistematis.',
      'Bekerja dengan protokol terstruktur namun tetap harus adaptif pada keadaan darurat.'
    ],
    whatMayChallengeYou: [
      'Tuntutan emosional yang tinggi saat menghadapi pasien atau keluarga dalam kondisi krisis.',
      'Kewajiban menghafal dan memahami volume materi biologi/medis yang sangat padat secara akurat.'
    ],
    microExperiment: {
      title: 'Tinjauan Kasus (Case Study) Sederhana',
      duration: '45 menit',
      actionableStep: 'Cari satu jurnal medis atau artikel kesehatan populer tentang sebuah penyakit. Coba buat peta pikiran (mind map) yang menghubungkan antara penyebab, gejala, dan opsi perawatannya.',
      reflectionQuestion: 'Apakah kamu merasa tertantang dan puas ketika berhasil merangkai teka-teki dari sebuah penyakit?'
    },
    sampleMajors: [
      'Kedokteran (Pendidikan Dokter)', 'Kedokteran Gigi', 'Kedokteran Hewan', 'Farmasi',
      'Keperawatan', 'Ilmu Gizi', 'Kebidanan', 'Kesehatan Masyarakat', 'Fisioterapi',
      'Radiologi', 'Teknologi Laboratorium Medik (Analis Kesehatan)', 'Kesehatan Lingkungan',
      'Administrasi Rumah Sakit', 'Ilmu Biomedik', 'Kesehatan dan Keselamatan Kerja (K3)',
      'Terapi Wicara', 'Okupasi Terapi', 'Ilmu Keolahragaan'
    ],
  },

  // --- SAINTEK: TEKNIK & REKAYASA ---
  {
    id: 'rec_engineering',
    title: 'Teknik, Rekayasa & Arsitektur',
    category: 'Saintek',
    cluster: 'Teknik & Rekayasa',
    headline: 'Merancang bangun, merekayasa sistem, dan menciptakan infrastruktur untuk peradaban.',
    matchReason: 'Pola pikir spasial (keruangan) yang digabung dengan ketajaman pemecahan masalah (problem solving) dan nalar kuantitatif membuatmu unggul dalam merekayasa solusi fisik yang kompleks.',
    matchScore: 90,
    alignedSignals: ['spatial', 'systems', 'analytical', 'problem_solving', 'quantitative'],
    whatMaySuitYou: [
      'Melihat hasil kerjamu terbangun secara nyata di dunia fisik (bangunan, mesin, produk).',
      'Menyederhanakan masalah rumit menjadi rancangan teknis (blueprint) yang terukur.',
      'Bekerja dalam tim multidisiplin untuk menyelesaikan megaproyek.'
    ],
    whatMayChallengeYou: [
      'Tuntutan presisi matematis yang mutlak; kesalahan perhitungan kecil bisa berakibat fatal.',
      'Proyek yang memakan waktu bertahun-tahun sebelum bentuk fisiknya terwujud.'
    ],
    microExperiment: {
      title: 'Reverse-Engineering Benda Sehari-hari',
      duration: '60 menit',
      actionableStep: 'Ambil benda mekanik/elektronik rusak (misal: pena pegas, senter, atau mainan). Bongkar secara hati-hati, gambar skema cara kerjanya, dan coba rakit kembali.',
      reflectionQuestion: "Apakah kamu menikmati proses memahami 'bagaimana benda ini bekerja' dari dalam ke luar?"
    },
    sampleMajors: [
      'Teknik Sipil', 'Arsitektur', 'Teknik Mesin', 'Teknik Elektro', 'Teknik Industri',
      'Teknik Kimia', 'Teknik Lingkungan', 'Perencanaan Wilayah dan Kota (PWK/Planologi)',
      'Teknik Pertambangan', 'Teknik Perminyakan', 'Teknik Geologi', 'Teknik Geomatika/Geodesi',
      'Teknik Perkapalan', 'Teknik Penerbangan / Dirgantara', 'Teknik Material dan Metalurgi',
      'Teknik Nuklir', 'Teknik Biomedis', 'Teknik Kelautan', 'Arsitektur Lanskap'
    ],
  },

  // --- SAINTEK: IT & KOMPUTASI ---
  {
    id: 'rec_computer_science',
    title: 'Ilmu Komputer & Sistem Informasi',
    category: 'Saintek',
    cluster: 'Teknologi Informasi & Komputasi',
    headline: 'Membangun sistem logika digital dan memecahkan tantangan komputasi.',
    matchReason: 'Pola pilihanmu memperlihatkan kombinasi kuat antara pemikiran algoritmik (systems thinking), ketekunan, dan penalaran logis berjenjang ketika menghadapi eror (debugging).',
    matchScore: 92,
    alignedSignals: ['systems', 'analytical', 'quantitative', 'persistence', 'problem_solving'],
    whatMaySuitYou: [
      'Kepuasan intelektual saat menguraikan masalah rumit menjadi potongan kode.',
      'Lingkungan kerja yang sangat dinamis dengan siklus umpan balik (feedback) instan dari mesin.',
      'Membangun produk yang bisa diskalakan untuk jutaan pengguna tanpa batasan fisik.'
    ],
    whatMayChallengeYou: [
      'Menghadapi kode program yang rusak berhari-hari (membutuhkan ketahanan mental/persistence).',
      'Laju perkembangan framework teknologi yang sangat cepat menuntut belajar tanpa henti.'
    ],
    microExperiment: {
      title: 'Logika Algoritma Pertama',
      duration: '40 menit',
      actionableStep: 'Gunakan Scratch atau platform drag-and-drop coding lainnya untuk membuat satu logika if-then (misal: kalkulator sederhana atau animasi yang merespons klik).',
      reflectionQuestion: 'Apakah merangkai instruksi absolut ke dalam mesin terasa seperti menyelesaikan teka-teki yang menyenangkan?'
    },
    sampleMajors: [
      'Ilmu Komputer', 'Teknik Informatika', 'Sistem Informasi', 'Rekayasa Perangkat Lunak (RPL)',
      'Kecerdasan Buatan (Artificial Intelligence)', 'Data Science', 'Game Development / Teknologi Permainan',
      'Cyber Security (Keamanan Siber)', 'Sistem Komputer', 'Teknologi Informasi', 'Bisnis Digital'
    ],
  },

  // --- SAINTEK: MIPA ---
  {
    id: 'rec_mipa',
    title: 'Matematika & Ilmu Pengetahuan Alam (MIPA)',
    category: 'Saintek',
    cluster: 'Sains Dasar & Analitik Data',
    headline: 'Menjawab rahasia semesta lewat metode ilmiah dan pemodelan matematis murni.',
    matchReason: 'Kecenderunganmu yang amat kuat pada scientific curiosity, dipadu dengan ketajaman kuantitatif dan analitis, menunjukkan bakat sebagai peneliti atau ilmuwan murni.',
    matchScore: 88,
    alignedSignals: ['scientific', 'quantitative', 'curiosity', 'analytical'],
    whatMaySuitYou: [
      'Mengejar kebenaran objektif (fakta murni) terlepas dari opini atau bias manusia.',
      'Melakukan eksperimen di laboratorium atau menganalisis kumpulan big data berskala raksasa.',
      'Merumuskan teori yang menjelaskan "mengapa alam bekerja seperti ini".'
    ],
    whatMayChallengeYou: [
      'Pekerjaan sains sering kali sunyi dan sangat spesifik, terisolasi dalam satu topik kecil bertahun-tahun.',
      'Kadang sulit melihat penerapan praktis secara langsung dari riset dasar (basic research).'
    ],
    microExperiment: {
      title: 'Eksperimen Data & Hipotesis',
      duration: '1 hari',
      actionableStep: 'Amati satu pola di sekitarmu (misal: jam berapa kucingmu tidur, atau jumlah kendaraan yang lewat depan rumah per jam). Catat datanya, buat grafik, dan tarik satu hipotesis sementara.',
      reflectionQuestion: 'Apakah menemukan pola tersembunyi dari balik angka dan observasi memberikanmu kepuasan intelektual?'
    },
    sampleMajors: [
      'Matematika', 'Statistika', 'Fisika', 'Kimia', 'Biologi', 'Aktuaria', 'Astronomi',
      'Geofisika', 'Meteorologi', 'Oseanografi', 'Bioteknologi', 'Mikrobiologi', 'Biokimia'
    ],
  },

  // --- SAINTEK: AGRO & KELAUTAN ---
  {
    id: 'rec_agro_marine',
    title: 'Agrokompleks, Lingkungan & Kelautan',
    category: 'Saintek',
    cluster: 'Pertanian & Ilmu Hayati',
    headline: 'Mengelola sumber daya alam, ketahanan pangan, dan keberlanjutan ekosistem bumi.',
    matchReason: 'Pendekatan berfikir sistem (systems) yang memadukan sains terapan dan kepedulian terhadap lingkungan/kehidupan (adaptability) membuatmu pas dalam merekayasa ekosistem biologis.',
    matchScore: 85,
    alignedSignals: ['scientific', 'systems', 'adaptability', 'initiative', 'collaboration'],
    whatMaySuitYou: [
      'Bekerja langsung berinteraksi dengan alam, flora, fauna, atau lingkungan di lapangan.',
      'Memecahkan krisis nyata peradaban: ketahanan pangan, perubahan iklim, dan konservasi alam.',
      'Menggabungkan keilmuan biologi dengan inovasi teknologi terapan.'
    ],
    whatMayChallengeYou: [
      'Sering melibatkan kerja keras fisik di lapangan (hutan, laut, perkebunan) dengan kondisi tak menentu.',
      'Berhadapan dengan variabel alam (cuaca, wabah hama) yang di luar kendali teknis.'
    ],
    microExperiment: {
      title: 'Proyek Rekayasa Tumbuh',
      duration: '1 minggu',
      actionableStep: 'Coba semaikan dua bibit tanaman yang sama. Beri satu perlakuan standar, dan yang lainnya ubah satu variabel (misal: intensitas cahaya atau jumlah air). Amati perkembangannya tiap hari.',
      reflectionQuestion: 'Apakah bekerja dengan organisme yang hidup dan merespons perlakuanmu terasa bermakna?'
    },
    sampleMajors: [
      'Agribisnis', 'Agroteknologi / Agroekoteknologi', 'Ilmu Kelautan', 'Kehutanan',
      'Peternakan', 'Perikanan / Budidaya Perairan', 'Teknologi Pangan / Ilmu Gizi',
      'Manajemen Sumber Daya Perairan', 'Penyuluhan Pertanian', 'Rekayasa Kehutanan',
      'Ilmu Tanah', 'Proteksi Tanaman'
    ],
  },

  // --- SOSHUM: EKONOMI & BISNIS ---
  {
    id: 'rec_economics_business',
    title: 'Ekonomi, Manajemen & Bisnis',
    category: 'Soshum',
    cluster: 'Ekonomi & Bisnis',
    headline: 'Menganalisis pasar, mengalokasikan sumber daya, dan membangun organisasi yang bertumbuh.',
    matchReason: 'Kecakapan komunikasimu, dorongan inisiatif/kepemimpinan, dan pola pikir strategis/kuantitatif sangat cocok untuk mengelola roda bisnis, keuangan, atau pembangunan ekonomi.',
    matchScore: 91,
    alignedSignals: ['leadership', 'quantitative', 'communication', 'initiative', 'systems'],
    whatMaySuitYou: [
      'Merancang strategi untuk mengoptimalkan keuntungan, efisiensi, atau dampak sosial.',
      'Memimpin tim dan bernegosiasi dengan berbagai pihak (stakeholder).',
      'Membaca pola dari angka keuangan (data-driven) dan mengubahnya menjadi keputusan taktis.'
    ],
    whatMayChallengeYou: [
      'Berada di lingkungan yang sangat kompetitif dan dinamis.',
      'Harus mampu mengambil keputusan berisiko dengan informasi yang serba terbatas (uncertainty).'
    ],
    microExperiment: {
      title: 'Simulasi Strategi Bisnis',
      duration: '2 hari',
      actionableStep: 'Cari satu masalah di sekitarmu yang bisa diselesaikan dengan produk/jasa. Buat perhitungan kasarnya (Berapa modal awal? Dijual harga berapa? Siapa yang beli?).',
      reflectionQuestion: 'Apakah proses memikirkan profitabilitas dan model keberlanjutan bisnis membakar semangatmu?'
    },
    sampleMajors: [
      'Manajemen', 'Akuntansi', 'Ilmu Ekonomi / Ekonomi Pembangunan', 'Administrasi Bisnis / Niaga',
      'Kewirausahaan', 'Ekonomi Syariah', 'Manajemen Pemasaran', 'Keuangan dan Perbankan',
      'Manajemen Bisnis Internasional', 'Ekonomi Sumber Daya dan Lingkungan'
    ],
  },

  // --- SOSHUM: KOMUNIKASI & MEDIA ---
  {
    id: 'rec_communications',
    title: 'Ilmu Komunikasi, Media & Jurnalistik',
    category: 'Soshum',
    cluster: 'Media & Komunikasi Publik',
    headline: 'Menyampaikan pesan yang menggugah, merancang opini publik, dan menyebarkan informasi.',
    matchReason: 'Daya kreasi (creative) yang disalurkan lewat artikulasi verbal/visual (communication) serta kepekaan sosial membuatmu memiliki talenta luar biasa sebagai perawi cerita (storyteller) era modern.',
    matchScore: 89,
    alignedSignals: ['communication', 'creative', 'social', 'adaptability', 'initiative'],
    whatMaySuitYou: [
      'Mengubah ide-ide rumit menjadi cerita atau kampanye yang mudah dipahami ribuan orang.',
      'Bekerja di lingkungan kreatif yang cepat dan selalu mengikuti tren budaya pop atau berita terkini.',
      'Berjejaring (networking) dan bertemu dengan banyak karakter manusia baru setiap harinya.'
    ],
    whatMayChallengeYou: [
      'Keharusan untuk selalu "tampil" atau relevan secara publik, yang bisa sangat menguras energi (burnout).',
      'Berhadapan dengan kritik audiens atau warganet yang terbuka dan terkadang keras.'
    ],
    microExperiment: {
      title: 'Eksperimen Storytelling Publik',
      duration: '1 Hari',
      actionableStep: 'Pilih satu isu yang menurutmu penting, lalu buat skrip video 1 menit atau utas (thread) media sosial yang dirancang khusus untuk mengubah perspektif orang yang membacanya.',
      reflectionQuestion: 'Apakah kamu menikmati merangkai kata atau visual demi mempengaruhi cara pandang audiens?'
    },
    sampleMajors: [
      'Ilmu Komunikasi', 'Hubungan Masyarakat (Public Relations)', 'Jurnalistik',
      'Broadcasting (Penyiaran)', 'Periklanan (Advertising)', 'Manajemen Komunikasi',
      'Kajian Media dan Budaya', 'Televisi dan Film'
    ],
  },

  // --- SOSHUM: HUKUM & HUBUNGAN INTERNASIONAL ---
  {
    id: 'rec_law_ir',
    title: 'Ilmu Hukum & Hubungan Internasional',
    category: 'Soshum',
    cluster: 'Hukum & Diplomasi',
    headline: 'Menegakkan keadilan lewat sistem regulasi dan menavigasi dinamika politik global.',
    matchReason: 'Pisau analisismu yang tajam dalam membedah teks/kasus, ditunjang dengan kemampuan komunikasi argumentatif dan pikiran yang terstruktur, menempatkanmu dalam posisi ideal untuk bidang advokasi atau diplomasi.',
    matchScore: 87,
    alignedSignals: ['analytical', 'communication', 'structured', 'reflective', 'systems'],
    whatMaySuitYou: [
      'Berdebat secara elegan berdasarkan logika, bukti, dan aturan tertulis yang kuat.',
      'Membaca dan menganalisis literatur, dokumen perjanjian, atau naskah hukum yang padat.',
      'Mewakili kepentingan pihak lain (negara, institusi, atau individu) dalam forum atau perundingan.'
    ],
    whatMayChallengeYou: [
      'Beban membaca dan menghafal regulasi tertulis, konstitusi, atau sejarah global dalam jumlah masif.',
      'Frustrasi saat kebenaran idealis berbenturan dengan birokrasi atau sistem peradilan yang kaku.'
    ],
    microExperiment: {
      title: 'Analisis Debat Hukum/Politik',
      duration: '45 menit',
      actionableStep: 'Tonton rekaman debat diplomatik (misal sidang PBB) atau debat hukum (Moot Court). Identifikasi celah logika dari argumen salah satu pihak, dan tulis sanggahanmu sendiri.',
      reflectionQuestion: 'Apakah kamu merasa bersemangat saat berhasil membongkar cacat logika dari argumen lawanmu?'
    },
    sampleMajors: [
      'Ilmu Hukum', 'Hubungan Internasional', 'Kriminologi', 'Hukum Bisnis',
      'Hukum Tata Negara', 'Hukum Internasional', 'Hukum Pidana'
    ],
  },

  // --- SOSHUM: PSIKOLOGI & PERILAKU ---
  {
    id: 'rec_psychology',
    title: 'Psikologi & Ilmu Perilaku',
    category: 'Soshum',
    cluster: 'Humaniora & Psikologi',
    headline: 'Mempelajari cara kerja pikiran, emosi, dan memfasilitasi perkembangan mental manusia.',
    matchReason: 'Kombinasi luar biasa antara empati sosial, pikiran reflektif, dan rasa penasaran (curiosity) terhadap "mengapa manusia bertindak seperti itu" menjadikanmu pendengar dan analis perilaku yang hebat.',
    matchScore: 88,
    alignedSignals: ['social', 'reflective', 'analytical', 'curiosity', 'communication'],
    whatMaySuitYou: [
      'Mendengarkan keluh kesah orang lain dan membedahnya secara ilmiah untuk mencari akar masalah psikologis.',
      'Mengobservasi perilaku manusia, merancang asesmen kepribadian, atau intervensi klinis.',
      'Membantu individu atau organisasi mencapai kesejahteraan mental dan produktivitas maksimal.'
    ],
    whatMayChallengeYou: [
      'Risiko "compassion fatigue" (kelelahan emosional) karena terus menerus menyerap energi negatif/trauma klien.',
      'Menyadari bahwa ilmu psikologi penuh dengan abu-abu, tidak eksak seperti matematika (membutuhkan banyak statistika).'
    ],
    microExperiment: {
      title: 'Observasi Empatik Terstruktur',
      duration: '30 menit',
      actionableStep: 'Dengarkan cerita masalah teman tanpa memberikan solusi atau nasihat apa pun. Hanya gunakan teknik parafrase ("Jadi yang kamu rasakan adalah... karena...") untuk menggali lebih dalam.',
      reflectionQuestion: 'Apakah kamu merasa terpenuhi saat berhasil membuat orang lain merasa benar-benar dimengerti?'
    },
    sampleMajors: [
      'Psikologi', 'Bimbingan dan Konseling', 'Psikologi Klinis', 'Psikologi Pendidikan',
      'Psikologi Industri dan Organisasi'
    ],
  },

  // --- SOSHUM: SOSPOL ---
  {
    id: 'rec_sospol',
    title: 'Ilmu Sosial & Politik (FISIP)',
    category: 'Soshum',
    cluster: 'Pemerintahan & Dinamika Sosial',
    headline: 'Menganalisis struktur masyarakat, kebijakan publik, dan roda tata kelola negara.',
    matchReason: 'Kapasitas systems thinking-mu yang diterapkan pada sistem bermasyarakat (social), dipadukan dengan nalar analitis, menjadikanmu katalis penggerak perubahan masyarakat (agent of change).',
    matchScore: 86,
    alignedSignals: ['social', 'systems', 'analytical', 'leadership', 'communication'],
    whatMaySuitYou: [
      'Mengkritisi fenomena kemasyarakatan, ketimpangan, kemiskinan, atau kebijakan pemerintah.',
      'Merancang solusi di tingkat makro (kebijakan publik) yang dampaknya terasa bagi jutaan orang.',
      'Bekerja di lembaga pemerintahan, NGO/LSM, atau menjadi analis sosial politik.'
    ],
    whatMayChallengeYou: [
      'Dihadapkan pada birokrasi pemerintahan atau masalah sistemik yang perubahannya berjalan amat lambat.',
      'Berhadapan dengan perbedaan ideologi atau kepentingan (interest) yang bisa sangat mempolarisasi.'
    ],
    microExperiment: {
      title: 'Audit Kebijakan Sekitar',
      duration: '45 menit',
      actionableStep: 'Pilih satu masalah di fasilitas umum sekitarmu (misal: kemacetan atau pengelolaan sampah). Tuliskan siapa saja pihak yang diuntungkan dan dirugikan dari situasi saat ini.',
      reflectionQuestion: 'Apakah membedah hubungan sebab-akibat di dalam tata kelola masyarakat memicu insting kritis-mu?'
    },
    sampleMajors: [
      'Ilmu Politik', 'Sosiologi', 'Administrasi Negara / Administrasi Publik', 'Ilmu Pemerintahan',
      'Antropologi Sosial', 'Kesejahteraan Sosial', 'Pembangunan Sosial dan Kesejahteraan (PSdK)',
      'Ilmu Sejarah'
    ],
  },

  // --- SENI, DESAIN & KREATIF ---
  {
    id: 'rec_arts_design',
    title: 'Seni, Desain & Industri Kreatif',
    category: 'Soshum',
    cluster: 'Seni & Desain Kreatif',
    headline: 'Menggubah imajinasi visual, auditori, dan kinetik menjadi karya estetis yang bernilai.',
    matchReason: 'Kecenderungan eksplorasi imajinatif (creative) yang disokong oleh kecerdasan keruangan (spatial) dan dorongan otonomi tinggi (initiative) menempatkanmu kuat di spektrum seni/desain.',
    matchScore: 93,
    alignedSignals: ['creative', 'spatial', 'initiative', 'communication', 'curiosity'],
    whatMaySuitYou: [
      'Memiliki kebebasan tak terbatas untuk mengekspresikan ide menjadi karya visual, audio, atau produk nyata.',
      'Menerjemahkan identitas, emosi, atau pesan suatu merek/kampanye ke dalam medium seni.',
      'Lingkungan kerja yang cair, fleksibel, mengutamakan portofolio (karya nyata) di atas sekadar teori.'
    ],
    whatMayChallengeYou: [
      'Berhadapan dengan "Creative Block" atau kebutuhan menghasilkan inovasi brilian di bawah tenggat waktu ketat.',
      'Menerima kenyataan bahwa karya idealmu harus direvisi berkali-kali mengikuti selera klien/pasar.'
    ],
    microExperiment: {
      title: 'Brainstorming Sketsa Ide',
      duration: '45 menit',
      actionableStep: 'Pilih satu merek terkenal. Cobalah gambar (sketsa) ulang logonya atau buat ulang konsep post media sosialnya dengan gaya (style) yang sepenuhnya berbeda (misal dari formal menjadi futuristik).',
      reflectionQuestion: 'Apakah momen mengubah kanvas kosong menjadi konsep visual memberimu energi dan aliran keasyikan (flow)?'
    },
    sampleMajors: [
      'Desain Komunikasi Visual (DKV)', 'Desain Interior', 'Desain Produk', 'Seni Rupa Murni',
      'Kriya Seni', 'Seni Musik', 'Tata Busana (Fashion Design)', 'Fotografi', 'Animasi',
      'Teater dan Seni Pertunjukan', 'Desain Interaktif'
    ],
  },
  
  // --- KEPENDIDIKAN & KEGURUAN ---
  {
    id: 'rec_education',
    title: 'Kependidikan, Keguruan & Pelatihan',
    category: 'Interdisipliner',
    cluster: 'Pendidikan & Pengembangan Manusia',
    headline: 'Mencerdaskan generasi, merancang kurikulum pembelajaran, dan memfasilitasi transfer ilmu.',
    matchReason: 'Gabungan antara kecakapan interpersonal (social/collaboration) dan refleksi mendalam, menjadikanmu pembimbing atau mentor natural yang sabar dan visioner bagi perkembangan orang lain.',
    matchScore: 84,
    alignedSignals: ['social', 'collaboration', 'communication', 'reflective', 'adaptability'],
    whatMaySuitYou: [
      'Merasa puas saat melihat mata seseorang berbinar karena akhirnya memahami sebuah konsep sulit (momen "Aha!").',
      'Berada di depan kelas, memfasilitasi, atau memimpin grup kecil menuju satu pemahaman bersama.',
      'Merancang modul pembelajaran yang sistematis namun menyenangkan.'
    ],
    whatMayChallengeYou: [
      'Membutuhkan kesabaran ekstra menghadapi murid/peserta dengan tingkat pemahaman dan motivasi yang berbeda-beda.',
      'Tuntutan administratif kurikulum pendidikan yang terkadang kaku dan repetitif.'
    ],
    microExperiment: {
      title: 'Micro-Teaching',
      duration: '30 menit',
      actionableStep: 'Pilih satu konsep/materi pelajaran yang paling kamu kuasai. Coba ajarkan konsep itu ke orang awam (atau adikmu) dalam 5 menit, hanya dengan menggunakan analogi benda sehari-hari.',
      reflectionQuestion: 'Apakah kamu menikmati kepuasan batin ketika orang tersebut akhirnya berkata, "Oh, aku paham sekarang!"?'
    },
    sampleMajors: [
      'Pendidikan Guru Sekolah Dasar (PGSD)', 'Pendidikan Anak Usia Dini (PGPAUD)',
      'Pendidikan Matematika / Fisika / Biologi / Kimia', 'Pendidikan Bahasa Asing',
      'Pendidikan Bahasa & Sastra Indonesia', 'Pendidikan Luar Biasa (PLB)',
      'Teknologi Pendidikan', 'Bimbingan dan Konseling'
    ],
  },
  
  // --- SASTRA, BAHASA & BUDAYA ---
  {
    id: 'rec_literature_culture',
    title: 'Sastra, Bahasa, Filsafat & Budaya',
    category: 'Soshum',
    cluster: 'Humaniora & Kajian Budaya',
    headline: 'Membedah sejarah, kebahasaan, dan akar pemikiran yang membentuk peradaban manusia.',
    matchReason: 'Introspeksi diri (reflective) dan keluwesan dalam merangkai bahasa (communication) bersanding dengan keingintahuan mendalam terhadap akar budaya (curiosity).',
    matchScore: 83,
    alignedSignals: ['reflective', 'communication', 'curiosity', 'creative', 'analytical'],
    whatMaySuitYou: [
      'Tenggelam dalam literatur klasik, teks-teks sejarah, atau manuskrip kuno selama berjam-jam.',
      'Mempelajari bagaimana tata bahasa asing mencerminkan pola pikir masyarakat negaranya.',
      'Berpikir kritis mengenai etika, ontologi (keberadaan), dan makna hidup (filsafat).'
    ],
    whatMayChallengeYou: [
      'Beban membaca buku dan teks yang sangat tebal, sering kali dengan tata bahasa tingkat tinggi yang rumit.',
      'Sulitnya mendefinisikan jenjang karir korporat yang linier di awal kelulusan dibanding ilmu vokasi.'
    ],
    microExperiment: {
      title: 'Analisis Semantik/Budaya',
      duration: '45 menit',
      actionableStep: 'Ambil satu film atau novel berbahasa asing. Cobalah telaah 3 ungkapan atau peribahasa lokal di dalamnya yang tidak bisa diterjemahkan langsung ke bahasa Indonesia tanpa kehilangan maknanya.',
      reflectionQuestion: 'Apakah kamu terfasinasi melihat bagaimana bahasa mencerminkan jiwa suatu bangsa?'
    },
    sampleMajors: [
      'Sastra', 'Sastra Indonesia (Sasindo)', 'Pendidikan Bahasa Asing',
      'Linguistik (Ilmu Bahasa)', 'Arkeologi', 'Filsafat', 'Sejarah', 
      'Kajian Wilayah (Area Studies)', 'Sastra Daerah (Jawa/Sunda)'
    ],
  }
];

export const INTERDISCIPLINARY_PAIRS: InterdisciplinaryPair[] = [
  {
    id: 'pair_quant_creative',
    title: 'Penalaran Kuantitatif + Sensibilitas Kreatif',
    competencyA: 'quantitative',
    competencyB: 'creative',
    synthesisNarrative: 'Gabungan langka antara pemikiran matematis dan imajinasi liar. Kamu dapat melihat keindahan dalam angka, dan merancang seni berbasis algoritma.',
    fields: ['Creative Coder', 'Data Storyteller', 'UI/UX Engineer', 'Arsitek Parametrik'],
    conceptTitle: 'Konsep',
    experimentIdea: 'Ide Eksperimen'
  },
  {
    id: 'pair_systems_social',
    title: 'Pemikiran Sistem + Empati Sosial',
    competencyA: 'systems',
    competencyB: 'social',
    synthesisNarrative: 'Kamu memahami bagaimana komponen-komponen makro saling terhubung, sekaligus sangat peka terhadap elemen manusianya. Kamu mampu membangun sistem yang manusiawi.',
    fields: ['Perancang Kebijakan Publik', 'Manajer Produk Digital', 'Spesialis ESG (Environment, Social, Governance)', 'Konsultan Pengembangan Organisasi'],
    conceptTitle: 'Konsep',
    experimentIdea: 'Ide Eksperimen'
  },
  {
    id: 'pair_analytical_creative',
    title: 'Ketajaman Analitis + Eksplorasi Kreatif',
    competencyA: 'analytical',
    competencyB: 'creative',
    synthesisNarrative: 'Kamu membedah masalah secara logis lalu menyelesaikannya dengan cara yang sama sekali tidak terpikirkan orang lain (out of the box namun masuk akal).',
    fields: ['Growth Hacker', 'Desainer Strategi Bisnis', 'Creative Director', 'Spesialis Inovasi Produk'],
    conceptTitle: 'Konsep',
    experimentIdea: 'Ide Eksperimen'
  },
  {
    id: 'pair_spatial_scientific',
    title: 'Kecerdasan Keruangan + Metode Ilmiah',
    competencyA: 'spatial',
    competencyB: 'scientific',
    synthesisNarrative: 'Kamu mampu memvisualisasikan fenomena ilmiah tiga dimensi di dalam kepala, sangat vital untuk ilmu struktur tingkat tinggi.',
    fields: ['Desainer Obat / Peneliti Molekuler', 'Teknik Penerbangan', 'Arsitek Lanskap Lingkungan', 'Ahli Geofisika (Pemetaan Bumi)'],
    conceptTitle: 'Konsep',
    experimentIdea: 'Ide Eksperimen'
  },
  {
    id: 'pair_tech_comm',
    title: 'Kecerdasan Sistem + Komunikasi Persuasif',
    competencyA: 'systems',
    competencyB: 'communication',
    synthesisNarrative: 'Kamu mampu menguasai hal teknis yang rumit, lalu menerjemahkannya ke dalam bahasa manusia yang paling sederhana dan memikat.',
    fields: ['Tech Evangelist', 'Konsultan IT', 'Product Marketing Manager', 'Pengajar Teknologi'],
    conceptTitle: 'Konsep',
    experimentIdea: 'Ide Eksperimen'
  }
];


export interface SpecificMajor {
  id: string;
  name: string;
  name_en?: string;
  category: 'Saintek' | 'Soshum' | 'Interdisipliner';
  signals: CompetencyId[];
}

export const SPECIFIC_MAJORS: SpecificMajor[] = [
  // SAINTEK
  { id: 'm_kedokteran', name: 'Kedokteran', name_en: 'Medicine', category: 'Saintek', signals: ['scientific', 'analytical', 'social'] },
  { id: 'm_farmasi', name: 'Farmasi', name_en: 'Pharmacy', category: 'Saintek', signals: ['scientific', 'structured', 'analytical'] },
  { id: 'm_keperawatan', name: 'Keperawatan', name_en: 'Nursing', category: 'Saintek', signals: ['social', 'scientific', 'collaboration'] },
  { id: 'm_teknik_mesin', name: 'Teknik Mesin', name_en: 'Mechanical Engineering', category: 'Saintek', signals: ['spatial', 'systems', 'quantitative'] },
  { id: 'm_teknik_sipil', name: 'Teknik Sipil', name_en: 'Civil Engineering', category: 'Saintek', signals: ['spatial', 'structured', 'quantitative'] },
  { id: 'm_ilmu_komputer', name: 'Ilmu Komputer', name_en: 'Computer Science', category: 'Saintek', signals: ['analytical', 'systems', 'quantitative'] },
  { id: 'm_matematika', name: 'Matematika', name_en: 'Mathematics', category: 'Saintek', signals: ['quantitative', 'analytical', 'problem_solving'] },
  { id: 'm_statistika', name: 'Statistika', name_en: 'Statistics', category: 'Saintek', signals: ['quantitative', 'analytical', 'structured'] },
  { id: 'm_biologi', name: 'Biologi', name_en: 'Biology', category: 'Saintek', signals: ['scientific', 'curiosity', 'analytical'] },
  { id: 'm_arsitektur', name: 'Arsitektur', name_en: 'Architecture', category: 'Saintek', signals: ['spatial', 'creative', 'structured'] },
  { id: 'm_teknik_lingkungan', name: 'Teknik Lingkungan', name_en: 'Environmental Engineering', category: 'Saintek', signals: ['systems', 'scientific', 'analytical'] },
  { id: 'm_agribisnis', name: 'Agribisnis', name_en: 'Agribusiness', category: 'Saintek', signals: ['systems', 'leadership', 'social'] },
  { id: 'm_ilmu_gizi', name: 'Ilmu Gizi', name_en: 'Nutritional Sciences', category: 'Saintek', signals: ['scientific', 'social', 'analytical'] },
  { id: 'm_teknik_elektro', name: 'Teknik Elektro', name_en: 'Electrical Engineering', category: 'Saintek', signals: ['systems', 'quantitative', 'analytical'] },
  { id: 'm_kedokteran_gigi', name: 'Kedokteran Gigi', name_en: 'Dentistry', category: 'Saintek', signals: ['scientific', 'spatial', 'social'] },
  
  // SOSHUM
  { id: 'm_sosiologi', name: 'Sosiologi', name_en: 'Sociology', category: 'Soshum', signals: ['social', 'analytical', 'reflective'] },
  { id: 'm_antropologi', name: 'Antropologi', name_en: 'Anthropology', category: 'Soshum', signals: ['social', 'curiosity', 'reflective'] },
  { id: 'm_psikologi', name: 'Psikologi', name_en: 'Psychology', category: 'Soshum', signals: ['social', 'reflective', 'analytical'] },
  { id: 'm_ilmu_hukum', name: 'Ilmu Hukum', name_en: 'Law / Jurisprudence', category: 'Soshum', signals: ['analytical', 'structured', 'communication'] },
  { id: 'm_manajemen', name: 'Manajemen', name_en: 'Business Management', category: 'Soshum', signals: ['leadership', 'systems', 'communication'] },
  { id: 'm_ilmu_komunikasi', name: 'Ilmu Komunikasi', name_en: 'Communication Studies', category: 'Soshum', signals: ['communication', 'creative', 'social'] },
  { id: 'm_hi', name: 'Hubungan Internasional', name_en: 'International Relations', category: 'Soshum', signals: ['communication', 'analytical', 'social'] },
  { id: 'm_akuntansi', name: 'Akuntansi', name_en: 'Accounting', category: 'Soshum', signals: ['structured', 'quantitative', 'analytical'] },
  { id: 'm_sastra_indonesia', name: 'Sastra Indonesia (Sasindo)', name_en: 'Indonesian Literature (Sasindo)', category: 'Soshum', signals: ['communication', 'reflective', 'creative'] },
  { id: 'm_sastra', name: 'Sastra', name_en: 'Literature & Languages', category: 'Soshum', signals: ['communication', 'reflective', 'creative'] },
  { id: 'm_pendidikan_bahasa_asing', name: 'Pendidikan Bahasa Asing', name_en: 'Foreign Language Education', category: 'Interdisipliner', signals: ['communication', 'social', 'reflective'] },
  { id: 'm_ilmu_politik', name: 'Ilmu Politik', name_en: 'Political Science', category: 'Soshum', signals: ['systems', 'social', 'analytical'] },
  { id: 'm_kriminologi', name: 'Kriminologi', name_en: 'Criminology', category: 'Soshum', signals: ['analytical', 'curiosity', 'social'] },
  { id: 'm_administrasi_negara', name: 'Administrasi Negara', name_en: 'Public Administration', category: 'Soshum', signals: ['systems', 'structured', 'leadership'] },
  { id: 'm_ilmu_sejarah', name: 'Ilmu Sejarah', name_en: 'History', category: 'Soshum', signals: ['reflective', 'analytical', 'curiosity'] },
  { id: 'm_filsafat', name: 'Filsafat', name_en: 'Philosophy', category: 'Soshum', signals: ['reflective', 'analytical', 'curiosity'] },
  { id: 'm_bimbingan_konseling', name: 'Bimbingan Konseling', name_en: 'Guidance & Counseling', category: 'Soshum', signals: ['social', 'collaboration', 'reflective'] },

  // INTERDISIPLINER
  { id: 'm_sistem_informasi', name: 'Sistem Informasi', name_en: 'Information Systems', category: 'Interdisipliner', signals: ['systems', 'communication', 'analytical'] },
  { id: 'm_dkv', name: 'Desain Komunikasi Visual', name_en: 'Visual Communication Design', category: 'Interdisipliner', signals: ['creative', 'spatial', 'communication'] },
  { id: 'm_teknik_industri', name: 'Teknik Industri', name_en: 'Industrial Engineering', category: 'Interdisipliner', signals: ['systems', 'quantitative', 'social'] },
  { id: 'm_aktuaria', name: 'Aktuaria', name_en: 'Actuarial Science', category: 'Interdisipliner', signals: ['quantitative', 'analytical', 'structured'] },
  { id: 'm_bisnis_digital', name: 'Bisnis Digital', name_en: 'Digital Business', category: 'Interdisipliner', signals: ['systems', 'creative', 'leadership'] },
  { id: 'm_pwk', name: 'Perencanaan Wilayah & Kota', name_en: 'Urban & Regional Planning', category: 'Interdisipliner', signals: ['spatial', 'systems', 'social'] },
  { id: 'm_teknologi_pangan', name: 'Teknologi Pangan', name_en: 'Food Technology', category: 'Interdisipliner', signals: ['scientific', 'structured', 'quantitative'] },
  { id: 'm_desain_produk', name: 'Desain Produk', name_en: 'Product Design', category: 'Interdisipliner', signals: ['creative', 'spatial', 'problem_solving'] },
  { id: 'm_psikologi_konsumen', name: 'Manajemen Pemasaran', name_en: 'Marketing Management', category: 'Interdisipliner', signals: ['social', 'analytical', 'creative'] },
  { id: 'm_manajemen_rekayasa', name: 'Manajemen Rekayasa', name_en: 'Engineering Management', category: 'Interdisipliner', signals: ['systems', 'leadership', 'quantitative'] },
  { id: 'm_teknologi_pendidikan', name: 'Teknologi Pendidikan', name_en: 'Educational Technology', category: 'Interdisipliner', signals: ['communication', 'systems', 'social'] },
  { id: 'm_data_science', name: 'Data Science', name_en: 'Data Science', category: 'Interdisipliner', signals: ['quantitative', 'analytical', 'systems'] },
  { id: 'm_game_development', name: 'Game Development', name_en: 'Game Development', category: 'Interdisipliner', signals: ['creative', 'systems', 'spatial'] }
];
