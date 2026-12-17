import {
  AssessmentResult,
  CompetencyId,
  EducationStagePhase,
  HybridProfileInsight,
  ParentSummaryData,
  RiasecCode,
  SmkMajorMatchItem,
  StageGuidance,
  UserProfile,
  WeeklyMicroExperiment,
} from '../types';
import { COMPETENCIES } from './competenciesMeta';
import { INDONESIAN_MAJORS_CATALOG, MajorCatalogItem } from './indonesianMajorsCatalog';

export interface EverydayCompetencyTranslation {
  everydayName: string;
  everydayName_en: string;
  dailyHabit: string;
  dailyHabit_en: string;
  whenDrained: string;
  whenDrained_en: string;
  parentPhrase: string;
  parentPhrase_en: string;
}

export const EVERYDAY_COMPETENCY_TRANSLATIONS: Record<CompetencyId, EverydayCompetencyTranslation> = {
  analytical: {
    everydayName: 'Penalaran Analitis',
    everydayName_en: 'Analytical Reasoning',
    dailyHabit: 'Cepat menangkap kejanggalan dan suka bertanya "kenapa kok bisa begini?" sebelum langsung percaya.',
    dailyHabit_en: 'Quickly spots inconsistencies and asks why something happens before accepting answers.',
    whenDrained: 'Cepat jenuh jika disuruh menghafal aturan tanpa dijelaskan alasan logisnya.',
    whenDrained_en: 'Gets tired when asked to memorize rules without understanding the reason behind them.',
    parentPhrase: 'anak terbiasa berpikir runtut, kritis, dan tidak mudah ikut-ikutan sebelum memahami duduk perkaranya',
    parentPhrase_en: 'your child thinks carefully, looks for real reasons, and does not blindly follow trends',
  },
  quantitative: {
    everydayName: 'Jago Angka & Matematika',
    everydayName_en: 'Quantitative & Mathematical Reasoning',
    dailyHabit: 'Lebih percaya bukti nyata, perbandingan angka, atau hitung-hitungan logis daripada sekadar menebak.',
    dailyHabit_en: 'Trusts measurable facts, numbers, and logical comparisons over guesswork.',
    whenDrained: 'Kurang nyaman dengan penilaian yang serba abu-abu tanpa ukuran yang jelas.',
    whenDrained_en: 'Feels uncomfortable when standards are vague with no clear benchmark.',
    parentPhrase: 'anak peka terhadap perhitungan, data, dan pertimbangan untung-rugi yang masuk akal',
    parentPhrase_en: 'your child is attentive to numbers, patterns, and practical cost-benefit thinking',
  },
  spatial: {
    everydayName: 'Membayangkan Bentuk & Merakit',
    everydayName_en: 'Spatial & Engineering Reasoning',
    dailyHabit: 'Mudah membayangkan bentuk benda, denah, alur ruang, atau cara kerja alat secara visual.',
    dailyHabit_en: 'Easily pictures physical spaces, layouts, 3D objects, or how mechanisms fit together.',
    whenDrained: 'Cepat bosan jika belajar hanya lewat teks panjang tanpa gambar, sketsa, atau praktik benda nyata.',
    whenDrained_en: 'Loses focus when learning only from long text without visuals or hands-on models.',
    parentPhrase: 'anak mudah menangkap gambar ruang, bentuk fisik, desain, atau cara merakit sesuatu',
    parentPhrase_en: 'your child naturally grasps spatial layouts, physical design, and building things',
  },
  systems: {
    everydayName: 'Berpikir Runtut & Sistematis',
    everydayName_en: 'Systems & Algorithmic Thinking',
    dailyHabit: 'Suka melihat bagaimana bagian kecil saling terhubung, lalu mencari letak macetnya supaya sistem berjalan rapi.',
    dailyHabit_en: 'Likes seeing how parts connect and spotting bottlenecks so everything runs smoothly.',
    whenDrained: 'Kewalahan kalau kerja tim berantakan tanpa pembagian alur yang jelas.',
    whenDrained_en: 'Feels drained when group work is chaotic with no clear workflow.',
    parentPhrase: 'anak suka menyusun alur kerja yang rapi, logis, dan efisien dari awal sampai selesai',
    parentPhrase_en: 'your child likes building clear, logical, step-by-step workflows from start to finish',
  },
  scientific: {
    everydayName: 'Penasaran pada Sains & Alam',
    everydayName_en: 'Scientific & Empirical Inquiry',
    dailyHabit: 'Tertarik mengamati gejala alam, kesehatan, makhluk hidup, atau membuktikan dugaan lewat percobaan.',
    dailyHabit_en: 'Curious about nature, living systems, health, and testing ideas through real observation.',
    whenDrained: 'Kurang betah jika hanya diajak berdebat opini tanpa pembuktian nyata.',
    whenDrained_en: 'Dislikes endless opinion debates without real observation or evidence.',
    parentPhrase: 'anak punya rasa ingin tahu tinggi terhadap ilmu pengetahuan, alam, atau bidang kesehatan',
    parentPhrase_en: 'your child shows natural curiosity toward science, nature, and health topics',
  },
  creative: {
    everydayName: 'Kreatif & Kaya Ide',
    everydayName_en: 'Creative & Conceptual Exploration',
    dailyHabit: 'Sering punya sudut pandang berbeda, peka terhadap keindahan visual/cerita, dan senang membuat karya baru.',
    dailyHabit_en: 'Finds fresh angles, cares about aesthetics or stories, and enjoys creating original work.',
    whenDrained: 'Cepat layu kalau kegiatannya kaku, sama terus setiap hari, dan tidak memberi ruang berkreasi.',
    whenDrained_en: 'Loses spark in repetitive routines with zero room for personal expression.',
    parentPhrase: 'anak memiliki daya cipta, imajinasi, dan kepekaan rasa seni yang kuat',
    parentPhrase_en: 'your child brings fresh imagination, originality, and creative sensitivity',
  },
  social: {
    everydayName: 'Peka & Mudah Berempati',
    everydayName_en: 'Social Intelligence & Empathy',
    dailyHabit: 'Mudah membaca suasana hati teman, senang mendengarkan curhatan, dan peduli agar kelompok tetap rukun.',
    dailyHabit_en: 'Reads group mood well, listens warmly, and cares deeply about keeping people supported.',
    whenDrained: 'Terasa hampa jika harus bekerja sendirian terlalu lama tanpa menyentuh manfaat bagi orang lain.',
    whenDrained_en: 'Feels unfulfilled working in isolation with little human connection.',
    parentPhrase: 'anak punya kepekaan sosial tinggi, mudah berempati, dan tulus peduli pada orang lain',
    parentPhrase_en: 'your child has strong empathy, warmth, and genuine care for people around them',
  },
  communication: {
    everydayName: 'Pandai Menyampaikan Ide',
    everydayName_en: 'Communication & Idea Articulation',
    dailyHabit: 'Suka menerjemahkan hal rumit jadi bahasa sederhana lewat cerita, tulisan, presentasi, atau diskusi.',
    dailyHabit_en: 'Enjoys turning complex ideas into clear stories, writing, speaking, or discussion.',
    whenDrained: 'Merasa terkurung bila tidak diberi kesempatan menyampaikan pendapat atau berdialog.',
    whenDrained_en: 'Feels boxed in when given no space to speak, write, or exchange ideas.',
    parentPhrase: 'anak cakap menyampaikan gagasan lewat ucapan maupun tulisan sehingga mudah dipahami orang lain',
    parentPhrase_en: 'your child explains ideas clearly through speaking or writing so others understand easily',
  },
  structured: {
    everydayName: 'Tekun & Rapi Bekerja',
    everydayName_en: 'Structured Execution & Diligence',
    dailyHabit: 'Senang membuat daftar rencana, menjaga ketelitian detail, dan mengawal pekerjaan sampai tuntas.',
    dailyHabit_en: 'Likes checklists, careful details, and seeing tasks cleanly through to completion.',
    whenDrained: 'Stres jika terlalu banyak perubahan mendadak di menit-menit terakhir tanpa rencana.',
    whenDrained_en: 'Gets stressed by constant last-minute changes without a clear plan.',
    parentPhrase: 'anak teliti, tertib, dan dapat diandalkan untuk menyelesaikan tanggung jawab sampai tuntas',
    parentPhrase_en: 'your child is detail-oriented, organized, and dependable at finishing tasks',
  },
  reflective: {
    everydayName: 'Mengenal Diri & Memegang Nilai',
    everydayName_en: 'Self-Reflection & Ethical Wisdom',
    dailyHabit: 'Tidak terburu-buru ikut arus; senang memikirkan dampak baik-buruk dan kesesuaian dengan kata hati.',
    dailyHabit_en: 'Pauses before jumping in, weighing values, ethics, and long-term meaning.',
    whenDrained: 'Kurang cocok dengan lingkungan yang menuntut keputusan serba tergesa-gesa tanpa pertimbangan.',
    whenDrained_en: 'Feels uncomfortable in rushed environments that skip thoughtful reflection.',
    parentPhrase: 'anak bijak menimbang baik-buruknya sesuatu dan punya prinsip diri yang tenang',
    parentPhrase_en: 'your child reflects calmly on values and considers long-term consequences',
  },
  initiative: {
    everydayName: 'Inisiatif & Kemandirian',
    everydayName_en: 'Initiative & Autonomy',
    dailyHabit: 'Tidak pasif menunggu disuruh; langsung mencari jalan atau mencoba langkah kecil saat melihat masalah.',
    dailyHabit_en: 'Steps up to try a first move instead of waiting passively for instructions.',
    whenDrained: 'Cepat gelisah jika terlalu banyak aturan yang menghambat ruang gerak untuk mencoba hal baru.',
    whenDrained_en: 'Gets restless under overly strict micromanagement.',
    parentPhrase: 'anak punya inisiatif pribadi untuk bergerak mandiri tanpa harus terus diingatkan',
    parentPhrase_en: 'your child takes initiative independently without needing constant reminders',
  },
  adaptability: {
    everydayName: 'Mudah Menyesuaikan Diri',
    everydayName_en: 'Adaptability & Agility',
    dailyHabit: 'Cepat menyesuaikan diri saat suasana baru, rencana berubah, atau bertemu teman dengan latar berbeda.',
    dailyHabit_en: 'Adjusts smoothly when plans shift, tools change, or new teammates join.',
    whenDrained: 'Bosan dengan aturan yang sama sekali tidak boleh disesuaikan dengan kondisi lapangan.',
    whenDrained_en: 'Dislikes rigid rules that refuse to adapt to real situations.',
    parentPhrase: 'anak cepat beradaptasi dengan lingkungan baru dan tidak mudah panik saat rencana berubah',
    parentPhrase_en: 'your child adapts quickly to new situations and stays calm when plans shift',
  },
  persistence: {
    everydayName: 'Pantang Menyerah',
    everydayName_en: 'Persistence & Grit',
    dailyHabit: 'Mau terus mencoba dan memperbaiki kesalahan ketika tugas terasa sulit dan butuh waktu panjang.',
    dailyHabit_en: 'Keeps trying and refining mistakes even when tasks take time and patience.',
    whenDrained: 'Kehilangan semangat kalau hasil kerja kerasnya tidak dihargai prosesnya.',
    whenDrained_en: 'Loses motivation if effort and progress go completely unnoticed.',
    parentPhrase: 'anak memiliki daya tahan yang baik dan mau terus berusaha saat menghadapi materi sulit',
    parentPhrase_en: 'your child shows steady grit and keeps working through challenging tasks',
  },
  curiosity: {
    everydayName: 'Rasa Ingin Tahu Tinggi',
    everydayName_en: 'Curiosity & Exploration',
    dailyHabit: 'Suka mencari tahu hal baru di luar buku pelajaran, mencoba banyak topik, dan aktif bertanya.',
    dailyHabit_en: 'Eagerly explores topics beyond textbooks and asks open questions.',
    whenDrained: 'Cepat mati gaya kalau belajar hanya disuruh menelan satu sumber tanpa boleh bertanya.',
    whenDrained_en: 'Feels stifled when only allowed to follow one textbook without exploring.',
    parentPhrase: 'anak memiliki rasa ingin tahu yang luas dan senang belajar hal-hal baru secara mandiri',
    parentPhrase_en: 'your child is naturally curious and enjoys discovering new topics on their own',
  },
  problem_solving: {
    everydayName: 'Pintar Mencari Jalan Keluar',
    everydayName_en: 'Strategic Problem Solving',
    dailyHabit: 'Fokus mencari jalan keluar yang paling masuk akal saat ada masalah mendadak di tim atau tugas.',
    dailyHabit_en: 'Focuses calmly on finding realistic solutions when unexpected hurdles appear.',
    whenDrained: 'Kurang suka berlama-lama menyalahkan keadaan tanpa tindakan perbaikan.',
    whenDrained_en: 'Dislikes complaining about problems without taking steps to fix them.',
    parentPhrase: 'anak cenderung tenang mencari jalan keluar nyata ketika menghadapi kendala',
    parentPhrase_en: 'your child stays solution-focused and practical when obstacles show up',
  },
  leadership: {
    everydayName: 'Memimpin & Mengarahkan Tim',
    everydayName_en: 'Leadership & Vision',
    dailyHabit: 'Berani mengambil tanggung jawab mengoordinasikan tugas dan menjaga tujuan kelompok tetap jelas.',
    dailyHabit_en: 'Steps forward to coordinate people, divide roles, and keep the group moving forward.',
    whenDrained: 'Terasa berat kalau melihat kelompok kehilangan arah tapi tidak ada yang mau mengambil alih.',
    whenDrained_en: 'Gets frustrated when a team drifts aimlessly with no direction.',
    parentPhrase: 'anak berani mengambil peran penggerak dan membantu teman-temannya bekerja searah',
    parentPhrase_en: 'your child steps up to guide peers and keep shared goals on track',
  },
  collaboration: {
    everydayName: 'Kerja Sama Tim',
    everydayName_en: 'Collaboration & Partnership',
    dailyHabit: 'Terbuka mendengar ide teman lain dan nyaman menyelesaikan proyek bersama-sama.',
    dailyHabit_en: 'Welcomes teammates’ ideas and enjoys building things together.',
    whenDrained: 'Terasa kurang berenergi bila semua tugas harus dikerjakan dalam kesendirian total.',
    whenDrained_en: 'Feels less energized when forced to work completely alone all the time.',
    parentPhrase: 'anak mudah bekerja sama dalam kelompok dan terbuka menghargai pendapat orang lain',
    parentPhrase_en: 'your child cooperates well in teams and respects different viewpoints',
  },
};

