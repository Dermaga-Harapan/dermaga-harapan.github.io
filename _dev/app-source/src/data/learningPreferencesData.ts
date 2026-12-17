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
    shortDescription: 'Kamu paling cepat paham kalau materinya ditampilkan dalam bentuk gambar, seperti bagan alur, warna, infografik, ilustrasi, atau video.',
    shortDescription_en: 'You grasp comprehensive concepts fastest when information is delivered through visual diagrams, infographics, 3D models, or video simulations.',
    studyTips: [
      'Buat peta pikiran dan pakai warna berbeda untuk merapikan catatan.',
      'Tonton video atau animasi tentang topiknya sebelum membaca bab yang panjang.',
      'Ubah rumus atau hubungan yang sulit dibayangkan menjadi gambar alur.'
    ],
    studyTips_en: [
      'Use visual mind maps and color-coded notes to organize key concepts.',
      'Watch concept animations or documentary explainers before reading dense textbooks.',
      'Translate formulas and abstract links into visible diagram flows.'
    ],
    reflectiveNote: 'Gambar membantumu cepat paham. Latih juga kemampuan menjelaskan gambar itu dengan kata-kata, baik lisan maupun tulisan.',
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
    shortDescription: 'Kamu mudah menangkap materi yang dijelaskan dengan suara. Mendengarkan guru, podcast, atau obrolan membuat ide lebih mudah kamu ingat.',
    shortDescription_en: 'You have high sensitivity to speech nuances, explanations, and dialogue. Interactive lectures, podcasts, and verbal reasoning solidify knowledge best for you.',
    studyTips: [
      'Rekam ringkasan materi dengan suaramu sendiri, lalu dengarkan lagi saat santai.',
      'Dengarkan podcast atau video penjelasan sebelum mulai topik baru.',
      'Bacakan poin-poin penting dengan suara keras.'
    ],
    studyTips_en: [
      'Record summary voice notes and re-listen to them during commutes or breaks.',
      'Use podcasts, audiobooks, and open lectures as warm-ups to new topics.',
      'Vocalize key points and explain summaries out loud to yourself.'
    ],
    reflectiveNote: 'Mendengarkan dengan baik adalah kekuatan yang berharga. Tambahkan catatan singkat atau gambar supaya detail penting tidak terlewat.',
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
    shortDescription: 'Materi baru terasa masuk akal saat kamu mencobanya sendiri: memegang alat, mencoba program, membongkar benda, atau praktik langsung di lapangan.',
    shortDescription_en: 'Theories click best when your hands physically manipulate tools, test live code, tinker with hardware, or conduct field simulations.',
    studyTips: [
      'Coba proyek kecil atau percobaan sederhana di rumah untuk menguji materi yang baru dibaca.',
      'Belajar lewat contoh kasus, simulasi, atau bermain peran.',
      'Selingi belajar yang lama dengan gerak ringan supaya tetap fokus.'
    ],
    studyTips_en: [
      'Build small hands-on mini-projects to test freshly learned theories.',
      'Use sandbox environments, simulations, and real-world testing.',
      'Take short physical walk breaks during intense study blocks to sustain focus.'
    ],
    reflectiveNote: 'Belajar sambil mencoba membuat materi lebih lama teringat. Tetap luangkan waktu memahami teori di balik praktikmu.',
    reflectiveNote_en: 'Learning by doing builds profound retention. Ensure you also allocate moments to anchor the theoretical principles behind your craft.',
    workActivityAlignment: 'Relevan dengan bidang bedah medis, teknik rekayasa mesin, robotika, kerja lapangan geologi/lingkungan, dan seni kriya pertunjukan.',
    workActivityAlignment_en: 'Directly applicable in surgery, mechanical and robotics engineering, field geology/ecology, and craftsmanship.'
  },
  3: {
    id: 'verbal_reading_writing',
    optionIndex: 3,
    label: 'Membaca materi teks mendalam, buku, dan menulis catatan intisari',
    label_en: 'Reading in-depth textual references and writing detailed synthesized notes',
    title: 'Membaca & Merangkum',
    title_en: 'Textual Literacy & Synthesis',
    primaryMode: 'Literasi Teks & Sintesis Konseptual',
    primaryMode_en: 'Textual Literacy & Conceptual Synthesis',
    shortDescription: 'Kamu suka membaca dengan tenang dan merangkum isinya dengan kata-katamu sendiri. Tulisan yang tertata membantumu memahami sebuah ide sampai dalam.',
    shortDescription_en: 'You thrive in focused solitude exploring books, literature, and drafting concise syntheses in your own words. Structured prose sharpens your conceptual depth.',
    studyTips: [
      'Bagi halaman catatan menjadi kolom: poin penting, penjelasan, dan ringkasan.',
      'Buat daftar istilah dan kalimat kunci untuk setiap bab.',
      'Tulis pendapat singkatmu di pinggir buku atau catatan setelah membaca.'
    ],
    studyTips_en: [
      'Adopt the Cornell note-taking method or 3-column synthesis frameworks.',
      'Curate personal glossaries of key terms and foundational thesis statements.',
      'Annotate margins with brief reflections immediately after finishing a chapter.'
    ],
    reflectiveNote: 'Kebiasaan membaca dengan teliti adalah bekal kuat untuk sekolah dan kuliah. Uji pemahamanmu dengan mencobanya pada contoh nyata.',
    reflectiveNote_en: 'Deep reading provides rigorous academic literacy. Challenge yourself to ground texts in practical real-world scenarios.',
    workActivityAlignment: 'Mendukung riset ilmiah, telaah kepatuhan hukum/legal, jurnalisme investigatif, penulisan kebijakan publik, dan analisis laporan keuangan.',
    workActivityAlignment_en: 'Supports scientific research, legal compliance, investigative journalism, policy writing, and financial auditing.'
  },
  4: {
    id: 'collaborative_peer_teaching',
    optionIndex: 4,
    label: 'Berdiskusi bersama teman dan saling menjelaskan konsep (Peer-Teaching)',
    label_en: 'Brainstorming with peers and explaining concepts mutually (Peer-Teaching)',
    title: 'Belajar Bareng Teman',
    title_en: 'Collaborative & Peer-Teaching',
    primaryMode: 'Sosial & Pengajaran Sejawat',
    primaryMode_en: 'Social Dialogue & Peer Mentoring',
    shortDescription: 'Kamu paling paham saat membagikan apa yang kamu pelajari. Menjelaskan materi ke teman atau berdiskusi dalam kelompok membuat pemahamanmu makin kuat.',
    shortDescription_en: 'Teaching and sharing is your highest path to mastery. When explaining ideas to peers or engaging in mutual critique, your comprehension solidifies.',
    studyTips: [
      'Buat kelompok belajar kecil dan bergantian menjelaskan materi.',
      'Jelaskan materi yang sulit seolah-olah kamu mengajari anak berumur 10 tahun.',
      'Adakan tanya jawab cepat dengan teman sebelum ulangan.'
    ],
    studyTips_en: [
      'Form targeted study pods with reciprocal teaching assignments.',
      'Apply the Feynman Technique: explain complex ideas in plain, everyday language.',
      'Conduct rapid peer Q&A rounds before assessments.'
    ],
    reflectiveNote: 'Mengajari orang lain adalah cara terbaik untuk benar-benar paham. Tetap sediakan waktu belajar sendiri untuk bagian yang rumit sebelum berdiskusi.',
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
    shortDescription: 'Kamu suka melihat contoh nyata dulu, seperti data, kejadian aneh, atau kasus sehari-hari, lalu menyimpulkan sendiri aturan di baliknya.',
    shortDescription_en: 'You prefer inductive exploration: looking at raw cases, anomalies, and empirical samples first, then inferring overarching laws and governing principles.',
    studyTips: [
      'Mulai dari contoh kasus atau contoh soal sebelum menghafal rumus.',
      'Bandingkan dua contoh untuk menemukan persamaan dan perbedaannya.',
      'Buat tabel perbandingan atau bagan sebab-akibat.'
    ],
    studyTips_en: [
      'Dissect tangible case studies before memorizing formal abstract equations.',
      'Contrast contrasting case pairs to pinpoint systemic nuances and anomalies.',
      'Draw cause-and-effect relationship matrices connecting variables.'
    ],
    reflectiveNote: 'Kebiasaan menyimpulkan dari contoh membuatmu jago memecahkan masalah. Hati-hati terlalu lama berpikir, dan ingat juga perasaan orang di balik data.',
    reflectiveNote_en: 'Your inductive acumen makes you an adept troubleshooter. Guard against over-analysis by balancing logic with human contexts.',
    workActivityAlignment: 'Krusial untuk data science, riset epidemiologi, analisis risiko pasar modal, diagnosis sistemik teknologi, dan kriminologi.',
    workActivityAlignment_en: 'Essential for data science, epidemiological research, capital risk modeling, systems diagnostics, and criminological inquiry.'
  },
  6: {
    id: 'reflective_philosophical',
    optionIndex: 6,
    label: 'Merenungkan makna mendalam, nilai etis, dan gambaran besar suatu ilmu',
    label_en: 'Contemplating ethical values, core principles, and the philosophical big picture',
    title: 'Merenung & Mencari Makna',
    title_en: 'Reflective & Conceptual Big Picture',
    primaryMode: 'Kontemplatif & Integrasi Nilai',
    primaryMode_en: 'Contemplative & Value Synthesis',
    shortDescription: 'Kamu semangat belajar kalau tahu *mengapa* sebuah ilmu penting, bagaimana sejarahnya, dan apa dampaknya bagi orang banyak. Kamu mencari makna, bukan sekadar hafalan.',
    shortDescription_en: 'You are energized by knowing *why* knowledge matters to humanity, its historical evolution, and its moral/societal implications beyond rote mechanics.',
    studyTips: [
      'Hubungkan setiap topik baru dengan pertanyaan baik-buruknya atau dampaknya bagi masyarakat.',
      'Tulis catatan harian tentang hubungan materi dengan cita-citamu.',
      'Baca kisah hidup penemu atau pemikir di balik materi yang sedang kamu pelajari.'
    ],
    studyTips_en: [
      'Connect new academic concepts to ethical questions and social impact.',
      'Keep a reflective intellectual journal contextualizing lessons to broader worldviews.',
      'Study the biographies and moral dilemmas of key pioneering thinkers.'
    ],
    reflectiveNote: 'Kemampuan melihat gambaran besar dan menimbang baik-buruk adalah pegangan yang kuat. Imbangi dengan kebiasaan langsung mengerjakan hal-hal kecil sehari-hari.',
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
    shortDescription: 'Kamu paling semangat belajar saat ada teka-teki atau masalah nyata yang harus dipecahkan. Kamu suka mencari jalan keluar yang bisa langsung dipakai.',
    shortDescription_en: 'Learning feels most rewarding when facing an authentic riddle or challenge to crack. You are driven by pragmatic, testable solutions.',
    studyTips: [
      'Ubah materi menjadi pertanyaan tantangan, misalnya "Bagaimana cara menyelesaikan...?"',
      'Ikut lomba pemecahan masalah, lomba studi kasus, atau lomba membuat aplikasi.',
      'Pecah masalah besar menjadi beberapa masalah kecil.'
    ],
    studyTips_en: [
      'Reframe theoretical chapters into actionable questions: "How might we resolve X?"',
      'Participate in case challenges, design hackathons, or policy simulations.',
      'Deconstruct complex dilemmas into modular, solvable components.'
    ],
    reflectiveNote: 'Pandai mencari jalan keluar adalah kekuatan besar. Luangkan juga waktu mendengarkan pendapat orang lain sebelum menjalankan solusimu.',
    reflectiveNote_en: 'Solutive sharpness is a prime asset in a rapidly changing world. Ensure you listen to stakeholder perspectives before finalizing fixes.',
    workActivityAlignment: 'Ideal untuk konsultasi manajemen, rekayasa perangkat lunak, manajemen krisis, kewirausahaan sosial, dan riset operasional.',
    workActivityAlignment_en: 'Ideal for management consulting, software systems engineering, crisis remediation, social entrepreneurship, and operations research.'
  }
};
