import { CompetencyId, RelevanceTier } from '../types';

export interface MajorPathwayComparison {
  majorName: string;
  majorName_en?: string;
  category: 'Saintek' | 'Soshum' | 'Interdisipliner';
  relevanceTier?: RelevanceTier;
  relevanceReason?: string;
  relevanceReason_en?: string;
  keyStrengths: string[];
  keyStrengths_en?: string[];
  uniqueFocus: string;
  uniqueFocus_en?: string;
  typicalActivities: string[];
  typicalActivities_en?: string[];
  additionalCompetenciesNeeded: string[];
  additionalCompetenciesNeeded_en?: string[];
}

export interface CareerPathwayDef {
  id: string;
  title: string;
  title_en?: string;
  cluster: string;
  cluster_en?: string;
  icon: string;
  headline: string;
  headline_en?: string;
  exploratoryReason: string;
  exploratoryReason_en?: string;
  coreCompetencies: string[];
  coreCompetencies_en?: string[];
  workStyleAndEnvironment: string;
  workStyleAndEnvironment_en?: string;
  relevantCompetencies: CompetencyId[];
  supportingMajors: MajorPathwayComparison[];
  alternativePathways: string;
  alternativePathways_en?: string;
}

export const CAREER_PATHWAYS: CareerPathwayDef[] = [
  {
    id: 'career_people_ops',
    title: 'Pengembangan Talenta & Operasional SDM (People Operations / HR)',
    title_en: 'Talent Development & People Operations (HR)',
    cluster: 'Manajemen Manusia & Organisasi',
    cluster_en: 'Human & Organizational Management',
    icon: '👥',
    headline: 'Membantu individu dan tim mencapai potensi terbaik dalam budaya kerja yang sehat dan produktif.',
    headline_en: 'Empowering individuals and teams to realize their highest potential within a healthy, productive culture.',
    exploratoryReason: 'Kombinasi kepekaan sosial, kemampuan mendengarkan aktif, dan ketertarikanmu pada dinamika kelompok menjadikan bidang ini ruang eksplorasi yang sangat alami bagimu.',
    exploratoryReason_en: 'Your blend of social attunement, active listening, and interest in group dynamics makes organizational talent development an organic arena for exploration.',
    coreCompetencies: [
      'Empati & Komunikasi Interpersonal',
      'Asesmen Potensi & Perilaku',
      'Resolusi Konflik & Negosiasi',
      'Perencanaan Struktur & Kebijakan Tim'
    ],
    coreCompetencies_en: [
      'Empathy & Interpersonal Communication',
      'Potential & Behavioral Assessment',
      'Conflict Resolution & Negotiation',
      'Team Architecture & Policy Planning'
    ],
    workStyleAndEnvironment: 'Lingkungan kerja kolaboratif dengan intensitas komunikasi tinggi, berorientasi pada manusia, dan menyeimbangkan kebutuhan individu dengan target organisasi.',
    workStyleAndEnvironment_en: 'A collaborative, high-communication environment centered on people, balancing individual fulfillment with organizational objectives.',
    relevantCompetencies: ['social', 'communication', 'reflective', 'collaboration', 'leadership'],
    supportingMajors: [
      {
        majorName: 'Psikologi',
        majorName_en: 'Psychology',
        category: 'Soshum',
        relevanceTier: 'direct',
        relevanceReason: 'Pengetahuan psikometrik dan teori perilaku individu yang langsung menjadi fondasi asesmen dan pengembangan budaya kerja.',
        relevanceReason_en: 'Psychometric foundations and individual behavioral theories directly underlying talent evaluation and healthy work cultures.',
        keyStrengths: [
          'Asesmen psikologis & penggunaan alat tes kepribadian',
          'Pemahaman mendalam perilaku individu dan dinamika mental',
          'Evaluasi kecocokan budaya kerja dan kesejahteraan emosional karyawan',
          'Riset perilaku organisasi berbasis bukti psikologis'
        ],
        keyStrengths_en: [
          'Psychological assessment & behavioral psychometrics',
          'Deep understanding of individual motives and cognitive patterns',
          'Workplace cultural fit and employee wellbeing evaluation',
          'Evidence-based organizational behavior research'
        ],
        uniqueFocus: 'Mendalami faktor psikologis internal, model mental, motivasi intrinsik, serta dinamika interpersonal di tempat kerja.',
        uniqueFocus_en: 'Focusing on internal psychological factors, mental models, intrinsic motivation, and interpersonal workplace dynamics.',
        typicalActivities: [
          'Merancang dan mengevaluasi tes seleksi karyawan baru',
          'Melakukan konseling kinerja dan program kesehatan mental karyawan',
          'Menganalisis hasil survei kepuasan dan keterlibatan kerja (employee engagement)'
        ],
        typicalActivities_en: [
          'Designing and evaluating evidence-based hiring assessments',
          'Conducting performance counseling and employee wellness programs',
          'Analyzing employee engagement surveys and organizational sentiment'
        ],
        additionalCompetenciesNeeded: [
          'Pemahaman dasar proses bisnis dan indikator finansial perusahaan',
          'Penguasaan regulasi hukum ketenagakerjaan dan undang-undang perburuhan'
        ],
        additionalCompetenciesNeeded_en: [
          'Core understanding of business models and corporate financial indicators',
          'Familiarity with labor regulations and employment law compliance'
        ]
      },
      {
        majorName: 'Bimbingan dan Konseling',
        majorName_en: 'Guidance and Counseling',
        category: 'Soshum',
        relevanceTier: 'related',
        relevanceReason: 'Kemahiran konseling empatik dan mediasi resolusi konflik personal yang sangat aplikatif untuk pendampingan karyawan, membutuhkan pemahaman metrik bisnis tambahan.',
        relevanceReason_en: 'Empathetic counseling and peer conflict mediation skills highly applicable for staff coaching, complemented by corporate business metrics.',
        keyStrengths: [
          'Interaksi tatap muka langsung yang hangat dan suportif',
          'Pendampingan konseling personal dan mediasi konflik antarpribadi',
          'Keterampilan mendengar aktif tanpa menghakimi',
          'Pengembangan rencana bimbingan karier bertahap'
        ],
        keyStrengths_en: [
          'Warm, supportive direct one-on-one communication',
          'Personal counseling mentorship and interpersonal conflict mediation',
          'Non-judgmental active listening skills',
          'Structured career pathway guidance and milestone coaching'
        ],
        uniqueFocus: 'Fokus pada pendampingan humanis satu per satu, resolusi hambatan psikososial, dan pembinaan potensi individu.',
        uniqueFocus_en: 'Emphasizing individualized human mentoring, overcoming psychosocial barriers, and nurturing personal growth.',
        typicalActivities: [
          'Menjadi konselor in-house untuk pendampingan karyawan dalam masa stres',
          'Memfasilitasi sesi mediasi damai ketika terjadi friksi antarrekan kerja',
          'Mengembangkan modul orientasi dan adaptasi untuk talenta baru'
        ],
        typicalActivities_en: [
          'Serving as an in-house coach supporting staff through challenging transitions',
          'Facilitating restorative mediation when peer frictions arise',
          'Developing onboarding and adaptation modules for incoming team members'
        ],
        additionalCompetenciesNeeded: [
          'Analisis metrik kuantitatif efisiensi kerja dan kompensasi',
          'Keterampilan negosiasi strategis dengan jajaran manajemen puncak'
        ],
        additionalCompetenciesNeeded_en: [
          'Quantitative compensation analytics and operational efficiency metrics',
          'Executive presence and strategic negotiation with senior leadership'
        ]
      },
      {
        majorName: 'Manajemen (Konsentrasi SDM)',
        majorName_en: 'Business Management (HR Concentration)',
        category: 'Soshum',
        relevanceTier: 'direct',
        relevanceReason: 'Keahlian perencanaan tenaga kerja, kompensasi & benefit, serta kepatuhan hukum ketenagakerjaan yang langsung selaras dengan fungsi manajerial SDM.',
        relevanceReason_en: 'Workforce planning, compensation frameworks, and labor law compliance aligning directly with corporate human capital management.',
        keyStrengths: [
          'Perencanaan strategis kebutuhan tenaga kerja korporasi',
          'Penyusunan sistem kompensasi, benefit, dan jenjang karier terukur',
          'Pemahaman kepatuhan hukum tenaga kerja dan kontrak kerja',
          'Penyelarasan target individu dengan sasaran pendapatan perusahaan'
        ],
        keyStrengths_en: [
          'Strategic workforce planning and organizational modeling',
          'Designing measurable compensation, benefits, and progression frameworks',
          'Labor law compliance and contract administration',
          'Aligning personal development targets with company objectives'
        ],
        uniqueFocus: 'Melihat talenta manusia sebagai penggerak modal strategis organisasi dari sudut pandang efisiensi bisnis dan hukum.',
        uniqueFocus_en: 'Viewing human capital as the core strategic driver of organizational scale, cost-efficiency, and legal governance.',
        typicalActivities: [
          'Merumuskan Key Performance Indicators (KPI) dan matriks evaluasi tahunan',
          'Menghitung anggaran pelatihan tahunan dan proyeksi kebutuhan talenta',
          'Mengelola negosiasi perjanjian kerja bersama dengan serikat pekerja'
        ],
        typicalActivities_en: [
          'Formulating Key Performance Indicators (KPIs) and annual performance matrices',
          'Budgeting learning & development programs and projecting headcount requirements',
          'Leading collective bargaining and labor agreement dialogues'
        ],
        additionalCompetenciesNeeded: [
          'Kepekaan empati psikologis dan kehangatan dalam mendengarkan keluhan personal',
          'Wawasan kesehatan mental kerja modern dan dinamika neurodiversitas'
        ],
        additionalCompetenciesNeeded_en: [
          'Psychological empathy and warmth when addressing personal vulnerability',
          'Modern workplace mental wellness and neurodiversity awareness'
        ]
      }
    ],
    alternativePathways: 'Sertifikasi profesional HR (seperti BNSP MSDM atau SHRM), bootcamp people analytics, serta kursus mediasi hubungan industrial.',
    alternativePathways_en: 'Professional HR certifications (such as SHRM or HRCI), people analytics bootcamps, and workplace mediation masterclasses.'
  },
  {
    id: 'career_data_analytics',
    title: 'Sains Data & Analitika Keputusan (Data Science & Analytics)',
    title_en: 'Data Science & Decision Analytics',
    cluster: 'Teknologi & Nalar Kuantitatif',
    cluster_en: 'Technology & Quantitative Inquiry',
    icon: '📊',
    headline: 'Membongkar pola tersembunyi dari data berukuran besar untuk memandu keputusan strategis di masa depan.',
    headline_en: 'Uncovering latent patterns from complex data to navigate high-stakes strategic decisions.',
    exploratoryReason: 'Kecenderunganmu mengurai masalah secara runut, menyukai bukti angka, dan naluri analitis yang kuat membuka potensi besar di ranah pengambilan keputusan berbasis data.',
    exploratoryReason_en: 'Your disciplined decomposition of problems, affinity for numerical evidence, and strong analytical instincts open exceptional opportunities in data-driven strategy.',
    coreCompetencies: [
      'Nalar Kuantitatif & Pemodelan Statistik',
      'Pemrograman Algoritma & Pengolahan Data',
      'Visualisasi Data & Storytelling Metrik',
      'Pemikiran Kritis & Penarikan Hipotesis'
    ],
    coreCompetencies_en: [
      'Quantitative Reasoning & Statistical Modeling',
      'Algorithmic Programming & Data Wrangling',
      'Data Visualization & Metric Storytelling',
      'Critical Thinking & Hypothesis Testing'
    ],
    workStyleAndEnvironment: 'Fokus mendalam pada pemodelan komputasional, eksplorasi data independen yang dipadukan dengan presentasi hasil riset ke pemangku kebijakan.',
    workStyleAndEnvironment_en: 'Deep computational modeling and autonomous exploratory data analysis paired with collaborative briefings to executive decision-makers.',
    relevantCompetencies: ['quantitative', 'analytical', 'systems', 'structured', 'problem_solving'],
    supportingMajors: [
      {
        majorName: 'Statistika / Matematika',
        majorName_en: 'Statistics / Mathematics',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Teori probabilitas, inferensi statistik, dan pemodelan matematis murni yang menjadi dasar algoritma machine learning dan analitika preskriptif.',
        relevanceReason_en: 'Probability theory, statistical inference, and mathematical foundations powering predictive algorithms and decision science.',
        keyStrengths: [
          'Fondasi kuat dalam teori peluang, inferensi statistik, dan kalkulus',
          'Validasi keakuratan model prediktif dan kontrol bias sampel data',
          'Kemampuan mendesain metodologi eksperimen (A/B testing) yang ilmiah',
          'Ketelitian tinggi dalam memastikan signifikansi temuan matematis'
        ],
        keyStrengths_en: [
          'Robust foundations in probability theory, statistical inference, and calculus',
          'Model validation rigor and sample bias mitigation',
          'Designing scientifically grounded A/B testing methodologies',
          'Mathematical precision verifying statistical significance'
        ],
        uniqueFocus: 'Menjamin integritas kebenaran matematis dan batasan reliabilitas model sebelum data digunakan untuk mengambil kesimpulan.',
        uniqueFocus_en: 'Guaranteeing mathematical integrity and defining confidence boundaries before inferences guide policy.',
        typicalActivities: [
          'Membangun model regresi probabilitas untuk peramalan risiko',
          'Merancang arsitektur eksperimen ilmiah uji kelayakan produk',
          'Melakukan audit ketat terhadap bias pada kumpulan data pelatihan'
        ],
        typicalActivities_en: [
          'Constructing probabilistic regression models for predictive risk evaluation',
          'Architecting empirical controlled experiments for feature releases',
          'Auditing machine learning training datasets for sampling discrepancies'
        ],
        additionalCompetenciesNeeded: [
          'Keterampilan rekayasa perangkat lunak berskala besar (software engineering pipelines)',
          'Kemampuan menerjemahkan rumus rumit menjadi wawasan bahasa bisnis sehari-hari'
        ],
        additionalCompetenciesNeeded_en: [
          'Production software engineering and scalable data pipeline management',
          'Translating complex mathematical formulations into actionable executive language'
        ]
      },
      {
        majorName: 'Ilmu Komputer / Informatika',
        majorName_en: 'Computer Science / Informatics',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Arsitektur basis data, algoritma pemrosesan data skala besar (big data), dan rekayasa perangkat lunak sistem data produksi.',
        relevanceReason_en: 'Distributed database architecture, large-scale computational algorithms, and scalable software data pipelines.',
        keyStrengths: [
          'Optimasi struktur data, efisiensi algoritma, dan skalabilitas sistem',
          'Implementasi arsitektur Machine Learning dan Deep Learning terkini',
          'Pengelolaan infrastruktur pipeline data besar (Data Engineering)',
          'Integrasi model kecerdasan buatan ke aplikasi produksi secara real-time'
        ],
        keyStrengths_en: [
          'Data structure optimization, algorithmic complexity, and scalability',
          'Modern Machine Learning and Deep Learning system deployment',
          'Large-scale data engineering and streaming infrastructure',
          'Real-time production API integration of predictive models'
        ],
        uniqueFocus: 'Fokus pada kecepatan pemrosesan, otomasi pipeline komputasi, dan kestabilan sistem perangkat lunak pengeksekusi model data.',
        uniqueFocus_en: 'Prioritizing throughput speed, automated execution pipelines, and high-availability software systems running data models.',
        typicalActivities: [
          'Menulis kode untuk membersihkan dan memproses miliaran baris data secara otomatis',
          'Memasang model prediksi ke server cloud agar dapat diakses aplikasi web/mobile',
          'Memastikan latensi komputasi model AI tetap ringan dan hemat sumber daya'
        ],
        typicalActivities_en: [
          'Writing distributed pipelines to clean and parse billions of raw log records',
          'Deploying inference containers to cloud clusters for low-latency endpoints',
          'Benchmarking and optimizing memory footprints for computational models'
        ],
        additionalCompetenciesNeeded: [
          'Pemahaman nuansa teori statistik lanjut agar tidak terjebak korelasi palsu (spurious correlation)',
          'Kepekaan etika privasi data dan dampak sosial algoritma'
        ],
        additionalCompetenciesNeeded_en: [
          'Grounded grasp of advanced statistical inference to prevent spurious correlations',
          'Algorithmic ethics, data privacy governance, and fairness auditing'
        ]
      },
      {
        majorName: 'Sistem Informasi / Bisnis Digital',
        majorName_en: 'Information Systems / Digital Business',
        category: 'Interdisipliner',
        relevanceTier: 'related',
        relevanceReason: 'Kemampuan menerjemahkan kebutuhan bisnis menjadi visualisasi dasbor analitika, memerlukan penguatan pendalaman statistika lanjutan.',
        relevanceReason_en: 'Translating strategic business KPIs into interactive analytical dashboards, requiring supplementary advanced statistical modeling.',
        keyStrengths: [
          'Menjembatani bahasa teknis tim pemrogram dengan kebutuhan manajer bisnis',
          'Perancangan dashboard visual interaktif (PowerBI, Tableau) yang mudah dibaca',
          'Pemahaman mendalam mengenai alur proses bisnis dan metrik profitabilitas',
          'Identifikasi peluang efisiensi biaya melalui otomatisasi data'
        ],
        keyStrengths_en: [
          'Bridging technical engineering verbiage with business strategy imperatives',
          'Designing intuitive interactive dashboards (Tableau, PowerBI)',
          'Comprehensive mastery of unit economics, KPIs, and operational workflows',
          'Pinpointing high-ROI automation opportunities across business units'
        ],
        uniqueFocus: 'Menjawab pertanyaan: "Bagaimana wawasan data ini bisa langsung menghemat biaya atau menaikkan kepuasan pengguna bisnis?"',
        uniqueFocus_en: 'Answering: "How does this analytical insight directly reduce operating costs or elevate customer lifetime value?"',
        typicalActivities: [
          'Membuat dashboard metrik harian untuk pimpinan eksekutif',
          'Mewawancarai manajer operasional untuk merumuskan indikator keberhasilan proyek',
          'Mendesain tata kelola integrasi data antardivisi di perusahaan'
        ],
        typicalActivities_en: [
          'Curating executive briefing dashboards tracking core business health metrics',
          'Conducting stakeholder discovery interviews to define key conversion funnels',
          'Establishing cross-departmental data governance and reporting cadences'
        ],
        additionalCompetenciesNeeded: [
          'Pendalaman teknik matematika matriks lanjut dan kalkulus komputasional',
          'Eksperimen hands-on dengan pustaka machine learning tingkat rendah'
        ],
        additionalCompetenciesNeeded_en: [
          'Deeper mastery of linear algebra and computational matrix operations',
          'Hands-on experimentation with foundational statistical libraries'
        ]
      }
    ],
    alternativePathways: 'Sertifikasi Google Data Analytics, sertifikasi Microsoft PowerBI, kompetisi Kaggle, dan repositori portofolio GitHub mandiri.',
    alternativePathways_en: 'Google Data Analytics Certificate, Microsoft PowerBI certification, Kaggle competitive data science, and documented GitHub portfolios.'
  },
  {
    id: 'career_product_ux',
    title: 'Desain Produk & Pengalaman Pengguna (Product & UX/UI Design)',
    title_en: 'Product & User Experience Design (UX/UI)',
    cluster: 'Kreativitas & Interaksi Manusia-Teknologi',
    cluster_en: 'Creativity & Human-Computer Interaction',
    icon: '🎨',
    headline: 'Merancang produk dan layanan digital yang tidak hanya indah dipandang, tetapi juga intuitif dan memecahkan masalah nyata.',
    headline_en: 'Crafting digital products and services that are aesthetically compelling, intuitive, and address genuine human friction.',
    exploratoryReason: 'Sentuhan kreativitas visual yang dipadukan dengan keinginan kuat memahami cara pikir orang lain membuatmu sangat cocok mengeksplorasi antarmuka masa depan.',
    exploratoryReason_en: 'Your visual creativity combined with genuine curiosity about how humans navigate choices makes interface design a fertile creative domain.',
    coreCompetencies: [
      'Riset Pengguna & Empati Kognitif',
      'Desain Visual, Tipografi & Tata Letak',
      'Pembuatan Prototipe & Usability Testing',
      'Pemikiran Spasial & Arsitektur Informasi'
    ],
    coreCompetencies_en: [
      'User Research & Cognitive Empathy',
      'Visual Design, Typography & Spatial Layout',
      'Interactive Prototyping & Usability Testing',
      'Spatial Reasoning & Information Architecture'
    ],
    workStyleAndEnvironment: 'Studio kreatif yang dinamis, penuh sesi brainstorming papan tulis, pengujian bersama pengguna asli, dan iterasi cepat.',
    workStyleAndEnvironment_en: 'Dynamic design studio environments with collaborative whiteboard sessions, direct user observation, and fast-paced prototyping.',
    relevantCompetencies: ['creative', 'spatial', 'social', 'systems', 'communication', 'reflective'],
    supportingMajors: [
      {
        majorName: 'Desain Komunikasi Visual (DKV)',
        majorName_en: 'Visual Communication Design',
        category: 'Interdisipliner',
        relevanceTier: 'direct',
        relevanceReason: 'Prinsip tata letak visual, hierarki tipografi, dan perancangan sistem desain antarmuka digital (UI) yang langsung diimplementasikan.',
        relevanceReason_en: 'Visual hierarchy, spatial layout principles, and component design systems directly executed in user interface workflows.',
        keyStrengths: [
          'Kepekaan tinggi terhadap hierarki visual, warna, dan tipografi',
          'Kemampuan storytelling grafis dan penciptaan identitas visual yang khas',
          'Keterampilan mendesain aset ilustrasi dan panduan desain (design systems)',
          'Daya imajinasi spasial untuk membuat layout antarmuka yang memikat'
        ],
        keyStrengths_en: [
          'Advanced sensitivity to typographic hierarchy, color emotion, and spatial balance',
          'Compelling narrative storytelling through visual brand identity',
          'Modular design systems and bespoke vector design mastery',
          'Spatial intuition crafting captivating interactive visual interfaces'
        ],
        uniqueFocus: 'Membangun keindahan estetika visual yang membangkitkan emosi positif dan memperkuat kejelasan pesan.',
        uniqueFocus_en: 'Elevating aesthetic harmony to evoke delightful emotions while crystallizing clear functional hierarchy.',
        typicalActivities: [
          'Menyusun komponen pustaka desain (design tokens, tombol, ikon)',
          'Membuat ilustrasi kustom dan micro-interaction visual pada aplikasi',
          'Menyelaraskan identitas visual merek di seluruh titik interaksi produk'
        ],
        typicalActivities_en: [
          'Building tokenized design system component libraries in Figma',
          'Creating expressive micro-interactions and brand illustrations',
          'Ensuring visual coherence across multi-platform product touchpoints'
        ],
        additionalCompetenciesNeeded: [
          'Metodologi riset perilaku pengguna yang berbasis data kuantitatif',
          'Pemahaman dasar cara kerja kode frontend (HTML/CSS/JS)'
        ],
        additionalCompetenciesNeeded_en: [
          'Quantitative behavioral analytics and telemetry interpretation',
          'Foundational understanding of modern frontend DOM architectures'
        ]
      },
      {
        majorName: 'Psikologi',
        majorName_en: 'Psychology',
        category: 'Soshum',
        relevanceTier: 'related',
        relevanceReason: 'Analisis model mental manusia, pengujian kemudahan pakai, dan psikologi kognitif untuk merancang alur interaksi produk yang ramah pengguna.',
        relevanceReason_en: 'Cognitive models, user empathy research, and usability testing guiding user-centered workflow design.',
        keyStrengths: [
          'Pemahaman tentang beban kognitif (cognitive load) dan persepsi sensoris manusia',
          'Keahlian melakukan wawancara mendalam dan observasi perilaku tanpa bias',
          'Metodologi pengujian kebergunaan (usability testing) yang saintifik',
          'Analisis model mental pengguna saat menghadapi kebingungan navigasi'
        ],
        keyStrengths_en: [
          'Minimizing user cognitive load through perceptual psychology insights',
          'Conducting objective, unbiased contextual user research interviews',
          'Scientifically rigorous usability testing and benchmark protocols',
          'Diagnosing discrepancies between user mental models and system states'
        ],
        uniqueFocus: 'Memastikan aplikasi selaras dengan cara otak manusia memproses informasi, mengingat langkah, dan mengambil keputusan.',
        uniqueFocus_en: 'Aligning interfaces with human neurobiology: working memory limits, visual scanning paths, and decision heuristics.',
        typicalActivities: [
          'Memfasilitasi sesi pengujian prototipe langsung bersama responden pengguna',
          'Membuat peta perjalanan emosional pengguna (user emotional journey map)',
          'Meneliti penyebab pengguna meninggalkan aplikasi di tengah proses transaksi'
        ],
        typicalActivities_en: [
          'Moderating user prototype walkthroughs to uncover hidden cognitive friction',
          'Synthesizing emotional user journey maps and affective state diagrams',
          'Diagnosing funnel drop-off points using behavioral friction audits'
        ],
        additionalCompetenciesNeeded: [
          'Penguasaan aplikasi perancangan antarmuka visual standar industri (seperti Figma)',
          'Kepekaan estetika grafis modern dan tren visual kontemporer'
        ],
        additionalCompetenciesNeeded_en: [
          'Hands-on mastery of industry-standard UI prototyping tools (Figma)',
          'Eye for modern design trends, color theory, and typographic balance'
        ]
      },
      {
        majorName: 'Ilmu Komputer / Teknik Informatika',
        majorName_en: 'Computer Science / Software Engineering',
        category: 'Saintek',
        relevanceTier: 'interdisciplinary',
        relevanceReason: 'Memahami kelayakan teknis implementasi kode dan animasi interaktif, memerlukan pengasahan kepekaan estetika visual dan empati riset pengguna.',
        relevanceReason_en: 'Technical feasibility insight and code architecture bridging design to engineering, supplemented by visual aesthetic polish.',
        keyStrengths: [
          'Pemahaman batas teknis kelayakan fitur (technical feasibility)',
          'Kemampuan membangun prototipe fungsional interaktif dengan kode nyata',
          'Optimasi performa responsif antarmuka pada berbagai jenis perangkat',
          'Komunikasi mulus dengan para insinyur perangkat lunak backend'
        ],
        keyStrengths_en: [
          'Immediate evaluation of technical feasibility and engineering trade-offs',
          'Rapid interactive prototyping with production-grade web technologies',
          'Cross-device performance optimization and responsiveness',
          'Seamless engineering empathy and technical collaboration with dev teams'
        ],
        uniqueFocus: 'Memastikan konsep desain dapat diimplementasikan menjadi kode yang tangguh, ringan, dan tidak membebani sistem.',
        uniqueFocus_en: 'Ensuring design intent is translated into accessible, modular, and performant production code.',
        typicalActivities: [
          'Membangun prototipe kode interaktif untuk menguji responsivitas gerakan layar',
          'Menjembatani penyerahan berkas desain (design handoff) ke tim pengembang',
          'Memastikan aksesibilitas digital untuk pengguna dengan disabilitas fisik'
        ],
        typicalActivities_en: [
          'Building fluid interactive UI prototypes to validate complex animations',
          'Structuring automated design-to-code design token handoff workflows',
          'Auditing WCAG 2.1 digital accessibility standards for all users'
        ],
        additionalCompetenciesNeeded: [
          'Latihan intuisi estetika warna, keseimbangan ruang kosong (white space), dan tipografi',
          'Mendalami teknik wawancara empati kualitatif'
        ],
        additionalCompetenciesNeeded_en: [
          'Cultivating aesthetic discernment in whitespace, visual rhythm, and typography',
          'Qualitative empathy interviewing and participatory co-design methods'
        ]
      }
    ],
    alternativePathways: 'Portofolio studi kasus di Behance/Dribbble, magang proyek startup kampus, serta sertifikasi Google UX Design Professional.',
    alternativePathways_en: 'Documented Behance/Figma case studies, startup design apprenticeships, and the Google UX Design Professional Certificate.'
  },
  {
    id: 'career_healthcare_wellbeing',
    title: 'Pelayanan Kesehatan Klinis & Kesejahteraan Masyarakat (Healthcare & Wellbeing)',
    title_en: 'Clinical Healthcare & Community Wellbeing',
    cluster: 'Ilmu Hayati, Medis & Pelayanan Sosial',
    cluster_en: 'Life Sciences, Medicine & Social Service',
    icon: '🩺',
    headline: 'Mendedikasikan ilmu biologi dan empati untuk merawat kesembuhan fisik serta menjaga mutu hidup manusia.',
    headline_en: 'Devoting biological sciences and deep empathy to restore physical health and protect human vitality.',
    exploratoryReason: 'Panggilan alami untuk menolong sesama, ketelitian prosedur ilmiah, dan rasa ingin tahu mendalam tentang keajaiban tubuh manusia mengarahkanmu ke bidang ini.',
    exploratoryReason_en: 'Your natural drive to support others, procedural diligence, and deep fascination with biological systems align with health sciences.',
    coreCompetencies: [
      'Penyelidikan Saintifik & Diagnosis Gejala',
      'Empati Klinis & Komunikasi Pasien',
      'Kepatuhan Standar Protokol Keamanan Medis',
      'Kolaborasi Interprofesional Lintas Ahli'
    ],
    coreCompetencies_en: [
      'Scientific Investigation & Differential Diagnosis',
      'Clinical Empathy & Patient Communication',
      'Strict Adherence to Safety Protocols',
      'Interprofessional Multidisciplinary Collaboration'
    ],
    workStyleAndEnvironment: 'Fasilitas medis atau riset berstandar steril tinggi, ritme kerja tanggap darurat yang membutuhkan ketenangan, ketahanan fisik, dan kehangatan kemanusiaan.',
    workStyleAndEnvironment_en: 'High-standard clinical and research facilities, responsive care settings requiring calm composure, physical stamina, and profound humanity.',
    relevantCompetencies: ['scientific', 'analytical', 'social', 'structured', 'reflective', 'collaboration'],
    supportingMajors: [
      {
        majorName: 'Kedokteran (Pendidikan Dokter)',
        majorName_en: 'Medicine (Physician)',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Kompetensi diagnosis klinis, patologi penyakit, dan terapi pengobatan medis komprehensif.',
        relevanceReason_en: 'Clinical diagnostics, pathology, and rigorous therapeutic patient care protocols.',
        keyStrengths: [
          'Diagnosis patologi penyakit komprehensif dari anamnesis hingga tindakan',
          'Intervensi klinis kuratif langsung dan tindakan terapeutik individual',
          'Pemahaman mendalam anatomi, fisiologi, dan farmakoterapi tubuh manusia',
          'Pengambilan keputusan cepat di kondisi gawat darurat medis'
        ],
        keyStrengths_en: [
          'Comprehensive disease pathology diagnosis from history to interventions',
          'Direct curative therapeutic clinical procedures',
          'Exhaustive mastery of human anatomy, physiology, and pharmacotherapy',
          'Rapid critical decision-making in acute emergency situations'
        ],
        uniqueFocus: 'Penanganan klinis kuratif dan rehabilitatif pasien secara personal dari sakit menuju sembuh.',
        uniqueFocus_en: 'Direct personal diagnostic and therapeutic intervention guiding individual patients toward health.',
        typicalActivities: [
          'Memeriksa pasien, menganalisis gejala, dan merumuskan diagnosis definitif',
          'Merencanakan protokol pengobatan medis serta prosedur tindakan operasi',
          'Memimpin tim tenaga kesehatan dalam penanganan pasien rawat inap'
        ],
        typicalActivities_en: [
          'Examining patients, synthesizing symptom profiles, and formulating diagnoses',
          'Planning treatment regimens and executing clinical procedures',
          'Directing multidisciplinary clinical rounds in inpatient departments'
        ],
        additionalCompetenciesNeeded: [
          'Ketahanan mental menghadapi situasi krisis dan duka keluarga pasien',
          'Komunikasi edukatif yang menenangkan tanpa istilah teknis membingungkan'
        ],
        additionalCompetenciesNeeded_en: [
          'Psychological resilience navigating medical emergencies and grief support',
          'Empathetic, jargon-free health literacy communication for families'
        ]
      },
      {
        majorName: 'Kesehatan Masyarakat',
        majorName_en: 'Public Health',
        category: 'Interdisipliner',
        relevanceTier: 'related',
        relevanceReason: 'Epidemiologi, pencegahan penyakit komunitas, dan promosi kesehatan preventif skala populasi.',
        relevanceReason_en: 'Epidemiological surveillance, preventive community healthcare, and systemic wellness policy.',
        keyStrengths: [
          'Pencegahan penyakit (preventif) dan promosi gaya hidup sehat skala komunitas',
          'Penyelidikan epidemiologi penyebaran wabah dan faktor risiko lingkungan',
          'Perancangan kebijakan kesehatan publik dan manajemen fasilitas kesehatan',
          'Pendekatan advokasi sosial untuk mengubah perilaku sehat masyarakat luas'
        ],
        keyStrengths_en: [
          'Community-scale preventative healthcare and wellness promotion',
          'Epidemiological outbreak surveillance and environmental risk modeling',
          'Health policy governance and healthcare delivery operations',
          'Behavioral change campaigns uplifting population-wide health'
        ],
        uniqueFocus: 'Mencegah ribuan orang jatuh sakit melalui edukasi, kebijakan sanitasi, dan mitigasi bahaya kesehatan di tingkat populasi.',
        uniqueFocus_en: 'Protecting entire communities by tackling systemic determinants of disease, sanitation, and preventative habits.',
        typicalActivities: [
          'Merancang kampanye gizi seimbang untuk menurunkan angka stunting di daerah',
          'Menganalisis data sebaran penyakit menular untuk memetakan klaster wabah',
          'Mengaudit standar kesehatan dan keselamatan kerja (K3) di lingkungan industri'
        ],
        typicalActivities_en: [
          'Designing localized nutrition campaigns targeting maternal and child health',
          'Tracing epidemic transmission clusters using spatial epidemiologic data',
          'Auditing occupational health and workplace environmental safety compliance'
        ],
        additionalCompetenciesNeeded: [
          'Penguasaan komunikasi publik persuasif dan negosiasi dengan pembuat kebijakan',
          'Analisis statistik data kesehatan besar (biostatistika)'
        ],
        additionalCompetenciesNeeded_en: [
          'Persuasive civic communication and policy negotiation with civic leaders',
          'Advanced biostatistics and public health surveillance informatics'
        ]
      },
      {
        majorName: 'Farmasi / Sains Biomedik',
        majorName_en: 'Pharmacy / Biomedical Sciences',
        category: 'Saintek',
        relevanceTier: 'related',
        relevanceReason: 'Farmakoterapi, interaksi zat kimiawi obat, dan uji laboratorium klinis terstandardisasi.',
        relevanceReason_en: 'Pharmacotherapy, drug interaction protocols, and rigorous biomedical laboratory analysis.',
        keyStrengths: [
          'Analisis interaksi senyawa obat pada tingkat seluler dan biokimiawi',
          'Riset formulasi obat, stabilitas senyawa, dan teknologi penghantaran obat',
          'Konsultasi edukasi penggunaan obat yang aman (patient medication therapy)',
          'Pengujian mutu dan kontrol keamanan produk farmasi serta kosmetik'
        ],
        keyStrengths_en: [
          'Cellular and biochemical mechanisms of pharmacological compounds',
          'Formulation science, drug delivery systems, and compound stability',
          'Therapeutic medication review and patient drug safety counseling',
          'Quality control testing and regulatory compliance in pharmaceuticals'
        ],
        uniqueFocus: 'Meneliti dan memastikan bahwa senyawa kimiawi yang masuk ke tubuh manusia aman, tepat dosis, dan efektif menyembuhkan.',
        uniqueFocus_en: 'Developing and validating biochemical compounds so therapeutic substances are potent, stable, and safe.',
        typicalActivities: [
          'Melakukan uji disolusi dan stabilitas obat di laboratorium formulasi',
          'Memeriksa kecocokan resep dokter untuk menghindari interaksi obat berbahaya',
          'Meneliti potensi bahan alam hayati Indonesia untuk kandidat obat herbal terstandar'
        ],
        typicalActivities_en: [
          'Conducting in-vitro dissolution assays in formulation development labs',
          'Cross-referencing medication regimens to avert adverse drug-drug interactions',
          'Investigating indigenous medicinal flora for bioactive therapeutics'
        ],
        additionalCompetenciesNeeded: [
          'Ketelitian laboratorium mikroskopis yang tidak kenal lelah',
          'Kemampuan komunikasi konseling obat yang mudah dipahami pasien awam'
        ],
        additionalCompetenciesNeeded_en: [
          'Meticulous bench chemistry discipline and analytical accuracy',
          'Compassionate patient counseling demystifying medication regimens'
        ]
      }
    ],
    alternativePathways: 'Pendidikan profesi tenaga kesehatan, pelatihan manajemen rumah sakit, serta sertifikasi keselamatan hayati (biosafety).',
    alternativePathways_en: 'Clinical postgraduate residency, healthcare administration diplomas, and clinical biosafety credentials.'
  },
  {
    id: 'career_urban_environment',
    title: 'Perencanaan Wilayah & Keberlanjutan Lingkungan (Urban & Eco Planning)',
    title_en: 'Urban Planning & Environmental Sustainability',
    cluster: 'Tata Ruang, Ekologi & Rekayasa Publik',
    cluster_en: 'Spatial Design, Ecology & Public Infrastructure',
    icon: '🌱',
    headline: 'Menata ruang hidup kota dan melestarikan alam agar generasi hari ini dan masa depan dapat hidup berdampingan secara harmonis.',
    headline_en: 'Shaping vibrant urban habitats and safeguarding ecosystems so humanity and nature thrive in sustainable harmony.',
    exploratoryReason: 'Cara pandangmu yang mampu melihat gambaran utuh sebuah sistem besar dan kepedulian terhadap kelestarian alam menjadikan bidang ini sangat bermakna bagimu.',
    exploratoryReason_en: 'Your systemic bird’s-eye perspective coupled with environmental stewardship gives urban and ecological design deep resonance.',
    coreCompetencies: [
      'Pemikiran Sistemik Makro & Spasial',
      'Analisis Dampak Lingkungan & Kebijakan',
      'Integrasi Data Geografis (SIG) & Pemetaan',
      'Komunikasi Multistakeholder & Advokasi Publik'
    ],
    coreCompetencies_en: [
      'Macro-Systemic & Spatial Thinking',
      'Environmental Impact & Policy Assessment',
      'Geographic Information Systems (GIS) & Mapping',
      'Multi-Stakeholder Facilitation & Civic Advocacy'
    ],
    workStyleAndEnvironment: 'Kombinasi antara observasi lapangan di perkampungan/hutan/pesisir dengan analisis studio perancangan peta dan diskusi dengar pendapat masyarakat.',
    workStyleAndEnvironment_en: 'Blending immersive fieldwork in coastlines/watersheds/neighborhoods with spatial planning studios and participatory civic forums.',
    relevantCompetencies: ['systems', 'spatial', 'scientific', 'analytical', 'social'],
    supportingMajors: [
      {
        majorName: 'Perencanaan Wilayah & Kota (PWK / Planologi)',
        majorName_en: 'Urban & Regional Planning',
        category: 'Interdisipliner',
        relevanceTier: 'direct',
        relevanceReason: 'Penyusunan Rencana Tata Ruang Wilayah (RTRW), zonasi permukiman, dan regulasi infrastruktur kota berkelanjutan.',
        relevanceReason_en: 'Comprehensive spatial zoning, regional infrastructural frameworks, and sustainable urban governance.',
        keyStrengths: [
          'Perencanaan tata guna lahan komprehensif (RTRW) dan zonasi kota',
          'Integrasi sistem mobilitas transportasi umum dengan pusat kegiatan warga',
          'Analisis dinamika kependudukan, ekonomi regional, dan keadilan akses publik',
          'Penyusunan regulasi perizinan ruang dan mitigasi risiko bencana kawasan'
        ],
        keyStrengths_en: [
          'Master land use zoning and comprehensive spatial masterplans',
          'Multimodal public transit integration connecting economic hubs',
          'Demographic forecasts, regional economics, and equitable public access',
          'Spatial development ordinances and disaster risk mitigation zoning'
        ],
        uniqueFocus: 'Menyelaraskan kebutuhan fisik ruang kota dengan kebutuhan sosial-ekonomi penduduk dalam satu cetak biru terpadu.',
        uniqueFocus_en: 'Harmonizing built infrastructure with socioeconomic vitality into a cohesive municipal blueprint.',
        typicalActivities: [
          'Membuat peta proyeksi kebutuhan ruang hijau kota untuk 20 tahun mendatang',
          'Merancang konsep peremajaan kawasan kumuh perkotaan berbasis partisipasi warga',
          'Menghitung dampak penambahan jalur transportasi publik terhadap pengurangan polusi'
        ],
        typicalActivities_en: [
          'Synthesizing 20-year municipal canopy and public greenspace masterplans',
          'Designing participatory urban renewal projects alongside local residents',
          'Modeling transit expansion scenarios to quantify vehicle emissions reductions'
        ],
        additionalCompetenciesNeeded: [
          'Keahlian mediasi konflik perebutan lahan dan kepentingan politik daerah',
          'Penguasaan perangkat lunak pemetaan spasial (ArcGIS, QGIS)'
        ],
        additionalCompetenciesNeeded_en: [
          'Mediation skills navigating competing real estate and municipal interests',
          'Geospatial analysis pipelines using ArcGIS and QGIS suites'
        ]
      },
      {
        majorName: 'Teknik Lingkungan',
        majorName_en: 'Environmental Engineering',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Rekayasa pengolahan limbah, analisis baku mutu air & udara, serta perancangan sistem sanitasi lingkungan hidup.',
        relevanceReason_en: 'Waste treatment engineering, environmental impact assessments (EIA), and public sanitation systems.',
        keyStrengths: [
          'Rekayasa teknologi pengolahan air bersih dan instalasi pengolahan air limbah (IPAL)',
          'Audit pencemaran emisi gas buang industri dan strategi dekarbonisasi',
          'Pengelolaan sistem logistik persampahan kota dari hulu ke hilir',
          'Penyusunan dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) teknis'
        ],
        keyStrengths_en: [
          'Potable water purification and industrial wastewater treatment plant design',
          'Industrial emissions auditing and plant decarbonization retrofits',
          'Municipal solid waste management and circular logistics systems',
          'Technical Environmental Impact Assessments (EIA / AMDAL)'
        ],
        uniqueFocus: 'Menciptakan solusi rekayasa teknologi fisik-kimia-biologi konkret untuk membersihkan polusi dan mencegah kerusakan alam.',
        uniqueFocus_en: 'Engineering concrete chemical, biological, and physical systems to eliminate toxic pollution and treat resources.',
        typicalActivities: [
          'Mendesain reaktor pengolahan limbah cair pabrik agar aman dialirkan ke sungai',
          'Mengambil sampel kualitas udara emisi cerobong pabrik dan menganalisis zat beracun',
          'Merancang model pengelolaan sampah terpadu dengan teknologi waste-to-energy'
        ],
        typicalActivities_en: [
          'Designing biological effluent treatment plants to ensure clean river discharges',
          'Monitoring industrial stack particulate emissions and volatile gases',
          'Modeling anaerobic digestion and waste-to-energy facility operations'
        ],
        additionalCompetenciesNeeded: [
          'Pemahaman regulasi hukum sanksi lingkungan hidup nasional',
          'Keterampilan komunikasi untuk membujuk pemilik industri berinvestasi pada teknologi hijau'
        ],
        additionalCompetenciesNeeded_en: [
          'Environmental statutory compliance and national enforcement standards',
          'Persuasive capital-budgeting business cases for green infrastructure'
        ]
      },
      {
        majorName: 'Geografi (Geografi Lingkungan & Kewilayahan)',
        majorName_en: 'Geography (Environmental & Spatial Geography)',
        category: 'Interdisipliner',
        relevanceTier: 'direct',
        relevanceReason: 'Analisis daya dukung lingkungan berbasis SIG, geomorfologi keruangan, dan pemetaan risiko bencana yang menjadi instrumen utama tata ruang.',
        relevanceReason_en: 'GIS spatial carrying capacity, terrain geomorphology, and environmental hazard zoning core to regional planning.',
        keyStrengths: [
          'Pemahaman ekosistem alami, rantai makanan, dan keanekaragaman hayati',
          'Metode inventarisasi flora dan fauna langka yang terancam punah',
          'Analisis daya dukung lingkungan dan restorasi ekosistem yang rusak (mangrove/gambut)',
          'Riset biomonitoring indikator biologis kebersihan perairan'
        ],
        keyStrengths_en: [
          'Ecosystem dynamics, trophic webs, and species biodiversity stewardship',
          'Field census methods for threatened and endangered biodiversity',
          'Carrying capacity modeling and habitat restoration (mangroves, peatlands)',
          'Aquatic biomonitoring using macroinvertebrate indicator species'
        ],
        uniqueFocus: 'Melindungi keutuhan rantai kehidupan biologis dan memastikan ekosistem alami tetap seimbang.',
        uniqueFocus_en: 'Safeguarding ecological biodiversity and understanding how living communities sustain planetary balance.',
        typicalActivities: [
          'Melakukan ekspedisi sensus satwa liar di kawasan hutan lindung',
          'Meneliti efektivitas tanaman penyerap polutan untuk fitoremediasi tanah',
          'Memublikasikan riset dampak krisis iklim terhadap kepunahan biota laut lokal'
        ],
        typicalActivities_en: [
          'Executing field ecological surveys in protected conservation preserves',
          'Testing native plant hyperaccumulators for soil phytoremediation',
          'Authoring research on warming sea temperatures and coral reef resilience'
        ],
        additionalCompetenciesNeeded: [
          'Penguasaan metode statistik ekologi kuantitatif',
          'Keterampilan menulis rekomendasi kebijakan konservasi yang menarik bagi pemerintah'
        ],
        additionalCompetenciesNeeded_en: [
          'Ecological informatics and biodiversity statistical modeling',
          'Translating conservation findings into actionable legislative briefs'
        ]
      }
    ],
    alternativePathways: 'Sertifikasi Penyusun Dokumen AMDAL resmi, pelatihan Sistem Informasi Geografis (SIG), dan partisipasi aktif dalam NGO konservasi global.',
    alternativePathways_en: 'Certified Environmental Impact Assessor credentials, GIS credentials, and leadership in international conservation initiatives.'
  },
  {
    id: 'career_strategic_comms',
    title: 'Strategi Komunikasi Publik, Media & Kebijakan (Public Strategy & Media)',
    title_en: 'Public Strategy, Media & Policy Communications',
    cluster: 'Komunikasi, Narasi & Diplomasi Publik',
    cluster_en: 'Communications, Narrative & Public Diplomacy',
    icon: '📣',
    headline: 'Menyusun narasi yang kuat, menjembatani dialog antarpihak, dan membangun pemahaman publik terhadap isu-isu penting.',
    headline_en: 'Shaping resonant narratives, facilitating civic consensus, and clarifying high-impact public issues.',
    exploratoryReason: 'Kemahiranmu dalam merangkai kata, kepekaan terhadap perasaan audiens, dan ketertarikan pada bagaimana opini terbentuk membuka jalan cerah di dunia komunikasi strategis.',
    exploratoryReason_en: 'Your narrative fluency, empathy for audience sentiment, and curiosity about public perception create a strong launchpad in strategic communications.',
    coreCompetencies: [
      'Komunikasi Persuasif & Storytelling Publik',
      'Manajemen Reputasi & Komunikasi Krisis',
      'Analisis Isu & Wacana Media',
      'Negosiasi Pemangku Kepentingan & Diplomasi'
    ],
    coreCompetencies_en: [
      'Persuasive Communication & Public Storytelling',
      'Reputational Stewardship & Crisis Navigation',
      'Media Discourse Analysis & Issue Tracking',
      'Multi-Party Diplomacy & Stakeholder Consensus'
    ],
    workStyleAndEnvironment: 'Kantor agensi komunikasi, ruang redaksi media modern, atau divisi hubungan eksternal pemerintahan yang bergerak cepat mengikuti dinamika berita harian.',
    workStyleAndEnvironment_en: 'Fast-paced public relations studios, contemporary newsrooms, or government policy units responding in real time to shifting civic conversations.',
    relevantCompetencies: ['communication', 'social', 'creative', 'reflective', 'initiative'],
    supportingMajors: [
      {
        majorName: 'Ilmu Komunikasi (Hubungan Masyarakat / PR)',
        majorName_en: 'Communications (Public Relations)',
        category: 'Soshum',
        relevanceTier: 'direct',
        relevanceReason: 'Strategi kampanye publik terintegrasi, penanganan relasi media, dan narasi krisis reputasi.',
        relevanceReason_en: 'Integrated campaign strategy, press relations, and rapid-response crisis messaging.',
        keyStrengths: [
          'Penyusunan strategi kampanye komunikasi publik terintegrasi',
          'Manajemen krisis reputasi institusi dan penanganan konferensi pers',
          'Pengelolaan relasi harmonis dengan media massa dan komunitas jurnalis',
          'Pembuatan materi rilis pers dan pesan kunci (key message) yang tepat sasaran'
        ],
        keyStrengths_en: [
          'Integrated multi-channel public communications campaigning',
          'Corporate reputation defense and press conference orchestration',
          'Journalistic media relations and narrative alignment',
          'Crisis press releases and core messaging architecture'
        ],
        uniqueFocus: 'Membangun kepercayaan publik yang kokoh antara institusi dengan masyarakat luas.',
        uniqueFocus_en: 'Fostering sustained public trust and transparent alignment between institutions and communities.',
        typicalActivities: [
          'Menulis siaran pers resmi untuk mengklarifikasi misinformasi yang beredar',
          'Menyusun strategi konten media sosial korporat untuk membangun citra positif',
          'Melatih juru bicara organisasi sebelum tampil dalam wawancara televisi'
        ],
        typicalActivities_en: [
          'Authoring rapid-response press releases to dispel viral misinformation',
          'Curating long-form thought-leadership and social engagement content',
          'Media training executive spokespersons for broadcast appearances'
        ],
        additionalCompetenciesNeeded: [
          'Pemahaman analitika metrik sentimen media digital (media monitoring metrics)',
          'Kepekaan etika jurnalisme dan transparansi informasi'
        ],
        additionalCompetenciesNeeded_en: [
          'Social media sentiment analysis and media intelligence dashboards',
          'Journalistic ethics, defamation law, and information integrity'
        ]
      },
      {
        majorName: 'Sastra & Bahasa Terapan',
        majorName_en: 'Applied Literature & Linguistics',
        category: 'Soshum',
        relevanceTier: 'related',
        relevanceReason: 'Kekuatan semantik, penyuntingan pesan persuasif, dan kepekaan stilistika wacana publik yang memikat audiens.',
        relevanceReason_en: 'Linguistic precision, persuasive discourse stylistics, and compelling semantic craftsmanship.',
        keyStrengths: [
          'Ketajaman logika penalaran pasal dan konstruksi argumentasi hukum',
          'Kemampuan menelaah risiko legal sebelum suatu pernyataan dipublikasikan',
          'Penyusunan draf kontrak kerja sama dan perlindungan hak cipta intelektual',
          'Advokasi hak-hak konstitusional publik melalui jalur regulasi'
        ],
        keyStrengths_en: [
          'Logical statutory analysis and disciplined legal argument construction',
          'Pre-publication legal risk evaluation and liability mitigation',
          'Drafting bilateral agreements and intellectual property protections',
          'Constitutional rights advocacy through regulatory policy avenues'
        ],
        uniqueFocus: 'Menjaga agar seluruh komunikasi dan langkah strategis institusi berdiri tegak di atas landasan hukum yang sah dan tak terbantahkan.',
        uniqueFocus_en: 'Anchoring institutional communications and initiatives upon robust legal legitimacy and compliance.',
        typicalActivities: [
          'Menelaah risiko tuntutan hukum dari sebuah program kampanye sebelum diluncurkan',
          'Menyusun draf perjanjian kerja sama kemitraan strategis dengan institusi lain',
          'Melakukan mediasi formal ketika terjadi sengketa perselisihan antarlembaga'
        ],
        typicalActivities_en: [
          'Reviewing campaign messaging to insulate organizations against legal disputes',
          'Drafting strategic memoranda of understanding between international bodies',
          'Mediating formal administrative disputes between regulatory bodies'
        ],
        additionalCompetenciesNeeded: [
          'Kemampuan menyederhanakan bahasa pasal yang kaku menjadi bahasa yang ramah bagi publik awam',
          'Keterampilan komunikasi persuasif di media sosial'
        ],
        additionalCompetenciesNeeded_en: [
          'Demystifying dense legal clauses into accessible, human language for the public',
          'Modern digital advocacy and compelling narrative communication'
        ]
      },
      {
        majorName: 'Ilmu Politik / Hubungan Internasional',
        majorName_en: 'Political Science / International Relations',
        category: 'Soshum',
        relevanceTier: 'interdisciplinary',
        relevanceReason: 'Analisis peta kekuatan pemangku kepentingan dan diplomasi publik, memerlukan kompetensi teknis produksi media tambahan.',
        relevanceReason_en: 'Stakeholder mapping and geopolitical diplomacy analysis, supplemented by multimedia execution skills.',
        keyStrengths: [
          'Analisis peta kekuatan politik dan kepentingan kelompok masyarakat',
          'Wawasan diplomasi lintas negara dan dinamika geopolitik global',
          'Kemampuan membedah perumusan kebijakan publik dan dampaknya pada warga',
          'Pemberdayaan masyarakat sipil melalui advokasi isu-isu kemanusiaan'
        ],
        keyStrengths_en: [
          'Dissecting power dynamics and diverse civic stakeholder interests',
          'Cross-border diplomatic strategy and international geopolitical literacy',
          'Legislative policy analysis forecasting real-world citizen impacts',
          'Civic empowerment through humanitarian and multilateral advocacy'
        ],
        uniqueFocus: 'Memahami bagaimana kekuasaan, regulasi negara, dan opini publik global saling berinteraksi menentukan arah peradaban.',
        uniqueFocus_en: 'Understanding how statecraft, civic power, and global institutions shape societal progress.',
        typicalActivities: [
          'Menganalisis dampak perubahan regulasi pemerintah terhadap strategi operasional institusi',
          'Menyusun kertas posisi (policy brief) advokasi isu perubahan iklim untuk parlemen',
          'Memfasilitasi dialog diplomasi damai antara perwakilan komunitas dengan otoritas daerah'
        ],
        typicalActivities_en: [
          'Assessing national policy shifts to advise institutional strategic pivots',
          'Drafting legislative policy briefs on ecological and social challenges',
          'Facilitating multi-track diplomatic roundtables with regional leaders'
        ],
        additionalCompetenciesNeeded: [
          'Penguasaan teknik produksi konten visual dan audio digital kontemporer',
          'Keterampilan riset data jajak pendapat (polling) kuantitatif'
        ],
        additionalCompetenciesNeeded_en: [
          'Digital media production and short-form video communications',
          'Quantitative public opinion polling and survey methodology'
        ]
      }
    ],
    alternativePathways: 'Pengalaman memimpin organisasi kepemudaan (Model United Nations), magang di kantor berita, serta sertifikasi kehumasan profesional.',
    alternativePathways_en: 'Model United Nations leadership, investigative media internships, and certified public relations accreditations.'
  },
  {
    id: 'career_language_media',
    title: 'Penyuntingan Konten, Penerjemahan & Strategi Narasi (Language & Content Strategy)',
    title_en: 'Editorial, Translation & Multilingual Content Strategy',
    cluster: 'Bahasa, Media & Literasi Global',
    cluster_en: 'Language, Media & Global Literacy',
    icon: '✍️',
    headline: 'Mengolah makna, menerjemahkan konteks budaya, dan menyusun narasi berdampak melalui literasi, bahasa, dan media komunikasi modern.',
    headline_en: 'Crafting meaning, localizing cultural contexts, and architecting impactful narratives through literacy, language, and modern media.',
    exploratoryReason: 'Kecermatanmu dalam memilih kata, kepekaan menangkap makna tersirat, dan kecintaan pada bahasa membuka jalan cerah di dunia penerbitan, lokalisasi teknologi, jurnalisme naratif, dan komunikasi global.',
    exploratoryReason_en: 'Your narrative sensitivity, linguistic precision, and passion for language form an exceptional launchpad for modern publishing, software localization, narrative journalism, and global communications.',
    coreCompetencies: [
      'Penyuntingan Naskah & Ketajaman Linguistik',
      'Penerjemahan & Lokalisasi Konteks Budaya',
      'Penulisan Naratif & Storytelling Digital',
      'Analisis Wacana & Riset Semantik'
    ],
    coreCompetencies_en: [
      'Editorial Curation & Linguistic Precision',
      'Cross-Cultural Translation & Localization',
      'Digital Narrative & Persuasive Storytelling',
      'Discourse Analysis & Semantic Research'
    ],
    workStyleAndEnvironment: 'Ruang redaksi penerbitan modern, studio konten agensi kreatif, tim lokalisasi produk teknologi global, atau kerja mandiri berbasis proyek naskah.',
    workStyleAndEnvironment_en: 'Contemporary digital editorial rooms, creative localization studios, global tech content teams, or autonomous narrative consulting.',
    relevantCompetencies: ['communication', 'creative', 'reflective', 'curiosity', 'analytical'],
    supportingMajors: [
      {
        majorName: 'Sastra & Linguistik (Sastra Indonesia / Sastra Asing)',
        majorName_en: 'Literature & Linguistics (Indonesian / Foreign)',
        category: 'Soshum',
        relevanceTier: 'direct',
        relevanceReason: 'Pengetahuan gramatika mendalam, pemahaman semantik, dan kemahiran kritik teks yang langsung menjadi kompetensi inti profesi editor, penerjemah, dan spesialis bahasa.',
        relevanceReason_en: 'Deep linguistic syntax, semantic precision, and textual critique directly forming the core craft of editors, translators, and language specialists.',
        keyStrengths: [
          'Penguasaan tata bahasa, etimologi, dan kekayaan perbendaharaan kata tingkat lanjut',
          'Sensitivitas menangkap makna kiasan, gaya bahasa, dan nuansa emosional teks',
          'Keahlian komparasi lintas bahasa dan adaptasi idiom kultural',
          'Riset kepustakaan dan penelaahan karya literatur secara kritis'
        ],
        keyStrengths_en: [
          'Advanced grammatical syntax, etymology, and expressive lexical depth',
          'Subtle narrative sensitivity decoding subtext and emotional tone',
          'Cross-linguistic comparative competence and idiomatic cultural adaptation',
          'Rigorous literary analysis and critical contextual research'
        ],
        uniqueFocus: 'Menyelami struktur, estetika, dan resonansi filosofis bahasa untuk mengartikulasikan gagasan manusia secara presisi.',
        uniqueFocus_en: 'Exploring structural elegance, aesthetic nuance, and philosophical resonance of human language.',
        typicalActivities: [
          'Menerjemahkan novel, dokumen kebijakan, atau panduan produk teknologi global ke bahasa sasaran',
          'Menyunting naskah buku atau artikel opini agar runut, bebas kekeliruan logika, dan enak dibaca',
          'Menyusun pedoman gaya bahasa (editorial style guide) untuk publikasi organisasi'
        ],
        typicalActivities_en: [
          'Translating global literature, policy papers, or technology documentation with cultural fidelity',
          'Editing complex manuscripts to ensure logical coherence, stylistic rhythm, and lucidity',
          'Developing organizational editorial style guides and brand voice lexicons'
        ],
        additionalCompetenciesNeeded: [
          'Keterampilan pengoperasian perangkat lunak CAT Tools (Computer-Assisted Translation)',
          'Pemahaman Search Engine Optimization (SEO) dan analitika performa konten digital'
        ],
        additionalCompetenciesNeeded_en: [
          'Familiarity with Computer-Assisted Translation (CAT) tools and localization management software',
          'SEO best practices and digital narrative distribution analytics'
        ]
      },
      {
        majorName: 'Pendidikan Bahasa & Sastra',
        majorName_en: 'Language Education & Pedagogy',
        category: 'Interdisipliner',
        relevanceTier: 'related',
        relevanceReason: 'Keterampilan pedagogi, perancangan kurikulum bahasa, dan kemampuan mengurai materi rumit menjadi mudah dipahami yang sangat relevan untuk penulisan modul edukasi dan pelatihan korporat.',
        relevanceReason_en: 'Pedagogical design and the ability to break down complex language rules into accessible learning pathways, highly relevant for educational publishing and corporate learning.',
        keyStrengths: [
          'Metodologi pengajaran keterampilan reseptif (mendengar, membaca) dan produktif (berbicara, menulis)',
          'Penyusunan kurikulum bahan ajar dan modul belajar bertingkat',
          'Keterampilan komunikasi instruksional yang jelas, ramah, dan memotivasi',
          'Evaluasi capaian pemahaman berbahasa dan perancangan rubrik asesmen'
        ],
        keyStrengths_en: [
          'Instructional methodologies for reading, writing, and spoken language acquisition',
          'Scaffolded curriculum development and pedagogical resource design',
          'Clear, empathetic, and encouraging instructional communication',
          'Rubric construction and objective linguistic comprehension assessment'
        ],
        uniqueFocus: 'Membimbing dan memampukan orang lain menguasai keterampilan berbahasa melalui strategi pembelajaran yang terencana.',
        uniqueFocus_en: 'Empowering learners to master linguistic articulation through structured, empathetic pedagogical pathways.',
        typicalActivities: [
          'Merancang program kursus bahasa atau lokalisasi materi pelatihan korporasi',
          'Menulis buku teks pengajaran bahasa yang kontekstual bagi pembelajar muda',
          'Memfasilitasi lokakarya penulisan kreatif bagi komunitas'
        ],
        typicalActivities_en: [
          'Designing language training curricula or onboarding localization modules',
          'Authoring contextual language textbooks and interactive pedagogical material',
          'Facilitating creative writing and literacy empowerment workshops'
        ],
        additionalCompetenciesNeeded: [
          'Keterampilan penulisan komersial (copywriting) dan strategi pemasaran konten',
          'Wawasan kecerdasan buatan dalam pemrosesan bahasa alami (NLP basics)'
        ],
        additionalCompetenciesNeeded_en: [
          'Commercial copywriting and audience content engagement frameworks',
          'Foundational understanding of Natural Language Processing (NLP) tools'
        ]
      },
      {
        majorName: 'Ilmu Komunikasi (Jurnalistik & Media Digital)',
        majorName_en: 'Communication & Digital Journalism',
        category: 'Soshum',
        relevanceTier: 'interdisciplinary',
        relevanceReason: 'Wawasan ekosistem media massa, investigasi berita, dan distribusi multiplatform yang memperluas jangkauan narasi teks, membutuhkan pengasahan portofolio bahasa spesifik.',
        relevanceReason_en: 'Media ecosystem literacy, journalistic investigative rigor, and multiplatform distribution channels broadening textual impact, requiring focused literary portfolio cultivation.',
        keyStrengths: [
          'Ketajaman menemukan sudut pandang berita (angle) yang menarik perhatian publik',
          'Riset investigatif dan wawancara mendalam dengan narasumber kredibel',
          'Keahlian mengemas berita dalam berbagai format (teks panjang, infografik, audio)',
          'Pemahaman etika jurnalistik dan verifikasi fakta melawan hoaks'
        ],
        keyStrengths_en: [
          'Sharp editorial instinct identifying compelling civic storytelling angles',
          'In-depth investigative research and multi-source interviewing techniques',
          'Multimedia packaging (long-form narrative, data visualizations, audio dispatch)',
          'Rigorous journalistic ethics and source verification protocols'
        ],
        uniqueFocus: 'Menggali fakta dan menyajikannya secara berimbang sebagai jendela informasi publik yang mencerahkan.',
        uniqueFocus_en: 'Unearthing civic truth and presenting balanced, luminous reporting to inform the public.',
        typicalActivities: [
          'Meliput isu kemasyarakatan dan menuliskannya dalam gaya feature mendalam',
          'Memverifikasi keabsahan data rilis lembaga sebelum dipublikasikan ke publik',
          'Mengelola rubrik artikel opini dan mengoordinasikan kontributor tulisan'
        ],
        typicalActivities_en: [
          'Reporting on community stories through long-form investigative feature writing',
          'Fact-checking institutional announcements prior to broadcast or publication',
          'Curating opinion sections and guiding contributing writers'
        ],
        additionalCompetenciesNeeded: [
          'Kecermatan gramatika tingkat lanjut (proofreading detail presisi kata)',
          'Sertifikasi penerjemahan tersumpah bila menangani naskah antarnegara'
        ],
        additionalCompetenciesNeeded_en: [
          'Advanced proofreading and copyediting precision for publication readiness',
          'Sworn translation accreditation if handling official cross-border legal or literary records'
        ]
      }
    ],
    alternativePathways: 'Membangun portofolio tulisan di media digital, berpartisipasi dalam lokakarya penulisan naskah, magang di rumah penerbitan, serta sertifikasi penyunting naskah (BNSP Penulis/Editor).',
    alternativePathways_en: 'Curating a published digital writing portfolio, participating in literary translation workshops, publishing house internships, and certified professional copyediting credentials.'
  },
  {
    id: 'career_smart_engineering',
    title: 'Rekayasa Mesin, Robotika & Sistem Cerdas (Smart Systems & Robotics)',
    title_en: 'Smart Systems, Robotics & Mechanical Engineering',
    cluster: 'Teknologi Presisi & Rekayasa Fisik',
    cluster_en: 'Precision Technology & Physical Engineering',
    icon: '⚙️',
    headline: 'Menciptakan mesin, perangkat otomatis, dan teknologi cerdas yang membantu pekerjaan manusia menjadi lebih aman dan efisien.',
    headline_en: 'Inventing machines, autonomous robotics, and intelligent systems that make human endeavors safer and more capable.',
    exploratoryReason: 'Hasratmu membongkar benda fisik untuk melihat cara kerjanya, menyukai tantangan mekanikal, dan rasa penasaran pada teknologi otomatisasi selaras dengan dunia rekayasa.',
    exploratoryReason_en: 'Your urge to deconstruct physical objects, solve spatial-mechanical puzzles, and automate repetitive tasks points toward engineering.',
    coreCompetencies: [
      'Pemikiran Spasial 3D & Mekanika',
      'Desain Sistem Terintegrasi (Hardware & Software)',
      'Pemecahan Masalah Teknis Berulang (Troubleshooting)',
      'Ketelitian Ukuran & Standar Presisi'
    ],
    coreCompetencies_en: [
      '3D Spatial Reasoning & Classical Mechanics',
      'Integrated Hardware-Software Mechatronics',
      'Systematic Hardware Troubleshooting & Diagnostics',
      'Micron-Level Tolerance & Engineering Precision'
    ],
    workStyleAndEnvironment: 'Bengkel perakitan modern, laboratorium mekatronika dengan komponen mikrokontroler, mesin CNC, serta simulasi perancangan komputer (CAD).',
    workStyleAndEnvironment_en: 'Modern maker laboratories, mechatronics prototyping benches with microcontrollers, CNC machining, and CAD 3D modeling environments.',
    relevantCompetencies: ['spatial', 'systems', 'quantitative', 'problem_solving', 'scientific'],
    supportingMajors: [
      {
        majorName: 'Teknik Mesin',
        majorName_en: 'Mechanical Engineering',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Termodinamika, mekanika fluida, kinematika mesin, dan perancangan komponen fisik mesin industri presisi.',
        relevanceReason_en: 'Thermodynamics, kinematics, and structural mechanical component design.',
        keyStrengths: [
          'Perhitungan kekuatan material fisik terhadap tekanan beban dan suhu tinggi',
          'Perancangan sistem roda gigi, transmisi daya, dan kinematika gerak mekanis',
          'Penguasaan perangkat lunak pemodelan 3D dan simulasi tegangan (Finite Element)',
          'Pemahaman prinsip termodinamika mesin pendingin dan konversi energi'
        ],
        keyStrengths_en: [
          'Finite Element Analysis of stress loads, fatigue limits, and thermal expansion',
          'Gear trains, mechanical transmissions, and kinematic linkages design',
          'Parametric 3D CAD modeling and precision manufacturing tolerances',
          'Thermodynamic cycle optimization and energy conversion efficiency'
        ],
        uniqueFocus: 'Memastikan kerangka fisik dan organ gerak mesin kokoh, tidak patah, dan bekerja secara efisien di dunia nyata.',
        uniqueFocus_en: 'Ensuring structural integrity, fluid dynamics, and kinematic reliability of physical assemblies.',
        typicalActivities: [
          'Merancang lengan robot mekanik pengangkat barang berat di pabrik perakitan',
          'Melakukan uji ketahanan aus material logam terhadap gesekan kecepatan tinggi',
          'Mengoptimalkan sistem pendingin mesin agar tidak mengalami overheating'
        ],
        typicalActivities_en: [
          'Designing articulating robotic linkages for heavy industrial payloads',
          'Performing destructive tensile and fatigue testing on novel alloy specimens',
          'Simulating cooling jackets using computational fluid dynamics (CFD)'
        ],
        additionalCompetenciesNeeded: [
          'Dasar-dasar pemrograman kontrol mikrokontroler (seperti Arduino atau ROS)',
          'Pemahaman cara membaca skema sirkuit elektronik'
        ],
        additionalCompetenciesNeeded_en: [
          'Embedded firmware programming (C++, ROS, microcontroller registers)',
          'Reading electrical schematics and sensor wiring interfaces'
        ]
      },
      {
        majorName: 'Teknik Elektro',
        majorName_en: 'Electrical Engineering',
        category: 'Saintek',
        relevanceTier: 'direct',
        relevanceReason: 'Rangkaian mikroelektronika, aktuator, sistem kontrol otomatis, dan pemrosesan sinyal listrik.',
        relevanceReason_en: 'Microcontroller circuits, automatic control theory, power systems, and signal processing.',
        keyStrengths: [
          'Perancangan papan sirkuit cetak (PCB) dan pengolahan sinyal analog-digital',
          'Sistem kendali otomatis motor listrik dan elektronika daya berefisiensi tinggi',
          'Integrasi sensor presisi tinggi (kamera, lidar, sensor ultrasonik)',
          'Penyediaan suplai daya listrik yang stabil dan proteksi lonjakan arus'
        ],
        keyStrengths_en: [
          'Printed Circuit Board (PCB) design and analog-digital signal conditioning',
          'Closed-loop motor drive systems and high-efficiency power electronics',
          'Multisensor integration (LiDAR, optical encoders, IMU, ultrasound)',
          'Clean regulated power topologies and transient surge protection'
        ],
        uniqueFocus: 'Membangun sistem saraf dan pasokan energi listrik agar mesin dapat merasakan lingkungannya dan bergerak sesuai perintah.',
        uniqueFocus_en: 'Architecting power delivery and sensory pathways so mechanisms sense reality and act with precision.',
        typicalActivities: [
          'Mendesain papan sirkuit pengontrol motor servo berkecepatan tinggi',
          'Memprogram filter digital untuk membersihkan derau (noise) pada sinyal sensor',
          'Merancang sistem manajemen baterai (BMS) untuk kendaraan listrik cerdas'
        ],
        typicalActivities_en: [
          'Designing custom multi-layer PCBs for brushless motor servo drives',
          'Writing Kalman and digital filtering algorithms to eliminate sensor noise',
          'Engineering intelligent Battery Management Systems (BMS) for EVs'
        ],
        additionalCompetenciesNeeded: [
          'Pemahaman keterbatasan beban mekanis yang bisa ditanggung motor penggerak',
          'Keahlian mendesain selubung pelindung fisik perangkat'
        ],
        additionalCompetenciesNeeded_en: [
          'Understanding mechanical torque ceilings, gear ratios, and chassis constraints',
          'Designing protective IP-rated enclosures for rugged environments'
        ]
      },
      {
        majorName: 'Teknik Komputer / Mekatronika',
        majorName_en: 'Computer Engineering / Mechatronics',
        category: 'Interdisipliner',
        relevanceTier: 'related',
        relevanceReason: 'Integrasi firmware mikrokontroler dengan sensor fisik, menghubungkan dunia perangkat lunak dengan mekanika gerak.',
        relevanceReason_en: 'Embedded firmware integration bridging cyber-physical systems with autonomous motion.',
        keyStrengths: [
          'Pemrograman sistem benam (embedded systems) dengan bahasa tingkat rendah',
          'Integrasi algoritma kecerdasan buatan langsung pada perangkat mikroprosesor (Edge AI)',
          'Protokol komunikasi waktu nyata antarmodul mesin tanpa jeda',
          'Menyatukan bagian mekanik, sirkuit elektronik, dan perangkat lunak dalam satu kesatuan'
        ],
        keyStrengths_en: [
          'Real-time low-level embedded software development (RTOS, C/C++)',
          'Deploying quantized Edge AI neural networks onto microcontrollers',
          'Low-latency industrial bus communication (CAN bus, SPI, EtherCAT)',
          'Harmonizing physical mechanics, sensory circuits, and software logic'
        ],
        uniqueFocus: 'Memberikan otak cerdas pada mesin sehingga dapat mengenali objek sekitar dan mengambil keputusan secara otonom.',
        uniqueFocus_en: 'Imbuing physical machinery with autonomous perception, spatial mapping, and decision algorithms.',
        typicalActivities: [
          'Menulis kode navigasi otonom untuk robot vacuum cleaner menghindari rintangan',
          'Menghubungkan sensor industri dengan server cloud melalui protokol IoT (MQTT)',
          'Menguji sinkronisasi waktu antara sensor penglihatan komputer dengan gerakan motor'
        ],
        typicalActivities_en: [
          'Authoring SLAM navigation algorithms for autonomous mobile robotics',
          'Connecting field telemetry over hardened IoT wireless protocols (MQTT)',
          'Calibrating millisecond-accurate sync between computer vision and actuation'
        ],
        additionalCompetenciesNeeded: [
          'Pendalaman teori getaran mekanik dan dinamika fluida lanjutan',
          'Keterampilan manajemen keselamatan industri tingkat pabrik'
        ],
        additionalCompetenciesNeeded_en: [
          'Structural vibrational resonance and fluid dynamics foundations',
          'Industrial ISO safety certifications and fail-safe hardware protocols'
        ]
      }
    ],
    alternativePathways: 'Sertifikasi otomasi industri PLC, portofolio kompetisi robotika nasional (KRI), serta proyek kreasi mandiri maker movement di platform open-source.',
    alternativePathways_en: 'Industrial PLC automation credentials, national robotics tournament portfolios, and open-source embedded GitHub showcases.'
  }
];