export interface SmkCatalogEntry {
  id: string;
  name: string;
  name_en: string;
  cluster: string;
  cluster_en: string;
  dailyPractice: string;
  dailyPractice_en: string;
  relatedWork: string[];
  relatedWork_en: string[];
  primaryCompetencies: CompetencyId[];
  secondaryCompetencies: CompetencyId[];
  keywords: string[];
}

export const SMK_MAJORS_CATALOG: SmkCatalogEntry[] = [
  {
    id: 'smk_rpl',
    name: 'Rekayasa Perangkat Lunak / Gim (PPLG)',
    name_en: 'Software & Game Development (SMK)',
    cluster: 'Teknologi Informasi',
    cluster_en: 'Information Technology',
    dailyPractice: 'Banyak praktik membuat aplikasi web, logika pemrograman, aplikasi mobile, dan menguji alur program.',
    dailyPractice_en: 'Hands-on practice coding web apps, software logic, mobile tools, and debugging.',
    relatedWork: ['Junior Programmer', 'Pembuat Aplikasi & Web', 'Pengembang Gim'],
    relatedWork_en: ['Junior Programmer', 'Web & App Maker', 'Game Developer'],
    primaryCompetencies: ['systems', 'analytical', 'problem_solving'],
    secondaryCompetencies: ['quantitative', 'creative'],
    keywords: ['it', 'coding', 'program', 'software', 'informatika', 'komputer', 'game', 'aplikasi', 'rpl', 'pplg'],
  },
  {
    id: 'smk_tkj',
    name: 'Teknik Jaringan Komputer & Telekomunikasi (TJKT)',
    name_en: 'Computer Networking & Telecom (SMK)',
    cluster: 'Teknologi Informasi',
    cluster_en: 'Information Technology',
    dailyPractice: 'Merakit perangkat keras komputer, memasang jaringan internet, mengelola server, dan keamanan jaringan.',
    dailyPractice_en: 'Assembling hardware, configuring internet networks, managing servers, and security.',
    relatedWork: ['Teknisi Jaringan', 'IT Support', 'Administrator Sistem'],
    relatedWork_en: ['Network Technician', 'IT Support', 'System Administrator'],
    primaryCompetencies: ['systems', 'spatial', 'structured'],
    secondaryCompetencies: ['problem_solving', 'analytical'],
    keywords: ['jaringan', 'tkj', 'tjkt', 'komputer', 'teknisi', 'server', 'wifi', 'hardware', 'it'],
  },
  {
    id: 'smk_dkv',
    name: 'Desain Komunikasi Visual / Animasi (DKV)',
    name_en: 'Visual Communication Design & Animation (SMK)',
    cluster: 'Seni & Industri Kreatif',
    cluster_en: 'Arts & Creative Industry',
    dailyPractice: 'Praktik menggambar digital, desain poster, branding, foto-video, dan animasi 2D/3D.',
    dailyPractice_en: 'Digital illustration, poster design, branding, photography, video, and animation.',
    relatedWork: ['Desainer Grafis', 'Ilustrator / Animator', 'Kreator Konten Visual'],
    relatedWork_en: ['Graphic Designer', 'Illustrator / Animator', 'Visual Content Creator'],
    primaryCompetencies: ['creative', 'spatial', 'communication'],
    secondaryCompetencies: ['curiosity', 'adaptability'],
    keywords: ['desain', 'dkv', 'gambar', 'seni', 'animasi', 'grafis', 'kreatif', 'foto', 'video'],
  },
  {
    id: 'smk_broadcast',
    name: 'Broadcasting & Produksi Film / Konten',
    name_en: 'Broadcasting & Film Production (SMK)',
    cluster: 'Media & Komunikasi',
    cluster_en: 'Media & Communications',
    dailyPractice: 'Menulis naskah cerita, menyutradarai video pendek, tata kamera, dan penyuntingan audio-visual.',
    dailyPractice_en: 'Scriptwriting, short film production, camera work, and audio-video editing.',
    relatedWork: ['Editor Video', 'Kreator Media', 'Kru Produksi Acara'],
    relatedWork_en: ['Video Editor', 'Media Creator', 'Production Crew'],
    primaryCompetencies: ['communication', 'creative', 'collaboration'],
    secondaryCompetencies: ['initiative', 'adaptability'],
    keywords: ['film', 'video', 'youtube', 'konten', 'kamera', 'broadcast', 'komunikasi', 'media'],
  },
  {
    id: 'smk_akuntansi',
    name: 'Akuntansi dan Keuangan Lembaga (AKL)',
    name_en: 'Accounting & Institutional Finance (SMK)',
    cluster: 'Bisnis & Keuangan',
    cluster_en: 'Business & Finance',
    dailyPractice: 'Mencatat pembukuan usaha, menghitung laporan keuangan, pajak dasar, dan ketelitian data angka.',
    dailyPractice_en: 'Bookkeeping, financial reporting, basic taxation, and accurate numeric records.',
    relatedWork: ['Staf Keuangan & Pembukuan', 'Asisten Pajak', 'Admin Kas & Usaha'],
    relatedWork_en: ['Finance & Bookkeeping Staff', 'Tax Assistant', 'Business Admin'],
    primaryCompetencies: ['structured', 'quantitative', 'analytical'],
    secondaryCompetencies: ['persistence', 'reflective'],
    keywords: ['akuntansi', 'keuangan', 'uang', 'hitung', 'bank', 'pajak', 'akl', 'ekonomi'],
  },
  {
    id: 'smk_bdp',
    name: 'Bisnis Digital & Pemasaran (BDP)',
    name_en: 'Digital Business & Marketing (SMK)',
    cluster: 'Bisnis & Kewirausahaan',
    cluster_en: 'Business & Entrepreneurship',
    dailyPractice: 'Praktik jualan online, promosi media sosial, negosiasi pelanggan, dan membangun usaha rintisan.',
    dailyPractice_en: 'Online selling, social media promotion, customer negotiation, and mini entrepreneurship.',
    relatedWork: ['Wirausaha Muda', 'Admin Toko Online', 'Staf Pemasaran Digital'],
    relatedWork_en: ['Young Entrepreneur', 'E-Commerce Specialist', 'Digital Marketing Staff'],
    primaryCompetencies: ['communication', 'initiative', 'leadership'],
    secondaryCompetencies: ['adaptability', 'social'],
    keywords: ['bisnis', 'jualan', 'dagang', 'marketing', 'pemasaran', 'usaha', 'wirausaha', 'toko'],
  },
  {
    id: 'smk_mplb',
    name: 'Manajemen Perkantoran & Layanan Bisnis (MPLB)',
    name_en: 'Office Management & Business Services (SMK)',
    cluster: 'Tata Kelola & Layanan',
    cluster_en: 'Management & Services',
    dailyPractice: 'Mengelola surat-menyurat, arsip rapi, jadwal kegiatan kantor, dan pelayanan tamu profesional.',
    dailyPractice_en: 'Organizing records, scheduling, office operations, and professional client service.',
    relatedWork: ['Staf Administrasi Kantor', 'Asisten Operasional', 'Layanan Pelanggan'],
    relatedWork_en: ['Office Administrator', 'Operations Assistant', 'Client Service'],
    primaryCompetencies: ['structured', 'communication', 'collaboration'],
    secondaryCompetencies: ['social', 'problem_solving'],
    keywords: ['kantor', 'admin', 'sekretaris', 'manajemen', 'arsip', 'mplb', 'otkp'],
  },
  {
    id: 'smk_mekatronika',
    name: 'Teknik Elektronika / Mekatronika & Otomasi',
    name_en: 'Mechatronics & Industrial Automation (SMK)',
    cluster: 'Teknik & Rekayasa',
    cluster_en: 'Engineering & Mechanics',
    dailyPractice: 'Merakit rangkaian elektronik, sensor otomatis, robotika sederhana, dan pemeliharaan mesin.',
    dailyPractice_en: 'Building electronic circuits, sensors, basic robotics, and automated machine care.',
    relatedWork: ['Teknisi Otomasi', 'Teknisi Elektronika', 'Operator Mesin Cerdas'],
    relatedWork_en: ['Automation Technician', 'Electronics Technician', 'Smart Machine Operator'],
    primaryCompetencies: ['spatial', 'systems', 'problem_solving'],
    secondaryCompetencies: ['scientific', 'quantitative'],
    keywords: ['robot', 'elektronik', 'mesin', 'listrik', 'mekatronika', 'teknik', 'otomasi'],
  },
  {
    id: 'smk_otomotif',
    name: 'Teknik Otomotif / Kendaraan Ringan',
    name_en: 'Automotive Engineering (SMK)',
    cluster: 'Teknik & Rekayasa',
    cluster_en: 'Engineering & Mechanics',
    dailyPractice: 'Bengkel mesin kendaraan, membongkar pasang komponen, mendeteksi kerusakan, dan perawatan motor/mobil.',
    dailyPractice_en: 'Vehicle workshops, mechanical assembly, fault diagnosis, and engine maintenance.',
    relatedWork: ['Teknisi Bengkel & EV', 'Mekanik Profesional', 'Wirausaha Bengkel'],
    relatedWork_en: ['Automotive & EV Technician', 'Workshop Mechanic', 'Garage Entrepreneur'],
    primaryCompetencies: ['spatial', 'problem_solving', 'persistence'],
    secondaryCompetencies: ['systems', 'structured'],
    keywords: ['otomotif', 'mobil', 'motor', 'bengkel', 'mekanik', 'mesin', 'tkr'],
  },
  {
    id: 'smk_dpib',
    name: 'Desain Pemodelan & Informasi Bangunan (Arsitektur SMK)',
    name_en: 'Architectural Drafting & Building Modeling (SMK)',
    cluster: 'Arsitektur & Konstruksi',
    cluster_en: 'Architecture & Construction',
    dailyPractice: 'Menggambar denah rumah, rancangan bangunan 3D di komputer, dan menghitung bahan bangunan.',
    dailyPractice_en: 'Drafting house plans, 3D building CAD models, and estimating building materials.',
    relatedWork: ['Juru Gambar Arsitektur', 'Asisten Desain Interior', 'Pelaksana Lapangan'],
    relatedWork_en: ['Architectural Drafter', 'Interior Design Assistant', 'Site Supervisor'],
    primaryCompetencies: ['spatial', 'creative', 'structured'],
    secondaryCompetencies: ['quantitative', 'problem_solving'],
    keywords: ['arsitek', 'bangunan', 'denah', 'rumah', 'gambar teknik', 'interior', 'dpib', 'sipil'],
  },
  {
    id: 'smk_kesehatan',
    name: 'Asisten Keperawatan & Teknologi Farmasi',
    name_en: 'Nursing Assistant & Pharmacy Tech (SMK)',
    cluster: 'Kesehatan & Pelayanan Sosial',
    cluster_en: 'Health & Care Services',
    dailyPractice: 'Praktik dasar perawatan pasien, meracik sediaan farmasi dasar, dan ketelitian kesehatan.',
    dailyPractice_en: 'Basic patient care practice, introductory pharmacy compounding, and health hygiene.',
    relatedWork: ['Asisten Tenaga Kesehatan', 'Asisten Apoteker', 'Pendamping Klinik'],
    relatedWork_en: ['Healthcare Assistant', 'Pharmacy Assistant', 'Clinic Support'],
    primaryCompetencies: ['social', 'scientific', 'structured'],
    secondaryCompetencies: ['persistence', 'reflective'],
    keywords: ['perawat', 'dokter', 'kesehatan', 'farmasi', 'obat', 'klinik', 'rumah sakit', 'bidan'],
  },
  {
    id: 'smk_agribisnis',
    name: 'Agribisnis Tanaman & Teknologi Pangan',
    name_en: 'Agribusiness & Food Processing (SMK)',
    cluster: 'Alam, Pertanian & Pangan',
    cluster_en: 'Nature, Agriculture & Food',
    dailyPractice: 'Praktik budidaya tanaman modern, hidroponik, pengujian mutu pangan, dan pengolahan hasil panen.',
    dailyPractice_en: 'Modern crop cultivation, hydroponics, food quality checks, and harvest processing.',
    relatedWork: ['Teknisi Pertanian Modern', 'Pengolah Mutu Pangan', 'Wirausaha Agribisnis'],
    relatedWork_en: ['Modern Agri-Tech Specialist', 'Food Quality Staff', 'Agri-Entrepreneur'],
    primaryCompetencies: ['scientific', 'curiosity', 'persistence'],
    secondaryCompetencies: ['structured', 'problem_solving'],
    keywords: ['pertanian', 'tanaman', 'alam', 'pangan', 'makanan', 'kebun', 'hewan', 'agribisnis'],
  },
  {
    id: 'smk_perhotelan',
    name: 'Perhotelan & Usaha Layanan Pariwisata',
    name_en: 'Hospitality & Tourism Services (SMK)',
    cluster: 'Pariwisata & Pelayanan',
    cluster_en: 'Hospitality & Tourism',
    dailyPractice: 'Praktik melayani tamu hotel, tata graha, pemandu wisata, dan komunikasi bahasa asing.',
    dailyPractice_en: 'Guest hospitality practice, hotel operations, tour guiding, and service communication.',
    relatedWork: ['Staf Hotel & Resor', 'Pemandu Wisata', 'Koordinator Acara'],
    relatedWork_en: ['Hotel & Resort Staff', 'Tour Guide', 'Event Hospitality Coordinator'],
    primaryCompetencies: ['social', 'communication', 'adaptability'],
    secondaryCompetencies: ['collaboration', 'structured'],
    keywords: ['hotel', 'wisata', 'pariwisata', 'jalan-jalan', 'travel', 'layanan', 'bahasa'],
  },
  {
    id: 'smk_kuliner',
    name: 'Kuliner / Tata Boga',
    name_en: 'Culinary Arts & Food Service (SMK)',
    cluster: 'Kreatif & Layanan Jasa',
    cluster_en: 'Creative & Service Craft',
    dailyPractice: 'Praktik memasak dapur profesional, merancang resep kue/hidangan, dan mengelola usaha makanan.',
    dailyPractice_en: 'Professional kitchen practice, recipe design, pastry, and food business management.',
    relatedWork: ['Chef / Baker Muda', 'Pengembang Menu', 'Wirausaha Kuliner'],
    relatedWork_en: ['Junior Chef / Baker', 'Menu Developer', 'Culinary Entrepreneur'],
    primaryCompetencies: ['creative', 'structured', 'initiative'],
    secondaryCompetencies: ['spatial', 'collaboration'],
    keywords: ['masak', 'kue', 'kuliner', 'tata boga', 'chef', 'kafe', 'makanan', 'restoran'],
  },
];

