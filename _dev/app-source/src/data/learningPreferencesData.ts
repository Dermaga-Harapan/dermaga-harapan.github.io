export interface LearningStyleDetail {
  id: string;
  optionIndex: number;
  label: string;
  label_en: string;
  title: string;
  title_en: string;
  primaryMode: string;
  primaryMode_en: string;
  shortDescription: string;
  shortDescription_en: string;
  studyTips: string[];
  studyTips_en: string[];
  reflectiveNote: string;
  reflectiveNote_en: string;
  workActivityAlignment: string;
  workActivityAlignment_en: string;
}

export const LEARNING_STYLES: Record<number, LearningStyleDetail> = {
  0: {
    id: 'visual_demonstrative',
    optionIndex: 0,
    label: 'Melihat gambar, diagram, video, atau demonstrasi visual',
    label_en: 'Viewing diagrams, visual illustrations, infographics, or videos',
    title: 'Visual & Demonstratif',
    title_en: 'Visual & Demonstrative',
    primaryMode: 'Visual & Observasi Terstruktur',
    primaryMode_en: 'Visual & Structured Observation',
    shortDescription: 'Kamu paling cepat menangkap gambaran utuh ketika materi disajikan dalam format visual seperti diagram alur, skema warna, infografik, ilustrasi 3D, atau tayangan video simulasi.',
    shortDescription_en: 'You grasp comprehensive concepts fastest when information is delivered through visual diagrams, infographics, 3D models, or video simulations.',
    studyTips: [
      'Gunakan peta pikiran (mind mapping) dan kode warna untuk mengorganisasi catatan.',
      'Tonton video dokumenter atau animasi konsep sebelum membaca bab teori yang padat.',
      'Ubah rumus atau relasi abstrak menjadi sketsa alur yang dapat dilihat.'
    ],
    studyTips_en: [
      'Use visual mind maps and color-coded notes to organize key concepts.',
      'Watch concept animations or documentary explainers before reading dense textbooks.',
      'Translate formulas and abstract links into visible diagram flows.'
    ],
    reflectiveNote: 'Preferensi visual membantumu menyerap konsep awal dengan cepat. Di dunia perkuliahan dan karier, latih juga kemampuan mentranslasikan visual ini ke dalam penjelasan lisan dan dokumen tertulis.',
    reflectiveNote_en: 'Visual preferences aid fast initial absorption. In college and work, also practice translating these visuals into clear verbal presentations and written briefs.',
    workActivityAlignment: 'Sangat selaras dengan aktivitas perancangan desain, arsitektur, visualisasi data, pemodelan medis/anatomi, dan perencanaan tata ruang.',
    workActivityAlignment_en: 'Highly aligned with product design, architecture, data visualization, medical modeling, and spatial planning.'
  },
  1: {
    id: 'auditory_discussion',
    optionIndex: 1,
    label: 'Mendengarkan penjelasan, rekaman audio, atau podcast edukatif',
    label_en: 'Listening to verbal lectures, discussions, podcasts, or audiobooks',
    title: 'Auditori & Diskusi',
    title_en: 'Auditory & Discussion',
    primaryMode: 'Auditori & Interaksi Lisan',
    primaryMode_en: 'Auditory & Spoken Dialogue',
    shortDescription: 'Kamu memiliki kepekaan tinggi terhadap intonasi, ritme penjelasan, dan argumen lisan. Mendengarkan kuliah interaktif, podcast edukatif, atau dialog membuat ide-ide lebih membekas di ingatanmu.',
    shortDescription_en: 'You have high sensitivity to speech nuances, explanations, and dialogue. Interactive lectures, podcasts, and verbal reasoning solidify knowledge best for you.',
    studyTips: [
      'Rekam ringkasan materi dengan suaramu sendiri lalu dengarkan kembali saat waktu luang.',
      'Gunakan podcast, audiobook, atau kuliah terbuka sebagai pengantar topik baru.',
      'Latih diri membacakan poin-poin penting dengan suara terdengar (vocalizing).'
    ],
    studyTips_en: [
      'Record summary voice notes and re-listen to them during commutes or breaks.',
      'Use podcasts, audiobooks, and open lectures as warm-ups to new topics.',
      'Vocalize key points and explain summaries out loud to yourself.'
    ],
    reflectiveNote: 'Kekuatan pendengaran aktif adalah aset interpersonal yang luar biasa. Lengkapi gaya ini dengan teknik mencatat grafis atau poin penting agar tidak ada detail teknis yang terlewat.',
    reflectiveNote_en: 'Active listening is a standout interpersonal asset. Complement this with bulleted notes to ensure exact technical data points are captured.',
    workActivityAlignment: 'Sangat cocok untuk advokasi hukum, konseling, mediasi hubungan masyarakat, penyiaran media, dan kepemimpinan tim kolaboratif.',
    workActivityAlignment_en: 'Excellent for legal advocacy, counseling, public relations mediation, media broadcasting, and team leadership.'
  },
  2: {
    id: 'kinesthetic_practical',
    optionIndex: 2,
    label: 'Mencoba langsung dan mempraktikkannya dengan tangan',
    label_en: 'Experimenting hands-on and building practical prototypes directly',
    title: 'Kinestetik & Praktik Nyata',
    title_en: 'Kinesthetic & Hands-on Practice',
    primaryMode: 'Eksperimental & Hands-on Learning',
    primaryMode_en: 'Experiential & Hands-on Execution',
    shortDescription: 'Teori baru benar-benar terasa masuk akal bagimu ketika tanganmu sendiri memegang alat, mencoba kode program, membongkar benda, atau melakukan simulasi nyata di lapangan.',
    shortDescription_en: 'Theories click best when your hands physically manipulate tools, test live code, tinker with hardware, or conduct field simulations.',
    studyTips: [
      'Cari proyek mini atau eksperimen rumahan sederhana untuk menguji teori yang baru dibaca.',
      'Gunakan studi kasus berbasis simulasi atau permainan peran (role-playing).',
      'Beri jeda gerak fisik ringan saat sesi belajar panjang untuk menjaga fokus otak.'
    ],
    studyTips_en: [
      'Build small hands-on mini-projects to test freshly learned theories.',
      'Use sandbox environments, simulations, and real-world testing.',
      'Take short physical walk breaks during intense study blocks to sustain focus.'
    ],
    reflectiveNote: 'Belajar sambil berbuat (learning by doing) menghasilkan retensi yang sangat kuat. Pastikan kamu tetap meluangkan waktu merenungkan landasan teori di balik praktik yang kamu jalani.',
    reflectiveNote_en: 'Learning by doing builds profound retention. Ensure you also allocate moments to anchor the theoretical principles behind your craft.',
    workActivityAlignment: 'Relevan dengan bidang bedah medis, teknik rekayasa mesin, robotika, kerja lapangan geologi/lingkungan, dan seni kriya pertunjukan.',
    workActivityAlignment_en: 'Directly applicable in surgery, mechanical and robotics engineering, field geology/ecology, and craftsmanship.'
  },
  3: {
    id: 'verbal_reading_writing',
    optionIndex: 3,
    label: 'Membaca materi teks mendalam, buku, dan menulis catatan intisari',
    label_en: 'Reading in-depth textual references and writing detailed synthesized notes',
    title: 'Literasi & Sintesis Teks',
    title_en: 'Textual Literacy & Synthesis',
    primaryMode: 'Literasi Teks & Sintesis Konseptual',
    primaryMode_en: 'Textual Literacy & Conceptual Synthesis',
    shortDescription: 'Kamu menikmati keheningan saat menelusuri artikel, buku acuan, dan menyusun intisari dengan kata-katamu sendiri. Teks terstruktur membantumu memahami kedalaman logika suatu ide.',
    shortDescription_en: 'You thrive in focused solitude exploring books, literature, and drafting concise syntheses in your own words. Structured prose sharpens your conceptual depth.',
    studyTips: [
      'Gunakan metode Cornell Notes atau teknik ringkasan 3 kolom untuk mengorganisasi gagasan.',
      'Buat glosarium istilah dan kalimat kunci untuk setiap bab studi.',
      'Tuliskan refleksi singkat di margin buku atau catatan digital sehabis membaca.'
    ],
    studyTips_en: [
      'Adopt the Cornell note-taking method or 3-column synthesis frameworks.',
      'Curate personal glossaries of key terms and foundational thesis statements.',
      'Annotate margins with brief reflections immediately after finishing a chapter.'
    ],
    reflectiveNote: 'Ketelitian membaca teks mendalam memberimu fondasi literasi akademis yang kokoh. Cobalah menguji pemahamanmu dengan menerapkannya pada studi kasus praktis di dunia nyata.',
    reflectiveNote_en: 'Deep reading provides rigorous academic literacy. Challenge yourself to ground texts in practical real-world scenarios.',
    workActivityAlignment: 'Mendukung riset ilmiah, telaah kepatuhan hukum/legal, jurnalisme investigatif, penulisan kebijakan publik, dan analisis laporan keuangan.',
    workActivityAlignment_en: 'Supports scientific research, legal compliance, investigative journalism, policy writing, and financial auditing.'
  },
  4: {
    id: 'collaborative_peer_teaching',
    optionIndex: 4,
    label: 'Berdiskusi bersama teman dan saling menjelaskan konsep (Peer-Teaching)',
    label_en: 'Brainstorming with peers and explaining concepts mutually (Peer-Teaching)',
    title: 'Kolaboratif & Pengajaran Sejawat',
    title_en: 'Collaborative & Peer-Teaching',
    primaryMode: 'Sosial & Pengajaran Sejawat',
    primaryMode_en: 'Social Dialogue & Peer Mentoring',
    shortDescription: 'Bagi kamu, cara terbaik menguasai sesuatu adalah dengan membagikannya. Saat kamu menjelaskan suatu konsep kepada teman atau bertukar pandangan dalam kelompok, pemahamanmu teruji dan semakin matang.',
    shortDescription_en: 'Teaching and sharing is your highest path to mastery. When explaining ideas to peers or engaging in mutual critique, your comprehension solidifies.',
    studyTips: [
      'Bentuk kelompok belajar kecil (study group) dengan pembagian tugas mengajar silang.',
      'Gunakan Teknik Feynman: jelaskan konsep rumit seolah-olah kamu mengajari anak usia 10 tahun.',
      'Buat sesi tanya jawab tanya-jawab cepat sebelum menghadapi evaluasi.'
    ],
    studyTips_en: [
      'Form targeted study pods with reciprocal teaching assignments.',
      'Apply the Feynman Technique: explain complex ideas in plain, everyday language.',
      'Conduct rapid peer Q&A rounds before assessments.'
    ],
    reflectiveNote: 'Mengajar orang lain adalah puncak penguasaan materi. Tetap sediakan waktu belajar tenang sendirian untuk mendalami detail rumit sebelum membawanya ke sesi diskusi.',
    reflectiveNote_en: 'Peer teaching is mastery in action. Complement it with quiet solo preparation before joining group deliberations.',
    workActivityAlignment: 'Sangat relevan dengan manajemen talenta/HRD, psikologi pendidikan, kepelatihan (coaching), manajemen proyek tim, dan komunikasi korporasi.',
    workActivityAlignment_en: 'Vital for talent management, educational psychology, leadership coaching, project management, and corporate relations.'
  },
  5: {
    id: 'analytical_pattern_discovery',
    optionIndex: 5,
    label: 'Menganalisis contoh data, anomali, atau studi kasus sebelum memahami prinsipnya',
    label_en: 'Investigating empirical data samples, patterns, and case evidence inductively',
    title: 'Analitis & Pengenalan Pola',
    title_en: 'Analytical & Pattern Recognition',
    primaryMode: 'Induktif & Pengenalan Pola Berbasis Bukti',
    primaryMode_en: 'Inductive & Evidence-Based Discovery',
    shortDescription: 'Kamu lebih menyukai pendekatan induktif: melihat dulu contoh-contoh riil, data mentah, anomali, atau studi kasus nyata, baru kemudian menyimpulkan aturan atau prinsip umum di baliknya.',
    shortDescription_en: 'You prefer inductive exploration: looking at raw cases, anomalies, and empirical samples first, then inferring overarching laws and governing principles.',
    studyTips: [
      'Mulai belajar dari bedah kasus nyata atau contoh soal sebelum menghafal rumus formal.',
      'Bandingkan dua contoh yang berbeda untuk mengidentifikasi pola persamaan dan perbedaannya.',
      'Buat tabel perbandingan atau bagan sebab-akibat untuk menghubungkan variabel data.'
    ],
    studyTips_en: [
      'Dissect tangible case studies before memorizing formal abstract equations.',
      'Contrast contrasting case pairs to pinpoint systemic nuances and anomalies.',
      'Draw cause-and-effect relationship matrices connecting variables.'
    ],
    reflectiveNote: 'Kemampuan induktifmu membuatmu piawai dalam pemecahan masalah (problem solving). Waspadai kecenderungan overthinking dan luaskan perspektif dengan melihat faktor emosional manusia di balik data.',
    reflectiveNote_en: 'Your inductive acumen makes you an adept troubleshooter. Guard against over-analysis by balancing logic with human contexts.',
    workActivityAlignment: 'Krusial untuk data science, riset epidemiologi, analisis risiko pasar modal, diagnosis sistemik teknologi, dan kriminologi.',
    workActivityAlignment_en: 'Essential for data science, epidemiological research, capital risk modeling, systems diagnostics, and criminological inquiry.'
  },
  6: {
    id: 'reflective_philosophical',
    optionIndex: 6,
    label: 'Merenungkan makna mendalam, nilai etis, dan gambaran besar suatu ilmu',
    label_en: 'Contemplating ethical values, core principles, and the philosophical big picture',
    title: 'Reflektif & Sintesis Konseptual',
    title_en: 'Reflective & Conceptual Big Picture',
    primaryMode: 'Kontemplatif & Integrasi Nilai',
    primaryMode_en: 'Contemplative & Value Synthesis',
    shortDescription: 'Kamu termotivasi saat mengetahui *mengapa* suatu ilmu penting bagi kemanusiaan, bagaimana sejarahnya terbentuk, dan dampak etisnya bagi masyarakat luas. Kamu mencari makna, bukan sekadar hafalan teknis.',
    shortDescription_en: 'You are energized by knowing *why* knowledge matters to humanity, its historical evolution, and its moral/societal implications beyond rote mechanics.',
    studyTips: [
      'Hubungkan setiap topik baru dengan pertanyaan etis atau dampaknya pada masyarakat luas.',
      'Tuliskan jurnal refleksi tentang relevansi materi terhadap tujuan hidup pribadimu.',
      'Pelajari biografi tokoh penemu atau pemikir di balik konsep yang sedang dipelajari.'
    ],
    studyTips_en: [
      'Connect new academic concepts to ethical questions and social impact.',
      'Keep a reflective intellectual journal contextualizing lessons to broader worldviews.',
      'Study the biographies and moral dilemmas of key pioneering thinkers.'
    ],
    reflectiveNote: 'Pandangan helikopter dan kepekaan etis memberimu kompas moral yang kuat. Seimbangkan pemikiran filosofis ini dengan keterampilan eksekusi praktis sehari-hari.',
    reflectiveNote_en: 'Ethical awareness grants you a trustworthy moral compass. Balance abstract philosophy with disciplined execution in daily workflows.',
    workActivityAlignment: 'Sangat cocok untuk filsafat, sosiologi terapan, bioetika, tata kelola lingkungan, perumusan undang-undang, dan diplomasi internasional.',
    workActivityAlignment_en: 'Highly suited for applied sociology, bioethics, environmental governance, legislative policy drafting, and diplomacy.'
  },
  7: {
    id: 'problem_based_solving',
    optionIndex: 7,
    label: 'Menyelesaikan tantangan masalah nyata atau teka-teki logika yang belum terpecahkan',
    label_en: 'Tackling unsolved real-world challenges, logical puzzles, and practical dilemmas',
    title: 'Problem-Solving & Tantangan Nyata',
    title_en: 'Problem-Solving & Pragmatic Challenges',
    primaryMode: 'Pragmatis & Pemecahan Masalah Solutif',
    primaryMode_en: 'Pragmatic & Solution-Oriented Inquiry',
    shortDescription: 'Bagi kamu, belajar paling memuaskan ketika ada misteri atau masalah nyata yang harus dipecahkan. Kamu berorientasi pada pencarian solusi konkret yang bisa langsung diimplementasikan.',
    shortDescription_en: 'Learning feels most rewarding when facing an authentic riddle or challenge to crack. You are driven by pragmatic, testable solutions.',
    studyTips: [
      'Ubah materi teori menjadi daftar tantangan atau pertanyaan "Bagaimana kita bisa menyelesaikan...?"',
      'Ikuti kompetisi studi kasus, hackathon, atau simulasi pemecahan masalah sekolah.',
      'Latih pemecahan masalah dengan membagi problem besar menjadi sub-masalah kecil.'
    ],
    studyTips_en: [
      'Reframe theoretical chapters into actionable questions: "How might we resolve X?"',
      'Participate in case challenges, design hackathons, or policy simulations.',
      'Deconstruct complex dilemmas into modular, solvable components.'
    ],
    reflectiveNote: 'Ketajaman solutif adalah keunggulan utama dalam dunia yang serba berubah. Pastikan kamu meluangkan waktu untuk mendengarkan perspektif orang lain sebelum mengeksekusi solusi.',
    reflectiveNote_en: 'Solutive sharpness is a prime asset in a rapidly changing world. Ensure you listen to stakeholder perspectives before finalizing fixes.',
    workActivityAlignment: 'Ideal untuk konsultasi manajemen, rekayasa perangkat lunak, manajemen krisis, kewirausahaan sosial, dan riset operasional.',
    workActivityAlignment_en: 'Ideal for management consulting, software systems engineering, crisis remediation, social entrepreneurship, and operations research.'
  }
};