export function resolveEducationStage(profile?: UserProfile): EducationStagePhase {
  if (!profile) return 'sma_final';
  const edu = (profile.educationLevel || '').toUpperCase();
  const grade = (profile.gradeLevel || '').toUpperCase();
  const cls = (profile.className || '').toUpperCase();

  if (
    edu === 'SMP' ||
    grade === 'SMP' ||
    cls.includes('7') ||
    cls.includes('8') ||
    cls.includes('9') ||
    grade.includes('KELAS 7') ||
    grade.includes('KELAS 8') ||
    grade.includes('KELAS 9')
  ) {
    return 'smp';
  }

  if (
    grade.includes('SMA-10') ||
    grade.includes('SMA-11') ||
    cls.includes('KELAS 10') ||
    cls.includes('KELAS 11') ||
    cls.startsWith('X ') ||
    cls.startsWith('XI ') ||
    cls === 'X' ||
    cls === 'XI' ||
    edu === 'SMK'
  ) {
    return 'sma_early';
  }

  return 'sma_final';
}

export function buildHybridInsight(
  scores: AssessmentResult['scores'],
  sortedCompetencies: CompetencyId[]
): HybridProfileInsight {
  const s = (id: CompetencyId) => scores[id]?.normalizedScore || 0;

  const riasecCandidates: Array<{
    code: RiasecCode;
    label: string;
    label_en: string;
    everydayMeaning: string;
    everydayMeaning_en: string;
    score: number;
  }> = [
    {
      code: 'R',
      label: 'Tipe Praktis & Lapangan',
      label_en: 'Practical Hands-On Maker',
      everydayMeaning: 'Senang praktik langsung dengan alat, mesin, benda nyata, atau aktivitas lapangan.',
      everydayMeaning_en: 'Enjoys working directly with tools, real objects, mechanisms, or outdoor tasks.',
      score: Math.round((s('spatial') * 0.45 + s('problem_solving') * 0.3 + s('persistence') * 0.25)),
    },
    {
      code: 'I',
      label: 'Tipe Pengulik & Penyelidik',
      label_en: 'Curious Investigator',
      everydayMeaning: 'Betah membedah teka-teki, meneliti data, dan mencari tahu kenapa sesuatu bekerja.',
      everydayMeaning_en: 'Loves dissecting puzzles, studying evidence, and discovering how things work.',
      score: Math.round((s('analytical') * 0.35 + s('scientific') * 0.3 + s('curiosity') * 0.2 + s('quantitative') * 0.15)),
    },
    {
      code: 'A',
      label: 'Tipe Perancang & Ekspresif',
      label_en: 'Creative Designer',
      everydayMeaning: 'Hidup saat membuat desain, cerita, visual, atau ide baru di luar pola biasa.',
      everydayMeaning_en: 'Thrives when crafting visuals, stories, designs, or original concepts.',
      score: Math.round((s('creative') * 0.5 + s('spatial') * 0.25 + s('communication') * 0.25)),
    },
    {
      code: 'S',
      label: 'Tipe Pendamping & Sosial',
      label_en: 'Empathetic Helper',
      everydayMeaning: 'Berenergi saat mengajar, mendengar, mendampingi, atau membantu kebutuhan orang lain.',
      everydayMeaning_en: 'Energized by teaching, listening, supporting, and uplifting others.',
      score: Math.round((s('social') * 0.45 + s('collaboration') * 0.3 + s('communication') * 0.25)),
    },
    {
      code: 'E',
      label: 'Tipe Penggerak & Pemimpin',
      label_en: 'Proactive Organizer',
      everydayMeaning: 'Berani mengambil kendali, meyakinkan orang lain, dan menggerakkan ide jadi proyek nyata.',
      everydayMeaning_en: 'Takes initiative to lead teams, persuade others, and launch projects.',
      score: Math.round((s('leadership') * 0.4 + s('initiative') * 0.35 + s('communication') * 0.25)),
    },
    {
      code: 'C',
      label: 'Tipe Teratur & Penjaga Rapi',
      label_en: 'Structured Planner',
      everydayMeaning: 'Nyaman bekerja dengan sistem jelas, catatan tertib, angka akurat, dan alur langkah pasti.',
      everydayMeaning_en: 'Comfortable with clear checklists, accurate numbers, and reliable routines.',
      score: Math.round((s('structured') * 0.5 + s('quantitative') * 0.25 + s('systems') * 0.25)),
    },
  ];

  const riasecTop = [...riasecCandidates].sort((a, b) => b.score - a.score).slice(0, 3);

  const top1Id = sortedCompetencies[0] || 'curiosity';
  const top1Score = s(top1Id);
  const top3Score = s(sortedCompetencies[2] || top1Id);
  const top5Score = s(sortedCompetencies[4] || top1Id);
  const spreadTop3 = top1Score - top3Score;
  const spreadTop5 = top1Score - top5Score;

  let scoreBalanceType: HybridProfileInsight['scoreBalanceType'] = 'multi_potential';
  let scoreBalanceHeadline = 'Minatmu Menyebar Seimbang (Multi-Potensial)';
  let scoreBalanceHeadline_en = 'Balanced Multi-Potential Profile';
  let scoreBalanceNote =
    'Selisih skor 3 kekuatan teratasmu cukup tipis. Ini BUKAN tanda kamu labil atau bingung—justru artinya kamu punya beberapa bakat sekaligus yang seru untuk dipadukan.';
  let scoreBalanceNote_en =
    'Your top 3 strengths are close in score. This is NOT a sign of confusion—it means you carry multiple complementary strengths you can combine.';

  if (spreadTop3 >= 16) {
    scoreBalanceType = 'sharp_focus';
    scoreBalanceHeadline = 'Arah Minatmu Sudah Terlihat Tajam';
    scoreBalanceHeadline_en = 'Distinct Focus Already Visible';
    scoreBalanceNote =
      'Ada 1–2 kebiasaan berpikir yang menonjol jauh di atas yang lain. Itu modal alami yang sangat jelas untuk dijadikan pegangan utama.';
    scoreBalanceNote_en =
      'One or two thinking habits stand out clearly above the rest, giving you a clear personal anchor.';
  } else if (spreadTop5 <= 12) {
    scoreBalanceType = 'broad_explorer';
    scoreBalanceHeadline = 'Rasa Ingin Tahumu Luas di Banyak Bidang';
    scoreBalanceHeadline_en = 'Broad & Curious Explorer';
    scoreBalanceNote =
      'Hampir semua aspek skornya merata dan tinggi. Kamu mudah tertarik mencoba banyak hal—kuncinya adalah menjajal 2–3 pengalaman kecil untuk tahu mana yang paling bikin betah.';
    scoreBalanceNote_en =
      'Your scores are evenly spread across many areas. Trying 2–3 small real activities will help you see which one feels best day to day.';
  }

  let workValue = {
    title: 'Menemukan Solusi yang Masuk Akal',
    title_en: 'Solving Meaningful Puzzles',
    description: 'Kamu paling puas kalau berhasil membongkar hal rumit menjadi solusi yang jelas dan terbukti.',
    description_en: 'You feel most rewarded when turning confusing problems into clear, workable answers.',
  };

  if (top1Id === 'social' || top1Id === 'collaboration' || top1Id === 'communication') {
    workValue = {
      title: 'Berdampak Langsung untuk Orang Lain',
      title_en: 'Making a Human Difference',
      description: 'Kamu paling semangat saat hasil kerjamu membuat orang lain merasa terbantu, terhubung, atau lebih paham.',
      description_en: 'You feel energized when your work helps, connects, or clarifies things for other people.',
    };
  } else if (top1Id === 'spatial') {
    workValue = {
      title: 'Membuat Sesuatu yang Benar-Benar Berfungsi',
      title_en: 'Building Things That Work',
      description: 'Kamu paling betah saat bisa merancang, merakit, atau memperbaiki sesuatu sampai benar-benar bekerja.',
      description_en: 'You thrive when you can design, assemble, or fix something until it truly works.',
    };
  } else if (top1Id === 'creative') {
    workValue = {
      title: 'Mewujudkan Ide Menjadi Karya Nyata',
      title_en: 'Turning Ideas Into Real Craft',
      description: 'Kamu paling betah jika diberi ruang membayangkan sesuatu dari nol lalu melihatnya berbentuk nyata.',
      description_en: 'You thrive when imagining something new and seeing it take real shape.',
    };
  } else if (top1Id === 'structured' || top1Id === 'systems') {
    workValue = {
      title: 'Keteraturan, Kejelasan & Hasil Tuntas',
      title_en: 'Clarity, Order & Reliable Results',
      description: 'Kamu merasa tenang dan puas ketika alur kerja tertata rapi dan tugas selesai tanpa berantakan.',
      description_en: 'You feel calm and accomplished when processes run cleanly and finish well.',
    };
  }

  return {
    riasecTop,
    workValue,
    scoreBalanceType,
    scoreBalanceHeadline,
    scoreBalanceHeadline_en,
    scoreBalanceNote,
    scoreBalanceNote_en,
    lowScoreGuidance:
      'Skor yang lebih kecil di grafik BUKAN berarti kamu tidak mampu atau dilarang masuk ke bidang itu. Itu hanya tanda bidang tersebut saat ini butuh energi ekstra dibanding kebiasaan alamimu.',
    lowScoreGuidance_en:
      'Lower scores do NOT mean you lack ability or cannot choose that field—they simply show where you spend more effort compared to your natural instincts.',
  };
}

export function buildStageGuidance(
  profile: UserProfile,
  scores: AssessmentResult['scores'],
  sortedCompetencies: CompetencyId[],
  topMajorName: string,
  topMajorNameEn: string,
  learningMode: string
): StageGuidance {
  const phase = resolveEducationStage(profile);
  const top1 = sortedCompetencies[0] || 'analytical';
  const top2 = sortedCompetencies[1] || 'curiosity';

  // Rank SMK majors for any student (especially vital for SMP)
  const smkMatches: SmkMajorMatchItem[] = SMK_MAJORS_CATALOG.map((smk) => {
    const primAvg =
      smk.primaryCompetencies.reduce((acc, c) => acc + (scores[c]?.normalizedScore || 0), 0) /
      smk.primaryCompetencies.length;
    const secAvg =
      smk.secondaryCompetencies.reduce((acc, c) => acc + (scores[c]?.normalizedScore || 0), 0) /
      smk.secondaryCompetencies.length;
    const bonus =
      (smk.primaryCompetencies.includes(top1) ? 8 : 0) +
      (smk.primaryCompetencies.includes(top2) ? 5 : 0);
    const matchScore = Math.min(97, Math.max(45, Math.round(primAvg * 0.65 + secAvg * 0.25 + bonus)));
    const t1 = EVERYDAY_COMPETENCY_TRANSLATIONS[smk.primaryCompetencies[0]];
    const t2 = EVERYDAY_COMPETENCY_TRANSLATIONS[smk.primaryCompetencies[1] || smk.primaryCompetencies[0]];

    return {
      id: smk.id,
      name: smk.name,
      name_en: smk.name_en,
      cluster: smk.cluster,
      cluster_en: smk.cluster_en,
      whyFit: `Cocok karena kamu menonjol di sisi "${t1.everydayName.toLowerCase()}" dan "${t2.everydayName.toLowerCase()}".`,
      whyFit_en: `Fits your strengths in "${t1.everydayName_en}" and "${t2.everydayName_en}".`,
      dailyPractice: smk.dailyPractice,
      dailyPractice_en: smk.dailyPractice_en,
      relatedWork: smk.relatedWork,
      relatedWork_en: smk.relatedWork_en,
      matchScore,
    };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);

  // Determine SMP SMA vs SMK recommendation
  const handsOnScore =
    ((scores.spatial?.normalizedScore || 0) +
      (scores.creative?.normalizedScore || 0) +
      (scores.structured?.normalizedScore || 0) +
      (scores.systems?.normalizedScore || 0)) /
    4;
  const theoreticalScore =
    ((scores.analytical?.normalizedScore || 0) +
      (scores.scientific?.normalizedScore || 0) +
      (scores.reflective?.normalizedScore || 0) +
      (scores.curiosity?.normalizedScore || 0)) /
    4;

  const prefersPractice =
    learningMode.toLowerCase().includes('praktik') ||
    learningMode.toLowerCase().includes('visual') ||
    learningMode.toLowerCase().includes('hands-on');

  let recommendedTrack: 'SMA' | 'SMK' | 'SMA atau SMK' = 'SMA atau SMK';
  let recommendedTrack_en: 'SMA (General High School)' | 'SMK (Vocational High School)' | 'SMA or SMK (Both Fit Well)' =
    'SMA or SMK (Both Fit Well)';
  let trackHeadline = 'Keduanya Cocok — Tinggal Pilih Sesuai Rencana Setelah Lulus';
  let trackHeadline_en = 'Both SMA & SMK Fit — Choose Based on Your Post-School Goal';
  let trackReasoning =
    'Kamu punya bekal berpikir yang cukup lentur. Pilih SMA kalau ingin menjaga pintu kuliah tetap terbuka lebar, atau pilih SMK kalau lebih bersemangat langsung belajar praktik keahlian spesifik.';
  let trackReasoning_en =
    'Your thinking habits are flexible. Choose SMA to keep broad university paths open, or SMK if you prefer diving straight into practical career skills.';

  if (handsOnScore - theoreticalScore >= 6 && prefersPractice) {
    recommendedTrack = 'SMK';
    recommendedTrack_en = 'SMK (Vocational High School)';
    trackHeadline = 'Lebih Cepat Hidup di Jalur Praktik (SMK Nyambung Banget)';
    trackHeadline_en = 'Hands-On Vocational Path (SMK) Matches Your Energy';
    trackReasoning =
      'Pola pilihanmu menunjukkan kamu lebih cepat paham lewat praktik langsung, merakit, mendesain, atau membuat karya nyata dibanding terlalu lama duduk di teori abstrak. SMK tetap bisa melanjutkan kuliah juga setelah lulus.';
    trackReasoning_en =
      'Your choices show you learn fastest through hands-on practice, building, or creating real projects rather than long abstract theory. Remember, SMK graduates can still go to college too.';
  } else if (theoreticalScore - handsOnScore >= 6) {
    recommendedTrack = 'SMA';
    recommendedTrack_en = 'SMA (General High School)';
    trackHeadline = 'Lebih Leluasa Berkembang di Jalur SMA';
    trackHeadline_en = 'Academic High School (SMA) Gives You Room to Grow';
    trackReasoning =
      'Kamu senang mendalami alasan di balik konsep, membandingkan banyak ide, dan belum terburu-buru dikunci ke satu keterampilan sempit. SMA memberi waktu 3 tahun untuk mematangkan pilihan jurusan kuliah.';
    trackReasoning_en =
      'You enjoy understanding underlying concepts and keeping multiple subjects open before narrowing into one specialty. SMA gives you space to explore before college.';
  }

  const smaFocusNote =
    top1 === 'analytical' || top1 === 'quantitative' || top1 === 'scientific' || top1 === 'systems'
      ? 'Kalau masuk SMA, nanti kamu bakal nyaman memilih kelompok mapel penguat IPA/Teknologi (seperti Matematika Lanjut, Fisika, Kimia, Biologi, atau Informatika).'
      : top1 === 'social' || top1 === 'communication' || top1 === 'leadership'
        ? 'Kalau masuk SMA, nanti kamu bakal nyaman memilih kelompok mapel penguat Sosial/Bahasa (seperti Ekonomi, Sosiologi, Geografi, atau Bahasa Lanjut).'
        : 'Kalau masuk SMA, kamu punya ruang bagus memadukan mapel pilihan lintas minat (misal gabungan Seni/Informatika dengan Ekonomi atau Sosial).';

  const smaFocusNote_en =
    top1 === 'analytical' || top1 === 'quantitative' || top1 === 'scientific' || top1 === 'systems'
      ? 'In SMA, you will likely enjoy STEM electives such as Advanced Math, Physics, Biology, Chemistry, or Informatics.'
      : 'In SMA, you can explore Social/Language or mixed electives such as Economics, Sociology, Communication, or Design & Computing.';

  // SMA 10-11 Kurikulum Merdeka recommended elective subjects
  const subjectPool: Array<{
    cond: boolean;
    subject: string;
    subject_en: string;
    reason: string;
    reason_en: string;
  }> = [
    {
      cond: (scores.systems?.normalizedScore || 0) >= 60 || (scores.analytical?.normalizedScore || 0) >= 65,
      subject: 'Informatika & Koding Dasar',
      subject_en: 'Informatics & Computing',
      reason: 'Mengasah cara berpikir alur logika dan pemecahan masalah terstruktur yang paling sering muncul di hasilmu.',
      reason_en: 'Builds on your structured logic and problem-solving strengths.',
    },
    {
      cond: (scores.quantitative?.normalizedScore || 0) >= 60,
      subject: 'Matematika Tingkat Lanjut',
      subject_en: 'Advanced Mathematics',
      reason: 'Membuka jalan lebar untuk jurusan teknik, ekonomi kuantitatif, statistika, maupun ilmu data.',
      reason_en: 'Keeps engineering, finance, statistics, and data science doors open.',
    },
    {
      cond: (scores.scientific?.normalizedScore || 0) >= 60,
      subject: 'Biologi atau Kimia',
      subject_en: 'Biology or Chemistry',
      reason: 'Nyambung dengan ketertarikanmu mengamati gejala alam, kehidupan, pangan, atau dunia kesehatan.',
      reason_en: 'Supports your curiosity in nature, life sciences, food, or health fields.',
    },
    {
      cond: (scores.spatial?.normalizedScore || 0) >= 62,
      subject: 'Fisika',
      subject_en: 'Physics',
      reason: 'Menyalurkan kepekaan ruang, bentuk, dan cara kerja benda nyata.',
      reason_en: 'Channels your sense of space, shape and how real objects work.',
    },
    {
      cond: (scores.social?.normalizedScore || 0) >= 60 || (scores.reflective?.normalizedScore || 0) >= 60,
      subject: 'Sosiologi atau Antropologi',
      subject_en: 'Sociology or Anthropology',
      reason: 'Mendukung kepekaanmu membaca perilaku manusia, dinamika kelompok, dan masalah masyarakat.',
      reason_en: 'Matches your empathy and curiosity about human behavior and society.',
    },
    {
      cond: (scores.leadership?.normalizedScore || 0) >= 58 || (scores.quantitative?.normalizedScore || 0) >= 55,
      subject: 'Ekonomi',
      subject_en: 'Economics',
      reason: 'Pas untuk melatih cara pandang strategi usaha, keuangan, dan pengambilan keputusan nyata.',
      reason_en: 'Great for practical business, finance, and decision-making.',
    },
    {
      cond: (scores.communication?.normalizedScore || 0) >= 60 || (scores.creative?.normalizedScore || 0) >= 60,
      subject: 'Bahasa Asing / Sastra / Seni & Prakarya',
      subject_en: 'Languages / Literature / Creative Arts',
      reason: 'Menajamkan kemampuan bercerita, menyampaikan ide, dan merancang karya kreatif.',
      reason_en: 'Sharpens your storytelling, presentation, and creative expression.',
    },
  ];

  const pickedSubjects = subjectPool
    .filter((x) => x.cond)
    .slice(0, 4)
    .map(({ subject, subject_en, reason, reason_en }) => ({
      subject,
      subject_en,
      reason,
      reason_en,
    }));

  if (pickedSubjects.length < 3) {
    const haveSubjects = pickedSubjects.map((x) => x.subject.toLowerCase()).join(' | ');
    pickedSubjects.push(...[
      {
        subject: 'Informatika',
        subject_en: 'Informatics',
        reason: 'Keterampilan digital hampir selalu berguna di jurusan apa pun nanti.',
        reason_en: 'Digital skills help across almost every modern study track.',
      },
      {
        subject: 'Ekonomi atau Sosiologi',
        subject_en: 'Economics or Sociology',
        reason: 'Memberi wawasan praktis tentang cara masyarakat dan dunia kerja bergerak.',
        reason_en: 'Gives practical perspective on how society and workplaces operate.',
      },
    ].filter((x) => !haveSubjects.includes(x.subject.split(' ')[0].toLowerCase())));
  }

  const extracurricularIdeas =
    top1 === 'social' || top1 === 'communication' || top1 === 'leadership'
      ? [
          'OSIS / MPK atau panitia acara sekolah (latih koordinasi dan komunikasi nyata)',
          'Klub debat, jurnalistik sekolah, atau mading/konten media sekolah',
          'Kegiatan relawan sosial atau kelompok sebaya',
        ]
      : top1 === 'spatial'
        ? [
            'Klub robotik, maket, atau tim teknik sekolah',
            'Lomba rancang bangun, desain produk, atau maket arsitektur',
            'Proyek kecil merakit atau memperbaiki alat di rumah, dengan pendamping',
          ]
      : top1 === 'creative'
        ? [
            'Ekstrakurikuler desain grafis, fotografi, film pendek, atau majalah sekolah',
            'Tim dekorasi / dokumentasi acara sekolah',
            'Lomba karya cipta visual atau desain produk sederhana',
          ]
        : [
            'Klub karya ilmiah remaja (KIR), riset sederhana, atau olimpiade sains',
            'Klub robotik, coding, atau tim teknologi sekolah',
            'Proyek mini mandiri membuat alat/aplikasi/analisis kecil',
          ];

  const extracurricularIdeas_en =
    top1 === 'social' || top1 === 'communication' || top1 === 'leadership'
      ? [
          'Student council or school event committee',
          'Debate club, school journalism, or campus media team',
          'Community volunteering or peer mentoring',
        ]
      : top1 === 'spatial'
        ? [
            'Robotics, model-making, or school engineering team',
            'Design-and-build, product design, or architecture model competitions',
            'Small projects assembling or fixing things at home, with supervision',
          ]
      : top1 === 'creative'
        ? [
            'Visual design, photography, short film, or school publication club',
            'Event creative & documentation team',
            'Creative poster or product design competitions',
          ]
        : [
            'Youth science club (KIR) or school research group',
            'Robotics, coding, or tech builder club',
            'Small personal projects solving everyday problems',
          ];

  // Personalized 3 Weekly Micro-Experiments (Zero cost, can be done alone without BK)
  const weeklyExperiments = buildWeeklyExperiments(phase, top1, top2, smkMatches[0]?.name || topMajorName);

  const phaseLabel =
    phase === 'smp'
      ? 'Fase SMP (Persiapan Pilih SMA / SMK)'
      : phase === 'sma_early'
        ? 'Fase SMA/SMK Kelas 10–11 (Mapel & Eksplorasi)'
        : 'Fase Kelas 12 / Gap Year (Arah Kuliah & Karier)';

  const phaseLabel_en =
    phase === 'smp'
      ? 'Junior High (Choosing SMA vs SMK)'
      : phase === 'sma_early'
        ? 'High School Grade 10–11 (Electives & Exploration)'
        : 'Grade 12 / Gap Year (College & Career Transition)';

  return {
    phase,
    phaseLabel,
    phaseLabel_en,
    smpTrack:
      phase === 'smp'
        ? {
            recommendedTrack,
            recommendedTrack_en,
            trackHeadline,
            trackHeadline_en,
            trackReasoning,
            trackReasoning_en,
            smaFocusNote,
            smaFocusNote_en,
            smkMajors: smkMatches,
          }
        : undefined,
    smaEarly:
      phase === 'sma_early'
        ? {
            headline: `Bekal Utama Selama Kelas 10–11 Menuju Bidang ${topMajorName}`,
            headline_en: `Key Focus in Grades 10–11 Toward ${topMajorNameEn}`,
            recommendedSubjects: pickedSubjects.slice(0, 4).map(({ subject, subject_en, reason, reason_en }) => ({
              subject,
              subject_en,
              reason,
              reason_en,
            })),
            extracurricularIdeas,
            extracurricularIdeas_en,
            earlyCollegeBridge: `Kamu tidak perlu mengunci mati 1 jurusan kuliah sekarang. Cukup jaga nilai di mapel kunci di atas dan uji ketertarikanmu lewat 1–2 kegiatan nyata tiap semester.`,
            earlyCollegeBridge_en: `You do not need to lock in one major today. Focus on those core electives and test your interest through 1–2 real activities each semester.`,
          }
        : undefined,
    smaFinalNote:
      phase === 'sma_final'
        ? {
            headline: '3 Jalur Pendidikan Tinggi di Indonesia yang Bisa Kamu Pertimbangkan',
            headline_en: '3 Higher-Education Pathways in Indonesia to Consider',
            pathOptions: [
              {
                title: 'Sarjana (S1 Akademik — PTN / PTS)',
                title_en: 'Bachelor Degree (S1 Academic)',
                desc: 'Kuat di teori, riset, dan fleksibilitas lintas karier. Cocok jika kamu suka mendalami konsep sebelum praktik.',
                desc_en: 'Strong in theory, research, and broad long-term career flexibility.',
              },
              {
                title: 'Vokasi / Politeknik (D3 / D4 Sarjana Terapan)',
                title_en: 'Vocational / Polytechnic (D3 / D4)',
                desc: 'Sekitar 60–70% porsinya praktik lapangan dan siap kerja. Pilihan cerdas kalau kamu cepat bosan dengan teori murni.',
                desc_en: 'Roughly 60–70% hands-on applied work, great if you prefer real practice over theory.',
              },
              {
                title: 'Sekolah Kedinasan & Beasiswa Ikatan',
                title_en: 'Civil / Specialized Academies & Scholarships',
                desc: 'Menawarkan struktur jelas dan kepastian biaya/penempatan, menuntut ketekunan dan kedisiplinan tinggi.',
                desc_en: 'Structured training with clear career tracks, requiring steady discipline.',
              },
            ],
          }
        : undefined,
    weeklyExperiments,
  };
}

function buildWeeklyExperiments(
  phase: EducationStagePhase,
  top1: CompetencyId,
  _top2: CompetencyId,
  targetLabel: string
): WeeklyMicroExperiment[] {
  const exp1ByStrength: Record<CompetencyId, WeeklyMicroExperiment> = {
    analytical: {
      id: 'exp_analytical',
      title: 'Bedah 1 Masalah Sehari-hari di Sekitarmu',
      title_en: 'Break Down 1 Everyday Problem Around You',
      duration: '20 menit minggu ini',
      duration_en: '20 mins this week',
      howToDoIt: 'Pilih satu hal yang sering bikin repot di rumah atau sekolah (misal antrean kantin atau cara belajar yang bikin ngantuk), lalu tulis 3 penyebab utamanya dan 1 usulan perbaikan.',
      howToDoIt_en: 'Pick one daily annoyance at school or home, list 3 root causes, and draft 1 simple improvement.',
      selfCheckQuestion: 'Apakah kamu merasa asyik saat mencari tahu penyebab masalahnya, bukan kesal?',
      selfCheckQuestion_en: 'Did you enjoy investigating the causes rather than feeling annoyed?',
    },
    quantitative: {
      id: 'exp_quant',
      title: 'Buat Catatan Angka / Grafik Sederhana 5 Hari',
      title_en: 'Track 1 Simple Personal Metric for 5 Days',
      duration: '10 menit/hari',
      duration_en: '10 mins/day',
      howToDoIt: 'Catat satu hal nyata selama 5 hari (uang jajan, jam belajar produktif, atau pengeluaran kecil), lalu lihat polanya di hari kelima.',
      howToDoIt_en: 'Track one real habit for 5 days (pocket money or focused study hours) and review the pattern.',
      selfCheckQuestion: 'Apakah melihat angka berubah jadi pola yang rapi terasa memuaskan buatmu?',
      selfCheckQuestion_en: 'Did turning daily numbers into a clear pattern feel satisfying?',
    },
    spatial: {
      id: 'exp_spatial',
      title: 'Gambar Sketsa atau Rakit Ulang 1 Benda/Ruang',
      title_en: 'Sketch or Redesign 1 Space or Object',
      duration: '30 menit akhir pekan',
      duration_en: '30 mins this weekend',
      howToDoIt: 'Coba gambar ulang tata letak kamar belajarmu agar lebih nyaman, atau buat sketsa benda yang ingin kamu rancang dari sudut depan dan samping.',
      howToDoIt_en: 'Redraw your study room layout for better comfort, or sketch an object from two angles.',
      selfCheckQuestion: 'Apakah waktu terasa cepat berlalu saat kamu membayangkan bentuk dan tata letaknya?',
      selfCheckQuestion_en: 'Did time fly while picturing shapes and layouts?',
    },
    systems: {
      id: 'exp_systems',
      title: 'Bikin Alur Kerja (Checklist) untuk 1 Tugas Besar',
      title_en: 'Map a Step-by-Step Flow for 1 Task',
      duration: '20 menit',
      duration_en: '20 mins',
      howToDoIt: 'Pecah satu tugas sekolah atau acara terdekat menjadi alur langkah: mana yang harus selesai duluan, mana yang bisa dikerjakan paralel.',
      howToDoIt_en: 'Break one upcoming project into clear steps showing what goes first and what runs together.',
      selfCheckQuestion: 'Apakah kamu merasa lebih lega setelah semuanya terpetakan jadi alur yang jelas?',
      selfCheckQuestion_en: 'Did you feel calmer once everything had a clear workflow?',
    },
    scientific: {
      id: 'exp_scientific',
      title: 'Amati 1 Fenomena Nyata & Cari Penjelasan Ilmiahnya',
      title_en: 'Observe 1 Real Phenomenon & Test Why It Happens',
      duration: '25 menit',
      duration_en: '25 mins',
      howToDoIt: 'Pilih satu gejala alam atau kesehatan yang sering kamu lihat (misal efek kurang tidur ke fokus, atau pertumbuhan tanaman di tempat teduh vs terang) dan cari penjelasannya dari sumber terpercaya.',
      howToDoIt_en: 'Pick one natural or health phenomenon you notice daily and research the mechanism behind it.',
      selfCheckQuestion: 'Apakah kamu makin penasaran pengen mencoba eksperimen kecil setelah membacanya?',
      selfCheckQuestion_en: 'Did reading how it works make you curious to test it yourself?',
    },
    creative: {
      id: 'exp_creative',
      title: 'Buat 1 Karya Mini Tanpa Takut Salah',
      title_en: 'Make 1 Tiny Original Creation',
      duration: '30 menit',
      duration_en: '30 mins',
      howToDoIt: 'Buat satu poster ringkas, cerita pendek 3 paragraf, atau sketsa konsep tentang topik yang kamu suka—cukup untuk dirimu sendiri dulu.',
      howToDoIt_en: 'Create one quick poster, short story, or visual concept on a topic you love—just for yourself.',
      selfCheckQuestion: 'Apakah rasa puas muncul saat melihat ide di kepalamu berubah jadi karya nyata?',
      selfCheckQuestion_en: 'Did seeing your idea become a real piece of work feel energizing?',
    },
    social: {
      id: 'exp_social',
      title: 'Jadi Pendengar Aktif untuk 1 Teman atau Anggota Keluarga',
      title_en: 'Have 1 Deep Listening Chat',
      duration: '15–20 menit',
      duration_en: '15–20 mins',
      howToDoIt: 'Ajak ngobrol seorang teman atau adik/orang rumah tanpa buru-buru menasihati; fokus memahami apa yang sedang mereka rasakan dan butuhkan.',
      howToDoIt_en: 'Talk with a friend or family member without rushing to give advice—just listen and understand.',
      selfCheckQuestion: 'Apakah membantu orang lain merasa dimengerti bikin hatimu terasa hangat dan hidup?',
      selfCheckQuestion_en: 'Did helping someone feel understood leave you feeling fulfilled?',
    },
    communication: {
      id: 'exp_comm',
      title: 'Jelaskan 1 Topik Rumit dalam 3 Kalimat Sederhana',
      title_en: 'Explain 1 Complex Topic in 3 Simple Sentences',
      duration: '15 menit',
      duration_en: '15 mins',
      howToDoIt: 'Ambil satu materi pelajaran atau berita terkini, lalu coba jelaskan ke adik/orang tua dengan bahasa paling gampang dicerna.',
      howToDoIt_en: 'Pick one tricky school concept or news topic and explain it plainly to a younger sibling or parent.',
      selfCheckQuestion: 'Apakah kamu senang saat lawan bicaramu langsung mengangguk paham?',
      selfCheckQuestion_en: 'Did you enjoy watching the other person immediately get what you meant?',
    },
    structured: {
      id: 'exp_struct',
      title: 'Rapikan 1 Sistem Catatan atau Jadwal Mingguan',
      title_en: 'Organize 1 Study System for This Week',
      duration: '20 menit',
      duration_en: '20 mins',
      howToDoIt: 'Susun ulang daftar tugas minggu ini berdasarkan tenggat dan prioritas, lalu beri centang setiap selesai satu bagian.',
      howToDoIt_en: 'Organize this week’s tasks by deadline and priority, checking off each finished piece.',
      selfCheckQuestion: 'Apakah mencentang daftar yang rapi membuatmu lebih tenang dan fokus?',
      selfCheckQuestion_en: 'Did checking off an orderly list make you feel steady and in control?',
    },
    reflective: {
      id: 'exp_refl',
      title: 'Tulis Catatan Jujur: Mana Mauku, Mana Ikut Teman',
      title_en: 'Write an Honest Note: My Wish vs Outside Pressure',
      duration: '15 menit',
      duration_en: '15 mins',
      howToDoIt: 'Bagi kertas jadi 2 kolom: hal yang benar-benar bikin kamu penasaran vs hal yang kamu pilih cuma karena ramai atau takut tertinggal.',
      howToDoIt_en: 'Split a page into two columns: what genuinely sparks your curiosity vs what feels like peer hype.',
      selfCheckQuestion: 'Apakah menulis ini bikin pikiranmu terasa lebih jernih tentang arahmu sendiri?',
      selfCheckQuestion_en: 'Did writing this bring clearer perspective on what you truly want?',
    },
    initiative: {
      id: 'exp_init',
      title: 'Mulai 1 Aksi Kecil di Sekolah Tanpa Menunggu Disuruh',
      title_en: 'Start 1 Small Initiative Without Waiting',
      duration: 'Minggu ini',
      duration_en: 'This week',
      howToDoIt: 'Ajukan diri menjadi koordinator kecil di tugas kelompok atau inisiatif merapikan satu kegiatan kelas yang biasanya terbengkalai.',
      howToDoIt_en: 'Volunteer to kick off a group task or organize a small class activity on your own.',
      selfCheckQuestion: 'Apakah mengambil langkah pertama terasa menantang tapi seru buatmu?',
      selfCheckQuestion_en: 'Did taking the first step feel exciting?',
    },
    adaptability: {
      id: 'exp_adapt',
      title: 'Coba 1 Cara Belajar Baru di Mata Pelajaran Tersulit',
      title_en: 'Try 1 Fresh Study Method in a Tough Subject',
      duration: '25 menit',
      duration_en: '25 mins',
      howToDoIt: 'Jika biasanya hanya baca buku, coba ganti dengan video ringkas, latihan soal berpasangan, atau gambar peta pikiran.',
      howToDoIt_en: 'Switch your usual study habit for one session—use a quick visual map, video, or partner quiz.',
      selfCheckQuestion: 'Apakah mengganti cara belajar ternyata membuat materi sulit terasa lebih ringan?',
      selfCheckQuestion_en: 'Did changing your method make the tough topic feel lighter?',
    },
    persistence: {
      id: 'exp_pers',
      title: 'Tuntaskan 1 Tantangan yang Kemarin Sempat Tertunda',
      title_en: 'Finish 1 Challenge You Put On Hold',
      duration: '30 menit',
      duration_en: '30 mins',
      howToDoIt: 'Ambil satu soal, latihan, atau proyek mini yang sempat kamu tinggalkan, lalu selesaikan satu tahap kecilnya hari ini.',
      howToDoIt_en: 'Pick one problem or mini-project you paused earlier and push through one small milestone today.',
      selfCheckQuestion: 'Seberapa besar rasa lega setelah berhasil menembus bagian yang macet?',
      selfCheckQuestion_en: 'How rewarding did it feel to break through that stuck point?',
    },
    curiosity: {
      id: 'exp_cur',
      title: 'Selami 1 Topik Baru di Luar Buku Pelajaran',
      title_en: 'Dive Into 1 Topic Outside School Textbooks',
      duration: '25 menit',
      duration_en: '25 mins',
      howToDoIt: 'Tonton satu video dokumenter pendek atau baca satu artikel mendalam tentang bidang yang membuatmu penasaran, lalu catat 2 hal baru yang mengejutkanmu.',
      howToDoIt_en: 'Watch a short documentary or read one article on a field you are curious about and note 2 surprises.',
      selfCheckQuestion: 'Apakah setelah selesai membaca kamu justru punya pertanyaan lanjutan?',
      selfCheckQuestion_en: 'Did finishing it spark even more questions you want to explore?',
    },
    problem_solving: {
      id: 'exp_ps',
      title: 'Bantu Selesaikan 1 Kendala Nyata Orang Rumah / Teman',
      title_en: 'Solve 1 Real Hiccup for Family or Friends',
      duration: '20 menit',
      duration_en: '20 mins',
      howToDoIt: 'Tawarkan bantuan untuk membereskan satu masalah teknis atau rencana kecil yang sedang bikin bingung orang di sekitarmu.',
      howToDoIt_en: 'Offer to troubleshoot one practical hiccup someone near you is stuck on.',
      selfCheckQuestion: 'Apakah menemukan jalan keluar praktis memberimu kepuasan tersendiri?',
      selfCheckQuestion_en: 'Did finding a practical fix give you real satisfaction?',
    },
    leadership: {
      id: 'exp_lead',
      title: 'Pimpin Pembagian Peran di Satu Tugas Kelompok',
      title_en: 'Coordinate Roles in One Group Task',
      duration: '1 tugas kelompok',
      duration_en: '1 group task',
      howToDoIt: 'Coba bantu menyusun siapa mengerjakan apa berdasarkan kelebihan teman-temanmu, bukan langsung mengerjakan semuanya sendirian.',
      howToDoIt_en: 'Help match teammates to tasks based on their strengths rather than doing everything yourself.',
      selfCheckQuestion: 'Apakah mengoordinasikan teman terasa alami buatmu?',
      selfCheckQuestion_en: 'Did coordinating people feel natural to you?',
    },
    collaboration: {
      id: 'exp_collab',
      title: 'Belajar / Bikin Proyek Kecil Berpasangan dengan Teman',
      title_en: 'Team Up with 1 Friend on a Mini Project',
      duration: '30 menit',
      duration_en: '30 mins',
      howToDoIt: 'Ajak satu teman yang cara berpikirnya berbeda darimu untuk mengerjakan tugas atau merancang ide bersama, lalu lihat hasilnya.',
      howToDoIt_en: 'Pair up with a friend who thinks differently from you on a small task and compare notes.',
      selfCheckQuestion: 'Apakah bertukar pikiran langsung bikin idemu jadi lebih kaya?',
      selfCheckQuestion_en: 'Did bouncing ideas off a partner make your work stronger?',
    },
  };

  const exp1 = exp1ByStrength[top1] || exp1ByStrength.curiosity;

  const exp2: WeeklyMicroExperiment =
    phase === 'smp'
      ? {
          id: 'exp_smp_intip',
          title: `Intip Keseharian Belajar ${targetLabel}`,
          title_en: `Peek Into a Day in ${targetLabel}`,
          duration: '20 menit',
          duration_en: '20 mins',
          howToDoIt: `Cari video "keseharian anak SMA / siswa jurusan ${targetLabel}" di internet, perhatikan tugas hariannya—bukan cuma nama keren jurusannya.`,
          howToDoIt_en: `Watch a "day in the life" video of a student in ${targetLabel} and notice their daily assignments.`,
          selfCheckQuestion: 'Kalau tugas seperti itu kamu kerjakan setiap minggu, kira-kira betah atau malah terbebani?',
          selfCheckQuestion_en: 'Could you enjoy doing tasks like that every week?',
        }
      : phase === 'sma_early'
        ? {
            id: 'exp_sma_early_curric',
            title: `Cicipi 1 Materi Awal Bidang ${targetLabel}`,
            title_en: `Sample 1 Intro Topic in ${targetLabel}`,
            duration: '30 menit',
            duration_en: '30 mins',
            howToDoIt: `Buka pengantar singkat atau tanya kakak kelas tentang pelajaran/mata kuliah tahun pertama di bidang ${targetLabel}.`,
            howToDoIt_en: `Check an introductory lesson or ask an older student about first-year topics in ${targetLabel}.`,
            selfCheckQuestion: 'Apakah kamu masih penasaran setelah melihat isi materinya yang asli?',
            selfCheckQuestion_en: 'Do you still feel curious after seeing the real study material?',
          }
        : {
            id: 'exp_sma_final_silabus',
            title: `Baca Daftar Mata Kuliah Semester 1–2 di ${targetLabel}`,
            title_en: `Check First-Year Courses in ${targetLabel}`,
            duration: '25 menit',
            duration_en: '25 mins',
            howToDoIt: `Cek situs resmi 1 kampus yang kamu minati dan lihat mata kuliah wajib semester awal di ${targetLabel} (apakah banyak hitungannya, praktikum lab, hafalan, atau proyek lapangan).`,
            howToDoIt_en: `Look up the semester 1–2 courses for ${targetLabel} on a university site to see the actual study workload.`,
            selfCheckQuestion: 'Mana mata kuliah yang bikin kamu paling bersemangat membayangkannya?',
            selfCheckQuestion_en: 'Which courses actually excite you when you picture taking them?',
          };

  const exp3: WeeklyMicroExperiment = {
    id: 'exp_obrol_praktisi',
    title: 'Tanya 2 Pertanyaan ke Kakak Kelas / Orang yang Sudah Menjalani',
    title_en: 'Ask 2 Honest Questions to Someone Already There',
    duration: '10 menit santai',
    duration_en: '10 casual mins',
    howToDoIt:
      phase === 'smp'
        ? 'Tanya kakak kelas SMA atau SMK di sekitar rumah: "Bagian paling seru dan bagian paling capek dari sekolahmu apa?"'
        : 'Tanya mahasiswa atau pekerja di bidang yang kamu lirik lewat chat/langsung: "Hal apa yang dulu nggak kamu duga sebelum masuk jurusan/kerjaan ini?"',
    howToDoIt_en:
      phase === 'smp'
        ? 'Ask an older SMA/SMK student: "What is the best part and hardest part of your track?"'
        : 'Message or ask someone studying/working in your field of interest: "What surprised you most once you got in?"',
    selfCheckQuestion: 'Setelah dengar cerita nyatanya, apakah kamu makin yakin atau justru nemu arah lain yang lebih pas?',
    selfCheckQuestion_en: 'After hearing the real story, did you feel clearer or discover a better angle?',
  };

  return [exp1, exp2, exp3];
}

/* Text helpers: put a sentence inside another sentence without its capital or full stop. */
const noDot = (s: string) => (s || '').replace(/[.\s]+$/, '');
const lc1 = (s: string) => { const t = noDot(s); return t.charAt(0).toLowerCase() + t.slice(1); };

export function buildParentSummary(
  profile: UserProfile,
  sortedCompetencies: CompetencyId[],
  learningMode: string,
  stageGuidance: StageGuidance,
  topMajorName: string,
  topMajorNameEn: string
): ParentSummaryData {
  const childName = profile.name?.trim() || 'Ananda';
  const c1 = EVERYDAY_COMPETENCY_TRANSLATIONS[sortedCompetencies[0] || 'curiosity'];
  const c2 = EVERYDAY_COMPETENCY_TRANSLATIONS[sortedCompetencies[1] || 'analytical'];
  const c3 = EVERYDAY_COMPETENCY_TRANSLATIONS[sortedCompetencies[2] || 'communication'];

  const whoChildIs = `Singkatnya, dari 30 pilihan situasi yang dijawab ${childName}, terlihat bahwa ${c1.parentPhrase}. Selain itu, ${c2.parentPhrase}. Cara belajar yang paling cepat masuk untuk ${childName} adalah "${learningMode}".`;
  const whoChildIs_en = `In short, from ${childName}'s 30 responses, ${c1.parentPhrase_en}, supported by how ${c2.parentPhrase_en}. Their most natural study mode is "${learningMode}".`;

  let fittingDirection = `Untuk fase saat ini, bidang yang paling selaras dengan energi dan kebiasaan ${childName} mengarah ke ${topMajorName}.`;
  let fittingDirection_en = `At this stage, ${childName}'s strengths align naturally with ${topMajorNameEn}.`;

  if (stageGuidance.phase === 'smp' && stageGuidance.smpTrack) {
    const smkTop = stageGuidance.smpTrack.smkMajors[0]?.name || '';
    fittingDirection =
      stageGuidance.smpTrack.recommendedTrack === 'SMK'
        ? `Untuk jenjang SMA/SMK nanti, ${childName} sangat berpotensi cepat berkembang di jalur praktik (SMK) seperti ${smkTop}, atau jalur SMA dengan banyak kegiatan proyek.`
        : stageGuidance.smpTrack.recommendedTrack === 'SMA'
          ? `Untuk jenjang berikutnya, ${childName} cocok masuk jalur SMA karena nyaman mengeksplorasi konsep secara luas sebelum mengunci satu jurusan kuliah.`
          : `Untuk jenjang berikutnya, baik SMA maupun SMK sama-sama cocok—pilih SMA jika ingin jalur kuliah tetap lebar, atau SMK (${smkTop}) jika anak lebih semangat langsung praktik kerja.`;
    fittingDirection_en = stageGuidance.smpTrack.trackReasoning_en;
  } else if (stageGuidance.phase === 'sma_early' && stageGuidance.smaEarly) {
    const subjs = stageGuidance.smaEarly.recommendedSubjects.slice(0, 3).map((s) => s.subject).join(', ');
    const gradeNum = (profile.gradeLevel || '').match(/\d+/)?.[0];
    fittingDirection = `Di ${gradeNum ? `kelas ${gradeNum}` : 'kelas 10–11'} ini, ${childName} belum harus memilih satu jurusan kuliah mati-matian. Fokus saja mendukung mapel penguat seperti ${subjs} serta kegiatan sekolah yang melatih kekuatannya.`;
    fittingDirection_en = `In grades 10–11, ${childName} does not need to lock in one final major yet—focus on supporting core electives and active school exploration toward ${topMajorNameEn}.`;
  } else if (stageGuidance.phase === 'sma_final') {
    fittingDirection = `Menjelang kelulusan, ${childName} paling nyambung diarahkan ke rumpun ${topMajorName}—baik melalui jalur sarjana (S1) maupun jalur terapan/vokasi (D4/Politeknik) sesuai kenyamanan belajarnya.`;
    fittingDirection_en = `For post-high school transition, ${childName} fits naturally toward ${topMajorNameEn} across either S1 academic or applied D4/vocational pathways.`;
  }

  const howToSupportAtHome = [
    `Pahami pemicu capeknya: ${lc1(c1.whenDrained)}. Jadi, bila anak tampak bosan, itu bukan berarti malas; ia butuh cara belajar yang lebih cocok.`,
    `Libatkan kekuatannya di rumah: dorong anak mencoba 1 kegiatan kecil sesuai minatnya selama 2–3 minggu tanpa langsung menuntut juara atau hasil sempurna.`,
    `Ajak ngobrol santai pakai data ini: tanya "Dari hasil ini, bagian mana yang menurutmu paling mirip dirimu?", alih-alih langsung menentukan jurusan untuknya.`,
  ];

  const howToSupportAtHome_en = [
    `Understand what drains them: ${lc1(c1.whenDrained_en)}. Boredom often signals a mismatch in method, not laziness.`,
    `Encourage small, low-pressure experiments at home or school for 2–3 weeks without demanding perfection.`,
    `Start relaxed conversations by asking which part feels most accurate to them rather than deciding for them.`,
  ];

  const parentReassurance = `Catatan untuk Ayah/Ibu: Hasil ini bukan label mati atau vonis masa depan (${c3.everydayName} juga ikut mewarnai potensinya). Anggap ini sebagai peta awal agar diskusi di rumah lebih tenang dan terarah.`;
  const parentReassurance_en = `Note for Parents: This result is an exploratory compass, not a permanent label. Use it to keep conversations at home calm, encouraging, and grounded.`;

  return {
    whoChildIs,
    whoChildIs_en,
    fittingDirection,
    fittingDirection_en,
    howToSupportAtHome,
    howToSupportAtHome_en,
    parentReassurance,
    parentReassurance_en,
  };
}

export interface TargetChoiceOption {
  id: string;
  name: string;
  name_en: string;
  kind: 'Kuliah (S1 / Vokasi)' | 'SMK (Kejuruan)';
  kind_en: 'University Major' | 'SMK Vocational Track';
  cluster: string;
  cluster_en: string;
  primaryCompetencies: CompetencyId[];
  secondaryCompetencies: CompetencyId[];
  searchKeywords: string;
}

const COLLEGE_KEYWORD_ALIASES: Record<string, string> = {
  Informatika: 'it coding programmer komputer software developer tech aplikasi',
  'Teknik Informatika': 'it coding programmer komputer software developer tech',
  'Sistem Informasi': 'it bisnis data teknologi sistem komputer',
  Kedokteran: 'dokter medis rumah sakit kesehatan biologis',
  Keperawatan: 'perawat medis klinik rumah sakit kesehatan',
  Farmasi: 'obat apoteker kimia kesehatan',
  Psikologi: 'mental konseling perilaku manusia curhat orang',
  Hukum: 'pengacara jaksa aturan keadilan pidana perdata',
  Manajemen: 'bisnis usaha kantor perusahaan leadership pemimpin',
  Akuntansi: 'keuangan uang pajak hitung pembukuan bank',
  Arsitektur: 'bangunan rumah gambar desain ruang teknik sipil',
  'Desain Komunikasi Visual': 'dkv desain gambar poster grafis kreatif ilustrasi',
  'Ilmu Komunikasi': 'komunikasi media humas pr public speaking jurnalistik',
  'Pendidikan': 'guru mengajar dosen pendidik',
};

export function getAllTargetChoiceOptions(): TargetChoiceOption[] {
  const collegeOptions: TargetChoiceOption[] = INDONESIAN_MAJORS_CATALOG.map((m: MajorCatalogItem) => {
    const aliasBoost = Object.entries(COLLEGE_KEYWORD_ALIASES)
      .filter(([k]) => m.name.toLowerCase().includes(k.toLowerCase()))
      .map(([, v]) => v)
      .join(' ');
    return {
      id: `college_${m.id}`,
      name: m.name,
      name_en: m.name_en,
      kind: 'Kuliah (S1 / Vokasi)',
      kind_en: 'University Major',
      cluster: m.disciplineCluster || m.subCluster,
      cluster_en: m.disciplineCluster_en || m.subCluster_en,
      primaryCompetencies: m.primaryCompetencies,
      secondaryCompetencies: m.secondaryCompetencies || [],
      searchKeywords: `${m.name} ${m.name_en} ${m.subCluster} ${m.disciplineCluster || ''} ${m.careerOpportunities.join(' ')} ${aliasBoost}`.toLowerCase(),
    };
  });

  const smkOptions: TargetChoiceOption[] = SMK_MAJORS_CATALOG.map((s) => ({
    id: s.id,
    name: s.name,
    name_en: s.name_en,
    kind: 'SMK (Kejuruan)',
    kind_en: 'SMK Vocational Track',
    cluster: s.cluster,
    cluster_en: s.cluster_en,
    primaryCompetencies: s.primaryCompetencies,
    secondaryCompetencies: s.secondaryCompetencies,
    searchKeywords: `${s.name} ${s.name_en} ${s.cluster} smk ${s.keywords.join(' ')}`.toLowerCase(),
  }));

  return [...smkOptions, ...collegeOptions];
}

export interface TargetFitBridgeResult {
  target: TargetChoiceOption;
  fitScore: number;
  affinityLevel: 'high' | 'moderate' | 'exploratory';
  headline: string;
  headline_en: string;
  supportingPoints: {
    competencyName: string;
    competencyName_en: string;
    score: number;
    whyItHelps: string;
    whyItHelps_en: string;
  }[];
  adaptationPoints: {
    competencyName: string;
    competencyName_en: string;
    score: number;
    gentleAdvice: string;
    gentleAdvice_en: string;
  }[];
  bridgingAlternatives: {
    name: string;
    name_en: string;
    matchScore: number;
    whyBridge: string;
    whyBridge_en: string;
  }[];
}

export function evaluateTargetChoiceBridge(
  target: TargetChoiceOption,
  result: AssessmentResult,
  source: 'self' | 'parent'
): TargetFitBridgeResult {
  const primIds = target.primaryCompetencies || [];
  const secIds = target.secondaryCompetencies || [];
  const allDims = [...new Set([...primIds, ...secIds])];

  // Rank target's actual required competencies by this student's real score
  const rankedTargetDims = allDims
    .map((cid) => ({
      cid,
      score: Math.round(result.scores[cid]?.normalizedScore || 0),
      isPrimary: primIds.includes(cid),
    }))
    .sort((a, b) => b.score - a.score);

  // Compute nuanced overall fit score specific to this person & this target major
  const sortedPrimScores = primIds
    .map((cid) => result.scores[cid]?.normalizedScore || 0)
    .sort((a, b) => b - a);
  const p1 = sortedPrimScores[0] || 0;
  const p2 = sortedPrimScores[1] ?? p1;
  const p3 = sortedPrimScores[2] ?? p2;
  const primaryFit = p1 * 0.50 + p2 * 0.32 + p3 * 0.18;

  const secScores = secIds.map((cid) => result.scores[cid]?.normalizedScore || 0);
  const secondaryFit =
    secScores.length > 0
      ? secScores.reduce((acc, v) => acc + v, 0) / secScores.length
      : primaryFit * 0.8;

  // Blend with catalog matchScore when available above the 35% floor
  const catalogMatch = result.allIndonesianMajorMatches?.find(
    (m) => m.majorName.toLowerCase() === target.name.toLowerCase()
  )?.matchScore;
  const smkMatch = result.stageGuidance?.smpTrack?.smkMajors.find(
    (s) => s.id === target.id
  )?.matchScore;

  const rawComputedFit = primaryFit * 0.72 + secondaryFit * 0.28;
  const blendedFit =
    typeof smkMatch === 'number'
      ? smkMatch
      : typeof catalogMatch === 'number' && catalogMatch > 36
        ? Math.round(catalogMatch * 0.6 + rawComputedFit * 0.4)
        : Math.round(rawComputedFit);

  const fitScore = Math.min(96, Math.max(15, Math.round(blendedFit)));

  // Pick supporting strengths strictly from this major's required competencies (>= 48%)
  const directSupporting = rankedTargetDims.filter((d) => d.score >= 48).slice(0, 3);
  const supportingPoints = directSupporting.map((d) => {
    const trans = EVERYDAY_COMPETENCY_TRANSLATIONS[d.cid];
    return {
      competencyName: trans.everydayName,
      competencyName_en: trans.everydayName_en,
      score: d.score,
      whyItHelps: `Modal nyata untuk ${target.name}: ${trans.dailyHabit}`,
      whyItHelps_en: `Real strength for ${target.name_en}: ${trans.dailyHabit_en}`,
    };
  });

  // If no required competency reaches 48%, show the highest-scoring dimension FROM THIS TARGET (with its real score, never faking 95%)
  if (supportingPoints.length === 0 && rankedTargetDims.length > 0) {
    const bestTargetDim = rankedTargetDims[0];
    const trans = EVERYDAY_COMPETENCY_TRANSLATIONS[bestTargetDim.cid];
    supportingPoints.push({
      competencyName: trans.everydayName,
      competencyName_en: trans.everydayName_en,
      score: bestTargetDim.score,
      whyItHelps: `Dari tuntutan utama ${target.name}, sisi "${trans.everydayName.toLowerCase()}" adalah pijakan awalmu saat ini (${bestTargetDim.score}%) dan masih bisa diasah bertahap.`,
      whyItHelps_en: `Among ${target.name_en}'s core demands, "${trans.everydayName_en}" is your starting foothold (${bestTargetDim.score}%) and can be built gradually.`,
    });
  }

  // Pick adaptation areas from target's required competencies not already listed in supporting (or < 62%)
  const usedNames = new Set(supportingPoints.map((p) => p.competencyName));
  const adaptationCandidates = rankedTargetDims
    .filter((d) => !usedNames.has(EVERYDAY_COMPETENCY_TRANSLATIONS[d.cid].everydayName) || d.score < 55)
    .sort((a, b) => a.score - b.score)
    .slice(0, 2);

  const adaptationPoints = adaptationCandidates.map((d) => {
    const trans = EVERYDAY_COMPETENCY_TRANSLATIONS[d.cid];
    return {
      competencyName: trans.everydayName,
      competencyName_en: trans.everydayName_en,
      score: d.score,
      gentleAdvice: `Di ${target.name}, sisi "${trans.everydayName.toLowerCase()}" sering dibutuhkan. Skor saat ini (${d.score}%) menandakan area ini perlu dilatih pelan-pelan lewat kebiasaan kecil.`,
      gentleAdvice_en: `In ${target.name_en}, "${trans.everydayName_en}" comes up often. Your current score (${d.score}%) simply means building this gradually with small daily habits.`,
    };
  });

  let affinityLevel: 'high' | 'moderate' | 'exploratory' = 'moderate';
  let headline =
    source === 'parent'
      ? `Pilihan orang tua (${target.name}) punya titik temu yang bisa dijembatani`
      : `Pilihan incaranmu (${target.name}) punya titik temu yang bisa kamu persiapkan`;
  let headline_en =
    source === 'parent'
      ? `Your parents' preference (${target.name_en}) has clear bridges to your strengths`
      : `Your target choice (${target.name_en}) has clear bridges you can build on`;

  if (fitScore >= 70) {
    affinityLevel = 'high';
    headline =
      source === 'parent'
        ? `Kabar baik: Pilihan orang tua (${target.name}) sudah selaras dengan kekuatan alamimu!`
        : `Modal alamimu sudah sangat mendukung pilihan incaran (${target.name})!`;
    headline_en =
      source === 'parent'
        ? `Great match: Your parents' preference (${target.name_en}) aligns well with your natural strengths!`
        : `Your natural strengths already give you strong footing for ${target.name_en}!`;
  } else if (fitScore < 48) {
    affinityLevel = 'exploratory';
    headline =
      source === 'parent'
        ? `${target.name} cukup jauh dari kebiasaan utamamu — bahan diskusi penting bersama orang tua`
        : `${target.name} cukup berbeda dari kebiasaan utamamu — layak diuji dulu lewat langkah kecil`;
    headline_en =
      source === 'parent'
        ? `${target.name_en} stretches a different side of you — a helpful starting point to discuss with parents`
        : `${target.name_en} stretches a new side of you — try a small experiment first before deciding`;
  }

  const allMatches = result.allIndonesianMajorMatches || [];
  const bridgingAlternatives = allMatches
    .filter((m) => m.majorName.toLowerCase() !== target.name.toLowerCase())
    .slice(0, 2)
    .map((m) => ({
      name: m.majorName,
      name_en: m.majorName_en,
      matchScore: m.matchScore,
      whyBridge: `Jalur lain yang sangat selaras dengan energimu (${m.matchScore}%) sebagai alternatif bahan diskusi.`,
      whyBridge_en: `Another path that strongly fits your energy (${m.matchScore}%) as a thoughtful alternative to discuss.`,
    }));

  return {
    target,
    fitScore,
    affinityLevel,
    headline,
    headline_en,
    supportingPoints,
    adaptationPoints,
    bridgingAlternatives,
  };
}
