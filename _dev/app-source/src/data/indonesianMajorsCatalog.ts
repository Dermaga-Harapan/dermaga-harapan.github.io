import { CompetencyId } from '../types';

export interface MajorCatalogItem {
  id: string;
  name: string;
  name_en: string;
  category: 'Saintek' | 'Soshum' | 'Kependidikan & Seni' | 'Vokasi' | 'Lintas Disiplin';
  category_en: 'STEM' | 'Social & Humanities' | 'Education & Arts' | 'Applied Vocational' | 'Interdisciplinary';
  subCluster: string;
  subCluster_en: string;
  disciplineCluster?: string;
  disciplineCluster_en?: string;
  whatIsStudied: string;
  whatIsStudied_en: string;
  topInstitutions: string[];
  primaryCompetencies: CompetencyId[];
  secondaryCompetencies?: CompetencyId[];
  probingTags: string[];
  careerOpportunities: string[];
  careerOpportunities_en: string[];
  keyCompetenciesDeveloped: string[];
  keyCompetenciesDeveloped_en: string[];
  thingsToExplore: string;
  thingsToExplore_en: string;
  whyUnique: string;
  whyUnique_en: string;
  /** joined the catalogue in v122: recommended only when the run asked the questions that mention it (scoringEngine.ts) */
  addedLater?: boolean;
}

export interface DisciplineClusterMeta {
  id: string;
  name: string;
  name_en: string;
  icon: string;
}

export const DISCIPLINE_CLUSTERS: DisciplineClusterMeta[] = [
  { id: 'all', name: 'Semua Rumpun', name_en: 'All Clusters', icon: '🌐' },
  { id: 'alam_matematika', name: 'Ilmu Alam, Matematika, dan Statistik', name_en: 'Natural Sciences & Math', icon: '🔬' },
  { id: 'komputer_ti', name: 'Komputer dan Teknologi Informasi', name_en: 'Computer Science & IT', icon: '💻' },
  { id: 'teknik_rekayasa', name: 'Teknik dan Rekayasa', name_en: 'Engineering & Applied Tech', icon: '⚙️' },
  { id: 'kesehatan_kedokteran', name: 'Kesehatan dan Ilmu Kedokteran', name_en: 'Health & Medical Sciences', icon: '🩺' },
  { id: 'pertanian_hayati', name: 'Pertanian, Pangan, dan Ilmu Hayati', name_en: 'Agriculture & Life Sciences', icon: '🌾' },
  { id: 'lingkungan_kebumian', name: 'Lingkungan, Geografi, dan Ilmu Kebumian', name_en: 'Environment & Earth Sciences', icon: '🌍' },
  { id: 'sosial_politik', name: 'Ilmu Sosial, Politik, dan Kebijakan Publik', name_en: 'Social Sciences & Politics', icon: '🏛️' },
  { id: 'psikologi_perilaku', name: 'Psikologi dan Ilmu Perilaku', name_en: 'Psychology & Behavioral Sciences', icon: '🧠' },
  { id: 'ekonomi_bisnis', name: 'Ekonomi, Bisnis, dan Manajemen', name_en: 'Economics & Business', icon: '📈' },
  { id: 'hukum_tatakelola', name: 'Hukum dan Tata Kelola', name_en: 'Law & Governance', icon: '⚖️' },
  { id: 'pendidikan_keguruan', name: 'Pendidikan dan Keguruan', name_en: 'Education & Teacher Training', icon: '📚' },
  { id: 'bahasa_sastra', name: 'Bahasa, Sastra, dan Linguistik', name_en: 'Language & Literature', icon: '✍️' },
  { id: 'seni_kreatif', name: 'Seni, Desain, dan Industri Kreatif', name_en: 'Arts & Creative Industries', icon: '🎨' },
];

export const INDONESIAN_MAJORS_CATALOG: MajorCatalogItem[] = [
  {
    "id": "mipa_matematika",
    "name": "Matematika",
    "name_en": "Mathematics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari struktur abstrak, logika murni, aljabar, kalkulus lanjutan, analisis riil, pemodelan matematis, dan teori komputasi untuk memecahkan masalah teoretis maupun aplikatif.",
    "whatIsStudied_en": "Studies abstract structures, pure logic, algebra, advanced calculus, real analysis, mathematical modeling, and computational theory to solve theoretical and applied problems.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "analytical",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "systems"
    ],
    "probingTags": [
      "deep_logic",
      "abstract_modeling",
      "pure_investigation"
    ],
    "careerOpportunities": [
      "Kriptografer & Keamanan Siber",
      "Data Scientist / AI Researcher",
      "Quantitative Financial Analyst",
      "Pakar Riset Operasi",
      "Akademisi / Peneliti"
    ],
    "careerOpportunities_en": [
      "Cryptographer & Cyber Security",
      "Data Scientist / AI Researcher",
      "Quantitative Financial Analyst",
      "Operations Research Specialist",
      "Academician / Researcher"
    ],
    "keyCompetenciesDeveloped": [
      "Penalaran deduktif tingkat tinggi",
      "Pemodelan matematika sistem kompleks",
      "Abstraksi logika komputasional"
    ],
    "keyCompetenciesDeveloped_en": [
      "Advanced deductive reasoning",
      "Complex system mathematical modeling",
      "Computational logic abstraction"
    ],
    "thingsToExplore": "Pelajari bagaimana kalkulus dan aljabar linear mendasari arsitektur deep learning dan machine learning modern.",
    "thingsToExplore_en": "Explore how calculus and linear algebra form the mathematical backbone of modern deep learning and machine learning models.",
    "whyUnique": "Fondasi utama dari segala bentuk sains kuantitatif dan rekayasa kecerdasan artifisial modern.",
    "whyUnique_en": "The absolute bedrock of quantitative science and modern artificial intelligence engineering.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_statistika",
    "name": "Statistika",
    "name_en": "Statistics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari metode pengumpulan, pengolahan, analisis probabilitas, inferensi data numerik, dan perancangan eksperimen untuk menghasilkan kesimpulan ilmiah dari ketidakpastian.",
    "whatIsStudied_en": "Studies data collection, processing, probabilistic analysis, inferential modeling, and experimental design to extract rigorous conclusions under uncertainty.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "analytical",
      "structured"
    ],
    "secondaryCompetencies": [
      "systems",
      "curiosity"
    ],
    "probingTags": [
      "data_inference",
      "uncertainty_modeling",
      "empirical_evidence"
    ],
    "careerOpportunities": [
      "Data Analyst / Data Scientist",
      "Biostatistician Medis",
      "Market Research Lead",
      "Survey & Demography Analyst (BPS)",
      "Risk Analyst"
    ],
    "careerOpportunities_en": [
      "Data Analyst / Data Scientist",
      "Medical Biostatistician",
      "Market Research Lead",
      "Demographic Statistician",
      "Risk Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis inferensial & regresi lanjutan",
      "Desain eksperimen ilmiah",
      "Interpretasi pola probabilistik data"
    ],
    "keyCompetenciesDeveloped_en": [
      "Advanced inferential regression",
      "Scientific experimental design",
      "Probabilistic data interpretation"
    ],
    "thingsToExplore": "Coba analisis dataset terbuka (misalnya data publik BPS atau Kaggle) menggunakan software statistika (R atau Python).",
    "thingsToExplore_en": "Experiment analyzing open datasets (e.g. Kaggle or public census) using statistical languages like R or Python.",
    "whyUnique": "Mengubah kebisingan (noise) data mentah menjadi wawasan objektif berbasis bukti probabilitas.",
    "whyUnique_en": "Transforms raw chaotic data noise into objective probability-grounded insights.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_aktuaria",
    "name": "Ilmu Aktuaria",
    "name_en": "Actuarial Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari integrasi matematika probabilitas, statistika lanjutan, keuangan, dan demografi untuk mengukur, memodelkan, serta memitigasi risiko keuangan masa depan pada asuransi dan investasi.",
    "whatIsStudied_en": "Integrates probability mathematics, advanced statistics, finance, and demography to measure, model, and mitigate long-term financial risks in insurance and investment.",
    "topInstitutions": [
      "UI (Depok)",
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "IPB (Bogor)",
      "ITS (Surabaya)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "analytical",
      "systems"
    ],
    "secondaryCompetencies": [
      "structured",
      "persistence"
    ],
    "probingTags": [
      "risk_hedging",
      "financial_mathematics",
      "demographic_modeling"
    ],
    "careerOpportunities": [
      "Aktuaris Asuransi Jiwa & Kesehatan",
      "Enterprise Risk Specialist",
      "Konsultan Dana Pensiun",
      "Investment Strategist"
    ],
    "careerOpportunities_en": [
      "Life/Health Actuary",
      "Enterprise Risk Specialist",
      "Pension Fund Consultant",
      "Investment Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Valuasi premi & cadangan risiko",
      "Pemodelan mortalitas & solvabilitas",
      "Kalkulasi risiko pasar modal"
    ],
    "keyCompetenciesDeveloped_en": [
      "Premium valuation & risk reserves",
      "Mortality & solvency modeling",
      "Capital market risk estimation"
    ],
    "thingsToExplore": "Cari tahu proses sertifikasi profesi aktuaris (ASAI/FSAI oleh Persatuan Aktuaris Indonesia).",
    "thingsToExplore_en": "Look into the credentialing exams (ASAI/FSAI) provided by the Society of Actuaries of Indonesia.",
    "whyUnique": "Salah satu disiplin kuantitatif bernilai strategis tinggi di perbankan, asuransi, dan manajemen risiko global.",
    "whyUnique_en": "One of the most strategically valued quantitative professions across global finance and insurance.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_fisika",
    "name": "Fisika",
    "name_en": "Physics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari hukum-hukum fundamental alam semesta: mekanika klasik, elektromagnetika, termodinamika, mekanika kuantum, dan fisika material.",
    "whatIsStudied_en": "Explores fundamental universal laws: classical mechanics, electromagnetism, thermodynamics, quantum mechanics, and materials physics.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "problem_solving"
    ],
    "probingTags": [
      "first_principles",
      "deep_investigation",
      "matter_energy"
    ],
    "careerOpportunities": [
      "Fisikawan Medis (Radioterapi)",
      "Peneliti Nanoteknologi & Semikonduktor",
      "Renewable Energy Researcher",
      "Data Scientist"
    ],
    "careerOpportunities_en": [
      "Medical Physicist (Radiotherapy)",
      "Nanotechnology & Semiconductor Researcher",
      "Renewable Energy Researcher",
      "Data Scientist"
    ],
    "keyCompetenciesDeveloped": [
      "Penalaran first-principles",
      "Eksperimen instrumen presisi",
      "Pemodelan matematis fenomena fisik"
    ],
    "keyCompetenciesDeveloped_en": [
      "First-principles reasoning",
      "Precision instrumentation experiments",
      "Mathematical physical modeling"
    ],
    "thingsToExplore": "Bandingkan cabang Fisika Teoretis, Fisika Material, dan Fisika Medis di rumah sakit.",
    "thingsToExplore_en": "Compare Theoretical Physics, Materials Physics, and Hospital-based Medical Physics.",
    "whyUnique": "Melatih kemampuan berpikir prinsip dasar (first principles) terkuat di dunia sains.",
    "whyUnique_en": "Instills the ultimate first-principles reasoning capability in science.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_kimia",
    "name": "Kimia",
    "name_en": "Chemistry",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari sifat, komposisi, struktur zat, dinamika reaksi kimia, sintesis senyawa organik-anorganik, serta aplikasinya di bidang farmasi, baterai, dan lingkungan.",
    "whatIsStudied_en": "Studies the composition, structure, reaction kinetics of matter, chemical synthesis, and innovations in batteries, pharmaceuticals, and environmental solutions.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "ITS (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "analytical"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "persistence"
    ],
    "probingTags": [
      "molecular_synthesis",
      "laboratory_experiments",
      "matter_transformation"
    ],
    "careerOpportunities": [
      "Formulator Farmasi & Kosmetik",
      "Quality Control Industri Kimia",
      "Peneliti Baterai & Energi Hijau",
      "Ahli Analis Laboratorium"
    ],
    "careerOpportunities_en": [
      "Pharma/Cosmetics Formulator",
      "Chemical QA/QC Specialist",
      "Battery & Green Energy Scientist",
      "Analytical Lab Chemist"
    ],
    "keyCompetenciesDeveloped": [
      "Sintesis senyawa molekuler",
      "Analisis spektroskopi & kromatografi",
      "Protokol keselamatan laboratorium"
    ],
    "keyCompetenciesDeveloped_en": [
      "Molecular compound synthesis",
      "Spectroscopy & chromatography analysis",
      "Rigorous laboratory safety protocols"
    ],
    "thingsToExplore": "Cari tahu bagaimana riset kimia berperan dalam pengembangan baterai kendaraan listrik (EV) di Indonesia.",
    "thingsToExplore_en": "Investigate how chemical research drives the electric vehicle (EV) battery supply chain in Indonesia.",
    "whyUnique": "Jembatan antara fisika fundamental dan penciptaan material nyata untuk kebutuhan manusia.",
    "whyUnique_en": "The vital bridge connecting fundamental physics with transformative real-world materials.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_biologi",
    "name": "Biologi",
    "name_en": "Biology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari organisme hidup, genetika molekuler, fisiologi hewan & tumbuhan, mikrobiologi, ekologi, keanekaragaman hayati, dan evolusi hayati.",
    "whatIsStudied_en": "Studies living organisms, molecular genetics, physiology, microbiology, ecology, biodiversity conservation, and evolutionary biology.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPB (Bogor)",
      "UI (Depok)",
      "ITB (Bandung)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "reflective"
    ],
    "secondaryCompetencies": [
      "analytical",
      "structured"
    ],
    "probingTags": [
      "living_systems",
      "biodiversity",
      "genetics_microbiology"
    ],
    "careerOpportunities": [
      "Biologist Konservasi & Lingkungan",
      "Peneliti Genetika / Biosains",
      "Microbiologist Industri Pangan / Farmasi",
      "Konsultan Ekologi"
    ],
    "careerOpportunities_en": [
      "Conservation & Environmental Biologist",
      "Genetics / Bioscience Researcher",
      "Industrial Microbiologist",
      "Ecological Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Eksplorasi ekosistem lapangan",
      "Kultur mikrobiologi & uji DNA",
      "Analisis filogenetik dan konservasi flora fauna"
    ],
    "keyCompetenciesDeveloped_en": [
      "Field ecosystem exploration",
      "Microbiological culture & DNA assays",
      "Phylogenetic analysis and wildlife conservation"
    ],
    "thingsToExplore": "Eksplorasi peran biologi molekuler dalam pemetaan megabiodiversitas hutan tropis Indonesia.",
    "thingsToExplore_en": "Explore the role of molecular biology in cataloging the megabiodiversity of Indonesian tropical forests.",
    "whyUnique": "Memahami rahasia kehidupan dari tingkat untaian molekul DNA hingga ekosistem biosfer bumi.",
    "whyUnique_en": "Deciphers the mechanics of life across microscopic DNA code to global biospheric ecosystems.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_meteorologi",
    "name": "Meteorologi",
    "name_en": "Meteorology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari dinamika atmosfer bumi, fisika awan, termodinamika cuaca, pemodelan numerik iklim, prediksi badai/siklon tropis, dan perubahan iklim global.",
    "whatIsStudied_en": "Studies atmospheric physics, cloud thermodynamics, numerical climate modeling, tropical cyclone forecasting, and global climate change dynamics.",
    "topInstitutions": [
      "ITB (Bandung)",
      "IPB University (Bogor)",
      "STMKG (Tangerang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "systems",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "analytical",
      "curiosity"
    ],
    "probingTags": [
      "climate_modeling",
      "atmospheric_physics",
      "disaster_forecasting"
    ],
    "careerOpportunities": [
      "Prakirawan Cuaca BMKG",
      "Climate Change Policy Analyst",
      "Meteorologis Penerbangan & Maritim",
      "Peneliti Emisi Karbon"
    ],
    "careerOpportunities_en": [
      "BMKG Weather Forecaster",
      "Climate Change Policy Analyst",
      "Aviation & Marine Meteorologist",
      "Carbon Emission Researcher"
    ],
    "keyCompetenciesDeveloped": [
      "Pemodelan numerik atmosfer (WRF)",
      "Analisis citra satelit cuaca & radar Doppler",
      "Kalkulasi dinamika fluida geofisika"
    ],
    "keyCompetenciesDeveloped_en": [
      "Numerical atmospheric modeling (WRF)",
      "Weather satellite & Doppler radar interpretation",
      "Geophysical fluid dynamics calculations"
    ],
    "thingsToExplore": "Pelajari bagaimana BMKG memprediksi fenomena El Niño / La Niña terhadap ketahanan pangan nasional.",
    "thingsToExplore_en": "Investigate how BMKG models El Niño / La Niña impacts on national agricultural security.",
    "whyUnique": "Sains krusial yang melindungi keselamatan transportasi penerbangan, pelayaran, dan ketahanan pangan nasional.",
    "whyUnique_en": "Critical science safeguarding global aviation, marine transport, and agricultural sustainability.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "mipa_astronomi",
    "name": "Astronomi",
    "name_en": "Astronomy & Astrophysics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari benda-benda langit, astrofisika bintang, kosmologi, dinamika galaksi, mekanika orbit satelit, dan evolusi alam semesta menggunakan fisika dan komputasi data besar.",
    "whatIsStudied_en": "Explores celestial bodies, stellar astrophysics, cosmology, galactic dynamics, satellite orbital mechanics, and big data telescope telemetry.",
    "topInstitutions": [
      "ITB (Bandung) (Satu-satunya prodi S1 Astronomi di Asia Tenggara)"
    ],
    "primaryCompetencies": [
      "scientific",
      "quantitative",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "analytical",
      "reflective"
    ],
    "probingTags": [
      "cosmology",
      "deep_space",
      "computational_astrophysics"
    ],
    "careerOpportunities": [
      "Peneliti Antariksa (BRIN)",
      "Astrophysicist & Komputasi Astronomi",
      "Space Situational Awareness Specialist",
      "Data Scientist Teleskop"
    ],
    "careerOpportunities_en": [
      "BRIN Space Researcher",
      "Astrophysicist & Computational Astronomer",
      "Space Situational Awareness Specialist",
      "Big Data Science Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Astrofisika komputasional & pengolahan citra teleskop",
      "Pemodelan orbit benda langit",
      "Analisis spektroskopi radiasi kosmik"
    ],
    "keyCompetenciesDeveloped_en": [
      "Computational astrophysics & telescope imaging",
      "Orbital mechanics modeling",
      "Cosmic radiation spectroscopy analysis"
    ],
    "thingsToExplore": "Kunjungi Observatorium Bosscha di Lembang atau Observatorium Nasional Timau di NTT.",
    "thingsToExplore_en": "Explore the Bosscha Observatory or Timau National Observatory in East Nusa Tenggara.",
    "whyUnique": "Satu-satunya jurusan di Indonesia yang meneliti kosmos dan menempatkan Indonesia di peta astronomi dunia.",
    "whyUnique_en": "The premier program in Southeast Asia exploring the origins and future of the cosmic universe.",
    "disciplineCluster": "Ilmu Alam, Matematika, dan Statistik",
    "disciplineCluster_en": "Natural Sciences, Mathematics & Statistics"
  },
  {
    "id": "mipa_geofisika",
    "name": "Geofisika",
    "name_en": "Geophysics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari sifat fisik bumi menggunakan prinsip fisika dan matematika: gelombang seismik gempa, medan gravitasi, geomagnetik, geolistrik, dan pencitraan bawah permukaan bumi.",
    "whatIsStudied_en": "Studies the physical properties of the Earth using physics and mathematics: seismic waves, gravity fields, geomagnetism, and subsurface imaging.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "scientific",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "spatial"
    ],
    "probingTags": [
      "subsurface_imaging",
      "seismic_hazard",
      "geothermal_exploration"
    ],
    "careerOpportunities": [
      "Geophysicist Eksplorasi Panas Bumi (Geothermal)",
      "Seismologist Gempa & Tsunami BMKG",
      "Konsultan Geoteknik & Bencana Alam",
      "Geofisikawan Akuisisi Data"
    ],
    "careerOpportunities_en": [
      "Geothermal Exploration Geophysicist",
      "BMKG Seismologist",
      "Geotechnical Disaster Consultant",
      "Seismic Data Acquisition Geophysicist"
    ],
    "keyCompetenciesDeveloped": [
      "Pengolahan data seismik 2D/3D",
      "Inversi geofisika & tomografi bumi",
      "Pemetaan potensi bencana gempa"
    ],
    "keyCompetenciesDeveloped_en": [
      "2D/3D seismic data processing",
      "Geophysical inversion & subsurface tomography",
      "Earthquake hazard risk mapping"
    ],
    "thingsToExplore": "Pahami cara kerja stasiun seismograf BMKG mendeteksi gempa tektonik dalam hitungan detik.",
    "thingsToExplore_en": "Understand how seismic monitoring networks detect tectonic earthquakes in real-time.",
    "whyUnique": "Melihat ke dalam perut bumi tanpa menggali secara langsung melalui gelombang fisika bumi.",
    "whyUnique_en": "Visualizes deep subsurface planetary structures non-invasively through geophysical physics.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "mipa_geologi",
    "name": "Geologi",
    "name_en": "Geology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Mempelajari komposisi batuan, mineralogi, sejarah pembentukan bumi, tektonik lempeng, paleontologi fosil, vulkanologi, dan dinamika bentang alam bumi.",
    "whatIsStudied_en": "Explores rock composition, mineralogy, Earth history, plate tectonics, paleontology, volcanology, and geomorphological evolutions.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "ITB (Bandung)",
      "Unpad (Sumedang)",
      "Undip (Semarang)",
      "UPN Veteran (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "spatial",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "persistence",
      "analytical"
    ],
    "probingTags": [
      "rock_mechanics",
      "earth_history",
      "volcanology_fieldwork"
    ],
    "careerOpportunities": [
      "Field Geologist Eksplorasi",
      "Vulkanolog Pemantau Gunung Api (PVMBG)",
      "Ahli Sumber Daya Air Tanah (Hidrogeologi)",
      "Peneliti Paleontologi / BRIN"
    ],
    "careerOpportunities_en": [
      "Exploration Field Geologist",
      "PVMBG Volcanologist",
      "Hydrogeologist",
      "Paleontology Researcher"
    ],
    "keyCompetenciesDeveloped": [
      "Pemetaan geologi lapangan & interpretasi singkapan batuan",
      "Analisis petrografi sayatan tipis mineral",
      "Rekonstruksi stratigrafi sejarah bumi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Field geological mapping & outcrop interpretation",
      "Petrographic thin-section mineral analysis",
      "Stratigraphic Earth history reconstruction"
    ],
    "thingsToExplore": "Amati formasi batuan atau patahan geologi terdekat di kotamu dan cari tahu usianya.",
    "thingsToExplore_en": "Investigate local geological rock formations or fault lines and uncover their geological age.",
    "whyUnique": "Membaca kisah miliaran tahun perjalanan bumi yang terekam abadi di dalam lapisan batuan.",
    "whyUnique_en": "Reads the billions-year-old story of the planet etched in stone strata.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "med_pendidikan_dokter",
    "name": "Ilmu Kedokteran (Pendidikan Dokter)",
    "name_en": "Medicine / Medical Doctor",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari anatomi manusia, fisiologi tubuh, patologi penyakit, farmakologi medis, diagnosis klinis, teknik bedah dasar, etika profesi kedokteran, dan pelayanan pasien melalui tahap praklinik dan rotasi klinik (koas).",
    "whatIsStudied_en": "Studies human anatomy, physiology, pathology, clinical pharmacology, diagnostics, medical ethics, and comprehensive patient care through preclinical and clinical hospital clerkship.",
    "topInstitutions": [
      "UI (Jakarta/Depok)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Unpad (Bandung)",
      "Undip (Semarang)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "social",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "persistence",
      "collaboration"
    ],
    "probingTags": [
      "clinical_diagnosis",
      "saving_lives",
      "patient_care",
      "empathy_healing"
    ],
    "careerOpportunities": [
      "Dokter Umum & Klinisi",
      "Dokter Spesialis (Bedah, Anak, Penyakit Dalam, dll.)",
      "Medical Director Rumah Sakit",
      "Peneliti Medis & Uji Klinis",
      "Health Policy Consultant (WHO/Kemenkes)"
    ],
    "careerOpportunities_en": [
      "General Practitioner",
      "Medical Specialist",
      "Hospital Medical Director",
      "Clinical Research Scientist",
      "Health Policy Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Diagnosis diferensial berbasis bukti (EBM)",
      "Keterampilan prosedural medis & kegawatdaruratan",
      "Komunikasi terapeutik dokter-pasien yang berempati"
    ],
    "keyCompetenciesDeveloped_en": [
      "Evidence-based differential diagnosis",
      "Emergency medical clinical skills",
      "Empathetic doctor-patient communication"
    ],
    "thingsToExplore": "Pelajari kurikulum berbasis sistem organ (Cardiovascular, Respiratory, Neuro, dll.) di FK Indonesia.",
    "thingsToExplore_en": "Explore organ-system based curricula utilized by leading medical faculties.",
    "whyUnique": "Profesi mulia garda terdepan penyelamatan nyawa manusia dengan dedikasi etika seumur hidup.",
    "whyUnique_en": "Frontline human life-saving profession upholding the Hippocratic oath with lifelong dedication.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_kedokteran_gigi",
    "name": "Kedokteran Gigi",
    "name_en": "Dentistry",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari biologi rongga mulut, maksilofasial, prostodonsia, ortodonsia, bedah mulut, periodonsia, estetika dental, serta teknik restorasi gigi dengan presisi motorik tinggi.",
    "whatIsStudied_en": "Studies oral biology, maxillofacial anatomy, prosthodontics, orthodontics, oral surgery, periodontics, and high-precision dental restoration techniques.",
    "topInstitutions": [
      "UI (Jakarta)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Unpad (Bandung)",
      "USU (Medan)"
    ],
    "primaryCompetencies": [
      "spatial",
      "scientific",
      "social"
    ],
    "secondaryCompetencies": [
      "structured",
      "creative",
      "persistence"
    ],
    "probingTags": [
      "fine_motor_skills",
      "oral_health",
      "aesthetic_restoration",
      "hands_on_healing"
    ],
    "careerOpportunities": [
      "Dokter Gigi Praktik / Spesialis Ortodonsia / Bedah Mulut",
      "Konsultan Estetika Dental",
      "Peneliti Biomaterial Dental",
      "Pakar Dental Public Health"
    ],
    "careerOpportunities_en": [
      "Dentist / Orthodontist / Oral Surgeon",
      "Aesthetic Dental Consultant",
      "Dental Biomaterials Researcher",
      "Public Dental Health Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Keterampilan motorik mikro presisi",
      "Restorasi biomekanika gigi",
      "Manajemen rasa cemas pasien dental"
    ],
    "keyCompetenciesDeveloped_en": [
      "High-precision micro-motor hand skills",
      "Biomechanical dental restoration",
      "Patient anxiety management"
    ],
    "thingsToExplore": "Cari tahu bagaimana dokter gigi mengombinasikan keahlian seni pahat/estetika dengan sains biologi rongga mulut.",
    "thingsToExplore_en": "Discover how dentists blend artistic sculptural dexterity with biological precision.",
    "whyUnique": "Kombinasi unik antara seni estetika tangan presisi, bedah mikro, dan kesehatan menyeluruh.",
    "whyUnique_en": "A unique fusion of sculptural artistry, micro-surgery, and systemic oral healthcare.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_kedokteran_hewan",
    "name": "Kedokteran Hewan",
    "name_en": "Veterinary Medicine",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari anatomi komparatif hewan, penyakit menular zoonosis (hewan ke manusia), bedah hewan kecil & besar, fisiologi reproduksi ternak, dan kesejahteraan satwa liar.",
    "whatIsStudied_en": "Studies comparative animal anatomy, zoonotic diseases, small and large animal surgery, livestock reproductive physiology, and wildlife welfare.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Unsyiah (Banda Aceh)",
      "Udayana (Bali)"
    ],
    "primaryCompetencies": [
      "scientific",
      "problem_solving",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "persistence",
      "social",
      "structured"
    ],
    "probingTags": [
      "animal_welfare",
      "zoonosis_prevention",
      "wildlife_conservation"
    ],
    "careerOpportunities": [
      "Dokter Hewan Praktisi (Klinik Hewan)",
      "Veterinarian Satwa Liar & Konservasi (Taman Nasional / Zoo)",
      "Inspektur Karantina Hewan Pertanian",
      "Pakar Kesehatan One Health"
    ],
    "careerOpportunities_en": [
      "Practicing Veterinarian",
      "Wildlife & Zoo Veterinarian",
      "Agricultural Quarantine Officer",
      "One Health Epidemiologist"
    ],
    "keyCompetenciesDeveloped": [
      "Diagnosis klinis nonverbal pada hewan",
      "Bedah veteriner komparatif",
      "Pengendalian epidemi penyakit zoonotik"
    ],
    "keyCompetenciesDeveloped_en": [
      "Non-verbal animal clinical diagnostics",
      "Comparative veterinary surgery",
      "Zoonotic outbreak epidemiology control"
    ],
    "thingsToExplore": "Pahami konsep global One Health yang menghubungkan kesehatan satwa, manusia, dan lingkungan.",
    "thingsToExplore_en": "Investigate the One Health paradigm linking animal, human, and ecological well-being.",
    "whyUnique": "Menyembuhkan pasien yang tidak bisa berbicara dengan bahasa manusia dan menjaga dunia dari pandemi zoonosis.",
    "whyUnique_en": "Heals patients who cannot speak and shields humanity from emerging zoonotic pandemics.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_ilmu_gizi",
    "name": "Ilmu Gizi & Dietetika",
    "name_en": "Nutrition & Dietetics",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari biokimia zat gizi, metabolisme makro & mikro nutrisi, terapi gizi klinis penyakit kronis (diabetes, ginjal), gizi daur hidup, manajemen penyelenggaraan makanan, dan intervensi gizi masyarakat (stunting).",
    "whatIsStudied_en": "Studies nutritional biochemistry, macronutrient and micronutrient metabolism, clinical medical nutrition therapy, food service systems, and community stunting eradication.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Undip (Semarang)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "social",
      "analytical"
    ],
    "secondaryCompetencies": [
      "structured",
      "communication"
    ],
    "probingTags": [
      "clinical_nutrition",
      "wellness_metabolism",
      "stunting_prevention"
    ],
    "careerOpportunities": [
      "Dietisien Rumah Sakit (Nutrisionis Klinis)",
      "Sports Nutritionist Atlet Profesional",
      "Product Developer Industri Makanan & Minuman",
      "Konsultan Program Penanggulangan Stunting"
    ],
    "careerOpportunities_en": [
      "Clinical Dietitian",
      "Sports Nutritionist",
      "F&B Nutritional Formulator",
      "Public Health Nutrition Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Preskripsi diet terapi penyakit klinis",
      "Konseling gizi perilaku makan",
      "Analisis kandungan nutrisi pangan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Clinical disease dietary prescriptions",
      "Behavioral nutrition counseling",
      "Nutrient composition bio-assays"
    ],
    "thingsToExplore": "Analisis menu makanan harianmu dan hitung kecukupan makronutrisi (karbohidrat, protein, lemak) sesuai AKG.",
    "thingsToExplore_en": "Calculate your daily macronutrient breakdown against official Recommended Dietary Allowances.",
    "whyUnique": "Menggunakan pangan sebagai terapi preventif dan kuratif primer untuk memperpanjang usia sehat manusia.",
    "whyUnique_en": "Uses food as medicine to prevent disease and optimize human longevity.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_keperawatan",
    "name": "Ilmu Keperawatan & Profesi Ners",
    "name_en": "Nursing Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari asuhan keperawatan holistik (bio-psiko-sosio-spiritual), keperawatan gawat darurat, keperawatan medikal bedah, keperawatan anak & maternitas, farmakologi perawat, serta manajemen bangsal rumah sakit.",
    "whatIsStudied_en": "Studies holistic nursing care (bio-psycho-socio-spiritual), emergency nursing, adult medical-surgical care, pediatric nursing, and clinical ward administration.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Unpad (Bandung)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "social",
      "structured",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "persistence",
      "scientific",
      "problem_solving"
    ],
    "probingTags": [
      "patient_counseling",
      "holistic_care",
      "emergency_response",
      "empathy_healing"
    ],
    "careerOpportunities": [
      "Perawat Klinis Rumah Sakit (ICU, IGD, Bedah)",
      "Nurse Specialist Luar Negeri (Jepang, Jerman, Arab Saudi)",
      "Clinical Care Coordinator",
      "Pendidik / Dosen Keperawatan"
    ],
    "careerOpportunities_en": [
      "Clinical Specialist Nurse",
      "International Registered Nurse",
      "Care Coordinator",
      "Nursing Academician"
    ],
    "keyCompetenciesDeveloped": [
      "Penilaian klinis tanda vital cepat",
      "Tindakan keperawatan invasif aman",
      "Pendampingan emosional pasien & keluarga"
    ],
    "keyCompetenciesDeveloped_en": [
      "Rapid clinical assessment",
      "Safe invasive nursing procedures",
      "Empathetic patient & family counseling"
    ],
    "thingsToExplore": "Cari tahu jalur perawat teregistrasi internasional (seperti NCLEX untuk AS atau EPA ke Jepang).",
    "thingsToExplore_en": "Investigate global nursing registration tracks like NCLEX (USA) or EPA (Japan).",
    "whyUnique": "Jantung pelayanan kesehatan yang mendampingi pasien selama 24 jam dengan sentuhan empati manusiawi.",
    "whyUnique_en": "The caring heart of healthcare providing round-the-clock compassionate patient presence.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_farmasi",
    "name": "Farmasi & Profesi Apoteker",
    "name_en": "Pharmacy & Pharmaceutical Sciences",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari kimia farmasi, farmakologi obat, teknologi formulasi tablet/sirup/injeksi, biofarmasetika, farmakokinetika, uji stabilitas obat, fitokimia herbal, dan farmasi klinis di rumah sakit.",
    "whatIsStudied_en": "Studies pharmaceutical chemistry, clinical pharmacology, drug delivery formulations, pharmacokinetics, phytochemistry, and hospital clinical pharmacy services.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Unpad (Bandung)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "quantitative"
    ],
    "probingTags": [
      "drug_formulation",
      "precision_biochemistry",
      "patient_counseling"
    ],
    "careerOpportunities": [
      "Apoteker Rumah Sakit & Klinis",
      "R&D Formulator Industri Farmasi / Vaksin (Bio Farma, Kalbe)",
      "Regulatory Affairs Specialist BPOM",
      "Apoteker Penanggung Jawab Apotek"
    ],
    "careerOpportunities_en": [
      "Hospital Clinical Pharmacist",
      "Pharmaceutical R&D Formulator",
      "BPOM Regulatory Affairs Specialist",
      "Managing Community Pharmacist"
    ],
    "keyCompetenciesDeveloped": [
      "Formulasi sediaan obat stabil & steril",
      "Pencegahan interaksi obat klinis",
      "Kepatuhan standar mutu cGMP BPOM"
    ],
    "keyCompetenciesDeveloped_en": [
      "Sterile drug delivery formulation",
      "Clinical drug interaction prevention",
      "cGMP pharmaceutical quality compliance"
    ],
    "thingsToExplore": "Pelajari bagaimana vaksin mRNA dirancang dan diproduksi dalam skala industri farmasi modern.",
    "thingsToExplore_en": "Examine how mRNA vaccines are engineered and scaled up in high-tech pharmaceutical manufacturing.",
    "whyUnique": "Pakar mutlak tentang molekul obat, mekanisme penyembuhan zat kimiawi, dan keselamatan terapi medis.",
    "whyUnique_en": "The definitive masters of drug chemistry, molecular pharmacology, and medication safety.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_kebidanan",
    "name": "Kebidanan",
    "name_en": "Midwifery",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari kesehatan reproduksi perempuan, asuhan antenatal (kehamilan), fisiologi persalinan normal, penatalaksanaan nifas & laktasi, perawatan bayi baru lahir, serta keluarga berencana (KB).",
    "whatIsStudied_en": "Studies female reproductive healthcare, antenatal monitoring, physiological childbirth, postpartum lactation care, neonatology, and family planning advocacy.",
    "topInstitutions": [
      "Unair (Surabaya)",
      "Unpad (Bandung)",
      "UGM (Yogyakarta)",
      "Poltekkes Kemenkes RI"
    ],
    "primaryCompetencies": [
      "social",
      "structured",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "persistence",
      "scientific"
    ],
    "probingTags": [
      "maternal_health",
      "childbirth_care",
      "community_advocacy"
    ],
    "careerOpportunities": [
      "Bidan Praktik Mandiri (BPM)",
      "Bidan Rumah Sakit Bersalin & Puskesmas",
      "Koordinator KIA (Kesehatan Ibu & Anak) Dinas Kesehatan",
      "Konselor Laktasi & Tumbuh Kembang"
    ],
    "careerOpportunities_en": [
      "Independent Midwife",
      "Maternity Ward Midwife",
      "Maternal & Child Health Coordinator",
      "Lactation & Newborn Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Asuhan persalinan normal aman (APN)",
      "Deteksi dini kegawatdaruratan maternal neonatal",
      "Edukasi kesehatan reproduksi remaja & ibu"
    ],
    "keyCompetenciesDeveloped_en": [
      "Safe physiological childbirth management",
      "Early maternal-neonatal emergency detection",
      "Reproductive health community counseling"
    ],
    "thingsToExplore": "Pahami peran penting bidan desa dalam menurunkan angka kematian ibu dan bayi di pelosok Indonesia.",
    "thingsToExplore_en": "Investigate the frontline role of rural midwives in lowering maternal and neonatal mortality in Indonesia.",
    "whyUnique": "Mendampingi keajaiban awal kelahiran kehidupan baru dan mengawal kesehatan reproduksi perempuan sepanjang hayat.",
    "whyUnique_en": "Shepherds the miracle of new human life and champions lifelong women reproductive health.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_kesehatan_lingkungan",
    "name": "Kesehatan Lingkungan",
    "name_en": "Environmental Health",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari hubungan antara faktor lingkungan (kualitas air minum, polusi udara, limbah B3, vektor nyamuk/vektor penyakit) dengan penyebaran penyakit menular maupun nonmenular pada masyarakat.",
    "whatIsStudied_en": "Studies environmental vectors, drinking water safety, airborne toxics, hazardous waste, and epidemiological prevention of communicable and chronic diseases.",
    "topInstitutions": [
      "UI (Depok)",
      "Undip (Semarang)",
      "Unair (Surabaya)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "scientific",
      "analytical",
      "systems"
    ],
    "secondaryCompetencies": [
      "social",
      "problem_solving"
    ],
    "probingTags": [
      "toxicology",
      "water_quality",
      "vector_control"
    ],
    "careerOpportunities": [
      "Sanitarian Rumah Sakit & Industri",
      "Auditor AMDAL Lingkungan & Kesehatan",
      "Pengawas Higiene Sanitasi Makanan & Hotel",
      "Environmental Health Officer Kemenkes"
    ],
    "careerOpportunities_en": [
      "Hospital Sanitarian",
      "EIA Health Impact Auditor",
      "Food Hygiene & Environmental Inspector",
      "Public Environmental Health Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Uji baku mutu parameter air, udara, dan tanah",
      "Manajemen limbah medis infeksius",
      "Pengendalian vektor penyakit endemik (DBD, Malaria)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Water and air environmental quality assays",
      "Infectious medical waste management",
      "Endemic vector-borne disease control"
    ],
    "thingsToExplore": "Kaji baku mutu air minum kemasan dibandingkan dengan air tanah di permukiman padat perkotaan.",
    "thingsToExplore_en": "Compare microbiological water quality parameters between urban groundwater and bottled spring water.",
    "whyUnique": "Mencegah penyakit sebelum masuk ke tubuh manusia melalui intervensi kebersihan habitat lingkungan hidup.",
    "whyUnique_en": "Stops diseases before they enter the human body by engineering clean, pathogen-free environments.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_k3",
    "name": "Keselamatan dan Kesehatan Kerja (K3)",
    "name_en": "Occupational Health and Safety (OHS)",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari identifikasi bahaya tempat kerja, analisis risiko kecelakaan kerja, ergonomi fisik, higiene industri (kebisingan, getaran, bahan kimia), sistem manajemen SMK3/ISO 45001, dan investigasi insiden industri.",
    "whatIsStudied_en": "Studies occupational hazard identification, incident risk modeling, physical ergonomics, industrial hygiene, ISO 45001 safety systems, and root-cause accident investigation.",
    "topInstitutions": [
      "UI (Depok)",
      "Undip (Semarang)",
      "Unair (Surabaya)",
      "PPNS (Surabaya)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "structured",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "leadership",
      "social"
    ],
    "probingTags": [
      "hazard_prevention",
      "workplace_safety",
      "iso45001_compliance"
    ],
    "careerOpportunities": [
      "HSE (Health Safety Environment) Officer Pertambangan / Minyak",
      "Safety Engineer Konstruksi Mega-Proyek",
      "Industrial Hygienist Pabrik Manufaktur",
      "Auditor SMK3 Kemnaker"
    ],
    "careerOpportunities_en": [
      "HSE Mining / Oil & Gas Officer",
      "Construction Safety Engineer",
      "Industrial Hygienist",
      "Certified OHS Auditor"
    ],
    "keyCompetenciesDeveloped": [
      "Job Safety Analysis (JSA) & HIRADC",
      "Investigasi akar masalah kecelakaan kerja",
      "Penyusunan prosedur darurat kebakaran & evakuasi"
    ],
    "keyCompetenciesDeveloped_en": [
      "HIRADC & Job Safety Analysis",
      "Root-cause incident investigation",
      "Industrial emergency & evacuation planning"
    ],
    "thingsToExplore": "Pelajari konsep Zero Accident (Nir-Kecelakaan) dan sertifikasi Ahli K3 Umum Kemenaker.",
    "thingsToExplore_en": "Investigate the Zero Accident philosophy and the Indonesian Certified OHS Professional license.",
    "whyUnique": "Melindungi jutaan pekerja agar dapat pulang ke rumah dengan selamat dan sehat setiap hari.",
    "whyUnique_en": "Ensures millions of industrial workers return home safe and healthy to their families every single day.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "med_kesehatan_masyarakat",
    "name": "Kesehatan Masyarakat",
    "name_en": "Public Health",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Kedokteran & Kesehatan",
    "subCluster_en": "Medicine & Health Sciences",
    "whatIsStudied": "Mempelajari epidemiologi penyebaran penyakit, biostatistik kesehatan, promosi perilaku hidup bersih, administrasi kebijakan kesehatan nasional (BPJS), kesehatan reproduksi, dan manajemen puskesmas.",
    "whatIsStudied_en": "Studies epidemiological disease tracking, health biostatistics, hygiene promotion, healthcare system administration (universal coverage), and health policymaking.",
    "topInstitutions": [
      "UI (Depok)",
      "Unair (Surabaya)",
      "Undip (Semarang)",
      "UGM (Yogyakarta)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "social",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "communication",
      "leadership"
    ],
    "probingTags": [
      "epidemiology",
      "health_policy",
      "community_campaign"
    ],
    "careerOpportunities": [
      "Epidemiolog Pelacak Wabah Penyakit",
      "Health Policy Specialist BPJS Kesehatan",
      "Health Promotion Campaign Lead di NGO/Puskesmas",
      "Program Officer UNICEF / WHO"
    ],
    "careerOpportunities_en": [
      "Outbreak Epidemiologist",
      "BPJS Healthcare Policy Analyst",
      "Public Health Campaign Coordinator",
      "UNICEF/WHO Health Program Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Pelacakan kurva epidemiologi penyakit",
      "Desain intervensi kesehatan berbasis populasi",
      "Advokasi anggaran & kebijakan kesehatan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Epidemiological disease surveillance",
      "Population-wide healthcare intervention design",
      "Public health policy advocacy"
    ],
    "thingsToExplore": "Analisis bagaimana Indonesia berhasil mengendalikan pandemi COVID-19 melalui vaksinasi massal dan sistem SatuSehat.",
    "thingsToExplore_en": "Analyze public health logistics and digital tracking deployed during national immunization programs.",
    "whyUnique": "Bila dokter mengobati satu pasien, ahli kesehatan masyarakat menyelamatkan jutaan penduduk sekaligus melalui kebijakan.",
    "whyUnique_en": "While clinical doctors treat one patient at a time, public health specialists save millions through systemic policy.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "eng_teknik_elektro",
    "name": "Teknik Elektro",
    "name_en": "Electrical Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari sirkuit elektronika analog-digital, sistem tenaga listrik (pembangkitan & transmisi), telekomunikasi nirkabel (5G/6G), mikrokontroler/embedded systems, dan sistem kendali otomasi (control systems).",
    "whatIsStudied_en": "Studies analog-digital electronics, power generation & transmission grids, wireless telecommunications (5G/6G), embedded microcontrollers, and automation control systems.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "Telkom University (Bandung)"
    ],
    "primaryCompetencies": [
      "systems",
      "analytical",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "spatial"
    ],
    "probingTags": [
      "embedded_systems",
      "power_grid",
      "circuit_design"
    ],
    "careerOpportunities": [
      "Electrical Power Engineer (PLN / Swasta)",
      "Hardware / Embedded Firmware Engineer",
      "Telecommunications Network Architect",
      "Automotive EV Electronics Specialist"
    ],
    "careerOpportunities_en": [
      "Power Grid Engineer",
      "Embedded Firmware Engineer",
      "Telecommunications Architect",
      "EV Electronics Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Desain skematik & PCB sirkuit elektronika",
      "Pemrograman mikrokontroler (ARM/ESP32)",
      "Analisis aliran daya sistem kelistrikan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Circuit schematic & PCB engineering",
      "Microcontroller embedded programming",
      "Power flow electrical grid analysis"
    ],
    "thingsToExplore": "Rakit proyek Internet of Things (IoT) sederhana menggunakan ESP32 dan sensor suhu yang mengirim data ke ponsel.",
    "thingsToExplore_en": "Build an IoT prototype using an ESP32 microcontroller reading environmental sensors to a smartphone dashboard.",
    "whyUnique": "Mengalirkan energi dan sinyal cerdas yang menggerakkan seluruh mesin modern dan jaringan digital dunia.",
    "whyUnique_en": "Powers the planetary grid and channels high-speed electrons that drive global automation.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_sipil",
    "name": "Teknik Sipil",
    "name_en": "Civil Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari rekayasa struktur beton bertulang & baja, geoteknik mekanika tanah, teknik keairan/hidrologi, manajemen konstruksi jalan tol/jembatan/pelabuhan, serta mitigasi ketahanan gempa bumi.",
    "whatIsStudied_en": "Studies reinforced concrete & steel structural engineering, geotechnical soil mechanics, water resources hydrology, construction project management, and seismic-resistant structural design.",
    "topInstitutions": [
      "ITB (Bandung)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "spatial",
      "quantitative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "leadership",
      "structured"
    ],
    "probingTags": [
      "structural_engineering",
      "infrastructure_scale",
      "earthquake_resilience"
    ],
    "careerOpportunities": [
      "Structural / Bridge Engineer",
      "Project Manager BUMN Konstruksi (Wika, PP, Adhi Karya)",
      "Geotechnical Engineer Fondasi Dalam",
      "Highway & Transportation Planner"
    ],
    "careerOpportunities_en": [
      "Structural / Bridge Engineer",
      "Construction Project Manager",
      "Geotechnical Foundation Engineer",
      "Transportation Infrastructure Planner"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis beban gempa struktur gedung tinggi (SAP2000/ETABS)",
      "Manajemen waktu & biaya proyek (BIM / Kurva S)",
      "Desain stabilitas lereng & mekanika tanah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Seismic structural loading modeling (ETABS/SAP2000)",
      "BIM construction project scheduling",
      "Geotechnical slope stability engineering"
    ],
    "thingsToExplore": "Kaji bagaimana teknologi peredam gempa (base isolation) melindungi gedung pencakar langit di zona cincin api Indonesia.",
    "thingsToExplore_en": "Explore base isolation technology protecting high-rise buildings along the Pacific Ring of Fire.",
    "whyUnique": "Membangun infrastruktur peradaban: jalan, jembatan bentang panjang, bendungan, dan gedung tinggi.",
    "whyUnique_en": "Builds the physical spine of human civilization: bridges, transit corridors, dams, and skyscrapers.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_listrik",
    "name": "Teknik Listrik / Energi Listrik",
    "name_en": "Electrical Power Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari pembangkitan daya listrik (PLTA, PLTS, PLTU, Geotermal), gardu induk tegangan tinggi/ekstra tinggi, distribusi listrik cerdas (smart grid), proteksi relai, dan instalasi industri.",
    "whatIsStudied_en": "Studies power generation (hydro, solar, geothermal), high-voltage substations, smart grid distribution, relay protection, and industrial electrical installations.",
    "topInstitutions": [
      "ITS (Surabaya)",
      "ITB (Bandung)",
      "Politeknik Negeri Bandung",
      "Politeknik Elektronika Negeri Surabaya"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "analytical"
    ],
    "probingTags": [
      "high_voltage",
      "smart_grid",
      "renewable_power"
    ],
    "careerOpportunities": [
      "Power Plant Engineer (PLN / Independent Power Producer)",
      "Substation Protection Engineer",
      "Solar PV System Project Lead",
      "Industrial Electrical Consultant"
    ],
    "careerOpportunities_en": [
      "Power Plant Operations Engineer",
      "Substation Protection Specialist",
      "Solar PV Systems Project Manager",
      "Industrial Electrical Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Perhitungan hubung singkat & koordinasi proteksi",
      "Desain sistem panel distribusi daya listrik 3-fasa",
      "Integrasi inverter energi surya ke jaringan grid"
    ],
    "keyCompetenciesDeveloped_en": [
      "Short-circuit & relay coordination analysis",
      "Three-phase industrial switchgear engineering",
      "Solar PV smart grid inverter integration"
    ],
    "thingsToExplore": "Pahami transisi energi Indonesia menuju bauran pembangkit energi baru terbarukan (EBT) pada tahun 2060.",
    "thingsToExplore_en": "Investigate Indonesia roadmap toward carbon neutrality and smart renewable grid parity by 2060.",
    "whyUnique": "Fokus mendalam pada ketahanan energi listrik skala megawatt yang menghidupkan seluruh pabrik dan kota.",
    "whyUnique_en": "Masters the high-voltage megawatt backbone powering entire industrial cities and nationwide grids.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_bangunan",
    "name": "Teknik Bangunan / Gedung",
    "name_en": "Building Construction Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari sains bahan bangunan, mechanical-electrical-plumbing (MEP) gedung, teknologi green building, fisika bangunan (termal & akustik), dan pengawasan mutu konstruksi gedung.",
    "whatIsStudied_en": "Studies building materials science, mechanical-electrical-plumbing (MEP), green building certification, building acoustics/thermal physics, and construction site inspection.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNJ (Jakarta)",
      "Politeknik Negeri Jakarta"
    ],
    "primaryCompetencies": [
      "spatial",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "quantitative"
    ],
    "probingTags": [
      "green_building",
      "mep_systems",
      "building_physics"
    ],
    "careerOpportunities": [
      "Building MEP Engineer",
      "Green Building Assessor (GBCI)",
      "Site Construction Supervisor",
      "Quality Assurance Gedung Komersial"
    ],
    "careerOpportunities_en": [
      "Building MEP Engineer",
      "Certified Green Building Assessor",
      "Construction Site Supervisor",
      "Building Quality Assurance Inspector"
    ],
    "keyCompetenciesDeveloped": [
      "Integrasi sistem MEP dan HVAC gedung",
      "Audit efisiensi energi bangunan",
      "Supervisi kepatuhan spesifikasi teknis arsitektur"
    ],
    "keyCompetenciesDeveloped_en": [
      "Building MEP & HVAC systems integration",
      "Building energy performance auditing",
      "Technical architectural compliance supervision"
    ],
    "thingsToExplore": "Pelajari standar sertifikasi Greenship yang diterbitkan oleh Green Building Council Indonesia.",
    "thingsToExplore_en": "Explore the Greenship sustainability rating system administered by the Green Building Council Indonesia.",
    "whyUnique": "Menjadikan bangunan tidak hanya kokoh berdiri, namun juga hemat energi, sejuk alami, dan nyaman dihuni.",
    "whyUnique_en": "Engineers buildings to be energy-efficient, acoustically comfortable, and environmentally sustainable.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_biomedis",
    "name": "Teknik Biomedis",
    "name_en": "Biomedical Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari perancangan alat kesehatan (ventilator, ECG, CT-Scan, MRI), biosensor, prostesis mekanik prostetik, pemrosesan sinyal biologis tubuh (EEG/EMG), biomaterial implan, dan rekayasa jaringan.",
    "whatIsStudied_en": "Studies medical device engineering (ventilators, ECG, MRI), biosensors, robotic prosthetics, biological signal processing (EEG/EMG), orthopedic biomaterials, and tissue engineering.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "UI (Depok)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "curiosity"
    ],
    "probingTags": [
      "medical_devices",
      "bionic_prosthetics",
      "signal_processing"
    ],
    "careerOpportunities": [
      "Biomedical Equipment R&D Engineer",
      "Clinical Hospital Systems Engineer",
      "Medical Devices Regulatory Specialist",
      "Biomechatronics Designer"
    ],
    "careerOpportunities_en": [
      "Biomedical R&D Device Engineer",
      "Hospital Clinical Systems Engineer",
      "Medical Device Regulatory Specialist",
      "Biomechatronics Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Pemrosesan sinyal fisiologis digital",
      "Perancangan hardware medis sesuai standar keselamatan IEC 60601",
      "Uji biokompatibilitas material implan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Physiological bio-signal digital processing",
      "Medical hardware engineering compliant with IEC 60601",
      "Implant biocompatibility assays"
    ],
    "thingsToExplore": "Cari tahu bagaimana bionic hand dikendalikan melalui impuls sinyal saraf otot elektrik (EMG).",
    "thingsToExplore_en": "Investigate how myoelectric prosthetic limbs translate EMG muscle impulses into robotic finger movements.",
    "whyUnique": "Peleburan paling elegan antara kehebatan rekayasa teknik dan kemuliaan dunia medis kedokteran.",
    "whyUnique_en": "The definitive synthesis between cutting-edge engineering and life-saving clinical medicine.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_geodesi",
    "name": "Teknik Geodesi & Geomatika",
    "name_en": "Geodetic & Geomatics Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari penentuan posisi presisi bumi, pemetaan satelit GNSS/GPS, fotogrametri drone/UAV, laser scanner LiDAR 3D, penginderaan jauh satelit, hidrografi laut, dan Sistem Informasi Geografis (SIG).",
    "whatIsStudied_en": "Studies high-precision planetary positioning, GNSS/GPS satellite mapping, UAV photogrammetry, 3D terrestrial LiDAR, marine hydrography, and Geographic Information Systems (GIS).",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "Undip (Semarang)",
      "Politeknik Negeri Batam"
    ],
    "primaryCompetencies": [
      "spatial",
      "quantitative",
      "systems"
    ],
    "secondaryCompetencies": [
      "analytical",
      "structured"
    ],
    "probingTags": [
      "geospatial_mapping",
      "lidar_3d",
      "satellite_gnss"
    ],
    "careerOpportunities": [
      "Geospatial / GIS Analyst",
      "Hydrographic Surveyor Eksplorasi Lepas Pantai",
      "Drone Photogrammetry Specialist",
      "Pakar Kadaster & Pertanahan (ATR/BPN)"
    ],
    "careerOpportunities_en": [
      "Geospatial / GIS Analyst",
      "Offshore Hydrographic Surveyor",
      "Drone Photogrammetry Specialist",
      "National Land Agency Cadastral Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Pengolahan data point cloud LiDAR 3D",
      "Survei GPS geodetik diferensial orde tinggi",
      "Pemodelan spasial analisis kebencanaan"
    ],
    "keyCompetenciesDeveloped_en": [
      "3D LiDAR point-cloud processing",
      "High-order differential geodetic GNSS survey",
      "Spatial multi-criteria disaster modeling"
    ],
    "thingsToExplore": "Buat peta interaktif menggunakan aplikasi open-source QGIS dan dataset batas wilayah dari Ina-Geoportal.",
    "thingsToExplore_en": "Create an interactive thematic web map utilizing open-source QGIS and open data from Ina-Geoportal.",
    "whyUnique": "Mengukur dan memetakan setiap jengkal permukaan bumi dan dasar samudra dengan presisi milimeter.",
    "whyUnique_en": "Measures and maps the contours of the Earth and ocean abyss down to millimeter precision.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "eng_teknik_geologi",
    "name": "Teknik Geologi",
    "name_en": "Geological Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari aplikasi ilmu geologi untuk rekayasa teknis: kestabilan lereng tambang, eksplorasi minyak bumi/gas/mineral/batu bara, geoteknik fondasi bendungan/terowongan, dan mitigasi gerakan tanah (longsor).",
    "whatIsStudied_en": "Applies geological science to engineering challenges: mining pit slope stability, hydrocarbons & mineral exploration, tunnel & dam foundation geotechnics, and landslide hazard mitigation.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "UPN Veteran (Yogyakarta)",
      "Undip (Semarang)",
      "Trisakti (Jakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "spatial",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "persistence"
    ],
    "probingTags": [
      "geological_engineering",
      "tunneling_geotechnics",
      "mineral_exploration"
    ],
    "careerOpportunities": [
      "Exploration Geologist Tambang Emas / Tembaga (Freeport, Antam)",
      "Geotechnical Site Engineer Terowongan & Bendungan",
      "Petroleum Geologist",
      "Ahli Bencana Geologi"
    ],
    "careerOpportunities_en": [
      "Mining Exploration Geologist",
      "Dam & Tunnel Geotechnical Site Engineer",
      "Petroleum Geologist",
      "Geological Hazard Mitigation Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis kestabilan massa batuan (RMR/Q-system)",
      "Logging pemboran inti batuan (core drill)",
      "Pemodelan 3D cebakan mineral bawah tanah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Rock mass classification & stability analysis",
      "Core drilling geological logging",
      "3D subsurface mineral deposit modeling"
    ],
    "thingsToExplore": "Pahami bagaimana analisis geologi menentukan rute pembangunan terowongan kereta cepat Whoosh.",
    "thingsToExplore_en": "Investigate how geological site evaluations guided tunnel engineering for high-speed rail corridors.",
    "whyUnique": "Menghubungkan misteri struktur bumi purba dengan keselamatan konstruksi infrastruktur modern.",
    "whyUnique_en": "Connects the ancient lithological forces of the Earth with safe modern engineering construction.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "eng_teknik_kimia",
    "name": "Teknik Kimia",
    "name_en": "Chemical Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari perancangan pabrik kimia, neraca massa dan energi, termodinamika fluida, perpindahan panas & massa, operasi pemisahan (distilasi, kristalisasi), kinetika reaksi reaktor kimia, dan optimasi proses industri.",
    "whatIsStudied_en": "Studies chemical plant design, mass and energy balances, fluid thermodynamics, heat & mass transfer, unit operations (distillation, crystallization), chemical reactor engineering, and process optimization.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "UI (Depok)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "systems",
      "quantitative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "structured"
    ],
    "probingTags": [
      "process_engineering",
      "reactor_design",
      "mass_energy_balance"
    ],
    "careerOpportunities": [
      "Process Engineer Pabrik Petrokimia / Pupuk",
      "Plant Manager Kilang Minyak (Pertamina)",
      "Green Hydrogen & Biofuel Process Specialist",
      "R&D Consumer Goods (Unilever, Danone)"
    ],
    "careerOpportunities_en": [
      "Petrochemical Process Engineer",
      "Refinery Operations Manager",
      "Biofuel & Green Hydrogen Process Engineer",
      "FMCG Process R&D Engineer"
    ],
    "keyCompetenciesDeveloped": [
      "Simulasi proses kimia (Aspen HYSYS / Aspen Plus)",
      "Perancangan kolom distilasi & heat exchanger",
      "Analisis keekonomian pabrik kimia (CAPEX/OPEX)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Chemical process simulation (Aspen HYSYS)",
      "Distillation column & heat exchanger design",
      "Plant economic feasibility analysis (CAPEX/OPEX)"
    ],
    "thingsToExplore": "Pelajari bagaimana minyak sawit mentah (CPO) diubah melalui proses transesterifikasi menjadi biosolar B35.",
    "thingsToExplore_en": "Investigate the transesterification process transforming raw palm oil (CPO) into nationwide B35 biodiesel.",
    "whyUnique": "Mengubah molekul dari skala laboratorium kecil menjadi ribuan ton produk nyata bernilai ekonomi tinggi di pabrik raksasa.",
    "whyUnique_en": "Scales chemical reactions from test-tubes into thousand-ton industrial manufacturing operations.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknologi_agroindustri",
    "name": "Teknologi Agroindustri",
    "name_en": "Agro-industrial Technology Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari rekayasa proses pascapanen hasil pertanian, rantai pasok agroindustri, mekanisasi pengolahan pangan lokal, pengendalian mutu hasil nabati-hewani, dan perancangan pabrik agroindustri.",
    "whatIsStudied_en": "Studies post-harvest agro-processing engineering, agricultural supply chains, food processing mechanization, quality control of bio-produce, and agro-industrial plant layout.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UPI (Bandung)",
      "UGM (Yogyakarta)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "scientific",
      "leadership"
    ],
    "probingTags": [
      "agro_processing",
      "supply_chain_agri",
      "post_harvest"
    ],
    "careerOpportunities": [
      "Quality Control Manager Pabrik Pangan",
      "Pendidik / Instruktur Vokasi Agroindustri",
      "Agro-Supply Chain Consultant",
      "Agri-Preneur Hilirisasi Komoditas"
    ],
    "careerOpportunities_en": [
      "Food Quality Assurance Manager",
      "Vocational Agro-Industrial Educator",
      "Agricultural Supply Chain Specialist",
      "Commodity Downstreaming Agripreneur"
    ],
    "keyCompetenciesDeveloped": [
      "Optimasi proses termal dan pengeringan hasil tani",
      "Audit sertifikasi HACCP & Halal pada agroindustri",
      "Perancangan tata letak lini produksi pascapanen"
    ],
    "keyCompetenciesDeveloped_en": [
      "Thermal & dehydration optimization for agricultural yields",
      "HACCP & Halal food processing certification audits",
      "Post-harvest production line facility layout"
    ],
    "thingsToExplore": "Kaji teknik pengolahan kopi nusantara dari biji basah (green bean) menjadi produk ekspor berkualitas Specialty.",
    "thingsToExplore_en": "Explore Indonesian specialty coffee post-harvest processing from wet fermentation to export grade roasting.",
    "whyUnique": "Kunci hilirisasi kekayaan alam pertanian Indonesia agar bernilai tambah tinggi di pasar dunia.",
    "whyUnique_en": "Drives national value-added commodity downstreaming transforming raw crops into premium export goods.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_lingkungan",
    "name": "Teknik Lingkungan",
    "name_en": "Environmental Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari perancangan instalasi pengolahan air minum (IPA) dan limbah (IPAL), pengelolaan sampah padat terpadu, pengendalian pencemaran udara industri, remediasi tanah terkontaminasi, dan audit jejak karbon (carbon footprint).",
    "whatIsStudied_en": "Studies drinking water treatment plant design, industrial wastewater engineering (WWTP), municipal solid waste management, industrial air pollution scrubbing, and carbon footprint audits.",
    "topInstitutions": [
      "ITB (Bandung)",
      "ITS (Surabaya)",
      "UI (Depok)",
      "Undip (Semarang)",
      "UGM (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "systems",
      "scientific",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "structured"
    ],
    "probingTags": [
      "water_treatment",
      "circular_waste",
      "carbon_neutrality"
    ],
    "careerOpportunities": [
      "Environmental Engineer Pabrik & BUMN",
      "Water & Wastewater Plant Designer",
      "Sustainability / ESG Consultant Perusahaan",
      "Pejabat Pengendali Dampak Lingkungan (KLHK)"
    ],
    "careerOpportunities_en": [
      "Corporate Environmental Engineer",
      "Water/Wastewater Plant Designer",
      "Corporate ESG & Sustainability Strategist",
      "Environmental Compliance Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan hidrolika bioreaktor IPAL",
      "Pemodelan dispersi emisi cerobong udara (AERMOD)",
      "Audit siklus hidup produk (Life Cycle Assessment / LCA)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Biological wastewater reactor hydraulic sizing",
      "Atmospheric chimney dispersion modeling (AERMOD)",
      "Product Life Cycle Assessment (LCA)"
    ],
    "thingsToExplore": "Pelajari bagaimana instalasi daur ulang air modern (zero liquid discharge) diterapkan di pabrik industri.",
    "thingsToExplore_en": "Investigate how Zero Liquid Discharge (ZLD) technologies purify and recirculate 100% of factory effluents.",
    "whyUnique": "Menggunakan rekayasa teknologi presisi untuk menyembuhkan pencemaran dan menjaga bumi tetap layak huni.",
    "whyUnique_en": "Applies rigorous engineering technology to heal ecological contamination and protect planetary habitability.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "eng_teknik_mesin",
    "name": "Teknik Mesin",
    "name_en": "Mechanical Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari kinematika gerak mekanis, dinamika getaran, termodinamika mesin fluida, sistem refrigerasi & HVAC, perpindahan kalor, mekanika kekuatan material, desain CAD 3D, dan manufaktur CNC.",
    "whatIsStudied_en": "Studies mechanical kinematics, vibration dynamics, fluid thermodynamics, HVAC refrigeration, heat transfer, solid mechanics, 3D CAD modeling, and CNC precision machining.",
    "topInstitutions": [
      "ITB (Bandung)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "spatial",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "persistence"
    ],
    "probingTags": [
      "machine_dynamics",
      "cad_manufacturing",
      "thermodynamics_propulsion"
    ],
    "careerOpportunities": [
      "Mechanical Design Engineer Otomotif / Alat Berat",
      "Maintenance & Reliability Engineer Kilang",
      "HVAC / Piping Systems Engineer",
      "Turbine Specialist Pembangkit Tenaga Listrik"
    ],
    "careerOpportunities_en": [
      "Mechanical Design Engineer",
      "Refinery Maintenance & Reliability Specialist",
      "HVAC / Piping Systems Engineer",
      "Turbine Power Plant Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis tegangan elemen hingga (FEA/ANSYS)",
      "Perancangan mekanikal 3D (SolidWorks / Autodesk Inventor)",
      "Pemeliharaan prediktif mesin berputar (vibration analysis)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Finite Element Stress Analysis (FEA/ANSYS)",
      "Parametric 3D CAD design",
      "Vibration predictive machine maintenance"
    ],
    "thingsToExplore": "Pelajari prinsip konversi energi termal motor bakar internal (ICE) dibandingkan dengan motor listrik (EV drivetrain).",
    "thingsToExplore_en": "Compare thermal efficiency and energy transmission between internal combustion engines and EV drivetrains.",
    "whyUnique": "Induk dari segala mekanisasi pergerakan: dari baut terkecil hingga turbin pesawat jet dan mobil balap.",
    "whyUnique_en": "The mother of all mechanical motion: from micro-gears to jet engine turbines and high-speed vehicles.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_perkapalan",
    "name": "Teknik Perkapalan & Kelautan",
    "name_en": "Naval Architecture & Marine Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari hidrodinamika lambung kapal, stabilitas kapal di ombak, sistem propulsi mesin kapal maritim, konstruksi galangan kapal, serta desain anjungan lepas pantai (offshore rig).",
    "whatIsStudied_en": "Studies hull hydrodynamics, vessel sea-keeping stability, marine diesel & electric propulsion, shipyard construction, and offshore floating oil platform structures.",
    "topInstitutions": [
      "ITS (Surabaya)",
      "UI (Depok)",
      "ITB (Bandung)",
      "Unhas (Makassar)",
      "PPNS (Surabaya)"
    ],
    "primaryCompetencies": [
      "spatial",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "structured"
    ],
    "probingTags": [
      "naval_architecture",
      "hull_hydrodynamics",
      "maritime_logistics"
    ],
    "careerOpportunities": [
      "Naval Architect Desainer Kapal (PT PAL / Swasta)",
      "Marine Surveyor Biro Klasifikasi Indonesia (BKI)",
      "Offshore Installation Specialist",
      "Superintendent Operasi Pelayaran"
    ],
    "careerOpportunities_en": [
      "Naval Architect",
      "Ship Classification Surveyor (BKI/Lloyds)",
      "Offshore Marine Structures Specialist",
      "Shipping Fleet Superintendent"
    ],
    "keyCompetenciesDeveloped": [
      "Kalkulasi hidrostatik & stabilitas kapal bocor (Maxsurf)",
      "Desain kurva hambatan air lambung kapal",
      "Supervisi fabrikasi pelat baja galangan kapal"
    ],
    "keyCompetenciesDeveloped_en": [
      "Hydrostatic & damage stability calculations",
      "Vessel hull water-resistance CFD optimization",
      "Shipyard steel plate welding supervision"
    ],
    "thingsToExplore": "Kaji peran armada kapal tol laut dalam menurunkan disparitas logistik harga barang di kepulauan Indonesia.",
    "thingsToExplore_en": "Investigate how the Indonesian Sea Tollway maritime fleet optimizes inter-island logistics costs.",
    "whyUnique": "Keahlian strategis mutlak bagi negara maritim kepulauan terbesar di dunia dengan 17.000+ pulau.",
    "whyUnique_en": "Vital sovereign discipline engineering transport across the largest archipelagic nation on Earth.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_nuklir",
    "name": "Teknik Nuklir & Fisika Komputasi",
    "name_en": "Nuclear Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari fisika reaktor nuklir, reaksi fisi dan fusi, keselamatan radiasi, transfer panas reaktor berpendingin air/garam cair, aplikasi radioisotop untuk kedokteran & pertanian, dan pengolahan limbah radioaktif.",
    "whatIsStudied_en": "Studies nuclear reactor physics, fission & fusion kinetics, radiation shielding, molten-salt reactor thermal hydraulics, medical radioisotopes, and nuclear waste vitrification.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "Politeknik Teknologi Nuklir Indonesia (BRIN)"
    ],
    "primaryCompetencies": [
      "scientific",
      "quantitative",
      "structured"
    ],
    "secondaryCompetencies": [
      "systems",
      "analytical"
    ],
    "probingTags": [
      "nuclear_fission",
      "radiation_safety",
      "clean_baseload"
    ],
    "careerOpportunities": [
      "Nuclear Reactor Engineer (BRIN / Calon PLTN)",
      "Radiation Protection Officer (BAPETEN)",
      "Medical Physicist Radioterapi Rumah Sakit",
      "Non-Destructive Testing (NDT) Specialist Industri Minyak"
    ],
    "careerOpportunities_en": [
      "Nuclear Reactor Specialist",
      "Radiation Protection Officer",
      "Hospital Radiotherapy Physicist",
      "Industrial Non-Destructive Testing (NDT) Engineer"
    ],
    "keyCompetenciesDeveloped": [
      "Simulasi neutronik inti reaktor (MCNP/OpenMC)",
      "Kalkulasi tebal pelindung radiasi gamma & neutron",
      "Protokol keselamatan nuklir berstandar IAEA"
    ],
    "keyCompetenciesDeveloped_en": [
      "Nuclear reactor neutronics simulation (MCNP)",
      "Gamma & neutron radiation shielding calculations",
      "IAEA nuclear safety protocol compliance"
    ],
    "thingsToExplore": "Kaji teknologi reaktor modular kecil generasi IV (Small Modular Reactor / SMR) untuk pulau-pulau di Indonesia.",
    "thingsToExplore_en": "Explore Generation IV Small Modular Reactor (SMR) designs engineered for archipelagic electricity grids.",
    "whyUnique": "Menguasai sumber energi terpadat di alam semesta yang ramah karbon untuk masa depan energi bersih dunia.",
    "whyUnique_en": "Harnesses the highest energy-density reaction known to physics for clean zero-carbon baseload electricity.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_keselamatan_kebakaran",
    "name": "Rekayasa Keselamatan Kebakaran",
    "name_en": "Fire Safety Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari dinamika pembakaran api, termodinamika asap, sistem proteksi aktif (sprinkler, hydrant, alarm) & pasif (dinding tahan api), simulasi evakuasi massa, dan desain ketahanan api gedung tinggi.",
    "whatIsStudied_en": "Studies combustion dynamics, smoke thermodynamics, active fire suppression (sprinklers, hydrants), passive fire containment, egress evacuation modeling, and high-rise structural fireproofing.",
    "topInstitutions": [
      "UI (Depok)",
      "Universitas Negeri Jakarta (UNJ)"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "spatial",
      "leadership"
    ],
    "probingTags": [
      "fire_dynamics",
      "egress_modeling",
      "active_suppression"
    ],
    "careerOpportunities": [
      "Fire Protection Engineer Gedung Pencakar Langit",
      "Fire Safety Lead di Kilang Migas & Petrokimia",
      "Konsultan Desain Keselamatan Kebakaran",
      "Auditor Proteksi Kebakaran Damkar"
    ],
    "careerOpportunities_en": [
      "High-Rise Fire Protection Engineer",
      "Refinery Fire Safety Superintendent",
      "Fire Protection Systems Consultant",
      "Fire Code Compliance Inspector"
    ],
    "keyCompetenciesDeveloped": [
      "Simulasi komputer dinamika asap & api (Pyrosim/FDS)",
      "Perhitungan hidrolika pipa sprinkler pemadam (NFPA)",
      "Pemodelan waktu evakuasi penghuni (Pathfinder)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Computational smoke dynamics simulation (FDS)",
      "NFPA sprinkler hydraulic flow sizing",
      "Occupant emergency evacuation egress modeling (Pathfinder)"
    ],
    "thingsToExplore": "Pahami standar internasional NFPA (National Fire Protection Association) yang digunakan gedung modern di Jakarta.",
    "thingsToExplore_en": "Study NFPA global life safety codes mandated across modern high-rise urban buildings.",
    "whyUnique": "Keahlian langka berstandar rekayasa tinggi yang melindungi manusia dan aset bernilai triliunan rupiah dari bencana api.",
    "whyUnique_en": "Specialized lifesaving discipline engineering suppression against catastrophic fire hazards.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknologi_bioproses",
    "name": "Teknologi Bioproses",
    "name_en": "Bioprocess Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari pemanfaatan sel mikroorganisme dan enzim untuk produksi industri: fermentasi skala bioreaktor, pemurnian protein hilir (downstream processing), produksi antibodi/vaksin, dan pembuatan bioplastik.",
    "whatIsStudied_en": "Studies the industrial scale-up of living cells and enzymes: large bioreactor fermentation, downstream protein purification, biopharmaceutical vaccines, and biodegradable bioplastics.",
    "topInstitutions": [
      "UI (Depok)",
      "ITB (Bandung)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "quantitative"
    ],
    "probingTags": [
      "bioreactor_scaleup",
      "fermentation_kinetics",
      "biopharmaceuticals"
    ],
    "careerOpportunities": [
      "Bioprocess Engineer Pabrik Biofarmasi & Vaksin",
      "Fermentation Scientist Industri Enzim & Pangan",
      "Downstream Processing Specialist",
      "Bio-based Chemical Formulator"
    ],
    "careerOpportunities_en": [
      "Biopharmaceutical Bioprocess Engineer",
      "Industrial Fermentation Scientist",
      "Downstream Processing Specialist",
      "Bio-based Chemical Formulator"
    ],
    "keyCompetenciesDeveloped": [
      "Kontrol parameter bioreaktor (DO, pH, agitasi)",
      "Kinetika pertumbuhan mikroba industri",
      "Teknik kromatografi pemurnian produk biologis"
    ],
    "keyCompetenciesDeveloped_en": [
      "Bioreactor automated parameter control (DO, pH, agitation)",
      "Industrial microbial growth kinetics",
      "Biological product downstream chromatographic purification"
    ],
    "thingsToExplore": "Cari tahu bagaimana bakteri rekayasa genetika (E. coli) digunakan untuk memproduksi insulin manusia dalam skala industri.",
    "thingsToExplore_en": "Investigate how genetically engineered bacterial bioreactors produce human therapeutic insulin at industrial scales.",
    "whyUnique": "Menggabungkan keajaiban hayati mikroskopis dengan ketangguhan rekayasa pabrik modern.",
    "whyUnique_en": "Merges microbiological marvels with heavy industrial process scale-up engineering.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_informatika",
    "name": "Teknik Informatika",
    "name_en": "Informatics / Computer Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari algoritma dan struktur data, rekayasa perangkat lunak, arsitektur komputasi awan (cloud), sistem terdistribusi, kecerdasan buatan & machine learning, serta keamanan siber.",
    "whatIsStudied_en": "Studies data structures, algorithms, large-scale software engineering, distributed cloud architecture, artificial intelligence & machine learning, and cybersecurity.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "systems",
      "problem_solving",
      "analytical"
    ],
    "secondaryCompetencies": [
      "structured",
      "creative"
    ],
    "probingTags": [
      "software_architecture",
      "algorithmic_thinking",
      "ai_engineering"
    ],
    "careerOpportunities": [
      "Software Architect & Senior Developer",
      "Machine Learning / AI Engineer",
      "Cloud Infrastructure Engineer (DevOps)",
      "Cybersecurity Analyst & Penetration Tester"
    ],
    "careerOpportunities_en": [
      "Software Architect",
      "Machine Learning / AI Engineer",
      "DevOps / Cloud Architect",
      "Cybersecurity Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis kompleksitas algoritma (Big-O)",
      "Desain arsitektur mikroservis berskala tinggi",
      "Pengembangan model machine learning end-to-end"
    ],
    "keyCompetenciesDeveloped_en": [
      "Algorithmic complexity analysis (Big-O)",
      "High-throughput microservices architecture design",
      "End-to-end machine learning model deployment"
    ],
    "thingsToExplore": "Bangun aplikasi web fullstack sederhana menggunakan React dan TypeScript yang terhubung ke database.",
    "thingsToExplore_en": "Build a fullstack web application with React and TypeScript connected to an active cloud API.",
    "whyUnique": "Menciptakan kecerdasan perangkat lunak yang mengubah cara manusia hidup, bekerja, dan berinteraksi di era digital.",
    "whyUnique_en": "Architects the software logic transforming how civilization lives, works, and communicates in the digital age.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology"
  },
  {
    "id": "eng_teknik_industri",
    "name": "Teknik Industri",
    "name_en": "Industrial Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari integrasi manusia, mesin, material, dan informasi: riset operasi (optimasi matematis), ergonomi kerja, perancangan tata letak pabrik, manajemen rantai pasok (supply chain), kendali mutu (Six Sigma), dan rekayasa ekonomi.",
    "whatIsStudied_en": "Studies the optimization of integrated systems comprising people, machines, materials, and information: operations research, work ergonomics, plant layout, supply chain management, and Lean Six Sigma.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "UGM (Yogyakarta)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "analytical"
    ],
    "secondaryCompetencies": [
      "leadership",
      "communication"
    ],
    "probingTags": [
      "lean_six_sigma",
      "supply_chain_logistics",
      "operations_research"
    ],
    "careerOpportunities": [
      "Supply Chain & Logistics Manager",
      "Operations Excellence & Lean Specialist",
      "Management Consultant (Big 4 / MBB)",
      "Production Planning & Inventory Control (PPIC) Lead"
    ],
    "careerOpportunities_en": [
      "Supply Chain & Logistics Manager",
      "Lean Operations Consultant",
      "Strategic Management Consultant",
      "PPIC Manufacturing Lead"
    ],
    "keyCompetenciesDeveloped": [
      "Pemodelan optimasi program linier & stokastik",
      "Penerapan Lean Six Sigma eliminasi pemborosan",
      "Simulasi aliran proses diskrit (Arena / FlexSim)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Linear & stochastic mathematical optimization",
      "Lean Six Sigma waste elimination methodology",
      "Discrete-event process simulation modeling (Arena)"
    ],
    "thingsToExplore": "Petakan proses antrean di restoran cepat saji dan buat rekomendasi perbaikan menggunakan prinsip Lean.",
    "thingsToExplore_en": "Analyze queue bottleneck flow at a busy restaurant and apply Lean principles to eliminate wait times.",
    "whyUnique": "Jembatan strategis antara ilmu keteknikan yang presisi dengan efisiensi bisnis manajemen kelas dunia.",
    "whyUnique_en": "The vital bridge connecting precision engineering with high-yield business management excellence.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_pertambangan",
    "name": "Teknik Pertambangan",
    "name_en": "Mining Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari metode penambangan terbuka & bawah tanah (underground mining), geomekanika batuan lereng tambang, teknik peledakan (blasting), ventilasi tambang bawah tanah, pemrosesan mineral, dan reklamasi lahan pascatambang.",
    "whatIsStudied_en": "Studies surface and underground extraction, rock mechanics, rock blasting engineering, underground ventilation, mineral processing, and post-mining ecological land reclamation.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UPN Veteran (Yogyakarta)",
      "Unhas (Makassar)",
      "Unsri (Palembang)"
    ],
    "primaryCompetencies": [
      "spatial",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "leadership",
      "persistence"
    ],
    "probingTags": [
      "mine_planning",
      "rock_blasting",
      "mineral_extraction"
    ],
    "careerOpportunities": [
      "Mine Planning Engineer (PT Vale, Freeport, Kaltim Prima Coal)",
      "Underground Mine Operations Lead",
      "Drilling & Blasting Specialist",
      "Reklamasi & Lingkungan Pertambangan Lead"
    ],
    "careerOpportunities_en": [
      "Mine Planning Engineer",
      "Underground Mine Operations Superintendent",
      "Drilling & Blasting Specialist",
      "Mine Rehabilitation Environmental Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan pit tambang 3D (Minescape / Surpac)",
      "Kalkulasi pola peledakan batuan aman & terarah",
      "Perencanaan tahapan produksi & fleet alat berat"
    ],
    "keyCompetenciesDeveloped_en": [
      "3D open-pit & underground mine design (Surpac)",
      "Safe precision rock blasting pattern calculation",
      "Heavy equipment fleet logistics optimization"
    ],
    "thingsToExplore": "Pahami proses transisi hilirisasi nikel Indonesia sebagai bahan baku baterai kendaraan listrik global.",
    "thingsToExplore_en": "Investigate the Indonesian nickel downstreaming supply chain fueling global electric vehicle batteries.",
    "whyUnique": "Mengelola ekstraksi sumber daya mineral dan energi bumi dalam skala operasi rekayasa kolosal.",
    "whyUnique_en": "Leads the colossal extraction of critical minerals powering global industrial electrification.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_perminyakan",
    "name": "Teknik Perminyakan",
    "name_en": "Petroleum Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari sifat fluida dan batuan reservoir, teknik pemboran sumur vertikal/horizontal di darat & laut dalam, rekayasa produksi minyak-gas, simulasi aliran reservoir, dan teknik pengurasan minyak tahap lanjut (Enhanced Oil Recovery / EOR).",
    "whatIsStudied_en": "Studies reservoir rock-fluid properties, deepwater and onshore directional drilling, production facilities engineering, reservoir flow numerical simulation, and Enhanced Oil Recovery (EOR).",
    "topInstitutions": [
      "ITB (Bandung)",
      "UPN Veteran (Yogyakarta)",
      "Trisakti (Jakarta)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "persistence"
    ],
    "probingTags": [
      "reservoir_simulation",
      "directional_drilling",
      "eor_recovery"
    ],
    "careerOpportunities": [
      "Reservoir Engineer (Pertamina Hulu Rokan, Medco, ExxonMobil)",
      "Drilling Engineer Lepas Pantai",
      "Production Optimization Specialist",
      "Carbon Capture and Storage (CCS) Engineer"
    ],
    "careerOpportunities_en": [
      "Reservoir Engineer",
      "Offshore Drilling Engineer",
      "Petroleum Production Specialist",
      "Carbon Capture & Storage (CCS) Engineer"
    ],
    "keyCompetenciesDeveloped": [
      "Simulasi reservoir numerik (ECLIPSE / CMG)",
      "Analisis kurva penurunan produksi (Decline Curve Analysis)",
      "Perhitungan hidrolika aliran multifasa di pipa sumur"
    ],
    "keyCompetenciesDeveloped_en": [
      "Numerical reservoir simulation (ECLIPSE)",
      "Production Decline Curve Analysis (DCA)",
      "Multiphase wellbore fluid hydraulics modeling"
    ],
    "thingsToExplore": "Pelajari teknologi Carbon Capture and Storage (CCS), yaitu pemanfaatan sumur migas tua untuk menyimpan gas CO2.",
    "thingsToExplore_en": "Examine Carbon Capture & Storage (CCS) initiatives repurposing depleted oil reservoirs for subterranean CO2 sequestration.",
    "whyUnique": "Mengalirkan hidrokarbon dari ribuan meter di bawah laut dan mengawal transisi teknologi penyimpanan karbon bumi.",
    "whyUnique_en": "Unlocks hydrocarbons miles beneath oceanic beds while pioneering subterranean carbon storage frontiers.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_material",
    "name": "Teknik Material & Metalurgi",
    "name_en": "Materials Science & Metallurgical Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari hubungan struktur mikro, sifat mekanik, dan pemrosesan material: ekstraksi logam bijih, paduan baja superalloy, komposit serat karbon, polimer lanjutan, keramik suhu tinggi, nanomaterial, dan mitigasi korosi.",
    "whatIsStudied_en": "Studies the structure-property-processing nexus across materials: extractive metallurgy, steel superalloys, carbon fiber composites, high-temperature ceramics, advanced polymers, and corrosion degradation mitigation.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "Untirta (Cilegon)"
    ],
    "primaryCompetencies": [
      "scientific",
      "analytical",
      "systems"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "structured"
    ],
    "probingTags": [
      "metallurgy",
      "corrosion_mitigation",
      "nanomaterials"
    ],
    "careerOpportunities": [
      "Metallurgical & Materials Engineer Smelter",
      "Corrosion & Asset Integrity Specialist Migas",
      "Materials Failure Analysis Investigator",
      "R&D Baterai Semikonduktor & Komposit"
    ],
    "careerOpportunities_en": [
      "Smelter Metallurgical Engineer",
      "Corrosion & Integrity Specialist",
      "Materials Failure Analysis Investigator",
      "Semiconductor & Battery Materials Scientist"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis mikroskop elektron (SEM/EDX/XRD)",
      "Pengujian mekanik tarik, impak, dan kelelahan (fatigue)",
      "Desain proteksi katodik pencegah korosi karat baja"
    ],
    "keyCompetenciesDeveloped_en": [
      "Electron microscopy material assays (SEM/XRD)",
      "Mechanical tensile, impact, and fatigue testing",
      "Cathodic corrosion prevention design"
    ],
    "thingsToExplore": "Kaji proses ekstraksi bijih nikel laterit menggunakan teknologi High Pressure Acid Leach (HPAL) di smelter Indonesia.",
    "thingsToExplore_en": "Investigate High Pressure Acid Leach (HPAL) metallurgical processing refining laterite ores for battery manufacturing.",
    "whyUnique": "Menciptakan material baru masa depan yang lebih kuat, lebih ringan, dan tahan korosi ekstrem.",
    "whyUnique_en": "Invents advanced materials: ultra-lightweight aerospace alloys, bio-compatible implants, and indestructible composites.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "eng_teknik_dirgantara",
    "name": "Teknik Dirgantara / Penerbangan",
    "name_en": "Aerospace Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari aerodinamika aliran udara kecepatan tinggi, mekanika terbang & dinamika stabilitas pesawat, struktur ringan komposit pesawat terbang, sistem propulsi mesin jet turbofan/roket, avionik elektronik, dan kelaikan udara (airworthiness).",
    "whatIsStudied_en": "Studies high-speed aerodynamics, flight mechanics, aircraft lightweight composite structures, jet turbofan propulsion, satellite avionics, and airworthiness certification.",
    "topInstitutions": [
      "ITB (Bandung) (Fakultas Teknik Mesin dan Dirgantara)"
    ],
    "primaryCompetencies": [
      "systems",
      "spatial",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "analytical",
      "problem_solving"
    ],
    "probingTags": [
      "aerodynamics",
      "flight_mechanics",
      "jet_propulsion"
    ],
    "careerOpportunities": [
      "Aircraft Design & Stress Engineer (PT Dirgantara Indonesia)",
      "Flight Operations & Maintenance Engineer Maskapai (Garuda)",
      "Rocket Propulsion & UAV Drone Specialist (BRIN)",
      "Airworthiness Inspector Kemenhub"
    ],
    "careerOpportunities_en": [
      "Aircraft Design Engineer",
      "Airline Fleet Maintenance Superintendent",
      "UAV Drone & Propulsion Specialist",
      "Civil Aviation Airworthiness Inspector"
    ],
    "keyCompetenciesDeveloped": [
      "Simulasi Computational Fluid Dynamics (CFD aerodinamika sayap)",
      "Analisis getaran aeroelastisitas (flutter)",
      "Perancangan sistem kendali autopilot (fly-by-wire)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Computational Fluid Dynamics (CFD) wing simulation",
      "Aeroelastic flutter vibration analysis",
      "Fly-by-wire automated flight control design"
    ],
    "thingsToExplore": "Pahami warisan mahakarya pesawat N-250 Gatotkaca dan pengembangan pesawat N-219 Nurtanio karya putra-putri bangsa.",
    "thingsToExplore_en": "Explore the technological legacy of N-250 and current indigenous N-219 aircraft manufactured in Bandung.",
    "whyUnique": "Sains rekayasa paling prestisius yang menentang gravitasi untuk mengarungi angkasa raya dan orbit antariksa.",
    "whyUnique_en": "The pinnacle of precision engineering conquering gravity to traverse the skies and outer orbits.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "comp_ilmu_komputer",
    "name": "Ilmu Komputer",
    "name_en": "Computer Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari teori komputasi formal, kecerdasan buatan (deep learning & NLP), grafika komputer, pemrosesan bahasa alami, visi komputer, dan sains data berskala besar.",
    "whatIsStudied_en": "Studies formal computational theory, artificial intelligence (deep learning & NLP), computer graphics, computer vision, and large-scale data science algorithms.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "IPB (Bogor)",
      "ITS (Surabaya)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "analytical",
      "quantitative",
      "systems"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "structured"
    ],
    "probingTags": [
      "pure_computation",
      "ai_research",
      "formal_logic"
    ],
    "careerOpportunities": [
      "AI Researcher & Scientist",
      "Machine Learning Research Engineer",
      "Data Scientist Lead",
      "Algorithmic Software Engineer"
    ],
    "careerOpportunities_en": [
      "AI Researcher & Scientist",
      "Machine Learning Research Engineer",
      "Data Scientist Lead",
      "Algorithmic Software Engineer"
    ],
    "keyCompetenciesDeveloped": [
      "Pembuktian kebenaran & kompleksitas algoritma",
      "Implementasi arsitektur neural network transformer",
      "Pengolahan citra digital & natural language processing"
    ],
    "keyCompetenciesDeveloped_en": [
      "Algorithmic proof & computational complexity",
      "Transformer neural network implementations",
      "Computer vision and NLP pipeline development"
    ],
    "thingsToExplore": "Eksplorasi bagaimana model bahasa besar (LLM) dilatih menggunakan representasi vektor matematis.",
    "thingsToExplore_en": "Investigate how Large Language Models (LLMs) are trained on high-dimensional mathematical vector spaces.",
    "whyUnique": "Menyelami esensi murni matematika di balik kecerdasan buatan dan masa depan komputasi kognitif.",
    "whyUnique_en": "Unlocks the pure algorithmic mathematics underpinning artificial intelligence and cognitive computation.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology"
  },
  {
    "id": "comp_teknologi_informasi",
    "name": "Teknologi Informasi",
    "name_en": "Information Technology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari administrasi jaringan komputer, arsitektur cloud computing, integrasi sistem enterprise, DevOps automation, keamanan siber pertahanan (defensive security), dan manajemen pusat data (data center).",
    "whatIsStudied_en": "Studies network administration, enterprise cloud computing, systems integration, DevOps automation, defensive cybersecurity, and hyperscale data center operations.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "Telkom University (Bandung)",
      "UI (Depok)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "systems",
      "problem_solving",
      "structured"
    ],
    "secondaryCompetencies": [
      "analytical",
      "persistence"
    ],
    "probingTags": [
      "cloud_infrastructure",
      "network_admin",
      "devops_automation"
    ],
    "careerOpportunities": [
      "Cloud Infrastructure Solutions Architect (AWS/GCP/Azure)",
      "Site Reliability Engineer (SRE)",
      "Enterprise IT Systems Administrator",
      "Security Operations Center (SOC) Lead"
    ],
    "careerOpportunities_en": [
      "Cloud Solutions Architect",
      "Site Reliability Engineer (SRE)",
      "Enterprise Systems Administrator",
      "SOC Cybersecurity Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Otomatisasi infrastruktur berbasis kode (Terraform / Ansible)",
      "Manajemen cluster kontainer (Docker & Kubernetes)",
      "Konfigurasi firewall & pertahanan siber berlapis"
    ],
    "keyCompetenciesDeveloped_en": [
      "Infrastructure as Code (Terraform/Ansible)",
      "Kubernetes & container cluster orchestration",
      "Multi-tier cyber defense & firewall configuration"
    ],
    "thingsToExplore": "Jalankan server Linux sederhana di cloud dan amankan menggunakan public key authentication.",
    "thingsToExplore_en": "Deploy and harden a virtual Linux cloud instance using SSH keypair authentication.",
    "whyUnique": "Fondasi operasional yang memastikan seluruh layanan internet, aplikasi, dan perbankan digital berjalan tanpa henti.",
    "whyUnique_en": "The operational bedrock ensuring planetary internet services and banking APIs run with zero downtime.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology"
  },
  {
    "id": "comp_sistem_informasi",
    "name": "Sistem Informasi",
    "name_en": "Information Systems",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari penyelarasan strategi bisnis dengan teknologi informasi: analisis kebutuhan sistem (system analysis), arsitektur basis data, enterprise resource planning (ERP), UI/UX product management, dan tata kelola TI (IT Governance / COBIT).",
    "whatIsStudied_en": "Studies aligning business strategy with IT: systems analysis, relational database architecture, Enterprise Resource Planning (ERP), product management, and IT governance frameworks.",
    "topInstitutions": [
      "UI (Depok)",
      "ITS (Surabaya)",
      "Binus University (Jakarta)",
      "Telkom University (Bandung)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "systems",
      "communication",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "structured"
    ],
    "probingTags": [
      "business_tech_alignment",
      "product_management",
      "database_architecture"
    ],
    "careerOpportunities": [
      "IT Business Analyst / Systems Analyst",
      "Digital Product Manager (Tech Startup)",
      "ERP Specialist (SAP / Oracle)",
      "IT Auditor & Governance Consultant"
    ],
    "careerOpportunities_en": [
      "IT Business Analyst",
      "Digital Product Manager",
      "ERP Specialist (SAP/Oracle)",
      "IT Auditor & Governance Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Software Requirement Specifications (SRS)",
      "Pemodelan proses bisnis BPMN & perancangan basis data SQL",
      "Analisis kelayakan investasi teknologi informasi (ROI TI)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Software Requirement Specifications (SRS) drafting",
      "BPMN business process and relational database design",
      "IT investment ROI feasibility modeling"
    ],
    "thingsToExplore": "Pelajari bagaimana aplikasi perbankan digital menghubungkan pengalaman pengguna dengan keamanan database perbankan.",
    "thingsToExplore_en": "Investigate how digital banking apps balance frictionless user UX with core banking transactional security.",
    "whyUnique": "Jembatan emas yang menghubungkan bahasa bisnis para eksekutif dengan bahasa kode para programmer perangkat lunak.",
    "whyUnique_en": "The golden bridge translating executive business strategy into robust software functional specifications.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology"
  },
  {
    "id": "comp_teknik_komputer",
    "name": "Teknik Komputer",
    "name_en": "Computer Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari integrasi perangkat keras (hardware) dan perangkat lunak (software): arsitektur mikroprosesor, embedded systems, Internet of Things (IoT), robotika otonom, sistem waktu nyata (real-time operating systems), dan pemrograman tingkat rendah (C/Assembly/VHDL).",
    "whatIsStudied_en": "Studies the hardware-software synthesis: microprocessor architecture, embedded systems, Internet of Things (IoT), autonomous robotics, real-time operating systems (RTOS), and FPGA/VHDL engineering.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "ITS (Surabaya)",
      "Telkom University (Bandung)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "systems",
      "spatial",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "analytical",
      "quantitative"
    ],
    "probingTags": [
      "iot_robotics",
      "fpga_hardware",
      "embedded_firmware"
    ],
    "careerOpportunities": [
      "Embedded Systems Engineer",
      "Robotics & Automation Developer",
      "Hardware / Firmware Design Engineer",
      "IoT Solutions Architect"
    ],
    "careerOpportunities_en": [
      "Embedded Systems Engineer",
      "Robotics & Automation Developer",
      "Hardware Design Engineer",
      "IoT Solutions Architect"
    ],
    "keyCompetenciesDeveloped": [
      "Pemrograman bahasa Assembly dan C untuk sistem mikroprosesor",
      "Sintesis rangkaian logika digital pada FPGA",
      "Integrasi sensor dan aktuator sistem robotik nirkabel"
    ],
    "keyCompetenciesDeveloped_en": [
      "Low-level Assembly & C firmware engineering",
      "FPGA digital logic synthesis",
      "Sensory and actuator wireless robotics integration"
    ],
    "thingsToExplore": "Buat sistem smart home mini yang mengontrol saklar lampu otomatis berdasarkan pembacaan sensor cahaya.",
    "thingsToExplore_en": "Build an automated smart lighting system utilizing microcontrollers and ambient light sensors.",
    "whyUnique": "Melahirkan mesin fisik cerdas: dari chip silikon superkomputer hingga robotika otonom penjelajah Mars.",
    "whyUnique_en": "Brings intelligent silicon hardware to life: from microchip wafers to autonomous robotic rovers.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology"
  },
  {
    "id": "arch_arsitektur",
    "name": "Arsitektur",
    "name_en": "Architecture",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Arsitektur & Perencanaan",
    "subCluster_en": "Architecture & Spatial Planning",
    "whatIsStudied": "Mempelajari perancangan ruang fisik dan estetika bangunan: teori desain arsitektural, tektonika material, pencahayaan alami, sirkulasi ruang, sejarah arsitektur vernakular & modern, serta pemodelan 3D dan Building Information Modeling (BIM).",
    "whatIsStudied_en": "Studies physical spatial design and built aesthetics: architectural design theory, material tectonics, daylighting, spatial circulation, vernacular and contemporary history, and 3D Building Information Modeling (BIM).",
    "topInstitutions": [
      "ITB (Bandung)",
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "ITS (Surabaya)",
      "Parahyangan (Bandung)"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "reflective"
    ],
    "probingTags": [
      "spatial_design",
      "architectural_aesthetics",
      "bim_modeling"
    ],
    "careerOpportunities": [
      "Principal Architect / Desainer Arsitektur",
      "BIM Manager Proyek Konstruksi",
      "Urban Architectural Designer",
      "Konsultan Desain Bangunan Tropis"
    ],
    "careerOpportunities_en": [
      "Principal Architect",
      "BIM Construction Manager",
      "Urban Architectural Designer",
      "Tropical Building Design Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Transformasi konsep abstrak menjadi gubahan denah 3D fungsional",
      "Penerapan prinsip arsitektur hemat energi iklim tropis",
      "Penyusunan gambar kerja detail konstruksi (DED)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Translating abstract concepts into functional 3D floor plans",
      "Tropical passive energy architectural design",
      "Detailed Engineering Design (DED) drafting"
    ],
    "thingsToExplore": "Amati rumah adat tradisional nusantara (seperti Rumah Gadang atau Tongkonan) dan analisis solusi ventilasi alaminya.",
    "thingsToExplore_en": "Analyze traditional Indonesian vernacular dwellings and identify their indigenous natural cross-ventilation solutions.",
    "whyUnique": "Sintesis sempurna antara keindahan seni visual, kenyamanan ruang hidup manusia, dan kekokohan ilmu teknik.",
    "whyUnique_en": "The harmonious synthesis of visual artistic beauty, human spatial dignity, and rigorous engineering physics.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "arch_pwk",
    "name": "Perencanaan Wilayah & Kota (PWK / Planologi)",
    "name_en": "Urban & Regional Planning",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Arsitektur & Perencanaan",
    "subCluster_en": "Architecture & Spatial Planning",
    "whatIsStudied": "Mempelajari penataan ruang geografis makro: perencanaan transportasi massal terpadu (TOD), mitigasi kawasan rawan bencana, penyusunan Rencana Tata Ruang Wilayah (RTRW), zonasi kota pintar (smart city), dan pembangunan berkelanjutan.",
    "whatIsStudied_en": "Studies macro spatial planning: Transit-Oriented Development (TOD), disaster-resilient zoning, statutory Master Spatial Plans (RTRW), smart city governance, and sustainable regional development.",
    "topInstitutions": [
      "ITB (Bandung)",
      "UGM (Yogyakarta)",
      "Undip (Semarang)",
      "ITS (Surabaya)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "systems",
      "spatial",
      "social"
    ],
    "secondaryCompetencies": [
      "analytical",
      "leadership"
    ],
    "probingTags": [
      "urban_planning",
      "transit_oriented_development",
      "smart_city_policy"
    ],
    "careerOpportunities": [
      "Urban Planner / Konsultan Perencanaan Tata Ruang",
      "Tenaga Ahli Bappeda / Kementerian ATR/BPN",
      "Transportation Planning Consultant",
      "Smart City Strategic Specialist"
    ],
    "careerOpportunities_en": [
      "Urban Planner",
      "National Planning Agency Spatial Expert",
      "Transit Planning Consultant",
      "Smart City Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Rencana Detail Tata Ruang (RDTR) kota",
      "Analisis spasial kesesuaian lahan menggunakan SIG lanjutan",
      "Pemodelan proyeksi demografi dan kebutuhan infrastruktur kota"
    ],
    "keyCompetenciesDeveloped_en": [
      "Municipal Detailed Spatial Plan (RDTR) formulation",
      "Advanced GIS multi-criteria land suitability analysis",
      "Demographic projection and urban infrastructure modeling"
    ],
    "thingsToExplore": "Kaji rancangan tata ruang Ibu Kota Nusantara (IKN) dengan konsep kota hutan pintar (Smart Forest City).",
    "thingsToExplore_en": "Examine the spatial masterplan of Nusantara Capital City (IKN) as a sustainable Smart Forest City.",
    "whyUnique": "Mendesain masa depan kota dan wilayah tempat jutaan manusia bermukim, bergerak, dan berkembang secara berkelanjutan.",
    "whyUnique_en": "Shapes the living fabric of cities where millions reside, commute, and thrive sustainably for generations.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "arch_teknik_pengairan",
    "name": "Teknik Pengairan (Sumber Daya Air)",
    "name_en": "Water Resources Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Arsitektur & Perencanaan",
    "subCluster_en": "Architecture & Spatial Planning",
    "whatIsStudied": "Mempelajari pengelolaan sumber daya air terintegrasi: perencanaan bendungan, sistem jaringan irigasi pertanian luas, drainase perkotaan pengendali banjir, konservasi daerah aliran sungai (DAS), dan pemodelan hidrologi sungai.",
    "whatIsStudied_en": "Studies integrated water resources management: multipurpose dam design, agricultural irrigation networks, urban flood alleviation drainage, watershed conservation, and river hydraulic modeling.",
    "topInstitutions": [
      "Universitas Brawijaya (Malang) (Satu-satunya jurusan Teknik Pengairan tertua & terkemuka di Indonesia)",
      "ITB (Bandung)"
    ],
    "primaryCompetencies": [
      "systems",
      "quantitative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "spatial",
      "structured"
    ],
    "probingTags": [
      "water_infrastructure",
      "flood_mitigation",
      "irrigation_networks"
    ],
    "careerOpportunities": [
      "Water Resources Engineer (Balai Besar Wilayah Sungai / Kementerian PUPR)",
      "Dam & Hydraulic Structures Designer",
      "Konsultan Drainase Perkotaan & Pengendalian Banjir",
      "Ahli Irigasi Pertanian Skala Besar"
    ],
    "careerOpportunities_en": [
      "Water Resources Engineer (Ministry of Public Works)",
      "Dam & Hydraulic Designer",
      "Urban Flood Drainage Consultant",
      "Agricultural Irrigation Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Pemodelan hidraulika banjir 1D/2D (HEC-RAS)",
      "Perhitungan debit banjir rencana periode ulang 50-100 tahun",
      "Desain pintu air dan saluran pelimpah bendungan (spillway)"
    ],
    "keyCompetenciesDeveloped_en": [
      "1D/2D river flood hydraulic simulation (HEC-RAS)",
      "Hydrological return-period flood discharge calculation",
      "Dam spillway and sluice gate hydraulic sizing"
    ],
    "thingsToExplore": "Pahami peran bendungan multifungsi (seperti Bendungan Jatiluhur) dalam mengairi ribuan hektar sawah sekaligus mencegah banjir.",
    "thingsToExplore_en": "Investigate how multi-purpose reservoir dams supply irrigation water while mitigating coastal flood surges.",
    "whyUnique": "Menjaga kedaulatan air dan pangan bangsa dengan menjinakkan banjir di musim hujan dan mengalirkan berkah di musim kemarau.",
    "whyUnique_en": "Safeguards water and food sovereignty by taming destructive torrents into agricultural abundance.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "arch_arsitektur_interior",
    "name": "Arsitektur Interior",
    "name_en": "Interior Architecture",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Arsitektur & Perencanaan",
    "subCluster_en": "Architecture & Spatial Planning",
    "whatIsStudied": "Mempelajari transformasi ruang dalam bangunan: psikologi ruang, ergonomi perabot khusus, akustik ruang tertutup, pencahayaan arsitektural (lighting design), adaptasi bangunan bersejarah (adaptive reuse), dan material interior berkelanjutan.",
    "whatIsStudied_en": "Studies internal architectural remodeling: environmental spatial psychology, custom furniture ergonomics, interior acoustics, architectural lighting design, adaptive reuse, and sustainable interior materiality.",
    "topInstitutions": [
      "UI (Depok)",
      "ITB (Bandung)",
      "ITS (Surabaya)",
      "Telkom University (Bandung)",
      "Universitas Kristen Petra (Surabaya)"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "reflective"
    ],
    "secondaryCompetencies": [
      "structured",
      "problem_solving"
    ],
    "probingTags": [
      "interior_spatial_design",
      "lighting_acoustics",
      "adaptive_reuse"
    ],
    "careerOpportunities": [
      "Interior Architect / Desainer Ruang Komersial & Residensial",
      "Lighting Designer Spesialis Ruang Pertunjukan",
      "Hospitality & Hotel Interior Consultant",
      "Exhibition & Museum Space Designer"
    ],
    "careerOpportunities_en": [
      "Interior Architect",
      "Architectural Lighting Designer",
      "Hospitality Interior Consultant",
      "Museum Exhibition Spatial Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan layout sirkulasi dan zonasi ruang dalam",
      "Perancangan skema tata cahaya buatan (lux calculation)",
      "Spesifikasi material interior tahan api & ramah lingkungan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Interior human circulation and functional zoning plans",
      "Photometric lighting calculation and fixture scheduling",
      "Fire-rated and low-VOC sustainable interior material specification"
    ],
    "thingsToExplore": "Kunjungi sebuah kafe atau lobi hotel dan rasakan bagaimana warna, pencahayaan, dan musik membentuk suasana hatimu.",
    "thingsToExplore_en": "Observe how lighting temperature, ceiling height, and acoustic materials shape emotional ambiance in public lounges.",
    "whyUnique": "Membentuk pengalaman emosional dan interaksi manusia paling intim di dalam ruang fisik tempat kita menghabiskan 90% waktu hidup.",
    "whyUnique_en": "Shapes the most intimate human experiences inside built spaces where civilization spends 90% of its lifetime.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology"
  },
  {
    "id": "agr_kehutanan",
    "name": "Kehutanan & Konservasi Sumber Daya Hutan",
    "name_en": "Forestry & Forest Conservation",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari ekologi hutan tropis, silvikultur (budidaya pohon hutan), konservasi keanekaragaman hayati satwa langka, valuasi jasa lingkungan & kredit karbon, serta pengelolaan hutan sosial berbasis masyarakat.",
    "whatIsStudied_en": "Studies tropical forest ecology, silviculture, endangered biodiversity conservation, carbon credits & ecosystem valuation, and community-based social forestry.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPB University (Bogor)",
      "Unhas (Makassar)",
      "Universitas Mulawarman (Samarinda)",
      "USU (Medan)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "reflective"
    ],
    "secondaryCompetencies": [
      "systems",
      "social"
    ],
    "probingTags": [
      "forest_conservation",
      "carbon_offset",
      "biodiversity_wildlife"
    ],
    "careerOpportunities": [
      "Forest Carbon Project Developer (REDD+)",
      "Forestry Officer Balai Taman Nasional (KLHK)",
      "Sustainability Auditor Sertifikasi Kayu (FSC)",
      "Konservasionis NGO Satwa Liar (WWF, WCS)"
    ],
    "careerOpportunities_en": [
      "Forest Carbon Project Developer",
      "National Park Conservation Officer",
      "FSC Forest Certification Auditor",
      "Wildlife Conservation Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Inventarisasi potensi biomassa tegakan pohon hutan",
      "Pemantauan deforestasi satelit penginderaan jauh",
      "Restorasi ekosistem gambut dan mangrove tropis"
    ],
    "keyCompetenciesDeveloped_en": [
      "Forest timber and above-ground biomass carbon inventory",
      "Satellite remote sensing deforestation monitoring",
      "Tropical peatland and mangrove ecosystem restoration"
    ],
    "thingsToExplore": "Kaji bagaimana hutan hujan tropis Indonesia berperan sebagai salah satu paru-paru iklim dan penyerap karbon terbesar di bumi.",
    "thingsToExplore_en": "Investigate the global planetary significance of Indonesian rainforests in sequestering planetary carbon emissions.",
    "whyUnique": "Menjaga warisan pusaka hutan hujan tropis tertua di dunia demi kelangsungan napas seluruh umat manusia.",
    "whyUnique_en": "Stewards the oldest tropical rainforests on Earth ensuring planetary climate stability and biodiversity preservation.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "agr_agronomi",
    "name": "Agronomi & Agroteknologi",
    "name_en": "Agronomy & Crop Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari fisiologi tanaman budidaya, pemuliaan benih unggul tahan kekeringan/hama, nutrisi tanaman & kesuburan tanah, pertanian presisi (smart farming sensor & drone), serta pengelolaan perkebunan komoditas strategis (kelapa sawit, kakao, kopi).",
    "whatIsStudied_en": "Studies crop physiology, high-yield plant breeding, plant nutrition and soil fertility, smart farming IoT sensors, and strategic estate plantation management (palm oil, cocoa, coffee).",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "Unpad (Sumedang)",
      "UB (Malang)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "persistence"
    ],
    "probingTags": [
      "precision_agriculture",
      "plant_breeding",
      "crop_nutrition"
    ],
    "careerOpportunities": [
      "Agronomist Kebun Perkebunan Strategis",
      "Smart Farming Specialist & Hydroponics Lead",
      "Plant Breeder di Perusahaan Benih Unggul",
      "Peneliti Tanaman Pangan (BRIN)"
    ],
    "careerOpportunities_en": [
      "Estate Plantation Agronomist",
      "Smart Farming & Hydroponics Specialist",
      "Commercial Plant Breeder",
      "Food Crop Research Scientist"
    ],
    "keyCompetenciesDeveloped": [
      "Hibridisasi persilangan genetik tanaman",
      "Formulasi pemupukan berimbang berbasis uji tanah",
      "Otomatisasi irigasi fertigasi tetes presisi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Genetic crop hybridization breeding",
      "Soil-test based balanced fertilization scheduling",
      "Automated drip fertigation scheduling"
    ],
    "thingsToExplore": "Eksplorasi bagaimana drone pertanian menyemprotkan nutrisi mikro dengan panduan GPS presisi sentimeter di lahan sawah.",
    "thingsToExplore_en": "Observe how automated agricultural drones apply crop nutrients guided by centimeter-accurate RTK GPS.",
    "whyUnique": "Tulang punggung kedaulatan pangan bangsa yang memproduksi makanan bagi ratusan juta rakyat Indonesia.",
    "whyUnique_en": "The foundational pillar of national food security ensuring nutritious harvests for hundreds of millions.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_akuakultur",
    "name": "Akuakultur (Budidaya Perairan)",
    "name_en": "Aquaculture",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari teknologi budidaya organisme air (udang vaname, ikan nila, kerapu, rumput laut): manajemen kualitas air kolam, formulasi pakan pelet nutrisi ikan, genetika seleksi bibit, dan pencegahan wabah penyakit ikan/udang.",
    "whatIsStudied_en": "Studies aquatic organism cultivation (shrimp, tilapia, grouper, seaweed): water chemistry bio-filters, fish nutrition feed formulation, broodstock genetics, and aquatic disease biosecurity.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "Undip (Semarang)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "persistence",
      "curiosity"
    ],
    "probingTags": [
      "aquaculture_tech",
      "shrimp_farming",
      "water_quality_recirc"
    ],
    "careerOpportunities": [
      "Aquaculture Technical Specialist (Pabrik Pakan / Tambak Modern)",
      "Fish Hatchery & Genetics Manager",
      "Pengusaha Tambak Udang Intensif / Bioflok",
      "Pakar Biosekuriti Akuatik"
    ],
    "careerOpportunities_en": [
      "Aquaculture Operations Manager",
      "Hatchery Genetics Specialist",
      "Intensive Shrimp Farm Entrepreneur",
      "Aquatic Biosecurity Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Pengelolaan sistem resirkulasi akuakultur tertutup (RAS)",
      "Diagnosis mikroskopis patogen bakteri & virus udang",
      "Kalkulasi rasio konversi pakan (Food Conversion Ratio / FCR)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Recirculating Aquaculture Systems (RAS) operation",
      "Microscopic shrimp viral and bacterial disease diagnosis",
      "Feed Conversion Ratio (FCR) metabolic optimization"
    ],
    "thingsToExplore": "Pelajari teknologi tambang udang intensif berkelanjutan menggunakan sistem bioflok yang hemat air.",
    "thingsToExplore_en": "Investigate zero-water exchange biofloc microbial technology revolutionizing sustainable aquaculture ponds.",
    "whyUnique": "Menghasilkan protein hewani sehat masa depan tanpa merusak populasi ikan liar di lautan lepas.",
    "whyUnique_en": "Supplies the blue protein of the future while safeguarding wild marine stocks from overfishing.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_teknik_pertanian",
    "name": "Teknik Pertanian & Biosistem",
    "name_en": "Agricultural & Biosystems Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari mekanisasi dan elektrifikasi mesin pertanian: perancangan traktor otonom, sistem kontrol iklim rumah kaca cerdas (smart greenhouse), rekayasa pengeringan gabah/biji-bijian, dan pengelolaan energi terbarukan biomassa pertanian.",
    "whatIsStudied_en": "Studies agricultural mechanization and automation: autonomous tractor design, smart greenhouse climate controllers, grain drying thermodynamics, and bio-energy systems.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPB University (Bogor)",
      "UB (Malang)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "systems",
      "spatial",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "structured"
    ],
    "probingTags": [
      "farm_automation",
      "smart_greenhouse",
      "agricultural_machinery"
    ],
    "careerOpportunities": [
      "Agricultural Automation & Robotics Engineer",
      "Smart Greenhouse Systems Designer",
      "Project Manager Mesin Pascapanen Pertanian",
      "Konsultan Bioenergi Pedesaan"
    ],
    "careerOpportunities_en": [
      "Agricultural Automation Engineer",
      "Smart Greenhouse Designer",
      "Post-Harvest Machinery Specialist",
      "Rural Bioenergy Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan sistem kendali sensorik rumah kaca IoT",
      "Analisis termal mesin pengering gabah rotary dryer",
      "Desain traktor dan alat penanam mekanis otomatis"
    ],
    "keyCompetenciesDeveloped_en": [
      "IoT greenhouse environmental feedback control design",
      "Rotary grain dryer thermal thermodynamics modeling",
      "Automated mechanical planting machinery engineering"
    ],
    "thingsToExplore": "Kaji bagaimana petani modern di Lembang menggunakan sensor otomatis untuk menyiram dan memupuk tanaman stroberi.",
    "thingsToExplore_en": "Investigate how highland berry producers use automated micro-climate controllers to double crop productivity.",
    "whyUnique": "Mentransformasi pertanian tradisional menjadi industri teknologi modern yang efisien, presisi, dan futuristik.",
    "whyUnique_en": "Transforms arduous manual farming into a high-precision, automated, high-yield modern technology industry.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_teknologi_pangan",
    "name": "Teknologi Pangan",
    "name_en": "Food Technology & Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari kimia pangan, mikrobiologi pembusukan, teknik pengawetan & pengemasan aseptik, analisis sensori rasa/tekstur, penjaminan keamanan pangan (HACCP, ISO 22000), serta inovasi produk pangan fungsional.",
    "whatIsStudied_en": "Studies food chemistry, spoilage microbiology, aseptic thermal preservation, sensory evaluation, food safety certification (HACCP, ISO 22000), and novel functional food innovations.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "UB (Malang)",
      "Unpad (Sumedang)",
      "Universitas Katolik Soegijapranata (Semarang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "creative"
    ],
    "probingTags": [
      "food_chemistry",
      "shelf_life_extension",
      "sensory_science"
    ],
    "careerOpportunities": [
      "Food R&D Product Development Scientist (Indofood, Mayora, Nestle)",
      "Quality Assurance & Food Safety Manager",
      "Sensory Evaluation Specialist",
      "Regulatory Food Auditor BPOM & LPPOM MUI"
    ],
    "careerOpportunities_en": [
      "Food R&D Scientist",
      "Quality Assurance & Food Safety Manager",
      "Sensory Evaluation Specialist",
      "Food Safety Regulatory Auditor"
    ],
    "keyCompetenciesDeveloped": [
      "Formulasi stabilitas emulsifier dan flavor makanan",
      "Uji umur simpan pangan (accelerated shelf-life testing)",
      "Perancangan protokol pengolahan termal pasteurisasi & sterilisasi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Food flavor and emulsion formulation stability",
      "Accelerated shelf-life stability kinetics (ASLT)",
      "Thermal pasteurization and commercial sterilization profiling"
    ],
    "thingsToExplore": "Cari tahu bagaimana susu steril UHT dapat disimpan berbulan-bulan di suhu ruangan tanpa bahan pengawet.",
    "thingsToExplore_en": "Discover how Ultra High Temperature (UHT) aseptic processing preserves milk freshness without synthetic additives.",
    "whyUnique": "Mengubah hasil panen segar menjadi produk makanan olahan yang aman, lezat, bergizi, dan tahan lama.",
    "whyUnique_en": "Transforms raw perishable harvests into safe, delicious, nutritious, and shelf-stable packaged foods.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_industri_pertanian",
    "name": "Teknologi Industri Pertanian (TIP)",
    "name_en": "Agro-industrial Technology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari integrasi proses pengolahan kimia hayati dengan efisiensi manajemen industri: perancangan pabrik sawit/karet/gula, valorisasi limbah biomassa menjadi biogas, rekayasa rantai pasok agroindustri, dan studi kelayakan investasi komoditas.",
    "whatIsStudied_en": "Studies the fusion of bio-chemical processing with industrial management: palm oil, rubber, and sugar mill design, waste-to-energy biomass valorization, and agro-industrial investment feasibility.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "UB (Malang)",
      "Unpad (Sumedang)"
    ],
    "primaryCompetencies": [
      "systems",
      "analytical",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "leadership"
    ],
    "probingTags": [
      "agro_mill_engineering",
      "waste_to_biogas",
      "commodity_supply_chain"
    ],
    "careerOpportunities": [
      "Agro-industrial Plant Manager",
      "Supply Chain Analyst Komoditas Perkebunan",
      "Sustainability Lead Pabrik Kelapa Sawit (RSPO)",
      "Bioenergy Project Developer"
    ],
    "careerOpportunities_en": [
      "Agro-industrial Operations Manager",
      "Agricultural Commodity Supply Chain Analyst",
      "Sustainable Palm Oil (RSPO) Lead",
      "Bioenergy Project Developer"
    ],
    "keyCompetenciesDeveloped": [
      "Perhitungan neraca massa dan energi pabrik pengolahan agro",
      "Desain reaktor biogas anaerobik limbah cair sawit (POME)",
      "Audit rantai pasok ketertelusuran (traceability) komoditas"
    ],
    "keyCompetenciesDeveloped_en": [
      "Agro-processing plant mass and energy balance calculation",
      "Palm oil mill effluent (POME) anaerobic biogas reactor sizing",
      "Commodity farm-to-shelf traceability auditing"
    ],
    "thingsToExplore": "Pelajari bagaimana limbah cair pabrik sawit (POME) ditangkap gas metananya untuk menggerakkan turbin pembangkit listrik.",
    "thingsToExplore_en": "Investigate how palm oil mill effluent (POME) is captured to generate clean renewable electricity for local villages.",
    "whyUnique": "Menggerakkan mesin industrialisasi perkebunan nusantara agar bernilai tambah maksimal dengan nol limbah (zero waste).",
    "whyUnique_en": "Drives zero-waste agro-industrialization turning agricultural raw materials into high-yield renewable wealth.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_agribisnis",
    "name": "Pertanian dan Agribisnis (Agribisnis)",
    "name_en": "Agribusiness & Agricultural Economics",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari aspek ekonomi, manajemen, dan pemasaran sektor pertanian: pembiayaan kredit mikro pertanian, tata niaga komoditas pangan, analisis rantai nilai dari petani hingga supermarket, manajemen agristartup, dan kebijakan harga pangan nasional.",
    "whatIsStudied_en": "Studies the economic and marketing dimension of agriculture: rural microfinance, food commodity trading, farm-to-supermarket value chain economics, agritech startup management, and national food price policy.",
    "topInstitutions": [
      "IPB University (Bogor)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "UB (Malang)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "social",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "communication",
      "leadership"
    ],
    "probingTags": [
      "agri_commerce",
      "farm_to_fork",
      "agritech_entrepreneurship"
    ],
    "careerOpportunities": [
      "Agritech Business Development Lead",
      "Commodity Trading Analyst",
      "Relationship Manager Kredit Pertanian Perbankan",
      "Wirausahawan Agribisnis Modern Ekspor"
    ],
    "careerOpportunities_en": [
      "Agritech Business Development Lead",
      "Commodity Trading Analyst",
      "Agricultural Microfinance Banking Officer",
      "Export Agribusiness Entrepreneur"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan business plan dan analisis kelayakan finansial usaha tani",
      "Pemetaan margin pemasaran tata niaga komoditas pangan",
      "Strategi kontrak pertanian (contract farming) kemitraan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Comprehensive farm financial feasibility modeling",
      "Food marketing channel margin and price spread mapping",
      "Smallholder contract farming partnership negotiation"
    ],
    "thingsToExplore": "Kaji model bisnis agristartup Indonesia yang memotong rantai tengkulak untuk menaikkan pendapatan petani lokal.",
    "thingsToExplore_en": "Explore how Indonesian agritech platforms streamline farm-to-consumer distribution to raise rural farmer incomes.",
    "whyUnique": "Menghubungkan keringat petani di desa dengan dinamika pasar konsumen kota dan peluang ekspor internasional.",
    "whyUnique_en": "Connects rural farming communities with high-value urban supermarkets and global export markets.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_peternakan",
    "name": "Ilmu Peternakan",
    "name_en": "Animal Science & Husbandry",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari pemuliaan genetika ternak unggul (sapi, unggas, kambing), nutrisi & formulasi pakan konsentrat, manajemen kandang modern closed-house, fisiologi reproduksi & inseminasi buatan, serta teknologi pengolahan susu, daging, dan telur.",
    "whatIsStudied_en": "Studies livestock genetics and breeding (cattle, poultry, sheep), animal nutrition and feed formulation, closed-house microclimate farming, artificial insemination, and meat, milk, and egg processing technology.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPB University (Bogor)",
      "Undip (Semarang)",
      "Unpad (Sumedang)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "systems"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "persistence"
    ],
    "probingTags": [
      "livestock_husbandry",
      "feed_formulation",
      "poultry_closed_house"
    ],
    "careerOpportunities": [
      "Farm Manager Peternakan Ayam Broiler / Sapi Perah Modern",
      "Animal Nutritionist Formulator di Pabrik Pakan Ternak (Charoen Pokphand, Japfa)",
      "Spesialis Reproduksi & Inseminasi Buatan Ternak",
      "R&D Pengolahan Produk Susu & Daging"
    ],
    "careerOpportunities_en": [
      "Modern Poultry / Dairy Farm Manager",
      "Animal Feed Formulation Nutritionist",
      "Artificial Insemination Specialist",
      "Dairy & Meat Processing Technologist"
    ],
    "keyCompetenciesDeveloped": [
      "Kalkulasi kebutuhan protein dan energi pakan ternak",
      "Manajemen sistem ventilasi kandang ayam tertutup (closed-house)",
      "Uji mutu mikrobiologis dan kadar lemak susu segar"
    ],
    "keyCompetenciesDeveloped_en": [
      "Metabolic dietary protein-energy feed formulation",
      "Closed-house poultry automated evaporative cooling control",
      "Fresh milk microbiological and butterfat quality assay"
    ],
    "thingsToExplore": "Kunjungi sentra peternakan sapi perah di Boyolali atau Malang dan pelajari bagaimana susu segar dijaga kehigienisannya.",
    "thingsToExplore_en": "Examine how automated milking stations preserve sanitary quality from dairy udder to cold bulk storage.",
    "whyUnique": "Menjamin pasokan protein hewani berkualitas tinggi untuk mencerdaskan anak bangsa dan mencegah stunting.",
    "whyUnique_en": "Guarantees high-protein dairy, poultry, and meat nutrition powering cognitive development across the nation.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_ilmu_kelautan",
    "name": "Ilmu Kelautan & Oseanografi",
    "name_en": "Marine Science & Oceanography",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari dinamika fisik samudra (arus, gelombang, pasang surut), kimia perairan laut, keanekaragaman hayati terumbu karang & padang lamun, sedimentasi pantai, pemodelan perubahan garis pantai, serta bioprospeksi senyawa bioaktif laut.",
    "whatIsStudied_en": "Studies physical ocean dynamics (currents, waves, tides), chemical oceanography, coral reef & seagrass biodiversity, coastal sediment modeling, and marine bio-prospecting.",
    "topInstitutions": [
      "Undip (Semarang)",
      "IPB University (Bogor)",
      "ITB (Bandung)",
      "Unhas (Makassar)",
      "Udayana (Bali)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "spatial"
    ],
    "secondaryCompetencies": [
      "analytical",
      "systems"
    ],
    "probingTags": [
      "oceanography",
      "coral_reef_ecology",
      "marine_bioprospecting"
    ],
    "careerOpportunities": [
      "Marine Environmental Scientist",
      "Oceanographer Peneliti Arus Laut & Gelombang",
      "Konsultan Restorasi Terumbu Karang & Mangrove",
      "Surveyor Hidrografi Laut Lepas"
    ],
    "careerOpportunities_en": [
      "Marine Environmental Scientist",
      "Physical Oceanographer",
      "Coral Reef Ecological Restoration Specialist",
      "Offshore Hydrographic Surveyor"
    ],
    "keyCompetenciesDeveloped": [
      "Pemodelan hidrodinamika sirkulasi arus laut (Delft3D)",
      "Metode survei kesehatan terumbu karang (Line Intercept Transect)",
      "Analisis parameter fisika-kimia oseanografi menggunakan CTD"
    ],
    "keyCompetenciesDeveloped_en": [
      "Ocean circulation hydrodynamic numerical modeling (Delft3D)",
      "Reef Check underwater coral reef health transect survey",
      "CTD rosette physical-chemical oceanographic data analysis"
    ],
    "thingsToExplore": "Pelajari fenomena Arlindo (Arus Lintas Indonesia) yang mengalirkan massa air laut raksasa dari Samudra Pasifik ke Samudra Hindia.",
    "thingsToExplore_en": "Investigate the Indonesian Throughflow (ITF), the planetary conveyor transferring ocean heat between the Pacific and Indian oceans.",
    "whyUnique": "Mengeksplorasi bentang samudera khatulistiwa yang menjadi pusat keanekaragaman hayati terumbu karang dunia (Coral Triangle).",
    "whyUnique_en": "Explores the aquatic heart of the planetary Coral Triangle housing the highest marine biodiversity on Earth.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "agr_perikanan",
    "name": "Ilmu Perikanan / Teknologi Perikanan",
    "name_en": "Fisheries Science & Aquatic Resource Management",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari dinamika populasi ikan tangkap, rancang bangun kapal & alat tangkap ikan ramah lingkungan, manajemen pelabuhan perikanan samudera, preservasi rantai dingin (cold chain), dan penanganan hasil perikanan ekspor (tuna, cakalang).",
    "whatIsStudied_en": "Studies wild fish stock dynamics, sustainable selective fishing gear design, deepwater fishing port logistics, freezing cold-chain management, and seafood export quality preservation (tuna, skipjack).",
    "topInstitutions": [
      "IPB University (Bogor)",
      "Undip (Semarang)",
      "UGM (Yogyakarta)",
      "UB (Malang)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "systems",
      "scientific",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "social"
    ],
    "probingTags": [
      "sustainable_fisheries",
      "cold_chain_logistics",
      "seafood_export"
    ],
    "careerOpportunities": [
      "Manajer Operasi Cold Storage Ekspor Hasil Laut",
      "Quality Assurance Produk Perikanan Ekspor (HACCP)",
      "Fisheries Stock Assessment Officer (KKP)",
      "Port Operations Manager Pelabuhan Perikanan Samudera"
    ],
    "careerOpportunities_en": [
      "Seafood Export Cold-Storage Operations Manager",
      "Seafood Quality Assurance Specialist",
      "Marine Fish Stock Assessment Officer",
      "Oceanic Fishing Port Operations Superintendent"
    ],
    "keyCompetenciesDeveloped": [
      "Kalkulasi Potensi Lestari (Maximum Sustainable Yield / MSY)",
      "Pengujian kesegaran ikan menggunakan uji sensorik dan TVB-N",
      "Desain rantai pendingin ikan beku bersuhu minus 60 derajat"
    ],
    "keyCompetenciesDeveloped_en": [
      "Maximum Sustainable Yield (MSY) fisheries stock assessment",
      "Seafood freshness index and biochemical TVB-N assays",
      "Minus 60-degree ultra-low temperature tuna freezing logistics"
    ],
    "thingsToExplore": "Pelajari bagaimana armada nelayan tuna Indonesia menerapkan sertifikasi Marine Stewardship Council (MSC) untuk menjaga kelestarian laut.",
    "thingsToExplore_en": "Investigate how Indonesian pole-and-line tuna fisheries obtain global Marine Stewardship Council (MSC) sustainability eco-labels.",
    "whyUnique": "Mengelola potensi perikanan liar maritim Indonesia yang bernilai ratusan triliun rupiah agar lestari dinikmati antargenerasi.",
    "whyUnique_en": "Steward Indonesia colossal marine fishery resources ensuring sustainable harvests across generations.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_agrobisnis_perikanan",
    "name": "Agrobisnis Perikanan (Sosial Ekonomi Perikanan)",
    "name_en": "Fisheries Agribusiness & Socio-Economics",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari ekonomi bisnis rantai pasok industri kelautan dan perikanan: pelelangan ikan di Tempat Pelelangan Ikan (TPI), kelembagaan koperasi nelayan, strategi penetapan harga komoditas maritim, dan perdagangan ekspor seafood internasional.",
    "whatIsStudied_en": "Studies the commercial economics of marine trade: municipal fish auction logistics (TPI), coastal fisher cooperative governance, seafood export pricing models, and international trade compliance.",
    "topInstitutions": [
      "Undip (Semarang)",
      "IPB University (Bogor)",
      "UB (Malang)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "social",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "communication",
      "leadership"
    ],
    "probingTags": [
      "marine_commerce",
      "fisheries_cooperative",
      "seafood_trade"
    ],
    "careerOpportunities": [
      "Manajer Pemasaran & Ekspor Perusahaan Perikanan",
      "Analisis Kebijakan Nelayan Dinas Kelautan & Perikanan",
      "Konsultan Pembiayaan Usaha Maritim Perbankan",
      "Wirausahawan Produk Olahan Hasil Laut"
    ],
    "careerOpportunities_en": [
      "Fisheries Export Marketing Manager",
      "Marine Socio-Economic Policy Analyst",
      "Maritime Microfinance Specialist",
      "Seafood Value-Added Entrepreneur"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis struktur pasar lelang ikan pelabuhan",
      "Penyusunan studi kelayakan unit pengolahan ikan (UPI)",
      "Manajemen risiko harga pada kontrak jual-beli seafood ekspor"
    ],
    "keyCompetenciesDeveloped_en": [
      "Wholesale fish market auction pricing structure analysis",
      "Fish processing unit (UPI) financial feasibility planning",
      "Foreign exchange price risk hedging in seafood export contracts"
    ],
    "thingsToExplore": "Pahami peran Tempat Pelelangan Ikan (TPI) dalam menentukan harga yang adil bagi nelayan tradisional.",
    "thingsToExplore_en": "Examine how transparent electronic fish auction systems protect traditional coastal fishers from price exploitation.",
    "whyUnique": "Memperkuat kesejahteraan masyarakat pesisir melalui tata kelola niaga kelautan yang adil, efisien, dan modern.",
    "whyUnique_en": "Empowers coastal communities through equitable, modernized, and transparent maritime commodity commerce.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_bioteknologi",
    "name": "Bioteknologi",
    "name_en": "Biotechnology",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari rekayasa genetika (CRISPR/Cas9), kultur jaringan tanaman skala industri, bioinformatika sekuensing DNA/RNA, sintesis biomaterial, dan perancangan enzim mikroba untuk industri pangan, farmasi, dan energi terbarukan.",
    "whatIsStudied_en": "Studies genetic engineering (CRISPR/Cas9), industrial plant tissue culture, bioinformatics sequencing, recombinant DNA technology, and bio-catalytic enzyme engineering.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPB University (Bogor)",
      "ITB (Bandung)",
      "UB (Malang)",
      "Universitas Surabaya (Ubaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "structured"
    ],
    "probingTags": [
      "crispr_gene_editing",
      "bioinformatics_sequencing",
      "tissue_culture"
    ],
    "careerOpportunities": [
      "Biotech R&D Scientist (Perusahaan Benih / Farmasi / Biotek)",
      "Bioinformatics Data Analyst",
      "Tissue Culture Laboratory Manager",
      "Regulatory Specialist Produk Rekayasa Genetika"
    ],
    "careerOpportunities_en": [
      "Biotechnology R&D Scientist",
      "Bioinformatics Genomic Analyst",
      "Commercial Plant Tissue Culture Manager",
      "Biosafety Regulatory Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyuntingan gen presisi (gene-editing protocols)",
      "Analisis komputasi data sekuensing genom (BLAST/Python)",
      "Perbanyakan bibit klon unggul bebas virus secara in vitro"
    ],
    "keyCompetenciesDeveloped_en": [
      "CRISPR-Cas precision genetic editing protocols",
      "Next-Generation Sequencing (NGS) computational bioinformatics",
      "In vitro virus-free clonal micropropagation"
    ],
    "thingsToExplore": "Pelajari bagaimana teknologi kultur jaringan dapat menghasilkan ribuan bibit pisang atau kelapa sawit seragam dalam beberapa bulan.",
    "thingsToExplore_en": "Discover how sterile micropropagation bioreactors clone thousands of disease-free elite crop plantlets rapidly.",
    "whyUnique": "Garda terdepan revolusi biologi modern yang merekayasa kode kehidupan demi memecahkan krisis pangan, kesehatan, dan iklim.",
    "whyUnique_en": "The cutting-edge frontier of biological sciences rewriting genetic code to solve global food, health, and climate crises.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "agr_agriekoteknologi",
    "name": "Agriekoteknologi & Proteksi Tanaman",
    "name_en": "Agroecotechnology & Plant Protection",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Pertanian & Hayati",
    "subCluster_en": "Agriculture & Bio-Resources",
    "whatIsStudied": "Mempelajari pengendalian hama dan penyakit tanaman terpadu (PHT), pemanfaatan musuh alami (agens hayati), ekologi tanah dan mikoriza, mitigasi residu pestisida kimia, serta pengelolaan agroekosistem perkebunan yang ramah lingkungan.",
    "whatIsStudied_en": "Studies Integrated Pest Management (IPM), biological biocontrol agents, rhizosphere soil ecology, chemical pesticide residue elimination, and resilient agroecosystem engineering.",
    "topInstitutions": [
      "Unpad (Sumedang)",
      "UB (Malang)",
      "UGM (Yogyakarta)",
      "IPB (Bogor)",
      "USU (Medan)"
    ],
    "primaryCompetencies": [
      "scientific",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "curiosity"
    ],
    "probingTags": [
      "integrated_pest_mgmt",
      "biological_control",
      "agroecosystems"
    ],
    "careerOpportunities": [
      "Plant Protection Specialist Kebun Sawit / Hortikultura",
      "Ahli Karantina Tumbuhan (Karantina Pertanian RI)",
      "Formulator Pestisida Hayati (Biopestisida)",
      "Konsultan Pertanian Organik Bersertifikat"
    ],
    "careerOpportunities_en": [
      "Estate Plant Protection Specialist",
      "Plant Quarantine Inspection Officer",
      "Biopesticide Formulation Scientist",
      "Organic Agriculture Certification Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Identifikasi patogen jamur, bakteri, dan virus tanaman",
      "Perbanyakan massal agens pengendali hayati (Trichoderma, Beauveria)",
      "Desain sistem rotasi tanaman pencegah ledakan hama"
    ],
    "keyCompetenciesDeveloped_en": [
      "Morphological diagnosis of agricultural plant pathogens",
      "Mass rearing of fungal biological control agents",
      "Ecological crop rotation design preventing pest resurgences"
    ],
    "thingsToExplore": "Pelajari bagaimana burung hantu (Tyto alba) dimanfaatkan secara ekologis untuk mengendalikan hama tikus di perkebunan sawit.",
    "thingsToExplore_en": "Examine how barn owls are deployed as biological predators to control rodent populations without toxic chemical baits.",
    "whyUnique": "Menjaga tanaman tetap sehat berbuah lebat tanpa meracuni tanah, air, dan kesehatan manusia yang mengonsumsinya.",
    "whyUnique_en": "Protects crop health and harvests without poisoning soils, aquifers, or the human families consuming food.",
    "disciplineCluster": "Pertanian, Pangan, dan Ilmu Hayati",
    "disciplineCluster_en": "Agriculture, Food & Life Sciences"
  },
  {
    "id": "saintek_olahraga",
    "name": "Ilmu Keolahragaan & Sport Science",
    "name_en": "Sport Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Ilmu Keolahragaan & Kesehatan Terapan",
    "subCluster_en": "Sport Science & Human Movement",
    "whatIsStudied": "Mempelajari biomekanika gerak tubuh manusia, fisiologi latihan atletik, tes performa kardiovaskular (VO2 Max), manajemen pemulihan cedera fisik olahraga, psikologi olahraga kompetitif, dan periodisasi program latihan atlet.",
    "whatIsStudied_en": "Studies human movement biomechanics, exercise physiology, VO2 Max testing, athletic injury rehabilitation protocols, competitive sports psychology, and elite athletic periodization.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Unesa (Surabaya)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "social",
      "persistence"
    ],
    "probingTags": [
      "exercise_physiology",
      "athletic_biomechanics",
      "injury_recovery"
    ],
    "careerOpportunities": [
      "Sport Scientist Atlet Nasional / Klub Sepak Bola Liga 1",
      "Strength and Conditioning Coach",
      "Pakar Rehabilitasi Fisik Olahraga (Sport Therapist)",
      "Performance Analyst Olahraga Kompetitif"
    ],
    "careerOpportunities_en": [
      "Elite Sport Scientist",
      "Strength & Conditioning Coach",
      "Sports Rehabilitation Therapist",
      "Competitive Sports Performance Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis gerak kinetik menggunakan motion capture 3D",
      "Perancangan periodisasi program beban dan kardio atletik",
      "Pengukuran biomarker asam laktat dan pemulihan kelelahan"
    ],
    "keyCompetenciesDeveloped_en": [
      "3D motion-capture kinematic biomechanics analysis",
      "Athletic load and periodization program architecture",
      "Lactate threshold and fatigue biomarker recovery measurement"
    ],
    "thingsToExplore": "Pelajari bagaimana klub sepak bola dunia menggunakan GPS vest dan sport science untuk memantau lari dan kelelahan pemain.",
    "thingsToExplore_en": "Investigate how elite football clubs utilize GPS vests and wearable telemetry to prevent soft-tissue injuries.",
    "whyUnique": "Mendorong batas performa fisik manusia ke titik optimal tertinggi berbasis bukti sains dan fisiologi tubuh.",
    "whyUnique_en": "Pushes the boundaries of human physical athletic limits grounded in evidence-based physiological science.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "soshum_hi",
    "name": "Hubungan Internasional",
    "name_en": "International Relations",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari diplomasi multilateral, hukum dan perjanjian internasional, resolusi konflik geopolitik, ekonomi politik global, pertahanan keamanan kawasan, dan negosiasi lintas negara.",
    "whatIsStudied_en": "Studies multilateral diplomacy, international law and treaties, geopolitical conflict resolution, global political economy, regional security architecture, and transnational negotiations.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "analytical",
      "social"
    ],
    "secondaryCompetencies": [
      "leadership",
      "reflective"
    ],
    "probingTags": [
      "diplomatic_negotiation",
      "geopolitics_global",
      "multilateral_treaties"
    ],
    "careerOpportunities": [
      "Diplomat Kementerian Luar Negeri RI",
      "International Policy Analyst (ASEAN/PBB)",
      "Corporate Global Government Relations Lead",
      "Risk Intelligence Analyst"
    ],
    "careerOpportunities_en": [
      "Diplomat / Foreign Affairs Officer",
      "International Policy Analyst",
      "Corporate Global Affairs Director",
      "Geopolitical Risk Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik negosiasi diplomatik dan resolusi konflik",
      "Analisis dampak sanksi ekonomi dan geopolitik",
      "Penyusunan naskah kebijakan luar negeri (policy paper)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Diplomatic negotiation and bilateral mediation",
      "Geopolitical risk and trade sanctions analysis",
      "Foreign policy position paper formulation"
    ],
    "thingsToExplore": "Ikuti simulasi Model United Nations (MUN) untuk melatih kemampuan pidato diplomatik dan konsensus internasional.",
    "thingsToExplore_en": "Participate in a Model United Nations (MUN) assembly to practice multilateral diplomatic bargaining.",
    "whyUnique": "Menghubungkan kepentingan nasional Indonesia di panggung perundingan diplomasi dunia.",
    "whyUnique_en": "Channels sovereign national interests across the grand bargaining stages of global geopolitics.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_ilmu_politik",
    "name": "Ilmu Politik",
    "name_en": "Political Science",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari teori kekuasaan, sistem pemilu dan perilaku pemilih, dinamika partai politik, analisis opini publik, perbandingan sistem politik dunia, dan perumusan legislasi parlemen.",
    "whatIsStudied_en": "Studies power dynamics, electoral behavior, political parties, public opinion polling, comparative political regimes, and legislative policymaking processes.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "Undip (Semarang)",
      "Unpad (Bandung)"
    ],
    "primaryCompetencies": [
      "analytical",
      "social",
      "communication"
    ],
    "secondaryCompetencies": [
      "leadership",
      "systems"
    ],
    "probingTags": [
      "electoral_analytics",
      "public_opinion_polling",
      "legislative_advocacy"
    ],
    "careerOpportunities": [
      "Konsultan Riset Politik & Survei Opini Publik (Indikator, Charta Politika)",
      "Tenaga Ahli DPR/MPR RI",
      "Spesialis Advokasi Kebijakan Publik NGO",
      "Analis Intelijen Politik"
    ],
    "careerOpportunities_en": [
      "Political Polling & Strategy Consultant",
      "Parliamentary Legislative Aide",
      "Public Policy Advocacy Specialist",
      "Political Risk Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Metodologi survei elektoral dan sampling politik",
      "Analisis wacana kekuasaan dan koalisi parlemen",
      "Perancangan strategi kampanye komunikasi politik"
    ],
    "keyCompetenciesDeveloped_en": [
      "Electoral polling and statistical sampling design",
      "Parliamentary coalition discourse analysis",
      "Political campaign communication strategy"
    ],
    "thingsToExplore": "Analisis bagaimana debat kandidat kepala daerah dapat memengaruhi pergeseran suara pemilih mengambang (swing voters).",
    "thingsToExplore_en": "Analyze how candidate televised debates alter voting intentions among undecided electorates.",
    "whyUnique": "Membedah mekanisme kekuasaan dan memastikan demokrasi berjalan transparan demi kebaikan bersama.",
    "whyUnique_en": "Dissects the machinery of power to keep democratic governance accountable to the common good.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_ilmu_pemerintahan",
    "name": "Ilmu Pemerintahan",
    "name_en": "Government Studies",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari tata kelola birokrasi pemerintahan pusat dan daerah, otonomi daerah, pelayanan publik terpadu, reformasi birokrasi, digital governance (e-government), dan manajemen konflik pemerintahan.",
    "whatIsStudied_en": "Studies public administration bureaucracy, regional autonomy, public service delivery, civil service reform, digital governance (e-government), and intergovernmental conflict resolution.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "IPDN (Jatinangor)",
      "Unpad (Bandung)",
      "Universitas Brawijaya (Malang)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "systems",
      "social",
      "leadership"
    ],
    "secondaryCompetencies": [
      "structured",
      "communication"
    ],
    "probingTags": [
      "bureaucratic_reform",
      "e_government_service",
      "regional_autonomy"
    ],
    "careerOpportunities": [
      "Aparatur Sipil Negara (ASN) Perencana Pemerintahan",
      "Pakar Tata Kelola E-Government Dinas Kominfo / Kemendagri",
      "Konsultan Otonomi Daerah & Dana Desa",
      "Analis Kinerja Organisasi Publik"
    ],
    "careerOpportunities_en": [
      "Civil Service Administrative Officer",
      "E-Government Implementation Specialist",
      "Regional Autonomy Consultant",
      "Public Organization Performance Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Standar Pelayanan Minimal (SPM) pemerintahan",
      "Evaluasi Akuntabilitas Kinerja Instansi Pemerintah (AKIP)",
      "Penyusunan Peraturan Daerah (Perda) partisipatif"
    ],
    "keyCompetenciesDeveloped_en": [
      "Minimum Public Service Standards (SPM) formulation",
      "Government Institutional Performance Auditing (AKIP)",
      "Participatory municipal regulatory drafting"
    ],
    "thingsToExplore": "Pelajari bagaimana aplikasi pelayanan publik digital (seperti JAKI di Jakarta) mempermudah warga melaporkan masalah kota.",
    "thingsToExplore_en": "Examine how digital citizen reporting portals transform responsive municipal complaint handling.",
    "whyUnique": "Garda penggerak birokrasi yang melayani jutaan warga negara dengan integritas dan kecepatan tinggi.",
    "whyUnique_en": "The operational engine of democratic civil service delivering public goods with integrity and responsiveness.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_kriminologi",
    "name": "Kriminologi",
    "name_en": "Criminology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari sosiologi kejahatan, profil psikologis pelaku kejahatan, siber-kriminalitas (cybercrime), viktimologi (perlindungan korban), sistem peradilan pidana terpadu, dan pencegahan kejahatan.",
    "whatIsStudied_en": "Studies the etiology of crime, offender profiling, cybercrime, victimology, criminal justice systems, and evidence-based crime prevention strategies.",
    "topInstitutions": [
      "UI (Depok) (Pelopor dan pusat rujukan utama program studi Kriminologi di Indonesia)"
    ],
    "primaryCompetencies": [
      "analytical",
      "reflective",
      "social"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "structured"
    ],
    "probingTags": [
      "crime_profiling",
      "victimology_defense",
      "cybercrime_investigation"
    ],
    "careerOpportunities": [
      "Analis Kriminal Mabes Polri / Bareskrim",
      "Corporate Fraud & Security Investigator Perbankan",
      "Peneliti Lembaga Perlindungan Saksi dan Korban (LPSK)",
      "Cybercrime Intelligence Specialist"
    ],
    "careerOpportunities_en": [
      "Criminal Intelligence Analyst",
      "Corporate Financial Fraud Investigator",
      "Witness & Victim Protection Specialist",
      "Cybercrime Intelligence Investigator"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis pola spasial titik rawan kejahatan (crime mapping)",
      "Wawancara investigatif dan penyusunan profil kriminologis",
      "Desain program reintegrasi sosial mantan narapidana"
    ],
    "keyCompetenciesDeveloped_en": [
      "Geospatial crime mapping and predictive policing",
      "Investigative offender profiling methodologies",
      "Ex-offender social reintegration program design"
    ],
    "thingsToExplore": "Kaji bagaimana modus operandi penipuan digital (social engineering) dapat dicegah melalui literasi siber publik.",
    "thingsToExplore_en": "Investigate psychological manipulation methods in digital financial fraud and how public literacy shields victims.",
    "whyUnique": "Satu-satunya disiplin yang membedah akar terdalam mengapa seseorang berbuat kejahatan dan bagaimana melindungi korban secara adil.",
    "whyUnique_en": "Unveils the sociological roots of human criminality to construct a safer, more just civilization.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_sosiologi",
    "name": "Sosiologi",
    "name_en": "Sociology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari struktur sosial masyarakat, perubahan sosial di era modern, ketimpangan kelas, dinamika kelompok komunitas, sosiologi perkotaan & pedesaan, serta resolusi konflik horizontal antarwarga.",
    "whatIsStudied_en": "Studies societal social structures, modern social change, socioeconomic inequalities, community dynamics, urban/rural sociology, and horizontal social conflict resolution.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "analytical"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "communication"
    ],
    "probingTags": [
      "social_dynamics",
      "community_empowerment",
      "inequality_mitigation"
    ],
    "careerOpportunities": [
      "Social Impact Assessment Specialist (AMDAL Sosial)",
      "Community Development & CSR Lead di Perusahaan Multinasional",
      "Peneliti Sosial Humaniora (BRIN/NGO Internasional)",
      "Fasilitator Mediasi Konflik Komunitas"
    ],
    "careerOpportunities_en": [
      "Social Impact Assessment (SIA) Specialist",
      "Corporate CSR Community Development Manager",
      "Sociological Research Scientist",
      "Community Conflict Mediator"
    ],
    "keyCompetenciesDeveloped": [
      "Riset etnografi dan analisis partisipatif masyarakat",
      "Penyusunan Social Return on Investment (SROI) program CSR",
      "Pemetaan jaringan sosial (Social Network Analysis)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Ethnographic field research and participatory assessment",
      "Social Return on Investment (SROI) impact auditing",
      "Social Network Analysis (SNA) community mapping"
    ],
    "thingsToExplore": "Amati bagaimana media sosial mengubah cara berinteraksi dan identitas budaya generasi muda di lingkunganmu.",
    "thingsToExplore_en": "Observe how digital social networks reconfigure community belonging and cultural norms among youth.",
    "whyUnique": "Kaca mata paling jernih untuk memahami denyut nadi, ketimpangan, dan harapan masyarakat luas.",
    "whyUnique_en": "The clearest analytical lens revealing the pulse, inequalities, and collective aspirations of human society.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_administrasi_publik",
    "name": "Ilmu Administrasi Publik / Administrasi Negara",
    "name_en": "Public Administration",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari siklus pembuatan kebijakan publik: perumusan agenda, analisis alternatif solusi, implementasi program kementerian, penganggaran berbasis kinerja (APBN/APBD), dan evaluasi dampak kebijakan negara.",
    "whatIsStudied_en": "Studies the public policy cycle: agenda setting, policy option analysis, ministerial program execution, performance budgeting (fiscal allocation), and empirical policy impact evaluation.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Undip (Semarang)",
      "Unair (Surabaya)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "analytical"
    ],
    "secondaryCompetencies": [
      "social",
      "leadership"
    ],
    "probingTags": [
      "public_policy_analysis",
      "fiscal_budgeting",
      "regulatory_impact"
    ],
    "careerOpportunities": [
      "Policy Analyst Bappenas / Kementerian Negara",
      "Auditor Kinerja Sektor Publik (BPK / BPKP)",
      "Program Evaluation Lead di Bank Dunia / UNDP",
      "Konsultan Reformasi Kebijakan Publik"
    ],
    "careerOpportunities_en": [
      "National Policy Analyst",
      "Public Sector Performance Auditor",
      "International Development Policy Specialist",
      "Public Policy Reform Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Regulatory Impact Assessment (RIA) pada undang-undang",
      "Analisis biaya-manfaat (Cost-Benefit Analysis) program publik",
      "Penyusunan indikator kinerja utama (IKU) lembaga pemerintah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Regulatory Impact Assessment (RIA) modeling",
      "Cost-Benefit Analysis for public infrastructure projects",
      "Key Performance Indicator (KPI) architecture for public agencies"
    ],
    "thingsToExplore": "Pelajari bagaimana kebijakan subsidi transportasi umum (seperti Transjakarta) mampu mengurangi kemacetan dan emisi kota.",
    "thingsToExplore_en": "Analyze how public transit subsidy policies reduce urban road congestion and atmospheric emissions.",
    "whyUnique": "Merancang keputusan-keputusan strategis pemerintah yang secara langsung menentukan kesejahteraan ratusan juta rakyat.",
    "whyUnique_en": "Architects strategic public policies that directly govern the prosperity and rights of hundreds of millions.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_administrasi_bisnis",
    "name": "Ilmu Administrasi Bisnis / Tata Niaga",
    "name_en": "Business Administration",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari tata kelola korporasi menyeluruh: administrasi perkantoran modern, negosiasi perdagangan ekspor-impor, hukum perizinan usaha, operasional logistik bisnis, dan manajemen kemitraan komersial.",
    "whatIsStudied_en": "Studies comprehensive corporate administration: modern executive enterprise workflows, import-export commercial trade, corporate licensing law, logistics operations, and B2B commercial partnerships.",
    "topInstitutions": [
      "UI (Depok)",
      "Unpad (Bandung)",
      "Undip (Semarang)",
      "UB (Malang)",
      "Telkom University (Bandung)"
    ],
    "primaryCompetencies": [
      "structured",
      "communication",
      "systems"
    ],
    "secondaryCompetencies": [
      "leadership",
      "social"
    ],
    "probingTags": [
      "corporate_administration",
      "trade_logistics",
      "b2b_negotiations"
    ],
    "careerOpportunities": [
      "Corporate Secretary & Executive Affairs Lead",
      "Export-Import Operations Manager",
      "Business Development & Commercial Partnerships Lead",
      "Operations Compliance Officer"
    ],
    "careerOpportunities_en": [
      "Corporate Secretary",
      "Export-Import Logistics Manager",
      "Commercial Business Development Lead",
      "Corporate Compliance Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Standard Operating Procedures (SOP) korporasi",
      "Administrasi dokumen perdagangan ekspor (Letter of Credit, Bill of Lading)",
      "Pengelolaan tata kelola perusahaan yang baik (Good Corporate Governance)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Corporate SOP architecture and workflow design",
      "International trade document processing (L/C, B/L)",
      "Good Corporate Governance (GCG) compliance auditing"
    ],
    "thingsToExplore": "Pelajari prosedur kepabeanan dan ekspor produk lokal UMKM ke pasar mancanegara.",
    "thingsToExplore_en": "Investigate customs procedures and trade documentation needed to export artisanal goods overseas.",
    "whyUnique": "Memastikan roda administrasi korporasi berputar rapi, patuh hukum, dan efisien menghasilkan profit berkelanjutan.",
    "whyUnique_en": "Ensures corporate machinery operates flawlessly, compliantly, and profitably across global markets.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_administrasi_fiskal",
    "name": "Ilmu Administrasi Fiskal / Perpajakan",
    "name_en": "Fiscal & Taxation Administration",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari hukum pajak materiil & formal, perencanaan pajak korporasi (tax planning), perbendaharaan negara, transfer pricing internasional, kepabeanan cukai, dan analisis kebijakan penerimaan APBN.",
    "whatIsStudied_en": "Studies substantive tax law, corporate tax planning, treasury management, international transfer pricing, customs excise, and national budget fiscal revenue policy.",
    "topInstitutions": [
      "UI (Depok) (Satu-satunya program S1 Administrasi Fiskal prestisius di Indonesia)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "systems"
    ],
    "probingTags": [
      "tax_planning",
      "transfer_pricing",
      "fiscal_revenue"
    ],
    "careerOpportunities": [
      "Tax Consultant Kantor Konsultan Pajak (Big 4)",
      "Tax Manager Perusahaan Multinasional",
      "Pejabat Pemeriksa Pajak Direktorat Jenderal Pajak (DJP)",
      "Peneliti Kebijakan Fiskal Kementerian Keuangan"
    ],
    "careerOpportunities_en": [
      "Corporate Tax Consultant (Big 4)",
      "International Corporate Tax Manager",
      "DJP Tax Auditor",
      "Fiscal Policy Research Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan dokumentasi Transfer Pricing (Local file & Master file)",
      "Perhitungan rekonsiliasi fiskal dan SPT Tahunan Badan",
      "Pendampingan sengketa dan banding di Pengadilan Pajak"
    ],
    "keyCompetenciesDeveloped_en": [
      "Transfer Pricing documentation and benchmarking",
      "Corporate fiscal reconciliation and annual tax filings",
      "Tax Court dispute and appeal advocacy"
    ],
    "thingsToExplore": "Kaji bagaimana insentif tax holiday dapat menarik investasi pabrik baterai mobil listrik global ke Indonesia.",
    "thingsToExplore_en": "Examine how targeted tax holiday incentives attract multinational high-tech gigafactories to Indonesia.",
    "whyUnique": "Jantung penerimaan kas negara yang membiayai pembangunan rumah sakit, sekolah, dan infrastruktur seluruh Indonesia.",
    "whyUnique_en": "The fiscal lifeblood funding public hospitals, free schools, and national highways across Indonesia.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_administrasi_pemerintahan",
    "name": "Administrasi Pemerintahan",
    "name_en": "Public Sector Governance",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari hukum administrasi pemerintahan daerah, penyusunan LPPD (Laporan Penyelenggaraan Pemerintahan Daerah), pembinaan aparatur desa, dan pelayanan terpadu satu pintu (PTSP).",
    "whatIsStudied_en": "Studies local administrative jurisprudence, municipal operational reporting (LPPD), village apparatus mentorship, and one-stop public licensing delivery.",
    "topInstitutions": [
      "IPDN (Jatinangor)",
      "Universitas Brawijaya (Malang)",
      "Universitas Negeri Padang (UNP)"
    ],
    "primaryCompetencies": [
      "structured",
      "leadership",
      "social"
    ],
    "secondaryCompetencies": [
      "systems",
      "communication"
    ],
    "probingTags": [
      "municipal_licensing",
      "village_apparatus_governance",
      "public_integrity"
    ],
    "careerOpportunities": [
      "Pejabat Fungsional Administrator Pemerintahan Daerah",
      "Pamong Praja Aparatur Kecamatan / Kelurahan",
      "Kepala Seksi Pelayanan Terpadu Satu Pintu (PTSP)",
      "Auditor Inspektorat Daerah"
    ],
    "careerOpportunities_en": [
      "Local Government Administrative Officer",
      "District Civil Administrator",
      "Municipal One-Stop Licensing Supervisor",
      "Regional Inspectorate Compliance Auditor"
    ],
    "keyCompetenciesDeveloped": [
      "Pemeriksaan kepatuhan perizinan berusaha daerah",
      "Fasilitasi penyusunan Anggaran Pendapatan dan Belanja Desa (APBDes)",
      "Manajemen arsip dan keputusan tata usaha negara"
    ],
    "keyCompetenciesDeveloped_en": [
      "Municipal business permit regulatory verification",
      "Village statutory budget (APBDes) facilitation",
      "State administrative decree and archive governance"
    ],
    "thingsToExplore": "Pelajari peran kantor desa/kelurahan dalam menyalurkan bantuan sosial dan mencatat kependudukan secara presisi.",
    "thingsToExplore_en": "Observe the frontline municipal role of sub-district offices in administering citizen identity and social safety nets.",
    "whyUnique": "Memastikan pemerintahan hadir secara nyata, adil, dan tanggap di tengah-tengah kehidupan warga masyarakat.",
    "whyUnique_en": "Ensures tangible, fair, and responsive state presence at the grassroots community doorstep.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_antropologi",
    "name": "Antropologi Sosial & Budaya",
    "name_en": "Social & Cultural Anthropology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari keanekaragaman suku bangsa nusantara dan dunia: sistem kekerabatan, ritual adat, kearifan lokal konservasi alam, religi komparatif, antropologi medis, dan adaptasi manusia terhadap modernisasi.",
    "whatIsStudied_en": "Studies social and cultural diversity: kinship systems, indigenous rituals, traditional ecological knowledge, comparative religion, medical anthropology, and cultural adaptation to globalization.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unhas (Makassar)",
      "Unair (Surabaya)"
    ],
    "primaryCompetencies": [
      "reflective",
      "social",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "communication",
      "analytical"
    ],
    "probingTags": [
      "ethnographic_fieldwork",
      "indigenous_wisdom",
      "cultural_relativism"
    ],
    "careerOpportunities": [
      "Etnografer & Konsultan Antropologi Terapan",
      "Cultural Heritage Specialist UNESCO / Kemendikbud",
      "User Experience (UX) Researcher (Mengkaji perilaku pengguna)",
      "Konsultan Resolusi Konflik Adat Perusahaan"
    ],
    "careerOpportunities_en": [
      "Applied Anthropologist & Ethnographer",
      "Cultural Heritage UNESCO Specialist",
      "UX Qualitative Researcher",
      "Indigenous Community Relations Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Metode observasi partisipatif mendalam (thick description)",
      "Dokumentasi etnografi kearifan lokal masyarakat adat",
      "Penerjemahan perilaku budaya ke dalam wawasan produk digital (UX research)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Immersive participant-observation ethnography",
      "Indigenous ecological heritage documentation",
      "Translating cultural rituals into digital UX consumer insights"
    ],
    "thingsToExplore": "Pelajari bagaimana kearifan lokal suku Baduy atau Sasi di Maluku menjaga kelestarian hutan dan laut selama ratusan tahun.",
    "thingsToExplore_en": "Investigate how indigenous Sasi marine practices in Maluku have prevented overfishing for centuries.",
    "whyUnique": "Melihat dunia dari kacamata masyarakat lain dengan penuh empati, menghargai keberagaman budaya tanpa menghakimi.",
    "whyUnique_en": "Views the human journey through empathetic cultural lenses, honoring diverse traditions without ethnocentric prejudice.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_arkeologi",
    "name": "Arkeologi",
    "name_en": "Archaeology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari peradaban manusia masa lampau melalui artefak, candi, gua prasejarah, prasasti kuno, fosil manusia purba (Sangiran), paleoantropologi, dan manajemen pelestarian cagar budaya bawah air.",
    "whatIsStudied_en": "Studies ancient civilizations through material remains: stone age cave paintings, megalithic temples, ancient inscriptions, Sangiran hominid fossils, paleoanthropology, and underwater shipwreck cultural heritage.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Udayana (Bali)",
      "Unhas (Makassar)"
    ],
    "primaryCompetencies": [
      "curiosity",
      "reflective",
      "analytical"
    ],
    "secondaryCompetencies": [
      "spatial",
      "persistence"
    ],
    "probingTags": [
      "archaeological_excavation",
      "ancient_civilization",
      "heritage_preservation"
    ],
    "careerOpportunities": [
      "Arkeolog Ekskavasi Lapangan (BRIN / Balai Pelestarian Kebudayaan)",
      "Kurator Museum Sejarah & Benda Cagar Budaya",
      "Pakar Konservasi Candi & Situs Bersejarah",
      "Cultural Resource Management Consultant"
    ],
    "careerOpportunities_en": [
      "Field Excavation Archaeologist",
      "Museum Antiquities Curator",
      "Monument & Temple Conservation Scientist",
      "Cultural Resource Management Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Metodologi ekskavasi stratigrafi kotak grid arkeologi",
      "Analisis penanggalan radiokarbon (C-14) dan tipologi artefak",
      "Perekaman 3D fotogrametri struktur candi batu kuno"
    ],
    "keyCompetenciesDeveloped_en": [
      "Grid excavation stratigraphic recording",
      "Radiocarbon C-14 dating and artifact seriation",
      "Photogrammetric 3D digital recording of stone temple monuments"
    ],
    "thingsToExplore": "Pelajari lukisan gua tertua di dunia yang ditemukan di Leang Karampuang, Sulawesi Selatan, berumur 51.000 tahun lebih.",
    "thingsToExplore_en": "Explore the 51,000-year-old rock art in Leang Karampuang, South Sulawesi, recognized as the oldest narrative art on Earth.",
    "whyUnique": "Membangunkan kembali kejayaan peradaban masa lalu agar menjadi cermin dan kebanggaan identitas bangsa masa kini.",
    "whyUnique_en": "Unearths the sunken stones of ancient millennia to anchor contemporary national identity and wisdom.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_ilmu_sejarah",
    "name": "Ilmu Sejarah",
    "name_en": "History",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari historiografi kritis, kritik sumber primer arsip kolonial, sejarah revolusi kemerdekaan Indonesia, sejarah maritim kepulauan, sejarah ekonomi perdagangan rempah, dan rekaman sejarah lisan.",
    "whatIsStudied_en": "Studies critical historiography, archival primary source forensics, the Indonesian independence struggle, maritime spice route history, oral histories, and public commemorative history.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Undip (Semarang)",
      "Unair (Surabaya)",
      "UPI (Bandung)"
    ],
    "primaryCompetencies": [
      "reflective",
      "analytical",
      "communication"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "structured"
    ],
    "probingTags": [
      "archival_forensics",
      "historical_narrative",
      "historiography"
    ],
    "careerOpportunities": [
      "Sejarawan & Peneliti Arsip Nasional (ANRI / BRIN)",
      "Kurator Narasi Museum & Pameran Sejarah",
      "Penulis Buku & Biografi Tokoh Bangsa",
      "Konsultan Konten Dokumenter Sejarah Film"
    ],
    "careerOpportunities_en": [
      "Archival Historian (ANRI / BRIN)",
      "Historical Exhibition Curator",
      "Historical Biographer & Author",
      "Documentary Film Historical Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Kritik ekstern dan intern keaslian dokumen arsip kuno",
      "Metodologi wawancara sejarah lisan pelaku sejarah",
      "Penyusunan narasi kronologis berbasis kausalitas peristiwa"
    ],
    "keyCompetenciesDeveloped_en": [
      "Internal and external primary archival forensics",
      "Oral history interview methodology",
      "Causal historiographical narrative construction"
    ],
    "thingsToExplore": "Bandingkan arsip surat kabar berbahasa Belanda dan koran bumiputera saat meliput peristiwa Sumpah Pemuda 1928.",
    "thingsToExplore_en": "Compare colonial Dutch gazettes against indigenous vernacular newspapers covering the 1928 Youth Pledge.",
    "whyUnique": "Bangsa yang besar adalah bangsa yang tidak pernah melupakan sejarahnya (Jasmerah) sebagai kompas melangkah ke masa depan.",
    "whyUnique_en": "Illuminates the hard-won lessons of yesterday to guide civilizational decisions toward tomorrow.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_ilmu_komunikasi",
    "name": "Ilmu Komunikasi",
    "name_en": "Communication Science",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari komunikasi interpersonal, komunikasi massa, teori pengaruh media, strategi kampanye branding, komunikasi krisis perusahaan, etika jurnalistik digital, dan psikologi audiens media baru.",
    "whatIsStudied_en": "Studies interpersonal communication, mass media theory, branding campaigns, corporate crisis communications, digital journalism ethics, and digital audience psychology.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "social",
      "creative"
    ],
    "secondaryCompetencies": [
      "leadership",
      "reflective"
    ],
    "probingTags": [
      "strategic_messaging",
      "crisis_communication",
      "audience_engagement"
    ],
    "careerOpportunities": [
      "Corporate Communications Lead di Perusahaan Terbuka (Tbk)",
      "Media Planner & Brand Strategist",
      "Juru Bicara Lembaga Negara / Perusahaan",
      "Creative Content Strategist"
    ],
    "careerOpportunities_en": [
      "Corporate Communications Director",
      "Media Planner & Brand Strategist",
      "Official Press Spokesperson",
      "Creative Content Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan strategi komunikasi penanganan krisis korporasi",
      "Perancangan pesan kampanye terpadu lintas kanal (omnichannel)",
      "Analisis sentimen persepsi publik media sosial"
    ],
    "keyCompetenciesDeveloped_en": [
      "Corporate crisis communication rapid response protocol",
      "Omnichannel integrated marketing messaging design",
      "Social media public perception sentiment analysis"
    ],
    "thingsToExplore": "Analisis bagaimana sebuah brand mengatasi krisis reputasi di media sosial dalam 24 jam pertama.",
    "thingsToExplore_en": "Analyze how modern brands neutralize viral social media reputational crises within the crucial first 24 hours.",
    "whyUnique": "Menguasai kekuatan kata, visual, dan narasi yang menggerakkan opini publik, reputasi, dan keputusan jutaan orang.",
    "whyUnique_en": "Masters the persuasive power of narratives that shape public discourse, corporate reputation, and societal consensus.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_ilmu_perpustakaan",
    "name": "Ilmu Perpustakaan & Sains Informasi",
    "name_en": "Library & Information Science",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari temu balik informasi (information retrieval), klasifikasi desimal Dewey (DDC), arsitektur metadata digital, manajemen repositori institusi, literasi informasi kritis, dan kurasi data digital.",
    "whatIsStudied_en": "Studies information retrieval algorithms, cataloging & classification, digital metadata taxonomy, institutional repository architecture, media literacy, and scientific data curation.",
    "topInstitutions": [
      "UI (Depok)",
      "Unpad (Sumedang)",
      "Undip (Semarang)",
      "UIN Sunan Kalijaga (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "systems"
    ],
    "secondaryCompetencies": [
      "social",
      "curiosity"
    ],
    "probingTags": [
      "information_retrieval",
      "metadata_taxonomy",
      "digital_repository"
    ],
    "careerOpportunities": [
      "Information Architect & Knowledge Management Specialist",
      "Pustakawan Ahli Perguruan Tinggi & Lembaga Riset",
      "Digital Asset Manager Korporasi",
      "Data Catalog Specialist"
    ],
    "careerOpportunities_en": [
      "Information Architect",
      "University Research Librarian",
      "Corporate Digital Asset Manager",
      "Data Taxonomy Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan skema metadata Dublin Core untuk repositori digital",
      "Pengindeksan subjek dan klasifikasi taksonomi informasi",
      "Edukasi literasi penelusuran jurnal ilmiah bereputasi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Dublin Core digital repository metadata mapping",
      "Thesaurus indexing and taxonomy classification",
      "Advanced academic journal information retrieval literacy"
    ],
    "thingsToExplore": "Pahami bagaimana algoritma mesin pencari seperti Google mengindeks miliaran halaman web menggunakan prinsip sains informasi.",
    "thingsToExplore_en": "Explore how search engines and open digital repositories index billions of academic artifacts for lightning discovery.",
    "whyUnique": "Penjaga gerbang pengetahuan manusia yang mengorganisasi rimba belantara data agar dapat diakses siapa pun di dunia.",
    "whyUnique_en": "The guardians of collective human knowledge organizing oceanic digital data into structured, democratic access.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_kearsipan_digital",
    "name": "Kearsipan Digital & Manajemen Rekod",
    "name_en": "Records & Archives Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari siklus hidup arsip dinamis dan statis, preservasi dokumen digital jangka panjang (electronic records management), enkripsi bukti otentisitas arsip, kepatuhan audit hukum, dan digitalisasi warisan sejarah bangsa.",
    "whatIsStudied_en": "Studies active and historical records lifecycle, long-term electronic records preservation (ERMS), digital archive authenticity encryption, legal audit compliance, and heritage digitization.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Universitas Terbuka"
    ],
    "primaryCompetencies": [
      "structured",
      "systems",
      "persistence"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "reflective"
    ],
    "probingTags": [
      "records_lifecycle",
      "digital_preservation",
      "legal_authenticity"
    ],
    "careerOpportunities": [
      "Digital Archivist Arsip Nasional RI (ANRI)",
      "Records Manager Perbankan & BUMN",
      "Information Governance Specialist",
      "Kurator Preservasi Digital"
    ],
    "careerOpportunities_en": [
      "Digital Archivist",
      "Corporate Records Manager",
      "Information Governance Specialist",
      "Digital Preservation Curator"
    ],
    "keyCompetenciesDeveloped": [
      "Implementasi Sistem Informasi Kearsipan Dinamis Terintegrasi (SRIKANDI)",
      "Preservasi format arsip digital bebas kedaluwarsa (PDF/A, TIFF)",
      "Audit kepatuhan jadwal retensi arsip korporasi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Implementation of National Integrated Records Systems (SRIKANDI)",
      "Long-term digital preservation formats (PDF/A, TIFF standards)",
      "Corporate retention schedule compliance auditing"
    ],
    "thingsToExplore": "Pelajari bagaimana naskah asli Proklamasi Kemerdekaan RI dipreservasi secara saintifik agar tidak rusak dimakan usia.",
    "thingsToExplore_en": "Examine how the physical and digital original parchment of the Indonesian Proclamation of Independence is preserved.",
    "whyUnique": "Menjamin memori kolektif bangsa dan akuntabilitas hukum korporasi tersimpan abadi dan autentik tanpa bisa dimanipulasi.",
    "whyUnique_en": "Guarantees the authentic, unalterable preservation of national memories and institutional legal accountability.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_jurnalistik",
    "name": "Jurnalistik",
    "name_en": "Journalism & Media Studies",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari reportase investigasi mendalam, penulisan berita akurat berbasis data (data journalism), etika Kode Etik Jurnalistik (KEJ), wawancara narasumber kritis, jurnalisme multimedia video/podcast, dan verifikasi cek fakta hoaks.",
    "whatIsStudied_en": "Studies investigative field reporting, data journalism, media ethics codes, adversarial interviewing, multimedia video/podcast storytelling, and digital fact-checking methodologies.",
    "topInstitutions": [
      "Unpad (Bandung)",
      "UI (Depok)",
      "Universitas Multimedia Nusantara (UMN)",
      "UGM (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "analytical",
      "persistence"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "social"
    ],
    "probingTags": [
      "investigative_reporting",
      "data_journalism",
      "fact_checking"
    ],
    "careerOpportunities": [
      "Jurnalis Investigasi Media Nasional (Tempo, Kompas, Narasi)",
      "Data Journalist (Penyaji Visualisasi Berita Data)",
      "Editor & Redaktur Berita",
      "Fact-Checker Spesialis Verifikasi Hoaks"
    ],
    "careerOpportunities_en": [
      "Investigative Journalist",
      "Data Journalist",
      "News Editor",
      "Digital Fact-Checking Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik wawancara investigatif silang narasumber",
      "Analisis dataset publik untuk mengungkap skandal (Data Journalism)",
      "Penerapan verifikasi ketat cover-both-sides dan Kode Etik"
    ],
    "keyCompetenciesDeveloped_en": [
      "Adversarial cross-examination investigative interviewing",
      "Data scraping and analysis for investigative scoops",
      "Strict verification and cover-both-sides ethical reporting"
    ],
    "thingsToExplore": "Lakukan penelusuran cek fakta terhadap sebuah pesan berantai di WhatsApp menggunakan teknik reverse image search.",
    "thingsToExplore_en": "Conduct a digital forensic fact-check on a viral message using open-source reverse image search tools.",
    "whyUnique": "Pilar keempat demokrasi yang menyuarakan kebenaran, membela kepentingan publik, dan mengawasi jalannya kekuasaan.",
    "whyUnique_en": "The fourth estate of democracy speaking truth to power and uncovering facts vital to civic freedom.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_humas",
    "name": "Hubungan Masyarakat (Public Relations)",
    "name_en": "Public Relations",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari manajemen reputasi korporasi, relasi media massa (media relations), manajemen krisis komunikasi, penyusunan siaran pers berdampak, strategi tanggung jawab sosial (CSR), dan komunikasi pemangku kepentingan (stakeholder relations).",
    "whatIsStudied_en": "Studies corporate reputation management, media relations, crisis PR, high-impact press release drafting, corporate social responsibility strategy, and multi-stakeholder advocacy.",
    "topInstitutions": [
      "Unpad (Bandung)",
      "UI (Depok)",
      "LSPR (Jakarta)",
      "UGM (Yogyakarta)",
      "Telkom University (Bandung)"
    ],
    "primaryCompetencies": [
      "communication",
      "social",
      "leadership"
    ],
    "secondaryCompetencies": [
      "structured",
      "creative"
    ],
    "probingTags": [
      "reputation_management",
      "media_relations",
      "stakeholder_advocacy"
    ],
    "careerOpportunities": [
      "Public Relations / Corporate Communications Manager",
      "Media Relations Specialist",
      "PR Consultant Agency Internasional",
      "Strategic Community Relations Lead"
    ],
    "careerOpportunities_en": [
      "Public Relations Manager",
      "Media Relations Specialist",
      "Strategic PR Agency Consultant",
      "Community Relations Lead"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan press release dan holding statement saat krisis",
      "Penyelenggaraan konferensi pers dan media briefing resmi",
      "Audit persepsi reputasi korporasi (RepTrak framework)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Crisis holding statement and press release drafting",
      "Press conference facilitation and media briefing choreography",
      "RepTrak corporate reputation perception auditing"
    ],
    "thingsToExplore": "Tulis sebuah siaran pers (press release) peluncuran inisiatif lingkungan baru dari sebuah perusahaan.",
    "thingsToExplore_en": "Draft a compelling press release announcing a corporate sustainability zero-waste milestone.",
    "whyUnique": "Jembatan kepercayaan antara organisasi dengan publik, mengubah kesalahpahaman menjadi rasa saling percaya.",
    "whyUnique_en": "Builds lasting bridges of trust between institutions and the public, transforming skepticism into goodwill.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_tv_film",
    "name": "Televisi dan Film",
    "name_en": "Television & Film Studies",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari produksi program televisi siaran langsung, penyutradaraan film dokumenter & fiksi, sinematografi kamera, tata artistik, penyuntingan video nonlinear, manajemen produksi penyiaran, dan kritik sinema.",
    "whatIsStudied_en": "Studies live broadcast studio television, documentary and narrative directing, cinematic lighting, production design, non-linear video editing, and critical cinema studies.",
    "topInstitutions": [
      "Unpad (Sumedang)",
      "Institut Kesenian Jakarta (IKJ)",
      "ISI Yogyakarta",
      "Universitas Multimedia Nusantara (UMN)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "communication",
      "persistence"
    ],
    "probingTags": [
      "broadcast_production",
      "film_directing",
      "cinematography_lighting"
    ],
    "careerOpportunities": [
      "Produser Program Siaran Televisi",
      "Sutradara Film & Iklan Komersial",
      "Sinematografer (Director of Photography / DOP)",
      "Post-Production Video Editor Spesialis"
    ],
    "careerOpportunities_en": [
      "Television Broadcast Producer",
      "Film & Commercial Director",
      "Cinematographer (Director of Photography)",
      "Post-Production Video Editor"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan rundown dan blocking studio multikamera",
      "Penyutradaraan aktor dan perancangan storyboard visual film",
      "Koreksi warna sinematik (Color Grading di DaVinci Resolve)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Multi-camera live studio rundown and camera blocking",
      "Actor directing and visual storyboard composition",
      "Cinematic digital color grading in DaVinci Resolve"
    ],
    "thingsToExplore": "Buat film pendek 3 menit menggunakan ponsel pintarmu dengan memperhatikan kontinuitas gambar dan ritme editing.",
    "thingsToExplore_en": "Direct a 3-minute short film exploring natural lighting, framing rules, and pacing on your smartphone.",
    "whyUnique": "Menceritakan kisah kemanusiaan melalui kekuatan audiovisual yang memikat jutaan penonton di layar kaca dan bioskop.",
    "whyUnique_en": "Illuminates human stories through compelling audio-visual narratives captivating audiences worldwide.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "comm_manajemen_komunikasi",
    "name": "Manajemen Komunikasi",
    "name_en": "Communication Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Komunikasi & Media",
    "subCluster_en": "Communication & Media",
    "whatIsStudied": "Mempelajari tata kelola arus komunikasi dalam organisasi besar: audit komunikasi internal perusahaan, komunikasi perubahan (change management), perencanaan kampanye komunikasi terpadu, dan negosiasi bisnis korporasi.",
    "whatIsStudied_en": "Studies internal communication flows in complex enterprises: corporate communication audits, change management messaging, integrated campaign strategy, and organizational consensus building.",
    "topInstitutions": [
      "UI (Depok)",
      "Unpad (Sumedang)",
      "UGM (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "systems",
      "leadership"
    ],
    "secondaryCompetencies": [
      "structured",
      "social"
    ],
    "probingTags": [
      "internal_comms",
      "change_management",
      "integrated_campaigns"
    ],
    "careerOpportunities": [
      "Internal Communications Lead Perusahaan Multinasional",
      "Change Management Specialist Konsultan Manajemen",
      "Strategic Communication Director",
      "Corporate Culture & Employee Engagement Lead"
    ],
    "careerOpportunities_en": [
      "Internal Communications Director",
      "Change Management Consultant",
      "Strategic Communications Lead",
      "Employee Engagement Manager"
    ],
    "keyCompetenciesDeveloped": [
      "Pelaksanaan audit komunikasi dan kepuasan informasi karyawan",
      "Penyusunan rencana komunikasi merger dan restrukturisasi perusahaan",
      "Desain kanal komunikasi dua arah antara manajemen dan staf"
    ],
    "keyCompetenciesDeveloped_en": [
      "Internal communication flow auditing and bottleneck detection",
      "Corporate merger and acquisition communication blueprinting",
      "Executive-to-employee transparent townhall dialog design"
    ],
    "thingsToExplore": "Rancang strategi komunikasi untuk menjelaskan perubahan sistem kerja baru kepada ribuan karyawan sebuah kantor.",
    "thingsToExplore_en": "Design an internal messaging campaign guiding employees smoothly through a major company-wide digital transformation.",
    "whyUnique": "Memastikan seluruh anggota organisasi raksasa bergerak serentak dengan visi, pemahaman, dan semangat yang sama.",
    "whyUnique_en": "Harmonizes massive enterprise workforces to march united toward shared purpose and strategic clarity.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "hum_sastra",
    "name": "Sastra",
    "name_en": "Literature & Foreign Languages",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sastra & Humaniora",
    "subCluster_en": "Humanities & Cultural Studies",
    "whatIsStudied": "Mempelajari kesusastraan dunia, struktur linguistik dan tata bahasa asing (seperti Inggris, Jepang, Mandarin, Arab, Jerman, Prancis, Korea, dan bahasa dunia lainnya), kritik sastra dan pemaknaan teks, kajian lintas budaya komparatif, teori penerjemahan, serta penulisan naratif kreatif.",
    "whatIsStudied_en": "Studies world literature, foreign linguistics and grammar (such as English, Japanese, Mandarin, Arabic, German, French, Korean, and other world languages), literary criticism and textual hermeneutics, comparative cultural studies, translation theory, and creative narrative writing.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Undip (Semarang)",
      "UPI (Bandung)"
    ],
    "primaryCompetencies": [
      "communication",
      "reflective",
      "creative"
    ],
    "secondaryCompetencies": [
      "analytical",
      "curiosity",
      "social"
    ],
    "probingTags": [
      "literary_criticism",
      "foreign_language_linguistics",
      "cross_cultural_analysis",
      "narrative_translation",
      "world_literature",
      "textual_hermeneutics"
    ],
    "careerOpportunities": [
      "Penerjemah & Editor Naskah Kesusastraan Dunia",
      "Spesialis Komunikasi Lintas Budaya & Diplomasi Kebudayaan",
      "Penulis Konten Naratif, Skenario & Esais Budaya",
      "Kurator Pameran Budaya & Peneliti Humaniora Global"
    ],
    "careerOpportunities_en": [
      "World Literature Translator & Literary Editor",
      "Cross-Cultural Communications & Cultural Diplomacy Specialist",
      "Narrative Content Writer, Screenwriter & Cultural Essayist",
      "Cultural Exhibition Curator & Global Humanities Researcher"
    ],
    "keyCompetenciesDeveloped": [
      "Kritik sastra mendalam dan analisis pemaknaan teks multidimensi",
      "Kecakapan linguistik komparatif dan penerjemahan bahasa asing",
      "Analisis wacana kritis dan perbandingan dinamika kebudayaan dunia",
      "Penulisan kreatif naratif dan artikulasi gagasan estetika"
    ],
    "keyCompetenciesDeveloped_en": [
      "Deep literary criticism and multidimensional textual hermeneutics",
      "Comparative linguistics and foreign language translation proficiency",
      "Critical discourse analysis and comparative world cultural dynamics",
      "Creative narrative writing and aesthetic articulation of ideas"
    ],
    "thingsToExplore": "Baca satu karya sastra terjemahan dunia dan amati bagaimana pilihan kata, ungkapan metafora, serta konteks kebudayaan pengarangnya membentuk makna cerita.",
    "thingsToExplore_en": "Read a translated world literature piece and examine how the author's word choices, metaphorical idioms, and cultural context shape the narrative meaning.",
    "whyUnique": "Membuka wawasan peradaban global melalui apresiasi karya sastra, estetika bahasa asing, dan kemampuan menjembatani pemahaman antarbudaya di dunia.",
    "whyUnique_en": "Opens global civilizational perspectives through literary appreciation, foreign language aesthetics, and the ability to bridge cross-cultural understanding worldwide.",
    "disciplineCluster": "Bahasa, Sastra, dan Linguistik",
    "disciplineCluster_en": "Language, Literature & Linguistics"
  },
  {
    "id": "hum_sastra_indonesia",
    "name": "Sastra Indonesia (Sasindo)",
    "name_en": "Indonesian Literature (Sasindo)",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sastra & Humaniora",
    "subCluster_en": "Humanities & Cultural Studies",
    "whatIsStudied": "Mempelajari tata bahasa baku dan linguistik bahasa Indonesia, leksikografi penyusunan KBBI, sastra angkatan Balai Pustaka hingga kontemporer (karya Pramoedya Ananta Toer dkk.), kritik sastra poskolonial, filologi naskah nusantara, penulisan kreatif, serta pengajaran Bahasa Indonesia bagi Penutur Asing (BIPA).",
    "whatIsStudied_en": "Studies standardized Indonesian linguistics, lexicography (KBBI development), Indonesian literary canons from early eras to contemporary works, postcolonial literary critique, archipelago manuscript philology, creative writing, and BIPA (Indonesian for Foreign Speakers).",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "UNS (Surakarta)",
      "UPI (Bandung)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "communication",
      "reflective",
      "creative"
    ],
    "secondaryCompetencies": [
      "analytical",
      "social",
      "curiosity"
    ],
    "probingTags": [
      "indonesian_literature",
      "kbbi_lexicography",
      "bipa_teaching",
      "indonesian_literary_canon",
      "cerita_budaya_id",
      "penulisan_kreatif_sastra"
    ],
    "careerOpportunities": [
      "Pengajar Bahasa Indonesia untuk Penutur Asing (Instruktur BIPA Global)",
      "Editor Naskah Buku & Redaktur Penerbitan Kesusastraan Nasional",
      "Penyusun Kamus & Leksikografer di Badan Pengembangan Bahasa Kemendikbud",
      "Penulis Skenario Film, Novelis, & Sastrawan Kontemporer"
    ],
    "careerOpportunities_en": [
      "BIPA Indonesian Instructor for International Scholars",
      "National Literary Book Editor & Publishing Redactor",
      "National Language Agency Lexicographer & Dictionary Compiler",
      "Literary Novelist, Screenwriter & Contemporary Author"
    ],
    "keyCompetenciesDeveloped": [
      "Analisis struktur morfologis, sintaksis, dan semantik bahasa Indonesia",
      "Penyuntingan naskah profesional sesuai pedoman ejaan baku (PUEBI/EYD)",
      "Apresiasi kritis sastra nusantara dan interpretasi narasi budaya Indonesia",
      "Desain kurikulum pengajaran BIPA bagi penutur dan pembelajar asing"
    ],
    "keyCompetenciesDeveloped_en": [
      "Morphological, syntactic, and semantic Indonesian linguistic analysis",
      "Professional manuscript editing adhering to standard Indonesian styleguides",
      "Critical appreciation of Indonesian literary heritage and cultural narratives",
      "Instructional design for expatriate Indonesian language fluency (BIPA)"
    ],
    "thingsToExplore": "Pilih satu cerpen atau puisi karya sastrawan Indonesia, lalu bedah bagaimana pilihan kata dan latar ceritanya merefleksikan persoalan sosial di tanah air.",
    "thingsToExplore_en": "Select an Indonesian short story or poem and examine how its diction and setting reflect real-world social questions in Indonesia.",
    "whyUnique": "Merawat, mengembangkan, dan memuliakan bahasa persatuan serta kekayaan ekspresi sastra nusantara yang menyatukan ratusan suku bangsa di tanah air.",
    "whyUnique_en": "Stewards and enriches the unifying national language and Indonesian literary heritage binding over 700 distinct ethnic groups in cultural unity.",
    "disciplineCluster": "Bahasa, Sastra, dan Linguistik",
    "disciplineCluster_en": "Language, Literature & Linguistics"
  },
  {
    "id": "hum_sastra_daerah",
    "name": "Sastra Daerah (Jawa / Sunda / Bali)",
    "name_en": "Regional Literature & Culture (Javanese, Sundanese, Balinese)",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sastra & Humaniora",
    "subCluster_en": "Humanities & Cultural Studies",
    "whatIsStudied": "Mempelajari aksara tradisional (Hanacaraka/aksara Sunda), naskah kuno serat dan babad, tembang macapat/kawih, etika tata krama bahasa berjenjang (unggah-ungguh), dan pelestarian seni tradisi lisan daerah.",
    "whatIsStudied_en": "Studies indigenous writing scripts (Hanacaraka, Sundanese, Balinese), ancient palm-leaf manuscripts (Lontar/Babad), classical poetry (Macapat), complex honorific sociolinguistics, and oral traditions.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "UPI (Bandung)",
      "Universitas Udayana (Bali)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "reflective",
      "curiosity",
      "social"
    ],
    "secondaryCompetencies": [
      "creative",
      "communication"
    ],
    "probingTags": [
      "indigenous_scripts",
      "ancient_lontar_manuscripts",
      "macapat_poetry"
    ],
    "careerOpportunities": [
      "Filolog & Kurator Naskah Kuno Keraton / Museum Daerah",
      "Peneliti Bahasa Daerah & Revitalisasi Bahasa Ibu (Badan Bahasa)",
      "Budayawan & Konsultan Adat Upacara Tradisional",
      "Penyusun Kamus Bahasa Daerah"
    ],
    "careerOpportunities_en": [
      "Royal Palace Manuscript Philologist",
      "Indigenous Language Revitalization Specialist",
      "Cultural Traditions & Rites Consultant",
      "Regional Language Lexicographer"
    ],
    "keyCompetenciesDeveloped": [
      "Transliterasi aksara kuno (Hanacaraka/Lontar) ke huruf latin",
      "Analisis filosofi nilai moral dalam naskah babad dan serat",
      "Revitalisasi bahasa ibu daerah yang terancam punah pada generasi muda"
    ],
    "keyCompetenciesDeveloped_en": [
      "Ancient script transliteration to standardized Latin alphabet",
      "Philosophical hermeneutics of ethical classical texts",
      "Indigenous mother-tongue preservation and revitalization modeling"
    ],
    "thingsToExplore": "Belajar menulis namamu sendiri menggunakan aksara daerah (Hanacaraka, Sunda, atau Bali).",
    "thingsToExplore_en": "Practice transcribing historical regional texts using authentic indigenous scripts.",
    "whyUnique": "Akar identitas adiluhung peradaban nusantara yang menyimpan filosofi kearifan hidup para leluhur.",
    "whyUnique_en": "The primordial roots of archipelagic culture preserving ancestral ecological ethics and philosophical wisdom.",
    "disciplineCluster": "Bahasa, Sastra, dan Linguistik",
    "disciplineCluster_en": "Language, Literature & Linguistics"
  },
  {
    "id": "hum_sejarah_islam",
    "name": "Sejarah dan Kebudayaan Islam",
    "name_en": "Islamic History & Civilization",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sastra & Humaniora",
    "subCluster_en": "Humanities & Cultural Studies",
    "whatIsStudied": "Mempelajari sejarah masuknya Islam ke nusantara secara damai (akulturasi Walisongo), kesultanan-kesultanan maritim Islam nusantara, peradaban Islam klasik (Dinasti Abbasiyah & Andalusia), dan seni arsitektur masjid kuno nusantara.",
    "whatIsStudied_en": "Studies the peaceful arrival and inculturation of Islam in Southeast Asia (Walisongo), maritime sultanates, classical Islamic golden age civilizations (Abbasid, Andalusia), and historical mosque architecture.",
    "topInstitutions": [
      "UIN Sunan Kalijaga (Yogyakarta)",
      "UIN Syarif Hidayatullah (Jakarta)",
      "UIN Sunan Ampel (Surabaya)"
    ],
    "primaryCompetencies": [
      "reflective",
      "analytical",
      "social"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "communication"
    ],
    "probingTags": [
      "walisongo_acculturation",
      "maritime_sultanates",
      "islamic_civilization"
    ],
    "careerOpportunities": [
      "Peneliti Sejarah Peradaban Islam Nusantara",
      "Kurator Museum Sejarah Islam & Manuskrip Kuno",
      "Analis Kebijakan Hubungan Antaragama Kementerian Agama",
      "Pemandu Wisata Sejarah & Ziarah Budaya"
    ],
    "careerOpportunities_en": [
      "Islamic Civilizational Historian",
      "Islamic Heritage Museum Curator",
      "Inter-faith Cultural Policy Analyst",
      "Historical & Pilgrimage Cultural Tourism Lead"
    ],
    "keyCompetenciesDeveloped": [
      "Penelusuran sumber sejarah jalur perdagangan Islam nusantara",
      "Analisis akulturasi budaya Islam dengan tradisi lokal nusantara",
      "Penyusunan ensiklopedia biografi ulama dan sultan bersejarah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Maritime trade route historical source forensics",
      "Cultural syncretism analysis between Islamic and indigenous arts",
      "Biographical historiography of historic scholars and sultans"
    ],
    "thingsToExplore": "Kunjungi Masjid Agung Demak atau Menara Kudus dan amati perpaduan arsitektur Hindu-Jawa dengan nilai-nilai Islam.",
    "thingsToExplore_en": "Visit historical mosques in Kudus or Demak to observe the harmonious blend of Hindu-Javanese and Islamic architecture.",
    "whyUnique": "Memperlihatkan wajah Islam nusantara yang ramah, menghargai tradisi, dan membangun peradaban dengan kebijaksanaan damai.",
    "whyUnique_en": "Celebrates the inclusive, peaceful, and culturally adaptive character of Islamic civilizational history in Indonesia.",
    "disciplineCluster": "Bahasa, Sastra, dan Linguistik",
    "disciplineCluster_en": "Language, Literature & Linguistics"
  },
  {
    "id": "hum_filsafat",
    "name": "Ilmu Filsafat",
    "name_en": "Philosophy",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sastra & Humaniora",
    "subCluster_en": "Humanities & Cultural Studies",
    "whatIsStudied": "Mempelajari logika formal murni, epistemologi (hakikat pengetahuan), ontologi, etika moral terapan, filsafat ilmu, filsafat politik, eksistensialisme, dan dekonstruksi pemikiran kritis terhadap fenomena kontemporer (etika AI).",
    "whatIsStudied_en": "Studies formal logic, epistemology, ontology, applied normative ethics, philosophy of science, political philosophy, existentialism, and critical philosophical deconstruction (AI ethics).",
    "topInstitutions": [
      "UGM (Yogyakarta) (Fakultas Filsafat mandiri tertua di Indonesia)",
      "UI (Depok)",
      "STF Driyarkara (Jakarta)"
    ],
    "primaryCompetencies": [
      "reflective",
      "analytical",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "structured",
      "communication"
    ],
    "probingTags": [
      "first_principles_ethics",
      "critical_epistemology",
      "ai_ethics"
    ],
    "careerOpportunities": [
      "Konsultan Etika AI & Tata Kelola Korporasi (AI Ethics Officer)",
      "Strategic Thinking & Policy Advisor Lembaga Riset / Think Tank",
      "Penulis Opini Kritis Media & Budayawan",
      "Akademisi Filsafat & Etika Terapan"
    ],
    "careerOpportunities_en": [
      "AI Ethics & Governance Officer",
      "Strategic Think-Tank Policy Advisor",
      "Cultural Columnist & Philosopher",
      "Applied Ethics Academician"
    ],
    "keyCompetenciesDeveloped": [
      "Pembongkaran sesat pikir (logical fallacies) dalam perdebatan publik",
      "Penyusunan kerangka etika moral bagi teknologi baru (etika biogenetik & AI)",
      "Refleksi mendalam atas makna keberadaan dan keadilan sosial"
    ],
    "keyCompetenciesDeveloped_en": [
      "Fallacy deconstruction in public political discourse",
      "Ethical framework formulation for AI and emergent biotechnologies",
      "Rigorous systematic inquiry into social justice and epistemology"
    ],
    "thingsToExplore": "Pikirkan pertanyaan ini: Apakah sebuah mobil otonom tanpa sopir yang harus memilih menabrak satu orang atau lima orang memiliki pertimbangan moral?",
    "thingsToExplore_en": "Evaluate the classic moral dilemma: how should autonomous driving algorithms weigh ethical decisions in unavoidable collisions?",
    "whyUnique": "Ibu dari segala ilmu pengetahuan yang melatih pikiran manusia untuk berpikir paling jernih, kritis, dan berakar pada kebenaran.",
    "whyUnique_en": "The foundational mother of all human sciences training the mind in fearless critical reasoning and moral clarity.",
    "disciplineCluster": "Bahasa, Sastra, dan Linguistik",
    "disciplineCluster_en": "Language, Literature & Linguistics"
  },
  {
    "id": "econ_ilmu_ekonomi",
    "name": "Ilmu Ekonomi & Studi Pembangunan",
    "name_en": "Economics",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari teori ekonomi mikro & makro lanjutan, ekonometrika pemodelan data runtun waktu, kebijakan moneter Bank Indonesia, perdagangan internasional, inflasi, suku bunga, dan distribusi pendapatan.",
    "whatIsStudied_en": "Studies advanced micro/macroeconomics, time-series econometrics, central banking monetary policy, international trade theory, inflation forecasting, interest rate dynamics, and income inequality.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "analytical",
      "quantitative",
      "systems"
    ],
    "secondaryCompetencies": [
      "structured",
      "problem_solving"
    ],
    "probingTags": [
      "macroeconomic_modeling",
      "econometrics",
      "monetary_policy"
    ],
    "careerOpportunities": [
      "Macroeconomist Bank Indonesia / OJK / Kementerian Keuangan",
      "Economist Lembaga Keuangan Dunia (World Bank, IMF, ADB)",
      "Chief Economist Bank Komersial / Sekuritas",
      "Konsultan Riset Ekonomi Makro"
    ],
    "careerOpportunities_en": [
      "Central Bank Macroeconomist",
      "International Development Economist",
      "Commercial Bank Chief Economist",
      "Macroeconomic Policy Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Pemodelan ekonometrika forecasting inflasi dan PDB (Stata / EViews / R)",
      "Analisis dampak kebijakan moneter terhadap stabilitas nilai tukar Rupiah",
      "Simulasi Computable General Equilibrium (CGE) dampak perdagangan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Econometric inflation and GDP forecasting (R / Stata)",
      "Monetary policy transmission modeling on currency stability",
      "Computable General Equilibrium (CGE) international trade modeling"
    ],
    "thingsToExplore": "Analisis mengapa Bank Indonesia menaikkan atau menurunkan suku bunga acuan (BI Rate) saat menghadapi lonjakan inflasi.",
    "thingsToExplore_en": "Investigate the macroeconomic mechanics behind central bank interest rate adjustments responding to global inflation.",
    "whyUnique": "Mengendalikan kompas arah perekonomian bangsa demi menjaga daya beli rakyat dan stabilitas finansial negara.",
    "whyUnique_en": "Steers the macroeconomic compass of the nation ensuring stable purchasing power and inclusive economic prosperity.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_ekonomi_pembangunan",
    "name": "Ekonomi Pembangunan",
    "name_en": "Development Economics",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari strategi pengentasan kemiskinan, pembiayaan pembangunan daerah, ekonomi lingkungan & transisi energi hijau, evaluasi program bantuan sosial bersyarat (PKH), dan perangkap pendapatan menengah (middle-income trap).",
    "whatIsStudied_en": "Studies poverty alleviation policy, municipal regional financing, green energy transition economics, randomized control trial evaluations of social safety nets, and escaping the middle-income trap.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Undip (Semarang)",
      "Universitas Brawijaya (Malang)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "analytical",
      "social",
      "systems"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "leadership"
    ],
    "probingTags": [
      "poverty_alleviation",
      "middle_income_trap",
      "green_development"
    ],
    "careerOpportunities": [
      "Development Economist Bappenas / Bappeda",
      "Monitoring & Evaluation Lead Program Penanggulangan Kemiskinan",
      "Sustainability Economist Lembaga PBB (UNDP, ILO)",
      "Peneliti Ekonomi Pembangunan Daerah"
    ],
    "careerOpportunities_en": [
      "National Planning Development Economist",
      "Poverty Program Monitoring & Evaluation Lead",
      "UNDP Sustainable Development Economist",
      "Regional Economic Development Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Evaluasi dampak program sosial dengan teknik Difference-in-Differences (DiD)",
      "Analisis Indeks Pembangunan Manusia (IPM) dan rasio Gini daerah",
      "Perancangan skema pembiayaan hijau (Green Bonds) untuk infrastruktur"
    ],
    "keyCompetenciesDeveloped_en": [
      "Difference-in-Differences (DiD) social program impact evaluation",
      "Human Development Index (HDI) and Gini disparity modeling",
      "Municipal Green Bond financing framework structuring"
    ],
    "thingsToExplore": "Pelajari program bantuan sosial bersyarat seperti Program Keluarga Harapan (PKH) dalam memutus rantai kemiskinan antargenerasi.",
    "thingsToExplore_en": "Examine how conditional cash transfer programs break the cycle of generational poverty in rural Indonesia.",
    "whyUnique": "Memastikan pertumbuhan ekonomi bukan hanya dinikmati segelintir konglomerat, melainkan merata hingga pelosok desa.",
    "whyUnique_en": "Ensures that national economic growth translates into dignified prosperity for the most vulnerable citizens.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_manajemen",
    "name": "Manajemen",
    "name_en": "Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari manajemen strategi korporasi, manajemen sumber daya manusia (SDM / HR), riset pemasaran konsumen, manajemen keuangan perusahaan, dan kepemimpinan organisasi adaptif di era disrupsi.",
    "whatIsStudied_en": "Studies corporate strategic management, strategic human resource management, consumer market research, corporate finance capital structure, and agile leadership in disruption.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Prasetiya Mulya (Tangerang)"
    ],
    "primaryCompetencies": [
      "leadership",
      "social",
      "systems"
    ],
    "secondaryCompetencies": [
      "communication",
      "structured"
    ],
    "probingTags": [
      "strategic_management",
      "talent_leadership",
      "market_expansion"
    ],
    "careerOpportunities": [
      "Management Consultant (McKinsey, BCG, Bain, Big 4)",
      "Human Capital & HR Director Korporasi",
      "Brand & Marketing Manager",
      "Operations Director / General Manager"
    ],
    "careerOpportunities_en": [
      "Strategic Management Consultant",
      "Corporate Human Capital Director",
      "Brand & Marketing Director",
      "Chief Operating Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan rencana strategis korporasi (SWOT & Balanced Scorecard)",
      "Perancangan sistem penilaian kinerja karyawan berbasis KPI & OKR",
      "Analisis perilaku konsumen dan segmentasi pasar sasaran"
    ],
    "keyCompetenciesDeveloped_en": [
      "Corporate strategy formulation (Balanced Scorecard & OKRs)",
      "Strategic workforce performance appraisal architecture",
      "Consumer behavioral segmentation and market sizing"
    ],
    "thingsToExplore": "Pelajari bagaimana perusahaan besar melakukan transformasi digital agar tidak kalah bersaing dengan startup baru.",
    "thingsToExplore_en": "Examine how legacy enterprises orchestrate organizational agile transformations to stay ahead of disruptors.",
    "whyUnique": "Seni dan ilmu kepemimpinan tertinggi dalam menggerakkan manusia dan sumber daya untuk mencapai tujuan luar biasa.",
    "whyUnique_en": "The pinnacle art and science of mobilizing talent and capital to achieve extraordinary organizational missions.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_manajemen_bisnis",
    "name": "Manajemen Bisnis",
    "name_en": "Business Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari akselerasi pertumbuhan unit bisnis: perancangan model bisnis (Business Model Canvas), manajemen operasional rantai nilai, kemitraan strategis, ekspansi pasar baru, dan pengelolaan profitabilitas bisnis.",
    "whatIsStudied_en": "Studies scaling business enterprises: Business Model Canvas design, value-chain operational management, strategic equity partnerships, market penetration, and sustainable profitability optimization.",
    "topInstitutions": [
      "ITS (Surabaya) (Manajemen Bisnis ITS)",
      "Binus University (Jakarta)",
      "Telkom University (Bandung)",
      "UB (Malang)"
    ],
    "primaryCompetencies": [
      "leadership",
      "problem_solving",
      "systems"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "communication"
    ],
    "probingTags": [
      "business_scaling",
      "value_chain_optimization",
      "commercial_strategy"
    ],
    "careerOpportunities": [
      "Business Development Director",
      "Chief Executive Officer (CEO) Unit Usaha",
      "Commercial Strategy Lead",
      "Operations Excellence Manager"
    ],
    "careerOpportunities_en": [
      "Business Development Director",
      "Chief Executive Officer",
      "Commercial Strategy Lead",
      "Operations Excellence Lead"
    ],
    "keyCompetenciesDeveloped": [
      "Validasi model bisnis dan perancangan unit economics yang sehat",
      "Pengendalian rasio keuangan bisnis (Gross Margin, EBITDA, ROI)",
      "Optimasi efisiensi operasional lintas departemen bisnis"
    ],
    "keyCompetenciesDeveloped_en": [
      "Unit economics validation and business model iteration",
      "Financial ratio optimization (Gross Margin, EBITDA, ROI)",
      "Cross-functional operational efficiency engineering"
    ],
    "thingsToExplore": "Buat Business Model Canvas (BMC) untuk sebuah ide usaha inovatif yang menyelesaikan masalah sampah di kotamu.",
    "thingsToExplore_en": "Draft a Lean Canvas validating customer segments, value propositions, and cost structures for an eco-startup.",
    "whyUnique": "Menciptakan dan mengelola mesin bisnis tangguh yang mampu bertahan dan bertumbuh di tengah ketidakpastian pasar.",
    "whyUnique_en": "Engineers resilient, profitable business engines capable of thriving through volatile market headwinds.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_akuntansi",
    "name": "Akuntansi",
    "name_en": "Accounting",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari pelaporan keuangan berstandar IFRS/PSAK, audit independen (auditing), akuntansi forensik pembongkaran fraud, akuntansi biaya dan manajemen, perpajakan korporasi, dan sistem informasi akuntansi berbasis ERP.",
    "whatIsStudied_en": "Studies IFRS/PSAK financial reporting, statutory independent auditing, forensic fraud accounting, managerial cost accounting, corporate taxation, and cloud ERP financial systems.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "systems"
    ],
    "probingTags": [
      "financial_audit",
      "forensic_accounting",
      "ifrs_compliance"
    ],
    "careerOpportunities": [
      "Auditor Eksternal Kantor Akuntan Publik (Big 4: PwC, EY, Deloitte, KPMG)",
      "Akuntan Forensik Pemberantas Korupsi (KPK / BPKP)",
      "Financial Controller Korporasi",
      "Chief Financial Officer (CFO)"
    ],
    "careerOpportunities_en": [
      "Big 4 External Financial Auditor",
      "Forensic Fraud Investigator",
      "Corporate Financial Controller",
      "Chief Financial Officer (CFO)"
    ],
    "keyCompetenciesDeveloped": [
      "Audit independen kewajaran laporan keuangan opini wajar tanpa pengecualian (WTP)",
      "Investigasi aliran dana mencurigakan (forensic audit trail)",
      "Rekonsiliasi konsolidasi laporan keuangan induk-anak perusahaan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Statutory financial statement audit testing and opinion drafting",
      "Forensic audit transaction trail tracking for fraud detection",
      "Consolidated multi-entity financial statement reconciliation"
    ],
    "thingsToExplore": "Analisis laporan keuangan tahunan sebuah perusahaan terbuka di Bursa Efek Indonesia (BEI) dan periksa profitabilitasnya.",
    "thingsToExplore_en": "Inspect an audited annual report of a publicly traded firm on the Indonesia Stock Exchange (IDX) to evaluate solvency.",
    "whyUnique": "Bahasa universal bisnis dunia yang menjamin transparansi, integritas, dan kejujuran dalam setiap angka keuangan.",
    "whyUnique_en": "The universal language of world commerce safeguarding absolute financial truth, integrity, and corporate trust.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_ekonomi_islam",
    "name": "Ilmu Ekonomi Islam & Bisnis Islam",
    "name_en": "Islamic Economics & Finance",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari prinsip fikih muamalah ekonomi syariah: pelarangan riba, gharar, dan maysir, perbankan syariah (akad mudharabah, musyarakah, murabahah), pasar modal syariah & sukuk negara, tata kelola wakaf produktif & zakat terpadu.",
    "whatIsStudied_en": "Studies Islamic commercial jurisprudence (Fiqh Muamalah): prohibition of usury and speculative ambiguity, Islamic banking contracts (Murabaha, Mudaraba), sovereign Sukuk bonds, and productive Waqf governance.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unair (Surabaya)",
      "UIN Syarif Hidayatullah (Jakarta)",
      "IPB (Bogor)"
    ],
    "primaryCompetencies": [
      "structured",
      "social",
      "reflective"
    ],
    "secondaryCompetencies": [
      "analytical",
      "quantitative"
    ],
    "probingTags": [
      "islamic_banking",
      "sukuk_green_bonds",
      "productive_waqf"
    ],
    "careerOpportunities": [
      "Sharia Banking Specialist (Bank Syariah Indonesia / BSI)",
      "Sharia Capital Market & Sukuk Specialist (OJK/BEI)",
      "Manajer Wakaf Produktif & Filantropi Islam",
      "Sharia Compliance Officer Dewan Syariah Nasional (DSN-MUI)"
    ],
    "careerOpportunities_en": [
      "Islamic Banking Product Manager",
      "Sharia Capital Markets & Sukuk Specialist",
      "Productive Waqf Fund Manager",
      "Sharia Governance Compliance Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Strukturisasi kontrak akad perbankan dan sukuk syariah",
      "Audit kepatuhan syariah pada produk keuangan modern",
      "Manajemen portofolio investasi pasar modal syariah (ISSI)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Structuring Sharia banking contracts and green Sukuk tranches",
      "Sharia compliance audit protocols for fintech platforms",
      "Sharia equity portfolio management and asset screening"
    ],
    "thingsToExplore": "Pelajari bagaimana pemerintah Indonesia menerbitkan Green Sukuk global untuk mendanai proyek kereta api dan energi surya.",
    "thingsToExplore_en": "Investigate how Indonesian sovereign Green Sukuk issuances fund national renewable railway and solar projects.",
    "whyUnique": "Membangun sistem perekonomian yang adil, berbasis aset riil, dan mengedepankan etika kemanusiaan serta keadilan sosial.",
    "whyUnique_en": "Builds an equitable, asset-backed economic system fusing high financial rigor with spiritual ethics.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_bisnis_digital",
    "name": "Bisnis Digital",
    "name_en": "Digital Business",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari strategi platform digital (network effects), pemasaran kinerja (performance marketing), monetisasi model SaaS/e-commerce, analitika data pelanggan (customer analytics), UI/UX product growth, dan regulasi ekonomi digital.",
    "whatIsStudied_en": "Studies digital platform ecosystem economics (network effects), performance growth marketing, SaaS/e-commerce monetization, customer lifetime value analytics, product growth loops, and digital data privacy regulations.",
    "topInstitutions": [
      "Unpad (Bandung)",
      "UI (Depok)",
      "Binus University (Jakarta)",
      "Telkom University (Bandung)",
      "Universitas Brawijaya (Malang)"
    ],
    "primaryCompetencies": [
      "systems",
      "analytical",
      "creative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "leadership"
    ],
    "probingTags": [
      "growth_hacking",
      "ecommerce_platform",
      "customer_lifetime_value"
    ],
    "careerOpportunities": [
      "Digital Growth Specialist (Tech Startup / E-Commerce)",
      "E-Commerce Category Lead",
      "Digital Marketing Strategist",
      "Data-Driven Product Growth Lead"
    ],
    "careerOpportunities_en": [
      "Digital Growth Specialist",
      "E-Commerce Category Lead",
      "Digital Marketing Director",
      "Product Growth Manager"
    ],
    "keyCompetenciesDeveloped": [
      "Optimasi Customer Acquisition Cost (CAC) dan Lifetime Value (LTV)",
      "Perancangan funnel konversi e-commerce berbasis A/B testing",
      "Analisis cohort retensi pengguna menggunakan SQL dan dashboard BI"
    ],
    "keyCompetenciesDeveloped_en": [
      "Customer Acquisition Cost (CAC) and Lifetime Value (LTV) optimization",
      "E-commerce A/B testing conversion funnel optimization",
      "SQL cohort retention analytics and BI executive dashboarding"
    ],
    "thingsToExplore": "Analisis mengapa fitur gratis ongkir atau diskon kilat (flash sale) sangat ampuh mengubah pengunjung menjadi pembeli di aplikasi belanja online.",
    "thingsToExplore_en": "Analyze how gamified incentives and flash sales drive customer conversion velocity across mobile marketplaces.",
    "whyUnique": "Mendominasi panggung ekonomi masa depan yang bertransaksi dengan kecepatan cahaya di layar ponsel pengguna.",
    "whyUnique_en": "Masters the high-velocity digital economy transacting at the speed of light across billions of screens.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_bisnis_internasional",
    "name": "Bisnis Internasional",
    "name_en": "International Business",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari strategi ekspansi korporasi multinasional (MNC), negosiasi lintas budaya, manajemen risiko nilai tukar valuta asing, kepatuhan rantai pasok perdagangan global, strategi merger lintas batas, dan penetrasi pasar ekspor baru.",
    "whatIsStudied_en": "Studies multinational enterprise (MNC) foreign direct investment strategies, cross-cultural executive negotiations, FX foreign exchange risk hedging, international supply chain compliance, and cross-border M&A.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "UI (Depok)",
      "Binus University (Jakarta)",
      "Prasetiya Mulya (Tangerang)"
    ],
    "primaryCompetencies": [
      "communication",
      "systems",
      "leadership"
    ],
    "secondaryCompetencies": [
      "social",
      "analytical"
    ],
    "probingTags": [
      "multinational_expansion",
      "fx_hedging",
      "cross_cultural_bargaining"
    ],
    "careerOpportunities": [
      "International Business Development Manager",
      "Global Trade & Export Operations Director",
      "Multinational Strategy Consultant",
      "Foreign Direct Investment (FDI) Specialist (BKPM)"
    ],
    "careerOpportunities_en": [
      "Global Business Development Manager",
      "International Trade Director",
      "Cross-Border M&A Strategy Consultant",
      "FDI Inbound Investment Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan strategi masuk pasar asing (foreign market entry mode)",
      "Mitigasi risiko fluktuasi kurs mata uang asing pada transaksi ekspor",
      "Navigasi regulasi kepatuhan tarif dan nontarif perdagangan internasional"
    ],
    "keyCompetenciesDeveloped_en": [
      "Foreign market entry strategy formulation (JV, M&A, Greenfield)",
      "Currency volatility hedging for multi-currency trade flows",
      "Non-tariff barrier and international trade compliance navigation"
    ],
    "thingsToExplore": "Kaji strategi brand lokal Indonesia (seperti Indomie atau kopi nusantara) yang berhasil merajai pasar di puluhan negara di dunia.",
    "thingsToExplore_en": "Analyze how leading Indonesian consumer packaged brands conquered market leadership across Africa and Europe.",
    "whyUnique": "Membawa produk dan kehebatan korporasi Indonesia melangkah berani bersaing dan menang di panggung global.",
    "whyUnique_en": "Propels domestic enterprises onto global trading stages, winning market share across continents.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_keuangan_perbankan",
    "name": "Keuangan dan Perbankan",
    "name_en": "Finance & Banking",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari analisis kredit perbankan komersial, manajemen aset dan liabilitas bank (ALMA), valuasi saham dan obligasi pasar modal, wealth management, manajemen risiko likuiditas perbankan, dan transformasi bank digital.",
    "whatIsStudied_en": "Studies commercial credit underwriting, Asset-Liability Management (ALMA), equity & fixed-income capital market valuation, wealth management, liquidity stress-testing, and digital banking platforms.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Perbanas Institute (Jakarta)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "analytical",
      "structured"
    ],
    "secondaryCompetencies": [
      "systems",
      "problem_solving"
    ],
    "probingTags": [
      "credit_underwriting",
      "wealth_management",
      "capital_markets_valuation"
    ],
    "careerOpportunities": [
      "Investment Banker / Equity Research Analyst di Sekuritas",
      "Corporate Banking Relationship Manager",
      "Credit Risk Analyst Perbankan",
      "Treasury & ALM Dealer Bank"
    ],
    "careerOpportunities_en": [
      "Investment Banker / Equity Analyst",
      "Corporate Banking Relationship Manager",
      "Credit Risk Underwriter",
      "Bank Treasury & ALM Dealer"
    ],
    "keyCompetenciesDeveloped": [
      "Valuasi harga wajar saham menggunakan metode Discounted Cash Flow (DCF)",
      "Analisis kelayakan kredit sindikasi korporasi bernilai triliunan rupiah",
      "Pengukuran risiko pasar Value-at-Risk (VaR) portofolio investasi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Discounted Cash Flow (DCF) intrinsic equity valuation",
      "Corporate syndicated credit underwriting and debt service modeling",
      "Value-at-Risk (VaR) fixed-income and portfolio stress testing"
    ],
    "thingsToExplore": "Pelajari bagaimana bank menganalisis laporan keuangan sebuah perusahaan sebelum memutuskan memberikan pinjaman kredit ratusan miliar rupiah.",
    "thingsToExplore_en": "Understand how banking underwriters evaluate debt coverage ratios before disbursing multi-million commercial loans.",
    "whyUnique": "Mengelola denyut aliran darah modal finansial yang mendanai proyek-proyek raksasa pembangunan ekonomi.",
    "whyUnique_en": "Directs the multi-trillion flow of financial capital fueling the physical engine of economic growth.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "econ_kewirausahaan",
    "name": "Kewirausahaan",
    "name_en": "Entrepreneurship",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari penciptaan usaha baru dari nol: metodologi Lean Startup, pencarian kecocokan produk dengan pasar (Product-Market Fit), presentasi pitch deck investor (venture capital), pemasaran pertumbuhan cepat, dan ketahanan kepemimpinan mental pendiri usaha.",
    "whatIsStudied_en": "Studies launching new ventures: Lean Startup methodology, Product-Market Fit validation, investor venture capital pitch decks, rapid growth loops, cash flow survival, and founder resilience psychology.",
    "topInstitutions": [
      "SBM ITB (Bandung)",
      "Universitas Ciputra (Surabaya)",
      "Prasetiya Mulya (Tangerang)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "leadership",
      "creative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "social",
      "persistence"
    ],
    "probingTags": [
      "lean_startup",
      "pitch_deck_fundraising",
      "product_market_fit"
    ],
    "careerOpportunities": [
      "Startup Founder / CEO Perusahaan Rintisan",
      "Venture Capital Investment Associate",
      "Incubator & Accelerator Startup Mentor",
      "Corporate Innovation & Venture Builder Lead"
    ],
    "careerOpportunities_en": [
      "Startup Founder / Chief Executive",
      "Venture Capital Associate",
      "Startup Incubator Mentor",
      "Corporate Venture Builder Lead"
    ],
    "keyCompetenciesDeveloped": [
      "Pembuatan Minimum Viable Product (MVP) dan validasi konsumen cepat",
      "Penyusunan model finansial proyeksi cash flow dan valuasi startup pre-money",
      "Presentasi pitching yang memikat hati investor ventura"
    ],
    "keyCompetenciesDeveloped_en": [
      "Rapid MVP prototyping and customer interview hypothesis testing",
      "Startup pro-forma cash flow and pre-money valuation modeling",
      "High-stakes venture capital pitch presentation delivery"
    ],
    "thingsToExplore": "Wawancarai seorang wirausahawan lokal di kotamu dan tanyakan bagaimana mereka bertahan saat awal merintis bisnisnya.",
    "thingsToExplore_en": "Interview a local business owner on how they navigated zero cash flow during their startup founding days.",
    "whyUnique": "Menciptakan nilai baru dan lapangan kerja bagi ribuan orang dari sebuah ide yang diwujudkan dengan keberanian nyata.",
    "whyUnique_en": "Ignites brand new industries and thousands of jobs out of nothing through bold visionary execution.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "soshum_hukum",
    "name": "Ilmu Hukum",
    "name_en": "Law / Legal Studies",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Hukum & Peradilan",
    "subCluster_en": "Law & Jurisprudence",
    "whatIsStudied": "Mempelajari hukum pidana, perdata, tata negara, hukum bisnis & korporasi (merger & akuisisi), hukum internasional, kemahiran litigasi persidangan peradilan semu (moot court), etika advokat, dan perancangan kontrak hukum (contract drafting).",
    "whatIsStudied_en": "Studies criminal, civil, constitutional, and corporate law (M&A transactions), international public law, moot court trial advocacy, legal ethics, and cross-border commercial contract drafting.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "analytical",
      "communication",
      "structured"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "leadership"
    ],
    "probingTags": [
      "legal_reasoning",
      "contract_drafting",
      "litigation_advocacy"
    ],
    "careerOpportunities": [
      "Corporate Lawyer di Law Firm Ternama",
      "Hakim Pengadilan Republik Indonesia",
      "Jaksa Penuntut Umum (Kejaksaan RI)",
      "In-House Legal Counsel Korporasi Multinasional",
      "Notaris & Pejabat Pembuat Akta Tanah (PPAT)"
    ],
    "careerOpportunities_en": [
      "Corporate Lawyer",
      "Judge",
      "Public Prosecutor",
      "In-House Legal Counsel",
      "Notary & Conveyancer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Legal Opinion (LO) berbasis penalaran hukum doktrinal",
      "Perancangan kontrak komersial kompleks bebas celah hukum",
      "Teknik argumentasi hukum litigasi dan pembuktian bukti di persidangan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Doctrinal legal reasoning and formal Legal Opinion formulation",
      "Airtight multi-party commercial contract architecture",
      "Litigation courtroom adversarial evidentiary argumentation"
    ],
    "thingsToExplore": "Ikuti simulasi peradilan semu (Moot Court) untuk melatih seni berargumentasi hukum membela hak keadilan.",
    "thingsToExplore_en": "Participate in a moot court trial simulation sharpening legal advocacy, cross-examination, and statutes.",
    "whyUnique": "Benteng keadilan tertinggi yang menjamin kepastian hukum, melindungi hak asasi manusia, dan menjaga ketertiban peradaban.",
    "whyUnique_en": "The noble fortress of justice guaranteeing civil liberties, rule of law, and social equilibrium.",
    "disciplineCluster": "Hukum dan Tata Kelola",
    "disciplineCluster_en": "Law & Governance"
  },
  {
    "id": "soshum_psikologi",
    "name": "Psikologi",
    "name_en": "Psychology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Perilaku Manusia & Sosial",
    "subCluster_en": "Human Behavior & Psychology",
    "whatIsStudied": "Mempelajari psikologi perkembangan manusia, asesmen tes psikologi kognitif & kepribadian (psikodiagnostika), psikologi industri & organisasi (asesmen bakat karyawan), psikologi klinis gangguan mental, dan konseling empatik.",
    "whatIsStudied_en": "Studies human developmental psychology, cognitive and personality psychodiagnostics, industrial-organizational talent psychology, clinical psychopathologies, and empathetic counseling methodologies.",
    "topInstitutions": [
      "UI (Depok)",
      "UGM (Yogyakarta)",
      "Unpad (Bandung)",
      "Unair (Surabaya)",
      "Undip (Semarang)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "analytical"
    ],
    "secondaryCompetencies": [
      "communication",
      "structured"
    ],
    "probingTags": [
      "psychodiagnostics",
      "talent_assessment",
      "empathetic_counseling"
    ],
    "careerOpportunities": [
      "Psikolog Klinis & Konselor Kesehatan Mental",
      "People Development & Talent Acquisition Specialist di Korporasi",
      "UX Psychology Researcher (Mengkaji mental model pengguna digital)",
      "Psikolog Pendidikan & Tumbuh Kembang Anak"
    ],
    "careerOpportunities_en": [
      "Clinical Psychologist",
      "HR Talent Assessment Specialist",
      "Digital UX Behavioral Researcher",
      "Child Educational Psychologist"
    ],
    "keyCompetenciesDeveloped": [
      "Administrasi dan skoring tes psikologi standar (WAIS, DISC, MBTI)",
      "Wawancara klinis berbasis empati dan observasi perilaku nonverbal",
      "Desain intervensi kesehatan mental dan psikoedukasi kelompok"
    ],
    "keyCompetenciesDeveloped_en": [
      "Standardized psychodiagnostic test administration and scoring",
      "Empathetic clinical behavioral diagnostic interviewing",
      "Workplace mental well-being and psychoeducational intervention design"
    ],
    "thingsToExplore": "Amati bagaimana bias kognitif (seperti confirmation bias) memengaruhi keputusan sehari-hari orang di sekitarmu.",
    "thingsToExplore_en": "Explore how cognitive heuristics and confirmation biases unconsciously shape everyday human decisions.",
    "whyUnique": "Menyelami samudra pikiran, emosi, dan jiwa manusia untuk memulihkan luka batin dan mengoptimalkan potensi hidup.",
    "whyUnique_en": "Illuminates the inner landscapes of the human psyche to heal trauma and ignite human potential.",
    "disciplineCluster": "Psikologi dan Ilmu Perilaku",
    "disciplineCluster_en": "Psychology & Behavioral Sciences"
  },
  {
    "id": "soshum_geografi",
    "name": "Geografi (Geografi Lingkungan & Kewilayahan)",
    "name_en": "Geography (Environmental & Spatial Geography)",
    "category": "Lintas Disiplin",
    "category_en": "Interdisciplinary",
    "subCluster": "Geografi & Kewilayahan",
    "subCluster_en": "Geography & Spatial Studies",
    "whatIsStudied": "Mempelajari integrasi sains kebumian fisik dengan dinamika sosial-keruangan: geomorfologi, hidrologi, iklim, pemetaan citra satelit (SIG/Remote Sensing), serta interaksinya dengan dinamika kependudukan, tata ruang, dan daya dukung lingkungan. Karakter program bervariasi: di beberapa kampus (seperti FMIPA UI atau Fakultas Geografi UGM) berkarakter Saintek/fisik-spasial, sedangkan di kampus lain berada di bawah rumpun ilmu sosial (Soshum).",
    "whatIsStudied_en": "Studies the integration of physical earth sciences with social-spatial dynamics: geomorphology, hydrology, satellite GIS & remote sensing, combined with human migration, regional planning, and environmental capacity. Program character varies by university: strong STEM/physical orientation at UGM/UI vs social orientation at other universities.",
    "topInstitutions": [
      "UGM (Yogyakarta) (Fakultas Geografi mandiri tertua)",
      "UI (Depok)",
      "UPI (Bandung)",
      "UNY (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "spatial",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "social"
    ],
    "probingTags": [
      "environmental_carrying_capacity",
      "spatial_gis",
      "demographic_migration"
    ],
    "careerOpportunities": [
      "Analis Tata Ruang & Lingkungan Hidup Bappenas / KLHK",
      "GIS & Remote Sensing Specialist Lembaga Riset Internasional",
      "Konsultan Mitigasi Bencana & Kerentanan Wilayah",
      "Pakar Demografi & Kependudukan (BKKBN)"
    ],
    "careerOpportunities_en": [
      "Environmental & Spatial Analyst",
      "GIS & Satellite Remote Sensing Specialist",
      "Disaster Vulnerability Consultant",
      "Demographic Spatial Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Pemetaan zonasi rawan bencana alam menggunakan pemodelan spasial SIG",
      "Perhitungan daya dukung dan daya tampung lingkungan hidup (D3TLH)",
      "Analisis spasial pola migrasi dan urbanisasi penduduk kota"
    ],
    "keyCompetenciesDeveloped_en": [
      "GIS multi-layer spatial hazard vulnerability mapping",
      "Environmental carrying and assimilative capacity calculations",
      "Spatial demographic migration and urban agglomeration modeling"
    ],
    "thingsToExplore": "Amati peta risiko banjir kotamu dan hubungkan dengan berkurangnya area resapan hijau dalam 10 tahun terakhir.",
    "thingsToExplore_en": "Correlate historical urban flood maps with the decline of green wetlands using satellite map sliders.",
    "whyUnique": "Membaca hubungan harmonis antara ruang bumi fisik dengan denyut aktivitas peradaban manusia.",
    "whyUnique_en": "Decodes the profound spatial synergy between planetary physical terrains and the march of human societies.",
    "disciplineCluster": "Lingkungan, Geografi, dan Ilmu Kebumian",
    "disciplineCluster_en": "Environment, Geography & Earth Sciences"
  },
  {
    "id": "soshum_kesejahteraan_sosial",
    "name": "Ilmu Kesejahteraan Sosial",
    "name_en": "Social Welfare / Social Work",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Sosial & Politik",
    "subCluster_en": "Social & Political Sciences",
    "whatIsStudied": "Mempelajari pekerjaan sosial klinis (social work), advokasi kaum rentan (disabilitas, lansia, anak telantar), manajemen panti rehabilitasi sosial, desain program jaminan sosial inklusif, dan pengorganisasian komunitas akar rumput.",
    "whatIsStudied_en": "Studies clinical social work, advocacy for marginalized populations (disabilities, elderly, vulnerable children), rehabilitation center administration, social protection safety nets, and community organizing.",
    "topInstitutions": [
      "UI (Depok)",
      "Unpad (Sumedang)",
      "UIN Syarif Hidayatullah (Jakarta)",
      "UIN Sunan Kalijaga (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "communication"
    ],
    "secondaryCompetencies": [
      "collaboration",
      "persistence"
    ],
    "probingTags": [
      "social_work_case_mgmt",
      "vulnerable_advocacy",
      "community_organizing"
    ],
    "careerOpportunities": [
      "Pekerja Sosial Profesional (Social Worker Bersertifikat)",
      "Program Manager Lembaga Kemanusiaan Internasional (UNICEF, Save the Children)",
      "Analis Kebijakan Perlindungan Sosial Kementerian Sosial RI",
      "Corporate CSR Community Empowerment Specialist"
    ],
    "careerOpportunities_en": [
      "Certified Social Worker",
      "Child Protection Humanitarian Program Manager",
      "Ministry of Social Affairs Policy Officer",
      "CSR Community Empowerment Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Manajemen kasus (case management) rehabilitasi psikososial individu",
      "Teknik mediasi dan advokasi hak-hak penyandang disabilitas",
      "Fasilitasi pengorganisasian kelompok swadaya masyarakat mandiri"
    ],
    "keyCompetenciesDeveloped_en": [
      "Individual psychosocial rehabilitation case management",
      "Disability rights legal and social advocacy mediation",
      "Grassroots self-help community organizing facilitation"
    ],
    "thingsToExplore": "Ikuti kegiatan kesukarelawanan di panti asuhan atau panti werdha dan dengarkan kisah perjalanan hidup para penghuninya.",
    "thingsToExplore_en": "Volunteer at a community shelter and listen empathetically to the life narratives of residents.",
    "whyUnique": "Menjadi tangan pengasih yang merengkuh kaum yang paling terlupakan dan memperjuangkan martabat kemanusiaan mereka.",
    "whyUnique_en": "Champions the dignity, rights, and healing of the most vulnerable and marginalized souls in society.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_studi_agama",
    "name": "Studi Agama & Teologi",
    "name_en": "Religious Studies & Theology",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Humaniora & Budaya",
    "subCluster_en": "Religious & Theological Studies",
    "whatIsStudied": "Mempelajari perbandingan agama-agama dunia, sosiologi dan fenomenologi agama, hermeneutika kitab suci, dialog antariman (interfaith dialogue), etika moralitas universal, dan mediasi perdamaian berbasis nilai keagamaan.",
    "whatIsStudied_en": "Studies comparative world religions, sociology and phenomenology of faith, scriptural hermeneutics, interfaith dialogue, universal theological ethics, and faith-based peacebuilding.",
    "topInstitutions": [
      "UIN Sunan Kalijaga (Yogyakarta)",
      "UIN Syarif Hidayatullah (Jakarta)",
      "STF Driyarkara (Jakarta)",
      "UKIM (Ambon)"
    ],
    "primaryCompetencies": [
      "reflective",
      "social",
      "curiosity"
    ],
    "secondaryCompetencies": [
      "communication",
      "analytical"
    ],
    "probingTags": [
      "interfaith_dialogue",
      "scriptural_hermeneutics",
      "peacebuilding"
    ],
    "careerOpportunities": [
      "Fasilitator Dialog Antariman & Perdamaian (Interfaith Specialist)",
      "Konsultan Kerukunan Beragama di Kementerian Agama",
      "Peneliti Agama dan Resolusi Konflik di NGO Internasional",
      "Pendidik Nilai Etika & Moralitas Universal"
    ],
    "careerOpportunities_en": [
      "Interfaith Dialogue & Peacebuilding Facilitator",
      "Ministry of Religious Affairs Policy Specialist",
      "Religious Conflict Resolution Researcher",
      "Ethics & Philosophy Educator"
    ],
    "keyCompetenciesDeveloped": [
      "Penerapan metodologi fenomenologi dalam mengkaji ritual keagamaan",
      "Fasilitasi mediasi toleransi dan rekonsiliasi antarumat beragama",
      "Analisis komparatif teks suci tentang nilai keadilan sosial"
    ],
    "keyCompetenciesDeveloped_en": [
      "Phenomenological inquiry into religious rituals and lived faith",
      "Multi-faith conflict reconciliation and dialogue mediation",
      "Comparative scriptural textual analysis on social justice"
    ],
    "thingsToExplore": "Kunjungi rumah ibadah agama lain di kotamu dan bincangkan nilai-nilai cinta kasih universal yang mereka yakini.",
    "thingsToExplore_en": "Engage in dialogue at an interfaith community forum exploring shared universal values of compassion.",
    "whyUnique": "Membangun jembatan persaudaraan dan toleransi antarumat beragama demi terciptanya perdamaian dunia.",
    "whyUnique_en": "Builds sacred bridges of interfaith brotherhood and enduring peace across diverse religious convictions.",
    "disciplineCluster": "Ilmu Sosial, Politik, dan Kebijakan Publik",
    "disciplineCluster_en": "Social Sciences, Politics & Public Policy"
  },
  {
    "id": "soshum_peradilan_agama",
    "name": "Peradilan Agama & Politik Islam",
    "name_en": "Islamic Jurisprudence & Politics",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Hukum & Peradilan",
    "subCluster_en": "Law & Jurisprudence",
    "whatIsStudied": "Mempelajari hukum keluarga Islam (perkawinan, perceraian, hak asuh, waris/faraidh), hukum ekonomi syariah peradilan, prosedur hukum acara peradilan agama di Indonesia, dan pemikiran politik Islam nusantara.",
    "whatIsStudied_en": "Studies Islamic family jurisprudence (marriage, divorce, inheritance/faraidh), commercial court arbitration, religious court civil procedures, and constitutional Islamic political thought.",
    "topInstitutions": [
      "UIN Syarif Hidayatullah (Jakarta)",
      "UIN Sunan Kalijaga (Yogyakarta)",
      "UIN Sunan Ampel (Surabaya)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "social"
    ],
    "secondaryCompetencies": [
      "communication",
      "reflective"
    ],
    "probingTags": [
      "islamic_family_law",
      "sharia_court_litigation",
      "faraidh_inheritance"
    ],
    "careerOpportunities": [
      "Hakim Pengadilan Agama Republik Indonesia (Mahkamah Agung RI)",
      "Panitera & Advokat Spesialis Hukum Keluarga & Waris Islam",
      "Konsultan Hukum Ekonomi Syariah",
      "Peneliti Hukum Islam dan Perbandingan Konstitusi"
    ],
    "careerOpportunities_en": [
      "Religious Court Judge (Supreme Court of Indonesia)",
      "Islamic Family & Inheritance Litigation Advocate",
      "Sharia Commercial Dispute Arbitrator",
      "Comparative Islamic Constitutional Law Researcher"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan putusan peradilan agama dan pertimbangan hukum syar'i",
      "Kalkulasi pembagian warisan rumit berdasarkan kaidah Faraidh",
      "Teknik mediasi damai sengketa keluarga di ruang pengadilan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Drafting judicial religious court verdicts grounded in jurisprudence",
      "Complex Islamic Faraidh mathematical inheritance allocation",
      "Court-mandated peaceful family dispute mediation choreography"
    ],
    "thingsToExplore": "Pelajari bagaimana perhitungan waris faraidh dalam Islam mempertimbangkan keadilan nafkah dan tanggung jawab keluarga.",
    "thingsToExplore_en": "Explore the mathematical and social equity principles underlying Islamic faraidh inheritance shares.",
    "whyUnique": "Menegakkan keadilan hukum keluarga dan ekonomi syariah dengan kepastian hukum yang berakar pada nilai ilahiah.",
    "whyUnique_en": "Administers family justice and commercial integrity rooted in divine jurisprudence and modern rule of law.",
    "disciplineCluster": "Hukum dan Tata Kelola",
    "disciplineCluster_en": "Law & Governance"
  },
  {
    "id": "soshum_pariwisata",
    "name": "Pariwisata & Manajemen Destinasi",
    "name_en": "Tourism Destination Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Pariwisata & Perhotelan",
    "subCluster_en": "Tourism & Hospitality",
    "whatIsStudied": "Mempelajari perencanaan destinasi wisata berkelanjutan (sustainable ecotourism), manajemen atraksi wisata budaya, pemasaran digital pariwisata internasional, kebijakan pariwisata daerah, dan pemberdayaan desa wisata (community-based tourism).",
    "whatIsStudied_en": "Studies sustainable ecotourism masterplanning, cultural heritage attraction management, international tourism marketing, municipal tourism policy, and community-based rural tourism.",
    "topInstitutions": [
      "UGM (Yogyakarta)",
      "Universitas Udayana (Bali)",
      "Politeknik Pariwisata NHI Bandung",
      "Politeknik Pariwisata Bali"
    ],
    "primaryCompetencies": [
      "social",
      "systems",
      "creative"
    ],
    "secondaryCompetencies": [
      "communication",
      "leadership"
    ],
    "probingTags": [
      "sustainable_ecotourism",
      "destination_masterplanning",
      "community_based_tourism"
    ],
    "careerOpportunities": [
      "Destination Development Specialist (Kemenparekraf / Dispar)",
      "Tourism Masterplan Consultant Kawasan Ekonomi Khusus (KEK)",
      "Manager Pengembangan Desa Wisata & Ekowisata",
      "International Tourism Marketing Strategist"
    ],
    "careerOpportunities_en": [
      "Tourism Destination Development Specialist",
      "Special Economic Zone Tourism Consultant",
      "Community Eco-Tourism General Manager",
      "International Destination Marketing Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Masterplan Kawasan Strategis Pariwisata Nasional (KSPN)",
      "Kalkulasi daya dukung wisatawan (Tourism Carrying Capacity) destinasi alam",
      "Branding dan pemasaran promosi wisata mancanegara"
    ],
    "keyCompetenciesDeveloped_en": [
      "National Strategic Tourism Area (KSPN) masterplan drafting",
      "Tourism Carrying Capacity ecological threshold modeling",
      "International destination digital brand storytelling"
    ],
    "thingsToExplore": "Kunjungi sebuah desa wisata di daerahmu dan amati bagaimana warga setempat mengelola keaslian budaya mereka untuk menyambut tamu.",
    "thingsToExplore_en": "Examine how successful community tourism villages preserve authentic living traditions while generating local income.",
    "whyUnique": "Mempromosikan pesona keindahan alam dan kekayaan budaya nusantara ke hadapan wisatawan seluruh dunia.",
    "whyUnique_en": "Unveils the breathtaking ecological and cultural splendor of Indonesia to welcome travelers from around the globe.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "soshum_perhotelan",
    "name": "Manajemen Perhotelan",
    "name_en": "Hospitality & Hotel Management",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Pariwisata & Perhotelan",
    "subCluster_en": "Tourism & Hospitality",
    "whatIsStudied": "Mempelajari operasional hotel berbintang bertaraf internasional: manajemen divisi kamar (front office & housekeeping), tata hidang makanan & minuman (F&B service), manajemen pendapatan hotel (yield revenue management), dan standar pelayanan prima.",
    "whatIsStudied_en": "Studies international luxury hotel operations: rooms division (front office & housekeeping), fine dining food & beverage management, hotel revenue yield pricing, and world-class service excellence.",
    "topInstitutions": [
      "Politeknik Pariwisata NHI Bandung",
      "Politeknik Pariwisata Bali",
      "Universitas Trisakti (Jakarta)",
      "Universitas Pelita Harapan (Tangerang)"
    ],
    "primaryCompetencies": [
      "social",
      "structured",
      "leadership"
    ],
    "secondaryCompetencies": [
      "communication",
      "problem_solving"
    ],
    "probingTags": [
      "hotel_revenue_management",
      "luxury_guest_experience",
      "hospitality_service_excellence"
    ],
    "careerOpportunities": [
      "Hotel General Manager Resor / Hotel Berbintang Lima",
      "Hotel Revenue & Yield Pricing Manager",
      "Food & Beverage Director Jaringan Hotel Internasional",
      "Director of Guest Experience & Hospitality Operations"
    ],
    "careerOpportunities_en": [
      "Five-Star Hotel General Manager",
      "Hotel Revenue & Yield Pricing Manager",
      "F&B Director of International Hotel Chains",
      "Guest Experience Operations Director"
    ],
    "keyCompetenciesDeveloped": [
      "Optimasi tingkat hunian dan RevPAR (Revenue Per Available Room)",
      "Standardisasi layanan bintang lima dan audit kepuasan tamu",
      "Manajemen operasional perjamuan jamuan kenegaraan (banquet)"
    ],
    "keyCompetenciesDeveloped_en": [
      "RevPAR (Revenue Per Available Room) algorithmic pricing optimization",
      "Luxury five-star service quality standard operating audits",
      "Diplomatic state banquet operational protocol choreography"
    ],
    "thingsToExplore": "Amati bagaimana staf hotel bintang lima menyapa dan mengingat preferensi tamu dengan keramahan tulus.",
    "thingsToExplore_en": "Observe how luxury concierges personalize guest itineraries with genuine intuitive warmth.",
    "whyUnique": "Seni ketulusan keramahtamahan tertinggi (hospitality) yang membuat tamu dari berbagai penjuru dunia merasa seperti di rumah sendiri.",
    "whyUnique_en": "The exquisite art of heartfelt hospitality ensuring global guests experience genuine sanctuary and dignity.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "edu_teknologi_pendidikan",
    "name": "Teknologi Pendidikan & Desain Pembelajaran",
    "name_en": "Educational Technology & Instructional Design",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari teori belajar kognitif, desain instruksional kurikulum, pengembangan media e-learning interaktif, gamifikasi edukatif, pengelolaan Learning Management System (LMS), dan analitika belajar (learning analytics).",
    "whatIsStudied_en": "Studies cognitive learning theories, instructional design frameworks, interactive e-learning media, educational gamification, LMS architecture, and learning analytics.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)",
      "Unesa (Surabaya)"
    ],
    "primaryCompetencies": [
      "systems",
      "creative",
      "social"
    ],
    "secondaryCompetencies": [
      "structured",
      "communication"
    ],
    "probingTags": [
      "instructional_design",
      "edtech_gamification",
      "lms_architecture"
    ],
    "careerOpportunities": [
      "Instructional Designer Korporasi (Edtech Startup: Ruangguru, Zenius)",
      "E-Learning Curriculum Developer BUMN",
      "Konsultan Transformasi Pembelajaran Digital Sekolah",
      "Pengembang Media Edukasi Interaktif"
    ],
    "careerOpportunities_en": [
      "Corporate Instructional Designer",
      "E-Learning Curriculum Developer",
      "EdTech Systems Transformation Consultant",
      "Interactive Educational Media Developer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan modul pembelajaran berbasis model ADDIE / SAM",
      "Pengembangan platform kursus daring interaktif (Moodle/Canvas)",
      "Penerapan gamifikasi kuis edukasi untuk meningkatkan retensi belajar"
    ],
    "keyCompetenciesDeveloped_en": [
      "Instructional design mapping using ADDIE/SAM frameworks",
      "Interactive cloud LMS platform architecture deployment",
      "Educational gamification mechanics increasing learning retention"
    ],
    "thingsToExplore": "Rancang modul pembelajaran interaktif 5 menit tentang topik sains favoritmu menggunakan kuis dan visual menarik.",
    "thingsToExplore_en": "Design a 5-minute gamified interactive micro-learning module explaining a core science concept to younger peers.",
    "whyUnique": "Merevolusi cara manusia belajar dan menyerap ilmu pengetahuan di era transformasi digital.",
    "whyUnique_en": "Revolutionizes the mechanics of human learning and knowledge absorption in the digital age.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_administrasi_pendidikan",
    "name": "Administrasi & Manajemen Pendidikan",
    "name_en": "Educational Administration & Leadership",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari kepemimpinan institusi pendidikan, akreditasi sekolah berstandar nasional/internasional, manajemen keuangan dan BOS sekolah, supervisi mutu guru, dan kebijakan pendidikan terpadu.",
    "whatIsStudied_en": "Studies educational leadership, school accreditation frameworks, school budget financial management, pedagogical teacher supervision, and strategic educational policy.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "systems",
      "leadership",
      "structured"
    ],
    "secondaryCompetencies": [
      "social",
      "communication"
    ],
    "probingTags": [
      "school_accreditation",
      "educational_leadership",
      "curriculum_supervision"
    ],
    "careerOpportunities": [
      "Kepala Sekolah / Manajer Yayasan Pendidikan Terkemuka",
      "Pengawas Sekolah Dinas Pendidikan (School Supervisor)",
      "Analis Kebijakan Pendidikan di Kemendikbudristek",
      "Quality Assurance Lembaga Kursus & Pelatihan"
    ],
    "careerOpportunities_en": [
      "School Principal / Foundation Executive",
      "Municipal School Quality Supervisor",
      "Ministry of Education Policy Analyst",
      "Educational Quality Assurance Director"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Rencana Kerja Jangka Menengah (RKJM) sekolah",
      "Supervisi klinis evaluasi metode pengajaran guru di kelas",
      "Persiapan borang akreditasi unggul Badan Akreditasi Nasional (BAN-S/M)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Strategic School Medium-Term Masterplan (RKJM) drafting",
      "Clinical pedagogical teacher classroom evaluation",
      "National School Accreditation Board (BAN) compliance documentation"
    ],
    "thingsToExplore": "Pelajari bagaimana kepemimpinan seorang kepala sekolah visioner mampu mengubah sekolah biasa menjadi sekolah unggulan berprestasi.",
    "thingsToExplore_en": "Investigate case studies where visionary school leadership transformed underperforming rural schools into regional centers of excellence.",
    "whyUnique": "Membangun ekosistem sekolah yang sehat, berkarakter, dan melahirkan generasi penerus bangsa yang unggul.",
    "whyUnique_en": "Cultivates thriving school institutional ecosystems that empower teachers and inspire generations of learners.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_bk",
    "name": "Bimbingan dan Konseling (BK)",
    "name_en": "Guidance & Counseling",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari konseling individual dan kelompok, asesmen bakat minat siswa (Need Assessment), penanganan perundungan (anti-bullying), konseling karier masa depan, dan psikologi konseling krisis remaja.",
    "whatIsStudied_en": "Studies individual and group counseling, student career aptitude needs assessment, anti-bullying mitigation, adolescent crisis counseling, and preventive mental well-being in schools.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Unesa (Surabaya)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "communication"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "collaboration"
    ],
    "probingTags": [
      "student_counseling",
      "career_guidance",
      "anti_bullying"
    ],
    "careerOpportunities": [
      "Guru Bimbingan Konseling (BK) Sekolah Menengah",
      "Konselor Karier & Penjurusan Remaja",
      "Konselor Kesehatan Mental Anak dan Remaja",
      "Fasilitator Program Antiperundungan Sekolah"
    ],
    "careerOpportunities_en": [
      "School Guidance Counselor",
      "Adolescent Career Pathway Advisor",
      "Child Mental Health Counselor",
      "Anti-Bullying School Program Facilitator"
    ],
    "keyCompetenciesDeveloped": [
      "Wawancara konseling terapeutik empatik (Active Listening)",
      "Pemberian asesmen pemetaan gaya belajar dan arah karier siswa",
      "Mediasi restoratif penanganan konflik dan perundungan antarsiswa"
    ],
    "keyCompetenciesDeveloped_en": [
      "Active listening empathetic therapeutic counseling protocols",
      "Student learning style and career diagnostic assessment mapping",
      "Restorative justice school bullying resolution mediation"
    ],
    "thingsToExplore": "Lakukan sesi mendengarkan aktif (active listening) dengan seorang teman yang sedang stres tanpa langsung menghakimi atau memberi nasihat terburu-buru.",
    "thingsToExplore_en": "Practice active empathetic listening with a peer facing exam anxiety without premature judgment or advice.",
    "whyUnique": "Tempat bersandar yang aman bagi setiap siswa di masa-masa pencarian jati diri yang penuh tantangan.",
    "whyUnique_en": "A steadfast sanctuary of empathy and guidance shielding students through critical developmental storms.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pendidikan_masyarakat",
    "name": "Pendidikan Masyarakat / Pendidikan Luar Sekolah (PLS)",
    "name_en": "Community & Non-Formal Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari andragogi (metode belajar orang dewasa), pelatihan vokasi masyarakat pedesaan, pemberdayaan perempuan berbasis keterampilan, program keaksaraan fungsional, dan manajemen Pusat Kegiatan Belajar Masyarakat (PKBM).",
    "whatIsStudied_en": "Studies andragogy (adult learning methodologies), rural vocational skills training, community female empowerment workshops, functional literacy campaigns, and community learning centers (PKBM).",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "social",
      "communication",
      "leadership"
    ],
    "secondaryCompetencies": [
      "creative",
      "systems"
    ],
    "probingTags": [
      "andragogy_adult_learning",
      "community_empowerment_edu",
      "pkbm_center"
    ],
    "careerOpportunities": [
      "Manajer Program Pemberdayaan Komunitas di NGO / Lembaga Donor",
      "Kepala Pusat Kegiatan Belajar Masyarakat (PKBM)",
      "Training and Development Specialist Pelatihan Kerja",
      "Fasilitator Pendidikan Keaksaraan & Vokasi Desa"
    ],
    "careerOpportunities_en": [
      "Community Education Program Director",
      "Community Learning Center (PKBM) Principal",
      "Workforce Training & Development Specialist",
      "Rural Vocational Literacy Facilitator"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan kurikulum pelatihan praktis berbasis kebutuhan warga lokal",
      "Metode andragogi partisipatif untuk pembelajaran orang dewasa",
      "Evaluasi dampak program pemberdayaan ekonomi keluarga melalui pendidikan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Participatory vocational curriculum design for rural adults",
      "Adult learning andragogy workshop facilitation",
      "Educational community empowerment economic impact evaluation"
    ],
    "thingsToExplore": "Amati kegiatan pelatihan keterampilan (menjahit, komputer, atau kerajinan) di balai desa setempat.",
    "thingsToExplore_en": "Observe vocational craft workshops organized at local community centers helping adults acquire livelihood skills.",
    "whyUnique": "Membuktikan bahwa belajar adalah hak sepanjang hayat bagi setiap orang tanpa batasan usia dan status ekonomi.",
    "whyUnique_en": "Embodies lifelong learning ensuring education reaches every marginalized adult regardless of age or station.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pendidikan_khusus",
    "name": "Pendidikan Khusus / Pendidikan Luar Biasa (PLB)",
    "name_en": "Special Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari asesmen anak berkebutuhan khusus (autisme, ADHD, tunanetra, tunarungu, tunadaksa, gifted), bahasa isyarat (BISINDO), braille, penyusunan Program Pembelajaran Individual (PPI), dan lingkungan sekolah inklusi.",
    "whatIsStudied_en": "Studies special needs assessment (autism, ADHD, visual and hearing impairments, physical disabilities, giftedness), sign language (BISINDO), Braille, Individualized Education Programs (IEP), and inclusive education.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNS (Surakarta)",
      "UNJ (Jakarta)",
      "Unesa (Surabaya)"
    ],
    "primaryCompetencies": [
      "social",
      "structured",
      "persistence"
    ],
    "secondaryCompetencies": [
      "reflective",
      "communication"
    ],
    "probingTags": [
      "inclusive_education",
      "braille_sign_language",
      "individualized_education_plan"
    ],
    "careerOpportunities": [
      "Guru Sekolah Luar Biasa (SLB) / Guru Pendamping Khusus (GPK) Sekolah Inklusi",
      "Konsultan Desain Pembelajaran Inklusif Sekolah",
      "Terapis Perilaku dan Sensori Anak Berkebutuhan Khusus",
      "Advokat Hak Pendidikan Disabilitas"
    ],
    "careerOpportunities_en": [
      "Special Needs (SLB) Teacher",
      "Inclusive Education School Shadow Teacher",
      "Pedagogical Behavioral Therapist",
      "Disability Educational Rights Advocate"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Program Pembelajaran Individual (PPI / IEP) terpersonalisasi",
      "Penguasaan komunikasi bahasa isyarat dan pembacaan tulisan Braille",
      "Modifikasi kurikulum dan alat bantu adaptif bagi siswa disabilitas"
    ],
    "keyCompetenciesDeveloped_en": [
      "Individualized Education Program (IEP) clinical formulation",
      "Mastery of Indonesian Sign Language (BISINDO) and Braille transcription",
      "Curriculum modification and adaptive assistive technology deployment"
    ],
    "thingsToExplore": "Pelajari abjad bahasa isyarat tangan BISINDO dan coba komunikasikan sapaan sederhana dengan temanmu.",
    "thingsToExplore_en": "Learn basic conversational Indonesian Sign Language (BISINDO) to communicate greeting phrases.",
    "whyUnique": "Profesi paling mulia yang membuka pintu dunia bagi anak-anak istimewa agar mereka dapat hidup mandiri dan berprestasi.",
    "whyUnique_en": "Unlocks the full dignity and unique brilliance of exceptional children with inexhaustible compassion and expertise.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pgsd",
    "name": "Pendidikan Guru Sekolah Dasar (PGSD)",
    "name_en": "Primary School Teacher Education (PGSD)",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari psikologi perkembangan anak usia 6-12 tahun, pedagogi tematik terpadu kurikulum merdeka (Literasi, Numerasi, Sains dasar, PPKn, SBdP), manajemen kelas anak yang menyenangkan, dan asesmen diagnostik dini.",
    "whatIsStudied_en": "Studies primary child cognitive development (ages 6-12), integrated thematic pedagogy, early literacy and numeracy, classroom gamification, and early learning diagnostic assessment.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "UNS (Surakarta)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "social",
      "communication",
      "creative"
    ],
    "secondaryCompetencies": [
      "structured",
      "collaboration"
    ],
    "probingTags": [
      "primary_education",
      "early_literacy_numeracy",
      "classroom_gamification"
    ],
    "careerOpportunities": [
      "Guru Kelas Sekolah Dasar (PNS / Swasta Unggulan)",
      "Penyusun Buku Teks Pelajaran & Bahan Ajar Anak SD",
      "Kepala Sekolah Dasar",
      "Edu-Creator Konten Belajar Anak-Anak"
    ],
    "careerOpportunities_en": [
      "Primary School Class Teacher",
      "Children Elementary Textbook Author",
      "Primary School Principal",
      "Children Educational Content Creator"
    ],
    "keyCompetenciesDeveloped": [
      "Pengelolaan dinamika kelas aktif dan menyenangkan (Joyful Learning)",
      "Diagnosis kesulitan membaca permulaan (disleksia) dan berhitung (diskalkulia)",
      "Perancangan lembar kerja berbasis eksplorasi sensorik anak"
    ],
    "keyCompetenciesDeveloped_en": [
      "Joyful learning classroom dynamics and behavioral reinforcement",
      "Early reading (dyslexia) and math (dyscalculia) pedagogical remediation",
      "Sensory experiential elementary thematic lesson plan design"
    ],
    "thingsToExplore": "Buat permainan matematika sederhana menggunakan kartu angka bergambar untuk mengajarkan perkalian kepada anak usia SD.",
    "thingsToExplore_en": "Design an engaging card game that makes multiplication concepts intuitive and delightful for third graders.",
    "whyUnique": "Peletak fondasi pertama kecerdasan, karakter, dan kecintaan belajar pada masa keemasan tumbuh kembang anak.",
    "whyUnique_en": "Lays the foundational bricks of literacy, curiosity, and moral character in the formative golden years of life.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_paud",
    "name": "Pendidikan Guru Anak Usia Dini (PAUD)",
    "name_en": "Early Childhood Education (ECE)",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari neurosains perkembangan otak anak usia emas (golden age 0-6 tahun), metode belajar melalui bermain (play-based learning), stimulasi motorik kasar dan halus, pembiasaan karakter budi pekerti, dan deteksi dini stunting & tumbuh kembang.",
    "whatIsStudied_en": "Studies early childhood brain neuroscience (ages 0-6), play-based learning pedagogies, fine and gross motor stimulation, early moral character building, and developmental milestone screening.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNJ (Jakarta)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Semarang (Unnes)"
    ],
    "primaryCompetencies": [
      "social",
      "creative",
      "reflective"
    ],
    "secondaryCompetencies": [
      "communication",
      "structured"
    ],
    "probingTags": [
      "golden_age_neuroscience",
      "play_based_learning",
      "motoric_stimulation"
    ],
    "careerOpportunities": [
      "Guru PAUD / TK / Playgroup Berkualitas",
      "Pengelola & Pemilik Lembaga PAUD / Daycare",
      "Konsultan Stimulasi Tumbuh Kembang Balita",
      "Penulis Buku Cerita Bergambar Edukasi Balita"
    ],
    "careerOpportunities_en": [
      "Early Childhood / Kindergarten Lead Teacher",
      "Early Learning Center (ECE) Director",
      "Toddler Developmental Stimulation Consultant",
      "Children Picture-Book Author"
    ],
    "keyCompetenciesDeveloped": [
      "Desain area bermain sensori terpadu (loose parts play)",
      "Pencatatan portofolio tumbuh kembang motorik dan bahasa anak balita",
      "Komunikasi kemitraan dengan orang tua dalam pengasuhan positif"
    ],
    "keyCompetenciesDeveloped_en": [
      "Loose-parts sensory-rich learning environment design",
      "Early language and motor milestone portfolio documentation",
      "Positive parenting partnership counseling and home workshops"
    ],
    "thingsToExplore": "Amati bagaimana anak balita belajar konsep sebab-akibat saat bermain menyusun balok kayu atau menuang air.",
    "thingsToExplore_en": "Observe how toddlers grasp intuitive physics and cause-and-effect while exploring wooden blocks and water play.",
    "whyUnique": "Menemani dan menstimulasi periode emas otak manusia yang membentuk seluruh kepribadian masa depan.",
    "whyUnique_en": "Nurtures the miraculous golden age of early neural development shaping the bedrock of lifelong personality.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_bhs_indonesia",
    "name": "Pendidikan Bahasa & Sastra Indonesia",
    "name_en": "Indonesian Language & Literature Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi keterampilan berbahasa (menyimak, berbicara, membaca kritis, menulis kreatif), metode pengajaran apresiasi puisi & teater sekolah, Asesmen Kompetensi Minimum (AKM) literasi, dan linguistik terapan.",
    "whatIsStudied_en": "Studies the pedagogy of four language skills (listening, public speaking, critical reading, creative writing), classroom drama/poetry appreciation, national AKM literacy assessments, and applied educational linguistics.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "social",
      "reflective"
    ],
    "secondaryCompetencies": [
      "creative",
      "analytical"
    ],
    "probingTags": [
      "literacy_pedagogy",
      "school_theater_poetry",
      "akm_reading_assessment"
    ],
    "careerOpportunities": [
      "Guru Bahasa Indonesia SMP / SMA / SMK",
      "Instruktur Literasi Membaca Kritis & Penulisan Kreatif",
      "Editor Buku Teks Sekolah Kemendikbud",
      "Pelatih Teater dan Seni Sastra Sekolah"
    ],
    "careerOpportunities_en": [
      "Secondary Indonesian Language Teacher",
      "Critical Literacy & Creative Writing Instructor",
      "School Textbook Pedagogical Editor",
      "School Theater & Rhetoric Coach"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan instrumen soal literasi membaca bernalar tinggi (HOTS)",
      "Pementasan teater drama sekolah sebagai media apresiasi sastra",
      "Pengajaran teknik menulis esai argumentatif yang sistematis"
    ],
    "keyCompetenciesDeveloped_en": [
      "Higher-Order Thinking Skills (HOTS) reading assessment drafting",
      "Directing school theatrical plays as literary appreciation vehicles",
      "Systematic argumentative essay composition pedagogy"
    ],
    "thingsToExplore": "Bimbing seseorang untuk mengapresiasi keindahan sebuah puisi nusantara dan membaca maknanya secara ekspresif.",
    "thingsToExplore_en": "Guide a younger peer to recite and interpret a stirring classical Indonesian poem with expressive vocal cadence.",
    "whyUnique": "Menumbuhkan generasi muda yang cakap bernalar kritis, santun bertutur kata, dan mencintai sastra tanah air.",
    "whyUnique_en": "Empowers youth with critical reading rigor, eloquent rhetorical poise, and profound love for national literature.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_bhs_asing",
    "name": "Pendidikan Bahasa Asing",
    "name_en": "Foreign Language Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi dan metodologi pengajaran bahasa asing (seperti Inggris, Jepang, Arab, Jerman, Prancis, Korea, Mandarin), psikolinguistik pemerolehan bahasa, communicative language teaching, perancangan silabus dan bank soal kemahiran bahasa (CEFR/IELTS/TOPIK/JLPT), pemanfaatan media digital interaktif, serta bimbingan komunikasi lintas budaya.",
    "whatIsStudied_en": "Studies pedagogy and teaching methodologies for foreign languages (such as English, Japanese, Arabic, German, French, Korean, Mandarin), language acquisition psycholinguistics, communicative language teaching, syllabus and proficiency item banking (CEFR/IELTS/TOPIK/JLPT), digital interactive learning media, and cross-cultural communicative mentorship.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)",
      "Unesa (Surabaya)",
      "Sanata Dharma (Yogyakarta)"
    ],
    "primaryCompetencies": [
      "communication",
      "social",
      "reflective"
    ],
    "secondaryCompetencies": [
      "structured",
      "collaboration",
      "creative"
    ],
    "probingTags": [
      "foreign_language_teaching",
      "tefl_pedagogy",
      "language_tutoring",
      "communicative_teaching",
      "cross_cultural_didactics",
      "interactive_language_media"
    ],
    "careerOpportunities": [
      "Guru Bahasa Asing Sekolah Menengah & Sekolah Berstandar Internasional",
      "Instruktur Persiapan Sertifikasi Bahasa Internasional (IELTS/TOEFL/JLPT/Goethe/TOPIK)",
      "Pengembang Kurikulum Bahasa & Materi Ajar di Platform EdTech Global",
      "Fasilitator Pelatihan Bahasa Perusahaan & Koordinator Program Pertukaran Pelajar"
    ],
    "careerOpportunities_en": [
      "Secondary & International School Foreign Language Teacher",
      "Certified International Language Proficiency Master Trainer",
      "EdTech Digital Foreign Language Curriculum Developer",
      "Corporate Language Trainer & International Exchange Coordinator"
    ],
    "keyCompetenciesDeveloped": [
      "Penerapan metode pengajaran komunikatif yang interaktif dan ramah pembelajar",
      "Perancangan kurikulum dan asesmen kemahiran berbahasa berbasis standar internasional",
      "Teknik fasilitasi kelas yang menumbuhkan rasa percaya diri siswa saat berbicara bahasa asing",
      "Pemanfaatan media multimedia dan teknologi digital untuk pembelajaran bahasa adaptif"
    ],
    "keyCompetenciesDeveloped_en": [
      "Interactive and learner-friendly communicative language teaching facilitation",
      "Curriculum and international proficiency assessment design",
      "Classroom techniques nurturing student confidence in foreign language speaking",
      "Multimedia and digital technology integration for adaptive language learning"
    ],
    "thingsToExplore": "Coba bantu seorang teman memahami aturan tata bahasa asing atau pelafalan yang sulit dengan cara yang seru dan mudah dipahami tanpa membuatnya takut salah.",
    "thingsToExplore_en": "Help a peer grasp a tricky foreign grammar rule or pronunciation using an engaging, accessible method without fear of mistakes.",
    "whyUnique": "Membuka pintu masa depan bagi pembelajar dengan memadukan kemahiran berbahasa asing dan ketulusan mendampingi orang lain bertumbuh.",
    "whyUnique_en": "Opens global doors for learners by merging foreign language mastery with genuine dedication to mentoring personal growth.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_ppkn",
    "name": "Pendidikan Pancasila dan Kewarganegaraan (PPKn)",
    "name_en": "Civic Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari nilai-nilai luhur falsafah Pancasila, konstitusi UUD 1945, hukum dan hak asasi manusia, pendidikan karakter antikorupsi, kebinekaan multikulturalisme, dan pembentukan warga negara yang cerdas dan bertanggung jawab (civic virtue).",
    "whatIsStudied_en": "Studies the philosophical tenets of Pancasila, the 1945 Constitution, human rights jurisprudence, anti-corruption character education, multicultural pluralism, and cultivating civic virtue in youth.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "UNS (Surakarta)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "communication"
    ],
    "secondaryCompetencies": [
      "structured",
      "leadership"
    ],
    "probingTags": [
      "civic_virtue",
      "pancasila_philosophy",
      "anti_corruption_education"
    ],
    "careerOpportunities": [
      "Guru PPKn Sekolah Menengah",
      "Widyaiswara / Fasilitator Pendidikan Karakter Bangsa (BPIP / Lemhannas)",
      "Spesialis Pendidikan Pemilih Pemula (KPU / Bawaslu)",
      "Peneliti Kebijakan Kewarganegaraan dan Hak Asasi Manusia"
    ],
    "careerOpportunities_en": [
      "Secondary Civic Education Teacher",
      "National Character Building Facilitator (BPIP/Lemhannas)",
      "Civic Electoral Literacy Specialist",
      "Human Rights Education Policy Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyelenggaraan simulasi musyawarah mufakat dan sidang parlemen siswa",
      "Desain proyek penguatan profil pelajar Pancasila (P5)",
      "Pendidikan nilai integritas kejujuran pencegah perilaku korupsi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Deliberative consensus and student parliamentary simulation facilitation",
      "Pancasila Student Character Pro-Social project design",
      "Experiential anti-corruption ethical integrity workshops"
    ],
    "thingsToExplore": "Rancang proyek bakti sosial siswa yang mempraktikkan langsung sila kedua dan kelima Pancasila di lingkungan sekitar sekolah.",
    "thingsToExplore_en": "Organize a student service-learning community initiative translating constitutional human rights into compassionate local aid.",
    "whyUnique": "Menjaga api persatuan bangsa dengan menanamkan nilai-nilai moral Pancasila dan cinta tanah air di sanubari generasi penerus.",
    "whyUnique_en": "Guards the moral soul of the Republic by instilling constitutional virtues, integrity, and patriotic unity.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_sejarah",
    "name": "Pendidikan Sejarah",
    "name_en": "History Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi berpikir historis (historical thinking skills), pemanfaatan museum dan situs sejarah sebagai sumber belajar terbuka, metode pengajaran sejarah bebas hafalan angka tahun, dan penanaman nilai kepahlawanan.",
    "whatIsStudied_en": "Studies historical thinking pedagogy (causality, continuity, evidence), utilizing museums and heritage monuments as living classrooms, narrative-based inquiry pedagogy, and fostering patriotic historical consciousness.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "reflective",
      "communication",
      "social"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "analytical"
    ],
    "probingTags": [
      "historical_thinking_pedagogy",
      "museum_learning",
      "historical_empathy"
    ],
    "careerOpportunities": [
      "Guru Sejarah Sekolah Menengah",
      "Pemandu Edukasi Museum & Cagar Budaya (Museum Educator)",
      "Pengembang Media Pembelajaran Sejarah Interaktif / Dokumenter",
      "Penulis Buku Pengayaan Sejarah"
    ],
    "careerOpportunities_en": [
      "Secondary School History Teacher",
      "Museum Educational Curator",
      "Interactive History Media & Documentary Producer",
      "Historical Educational Author"
    ],
    "keyCompetenciesDeveloped": [
      "Penerapan metode inkuiri sejarah menggunakan artefak dan surat kabar kuno",
      "Desain kegiatan karyawisata sejarah (Historical Field Trip) bermakna",
      "Pengembangan empati historis memahami latar belakang keputusan tokoh masa lalu"
    ],
    "keyCompetenciesDeveloped_en": [
      "Inquiry-based historical pedagogy utilizing primary archival artifacts",
      "Experiential historical field-trip educational curriculum design",
      "Historical empathy cultivation exercises analyzing past human dilemmas"
    ],
    "thingsToExplore": "Ajak siswa mewawancarai kakek-nenek mereka tentang bagaimana kehidupan masyarakat saat peristiwa bersejarah masa lalu.",
    "thingsToExplore_en": "Coach students to conduct oral family history interviews documenting firsthand memories of major national milestones.",
    "whyUnique": "Mengubah pelajaran sejarah dari sekadar hafalan tanggal yang membosankan menjadi petualangan meneladani kebijaksanaan para pendahulu.",
    "whyUnique_en": "Transforms history from tedious date memorization into an inspiring quest honoring ancestral courage and wisdom.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_geografi",
    "name": "Pendidikan Geografi",
    "name_en": "Geography Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi kecerdasan spasial siswa, pembuatan peta tematik edukatif menggunakan WebGIS sederhana, mitigasi bencana gempa-tsunami berbasis sekolah, dan pembelajaran lapangan bentang alam (field study geografi).",
    "whatIsStudied_en": "Studies spatial intelligence pedagogy, simplified classroom WebGIS thematic mapping, school-based disaster preparedness education, and geomorphological outdoor fieldwork instruction.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "spatial",
      "systems",
      "social"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "structured"
    ],
    "probingTags": [
      "spatial_pedagogy",
      "school_disaster_mitigation",
      "geographic_fieldwork"
    ],
    "careerOpportunities": [
      "Guru Geografi Sekolah Menengah",
      "Fasilitator Pendidikan Bencana Berbasis Sekolah (BPBD / BNPB)",
      "Pengembang Peta Edukatif & WebGIS Sekolah",
      "Konsultan Pendidikan Lingkungan Hidup"
    ],
    "careerOpportunities_en": [
      "Secondary Geography Teacher",
      "School Disaster Resilience Master Facilitator",
      "Educational WebGIS Curriculum Developer",
      "Environmental Education Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyelenggaraan simulasi tanggap darurat bencana gempa bumi di sekolah",
      "Pelatihan analisis peta kontur dan penggunaan kompas bidik lapangan",
      "Integrasi data citra satelit Google Earth ke dalam pembelajaran kelas"
    ],
    "keyCompetenciesDeveloped_en": [
      "School-wide earthquake and tsunami emergency evacuation drills",
      "Contour map reading and field navigation compass orientation instruction",
      "Google Earth satellite imagery classroom integration"
    ],
    "thingsToExplore": "Gunakan Google Earth untuk mengajak siswa terbang virtual mengamati patahan Lembang atau kawah gunung api di Indonesia.",
    "thingsToExplore_en": "Guide students on a virtual satellite fly-through exploring volcanic calderas and tectonic rift valleys.",
    "whyUnique": "Mendidik generasi yang memahami rumah buminya, mencintai kelestarian lingkungan, dan tangguh menghadapi bencana alam.",
    "whyUnique_en": "Educates youth to understand the geography of their planetary home and build community resilience against natural hazards.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_sosiologi_ips",
    "name": "Pendidikan Sosiologi & IPS",
    "name_en": "Sociology & Social Studies Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi interdisipliner ilmu-ilmu sosial (sosiologi, ekonomi, geografi, sejarah), pembelajaran berbasis proyek masalah sosial nyata (Service Learning), pencegahan intoleransi, dan pembentukan kepekaan sosial siswa.",
    "whatIsStudied_en": "Studies interdisciplinary social studies pedagogy, community-based service learning, social problem inquiry, tolerance advocacy, and fostering acute social empathy in students.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNS (Surakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "communication"
    ],
    "secondaryCompetencies": [
      "analytical",
      "collaboration"
    ],
    "probingTags": [
      "social_studies_pedagogy",
      "service_learning",
      "critical_social_empathy"
    ],
    "careerOpportunities": [
      "Guru Sosiologi & IPS Sekolah Menengah",
      "Fasilitator Proyek Pembelajaran Sosial (Project-Based Learning)",
      "Pengembang Kurikulum Ilmu Sosial Terpadu",
      "Konsultan Pemberdayaan Sosial Remaja"
    ],
    "careerOpportunities_en": [
      "Secondary Sociology & Social Studies Teacher",
      "Social Project-Based Learning Master Trainer",
      "Integrated Social Sciences Curriculum Author",
      "Youth Social Empowerment Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan mini-riset sosial lapangan yang dilakukan siswa di lingkungan pasar",
      "Fasilitasi debat kelas tentang solusi kemiskinan dan ketimpangan kota",
      "Penyusunan bahan ajar integratif sosiologi dan ekonomi keluarga"
    ],
    "keyCompetenciesDeveloped_en": [
      "Student-led market ethnography mini-field research design",
      "Facilitating respectful classroom debates on urban social equity",
      "Designing integrated cross-disciplinary social science learning modules"
    ],
    "thingsToExplore": "Ajak siswa melakukan survei kecil tentang pola konsumsi makanan di kantin sekolah untuk belajar tentang stratifikasi sosial.",
    "thingsToExplore_en": "Lead students in an observational inquiry project mapping consumption patterns in school canteens.",
    "whyUnique": "Membuka mata batin siswa agar peka terhadap dinamika sosial di sekitarnya dan berani menjadi agen perubahan yang adil.",
    "whyUnique_en": "Opens the minds and hearts of young learners to social realities, inspiring them to become agents of compassionate justice.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_agama_islam",
    "name": "Pendidikan Agama Islam (PAI)",
    "name_en": "Islamic Religious Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi pengajaran Al-Qur'an dan Hadis dengan metode tartil, akhlak terpuji (akhlak mulia), fikih ibadah praktis, penanaman moderasi beragama, dan strategi pengajaran nilai-nilai Islam rahmatan lil 'alamin di sekolah umum.",
    "whatIsStudied_en": "Studies Quranic pedagogy, ethical character building (Akhlaq), practical worship jurisprudence, religious moderation, and infusing inclusive Islamic values in mainstream schools.",
    "topInstitutions": [
      "UIN Sunan Kalijaga (Yogyakarta)",
      "UIN Syarif Hidayatullah (Jakarta)",
      "UPI (Bandung)",
      "UIN Sunan Ampel (Surabaya)"
    ],
    "primaryCompetencies": [
      "social",
      "reflective",
      "structured"
    ],
    "secondaryCompetencies": [
      "communication",
      "leadership"
    ],
    "probingTags": [
      "islamic_pedagogy",
      "religious_moderation",
      "character_akhlaq"
    ],
    "careerOpportunities": [
      "Guru Pendidikan Agama Islam (PAI) Sekolah Umum & Madrasah",
      "Konselor Spiritual dan Karakter Islami Remaja",
      "Pengembang Konten Digital Edukasi Islam Anak",
      "Widyaiswara Kemenag RI"
    ],
    "careerOpportunities_en": [
      "Islamic Religious Education Teacher",
      "Adolescent Spiritual Character Mentor",
      "Children Islamic Digital Content Creator",
      "Religious Education Master Trainer"
    ],
    "keyCompetenciesDeveloped": [
      "Metode cepat belajar membaca Al-Qur'an secara tartil dan menyenangkan",
      "Desain pembiasaan ibadah praktis (salat berjamaah dan sedekah sukarela)",
      "Penanaman wawasan moderasi beragama menangkal radikalisme remaja"
    ],
    "keyCompetenciesDeveloped_en": [
      "Interactive Quranic recitation fluency didactic methodology",
      "Experiential daily worship and voluntary charity habits cultivation",
      "Religious moderation curricular frameworks preventing youth extremism"
    ],
    "thingsToExplore": "Rancang kegiatan pesantren kilat Ramadan yang menyenangkan dan memotivasi siswa untuk gemar berbagi dengan anak yatim.",
    "thingsToExplore_en": "Design an inspiring youth Ramadan retreat blending reflective spiritual journaling with community soup-kitchen service.",
    "whyUnique": "Membimbing generasi muda menjadi pribadi beriman kokoh, berakhlak mulia, dan menebarkan kedamaian bagi seluruh alam.",
    "whyUnique_en": "Nurtures youth with deep spiritual integrity, noble moral character, and universal kindness toward all creation.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_manajemen_pemasaran_pariwisata",
    "name": "Pendidikan Manajemen Bisnis & Pemasaran Pariwisata",
    "name_en": "Tourism Marketing & Business Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi kejuruan bisnis dan pariwisata: kurikulum SMK Pariwisata/Pemasaran, manajemen kewirausahaan siswa, pemasaran destinasi wisata digital, dan kemitraan teaching factory dengan dunia industri perhotelan.",
    "whatIsStudied_en": "Studies vocational business and tourism education: vocational high school (SMK) curricula, student enterprise incubation, digital destination marketing, and industry teaching factory partnerships.",
    "topInstitutions": [
      "UPI (Bandung) (Program studi pelopor Pendidikan Manajemen Pemasaran Pariwisata)"
    ],
    "primaryCompetencies": [
      "social",
      "communication",
      "systems"
    ],
    "secondaryCompetencies": [
      "creative",
      "leadership"
    ],
    "probingTags": [
      "vocational_tourism_pedagogy",
      "teaching_factory",
      "destination_marketing_edu"
    ],
    "careerOpportunities": [
      "Guru SMK Pariwisata & Bisnis Daring Pemasaran",
      "Instruktur Pelatihan Vokasi Perhotelan & Tour Guide",
      "Pengelola Teaching Factory (TeFa) Sekolah Kejuruan",
      "Konsultan Kurikulum Vokasi Pariwisata"
    ],
    "careerOpportunities_en": [
      "Vocational Tourism & Marketing High School Teacher",
      "Hospitality Vocational Master Instructor",
      "School Teaching Factory (TeFa) General Manager",
      "Tourism Vocational Curriculum Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan model Teaching Factory selaras standar industri hotel berbintang",
      "Pelatihan teknik pramuwisata (guiding technique) dan public speaking wisata",
      "Perancangan simulasi agen perjalanan wisata digital (Online Travel Agent)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Industry-aligned hotel Teaching Factory curriculum structuring",
      "Professional tour guiding commentary and visitor management pedagogy",
      "Online Travel Agent (OTA) enterprise simulation setup"
    ],
    "thingsToExplore": "Bimbing siswa SMK membuat paket tur wisata kota (city tour) sejarah dan memasarkannya secara profesional di media sosial.",
    "thingsToExplore_en": "Coach vocational students to curate, price, and market an authentic historical heritage walking tour.",
    "whyUnique": "Mencetak tenaga pendidik profesional yang menyiapkan generasi muda terampil langsung terserap di industri pariwisata global.",
    "whyUnique_en": "Prepares visionary educators training skilled, highly employable youth for the flourishing global travel industry.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_matematika",
    "name": "Pendidikan Matematika",
    "name_en": "Mathematics Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi matematika realistik (RME / PMRI), remediasi kecemasan matematika (math anxiety), desain alat peraga manipulatif konkret, pengajaran pemecahan masalah olimpiade, dan integrasi software matematika (GeoGebra).",
    "whatIsStudied_en": "Studies Realistic Mathematics Education (RME), overcoming math anxiety, manipulative concrete didactic tools, Olympiad problem-solving heuristics, and dynamic GeoGebra visual integration.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNS (Surakarta)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "quantitative",
      "analytical",
      "social"
    ],
    "secondaryCompetencies": [
      "structured",
      "problem_solving"
    ],
    "probingTags": [
      "realistic_math_education",
      "geogebra_didactics",
      "overcoming_math_anxiety"
    ],
    "careerOpportunities": [
      "Guru Matematika SMP / SMA / SMK Unggulan",
      "Pelatih Tim Olimpiade Matematika Sains Sekolah (OSN)",
      "Pengembang Aplikasi & Game Pembelajaran Matematika Digital",
      "Penyusun Soal Standar Penalaran Kuantitatif"
    ],
    "careerOpportunities_en": [
      "Secondary Mathematics Master Teacher",
      "Mathematics Olympiad (OSN) Head Coach",
      "Digital Mathematics Learning Software Developer",
      "Quantitative Reasoning Exam Author"
    ],
    "keyCompetenciesDeveloped": [
      "Pemanfaatan software GeoGebra untuk memvisualisasikan geometri ruang dan kalkulus",
      "Penerapan metode Realistic Mathematics Education mengaitkan matematika dengan belanja di pasar",
      "Diagnosis miskonsepsi aljabar dan pecahan pada siswa"
    ],
    "keyCompetenciesDeveloped_en": [
      "GeoGebra dynamic 3D geometry and calculus visualization integration",
      "Realistic Mathematics Education (RME) connecting equations to real markets",
      "Algebraic misconception pedagogical diagnostics and intervention"
    ],
    "thingsToExplore": "Gunakan aplikasi GeoGebra untuk menunjukkan secara visual bagaimana rumus kurva parabola berubah ketika nilainya digeser.",
    "thingsToExplore_en": "Utilize GeoGebra to visually demonstrate how quadratic parabolic curves shift dynamically as variables adjust.",
    "whyUnique": "Mengubah matematika dari momok yang menakutkan menjadi permainan logika yang seru, indah, dan memberdayakan nalar.",
    "whyUnique_en": "Transforms mathematics from a feared chore into an empowering, beautiful, and joyful adventure in logical thinking.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_fisika",
    "name": "Pendidikan Fisika",
    "name_en": "Physics Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi inkuiri sains laboratorium fisika, pembuatan alat peraga eksperimen sederhana dari barang bekas, pemodelan simulasi komputer (PhET Interactive Simulations), dan pembongkaran miskonsepsi mekanika & kelistrikan.",
    "whatIsStudied_en": "Studies laboratory inquiry physics pedagogy, low-cost experimental apparatus design, PhET computer simulation integration, and unseating persistent mechanics and electricity misconceptions.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "analytical",
      "social"
    ],
    "secondaryCompetencies": [
      "quantitative",
      "problem_solving"
    ],
    "probingTags": [
      "phet_simulations",
      "inquiry_physics_lab",
      "hands_on_physics_props"
    ],
    "careerOpportunities": [
      "Guru Fisika SMA / SMK",
      "Instruktur Laboratorium Eksperimen Fisika Sains",
      "Pengembang Konten Video Eksperimen Sains Edukatif",
      "Pelatih Tim Olimpiade Fisika Sekolah"
    ],
    "careerOpportunities_en": [
      "Secondary School Physics Teacher",
      "Physics Laboratory Didactics Specialist",
      "Science Experiment Educational Video Producer",
      "Physics Olympiad Coach"
    ],
    "keyCompetenciesDeveloped": [
      "Penyelenggaraan praktikum fisika berbasis guided inquiry di laboratorium",
      "Pemanfaatan simulasi PhET Colorado untuk menjelaskan medan listrik dan partikel atom",
      "Pembuatan roket air sederhana untuk mengajarkan hukum III Newton"
    ],
    "keyCompetenciesDeveloped_en": [
      "Guided inquiry laboratory physics experimentation facilitation",
      "PhET Colorado interactive simulation integration for electromagnetism",
      "DIY water-rocket engineering demonstrating Newton's third law of motion"
    ],
    "thingsToExplore": "Buat eksperimen roket air menggunakan botol plastik bekas dan pompa sepeda untuk mendemonstrasikan hukum aksi-reaksi Newton.",
    "thingsToExplore_en": "Build a bottle rocket using a bicycle pump to vividly demonstrate Newton's action-reaction law in the school yard.",
    "whyUnique": "Membimbing siswa memahami hukum-hukum agung alam semesta melalui eksperimen nyata yang memukau mata dan pikiran.",
    "whyUnique_en": "Guides students to discover the magnificent laws of the cosmos through hands-on experiments that awaken wonder.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_biologi",
    "name": "Pendidikan Biologi",
    "name_en": "Biology Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari teknik pembuatan preparat mikroskopis, herbarium dan insektarium sekolah, pembelajaran lapangan ekologi alam terbuka (outdoor biology learning), etika sains hayati (bioetika), dan pengajaran genetika molekuler.",
    "whatIsStudied_en": "Studies biological specimen microscopy preparation, classroom herbarium/insect collections, outdoor field ecology pedagogy, bioethics education, and molecular genetics instructional frameworks.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "social"
    ],
    "secondaryCompetencies": [
      "reflective",
      "structured"
    ],
    "probingTags": [
      "microscopy_preparation",
      "outdoor_biology_fieldwork",
      "biodiversity_herbarium"
    ],
    "careerOpportunities": [
      "Guru Biologi SMA / MA",
      "Pengelola Laboratorium Biologi & Kebun Percobaan Sekolah",
      "Edukator Kebun Raya / Taman Safari / Museum Hayati",
      "Penulis Buku Biologi Populer"
    ],
    "careerOpportunities_en": [
      "Secondary School Biology Teacher",
      "School Botanical Garden & Bio-Lab Manager",
      "Botanical Gardens & Zoo Science Educator",
      "Popular Science Biology Author"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik isolasi DNA sederhana menggunakan buah pepaya dan deterjen di kelas",
      "Pembuatan awetan basah dan kering spesimen tumbuhan (herbarium)",
      "Desain pembelajaran ekosistem di kolam dan kebun sekolah"
    ],
    "keyCompetenciesDeveloped_en": [
      "DIY fruit DNA extraction classroom demonstration using household enzymes",
      "Herbarium and insect specimen botanical preservation curation",
      "School pond micro-ecosystem exploration lesson architecture"
    ],
    "thingsToExplore": "Ajak siswa mengamati setetes air kolam di bawah mikroskop dan saksikan bagaimana mereka takjub melihat protozoa yang berenang lincah.",
    "thingsToExplore_en": "Guide students to examine pond water under a microscope, sparking wonder as lively protozoan ecosystems appear.",
    "whyUnique": "Menumbuhkan rasa takjub dan cinta mendalam pada keajaiban kehidupan seluruh makhluk hidup ciptaan Tuhan.",
    "whyUnique_en": "Ignites profound reverence and love for the sacred complexity of living organisms and fragile ecosystems.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_kimia",
    "name": "Pendidikan Kimia",
    "name_en": "Chemistry Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari keselamatan kerja laboratorium kimia sekolah, pedagogi kimia hijau (green chemistry education), eksperimen kimia mikro (microscale chemistry), visualisasi molekul 3D, dan pembongkaran miskonsepsi ikatan kimia.",
    "whatIsStudied_en": "Studies high school chemical laboratory safety, green chemistry didactics, microscale micro-chemistry experiments, 3D molecular geometry visualization, and resolving chemical bonding misconceptions.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "social"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "spatial"
    ],
    "probingTags": [
      "green_chemistry_edu",
      "chemical_lab_safety",
      "microscale_experiments"
    ],
    "careerOpportunities": [
      "Guru Kimia SMA / SMK Kimia Industri",
      "Instruktur Laboratorium Kimia dan Keselamatan Bahan Berbahaya",
      "Pengembang Perangkat Pembelajaran Model Molekul Virtual",
      "Pelatih Tim Olimpiade Kimia Sekolah"
    ],
    "careerOpportunities_en": [
      "Secondary School Chemistry Teacher",
      "School Chemical Safety Officer",
      "Virtual 3D Molecular Simulation Developer",
      "Chemistry Olympiad Coach"
    ],
    "keyCompetenciesDeveloped": [
      "Penyelenggaraan praktikum kimia skala mikro hemat bahan kimia (microscale chemistry)",
      "Visualisasi bentuk orbital dan geometri molekul menggunakan model plastisin/VSEPR",
      "Penerapan prinsip kimia hijau menggunakan indikator asam-basa alami (kunyit/kubis ungu)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Microscale chemistry experimentation reducing chemical laboratory waste",
      "3D VSEPR molecular geometry tactile modeling",
      "Green chemistry experiments utilizing natural turmeric and cabbage pH indicators"
    ],
    "thingsToExplore": "Gunakan ekstrak kunyit atau air rebusan kubis ungu untuk menguji tingkat keasaman cairan sabun dan cuka dapur di rumah.",
    "thingsToExplore_en": "Use purple cabbage water as a natural pH indicator showing vibrant color shifts from vinegar to soap.",
    "whyUnique": "Menyingkap keajaiban transformasi zat dan partikel atomik dengan eksperimen yang aman, ramah lingkungan, dan mempesona.",
    "whyUnique_en": "Reveals the mesmerizing molecular transformations of matter through safe, green, and inspiring experiments.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_ipa",
    "name": "Pendidikan Ilmu Pengetahuan Alam (IPA)",
    "name_en": "Integrated Science Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari integrasi sains tematik (fisika, kimia, biologi, bumi-antariksa) untuk siswa SMP, pembelajaran berbasis STEM (Science, Technology, Engineering, Math), proyek inkuiri sains kontekstual, dan literasi sains PISA.",
    "whatIsStudied_en": "Studies integrated secondary science curricula (physics, chemistry, biology, earth sciences), interdisciplinary STEM pedagogy, contextual science inquiry projects, and PISA scientific literacy frameworks.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "scientific",
      "curiosity",
      "social"
    ],
    "secondaryCompetencies": [
      "systems",
      "problem_solving"
    ],
    "probingTags": [
      "stem_integrated_pedagogy",
      "pisa_science_literacy",
      "thematic_science_projects"
    ],
    "careerOpportunities": [
      "Guru IPA Terpadu Sekolah Menengah Pertama (SMP / MTs)",
      "Koordinator Pembelajaran Proyek STEM Sekolah",
      "Pengembang Modul dan Kit Praktikum Sains Berbasis Lingkungan",
      "Konsultan Kurikulum Sains Terpadu"
    ],
    "careerOpportunities_en": [
      "Middle School Integrated Science Teacher",
      "School STEM Learning Coordinator",
      "Contextual Hands-On Science Kit Developer",
      "Integrated Science Curriculum Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan proyek sains interdisipliner (misalnya membuat filter air sederhana dari pasir dan arang)",
      "Pengembangan soal penalaran sains kontekstual berstandar PISA",
      "Fasilitasi pameran karya sains (science fair) siswa"
    ],
    "keyCompetenciesDeveloped_en": [
      "Integrated STEM engineering challenge design (e.g. bio-sand charcoal water filtration)",
      "PISA-standard contextual scientific reasoning assessment drafting",
      "School Science Fair student project exhibition mentorship"
    ],
    "thingsToExplore": "Bimbing siswa membuat panel pemanas air tenaga surya mini dari kotak kardus bekas dan selang hitam.",
    "thingsToExplore_en": "Mentor students to build a cardboard solar thermal water heater demonstrating clean thermodynamic energy.",
    "whyUnique": "Membuka rasa ingin tahu alami anak-anak terhadap rahasia alam semesta melalui petualangan sains terpadu yang seru.",
    "whyUnique_en": "Awakens innate childhood curiosity toward planetary wonders through integrated, playful hands-on scientific discovery.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_ilmu_komputer",
    "name": "Pendidikan Ilmu Komputer / Informatika",
    "name_en": "Computer Science & Informatics Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi computational thinking (dekomposisi, abstraksi, pengenalan pola, algoritma), kurikulum informatika sekolah (Scratch, Python, Blockly), pengajaran keamanan berinternet (cyber safety), dan robotika edukasi.",
    "whatIsStudied_en": "Studies computational thinking pedagogy (decomposition, pattern recognition, abstraction, algorithms), school coding curricula (Scratch, Python), digital cyber citizenship, and educational robotics.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)"
    ],
    "primaryCompetencies": [
      "systems",
      "problem_solving",
      "social"
    ],
    "secondaryCompetencies": [
      "analytical",
      "creative"
    ],
    "probingTags": [
      "computational_thinking_pedagogy",
      "scratch_python_teaching",
      "educational_robotics"
    ],
    "careerOpportunities": [
      "Guru Informatika / Komputer SMP, SMA, SMK",
      "Instruktur Sekolah Koding Anak (Coding School for Kids)",
      "Pengembang Kurikulum Literasi Komputasi & AI Sekolah",
      "Pelatih Tim Olimpiade Informatika Sekolah (TOKI)"
    ],
    "careerOpportunities_en": [
      "Secondary Informatics & Computer Science Teacher",
      "Children Coding Academy Master Instructor",
      "K-12 AI & Computational Literacy Author",
      "Informatics Olympiad Coach"
    ],
    "keyCompetenciesDeveloped": [
      "Pengajaran konsep algoritma menggunakan pemrograman visual berbasis blok (Scratch)",
      "Penyusunan tantangan computational thinking Bebras untuk siswa",
      "Perakitan robot edukatif sederhana berbasis Arduino untuk melatih logika berpikir"
    ],
    "keyCompetenciesDeveloped_en": [
      "Visual block-based programming (Scratch) algorithmic pedagogy",
      "Bebras computational thinking challenge curriculum integration",
      "Arduino educational robotics assembly coaching fostering mechanical logic"
    ],
    "thingsToExplore": "Ajak siswa membuat game animasi sederhana di Scratch tentang seekor kucing yang menghindari rintangan.",
    "thingsToExplore_en": "Guide students to code a fun interactive maze game on Scratch, introducing conditional logic seamlessly.",
    "whyUnique": "Mempersiapkan generasi masa depan yang bukan sekadar menjadi konsumen teknologi, melainkan pencipta teknologi cerdas.",
    "whyUnique_en": "Prepares young minds to graduate from passive tech consumers into empowered, ethical creators of technology.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_seni_rupa",
    "name": "Pendidikan Seni Rupa & Kerajinan",
    "name_en": "Visual Arts Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi seni ekspresi visual anak, teknik menggambar bentuk dan melukis cat air/minyak, kerajinan tangan tekstil & batik sekolah, apresiasi karya seni rupa nusantara, dan kurasi pameran seni siswa.",
    "whatIsStudied_en": "Studies expressive visual arts pedagogy, drawing and painting techniques, textile and batik crafts, traditional archipelagic art appreciation, and curating school art exhibitions.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)",
      "UNS (Surakarta)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "social"
    ],
    "secondaryCompetencies": [
      "reflective",
      "communication"
    ],
    "probingTags": [
      "visual_arts_pedagogy",
      "batik_craft_teaching",
      "school_art_exhibition"
    ],
    "careerOpportunities": [
      "Guru Seni Budaya / Seni Rupa Sekolah Menengah",
      "Instruktur Studio Seni Lukis dan Kerajinan Anak",
      "Kurator Pameran Karya Seni Pelajar",
      "Pengembang Produk Kerajinan Edukatif"
    ],
    "careerOpportunities_en": [
      "Secondary Visual Arts Teacher",
      "Children Art Studio Instructor",
      "Student Fine Arts Exhibition Curator",
      "Artistic Educational Craft Developer"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik stimulasi imajinasi visual anak bebas dari rasa takut salah",
      "Pengajaran teknik dasar membatik cap dan tulis di sekolah",
      "Penyelenggaraan pameran galeri seni karya siswa di aula sekolah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Nurturing uninhibited visual self-expression without fear of artistic mistakes",
      "Traditional batik wax-resist dyeing techniques classroom instruction",
      "Curating student retrospective visual art gallery exhibitions"
    ],
    "thingsToExplore": "Selenggarakan pameran karya lukisan dan kerajinan siswa di selasar sekolah dan undang para orang tua untuk mengapresiasinya.",
    "thingsToExplore_en": "Curate an exhibition where every student presents a personal artwork, celebrating creative diversity.",
    "whyUnique": "Membebaskan imajinasi, kepekaan rasa, dan keindahan jiwa anak-anak melalui goresan kuas dan warna ekspresi.",
    "whyUnique_en": "Liberates imagination, aesthetic sensitivity, and emotional wellness through the liberating power of art.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_seni_musik_tari",
    "name": "Pendidikan Seni Tari & Musik",
    "name_en": "Performing Arts Education (Music & Dance)",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi musik dan tari: solfeggio (latihan pendengaran nada), teknik vokal paduan suara sekolah, aransemen ansambel musik gamelan/angklung, koreografi tari kreasi nusantara, dan tata panggung pertunjukan seni.",
    "whatIsStudied_en": "Studies performing arts pedagogy: ear training, school choral conducting, traditional gamelan/angklung ensemble arranging, contemporary Indonesian dance choreography, and school theatrical staging.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "ISI Yogyakarta",
      "Universitas Negeri Malang (UM)"
    ],
    "primaryCompetencies": [
      "creative",
      "social",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "communication",
      "reflective"
    ],
    "probingTags": [
      "music_pedagogy",
      "dance_choreography_edu",
      "choral_conducting"
    ],
    "careerOpportunities": [
      "Guru Seni Musik & Tari Sekolah Menengah",
      "Pelatih Paduan Suara & Orkestra Sekolah",
      "Koreografer Tari Tradisi dan Kreasi Sekolah",
      "Direktur Musik dan Seni Pertunjukan Sekolah"
    ],
    "careerOpportunities_en": [
      "Secondary Music & Dance Teacher",
      "School Choir & Orchestra Conductor",
      "School Dance Ensemble Choreographer",
      "School Performing Arts Director"
    ],
    "keyCompetenciesDeveloped": [
      "Pelatihan harmonisasi vokal paduan suara siswa multisuara (SATB)",
      "Pengajaran instrumen musik tradisional gamelan dan angklung secara kolaboratif",
      "Penyusunan gerak tari bertema cerita rakyat nusantara"
    ],
    "keyCompetenciesDeveloped_en": [
      "Four-part (SATB) school choir vocal harmonization coaching",
      "Collaborative traditional Gamelan and Angklung ensemble instruction",
      "Choreographing narrative youth dance pieces based on Indonesian folklore"
    ],
    "thingsToExplore": "Bimbing tim paduan suara sekolah menyanyikan lagu daerah Indonesia dengan aransemen 3 suara yang harmonis.",
    "thingsToExplore_en": "Lead a school ensemble performing a traditional Indonesian folk song with three-part harmony.",
    "whyUnique": "Menghidupkan harmoni rasa, irama kebersamaan, dan kelenturan tubuh yang menyatukan jiwa siswa dalam alunan seni pertunjukan.",
    "whyUnique_en": "Brings rhythmic harmony, collaborative camaraderie, and expressive bodily joy to student communities.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pjok",
    "name": "Pendidikan Jasmani, Kesehatan, dan Rekreasi (PJOK)",
    "name_en": "Physical & Health Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi kebugaran jasmani, pembentukan karakter sportivitas fair-play, keterampilan motorik cabang olahraga (atletik, senam, permainan bola), pertolongan pertama pada kecelakaan (P3K) olahraga, dan edukasi pola hidup sehat.",
    "whatIsStudied_en": "Studies fitness pedagogy, sportsmanship character education, athletic motor development, first aid for sports injuries, and healthy active lifestyle advocacy.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "UNJ (Jakarta)",
      "Universitas Negeri Malang (UM)",
      "Unesa (Surabaya)"
    ],
    "primaryCompetencies": [
      "social",
      "structured",
      "leadership"
    ],
    "secondaryCompetencies": [
      "collaboration",
      "problem_solving"
    ],
    "probingTags": [
      "physical_fitness_pedagogy",
      "sportsmanship_fairplay",
      "sports_first_aid"
    ],
    "careerOpportunities": [
      "Guru PJOK Sekolah Dasar / Menengah",
      "Pelatih Tim Olahraga Sekolah (Basket, Futsal, Atletik)",
      "Instruktur Kebugaran Jasmani dan Rekreasi Masyarakat",
      "Koordinator Kesehatan Sekolah (UKS)"
    ],
    "careerOpportunities_en": [
      "Physical & Health Education Teacher",
      "School Sports Team Head Coach",
      "Community Recreational Fitness Instructor",
      "School Health Unit (UKS) Coordinator"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan aktivitas jasmani inklusif yang melibatkan semua siswa tanpa diskriminasi kemampuan",
      "Penanaman nilai kepemimpinan, kerja sama tim, dan kejujuran fair-play di lapangan",
      "Pengukuran indeks kebugaran jasmani Indonesia (TKJI) secara berkala"
    ],
    "keyCompetenciesDeveloped_en": [
      "Inclusive physical game design ensuring every child participates joyfully",
      "Instilling teamwork, gritty resilience, and sportsmanship on the court",
      "Indonesian Physical Fitness Test (TKJI) standardized student assessment"
    ],
    "thingsToExplore": "Rancang permainan estafet berkelompok yang menuntut kerja sama strategi dan kekompakan seluruh anggota tim.",
    "thingsToExplore_en": "Organize a cooperative obstacle relay game emphasizing mutual encouragement over winning at all costs.",
    "whyUnique": "Membangun tubuh yang sehat bugar dan jiwa ksatria yang sportif: Mens sana in corpore sano.",
    "whyUnique_en": "Cultivates vibrant bodily health and noble sportsmanship: a sound mind in a sound body.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "edu_pend_teknik_otomotif",
    "name": "Pendidikan Teknik Otomotif & Kejuruan",
    "name_en": "Automotive Vocational Technology Education",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Pendidikan & Keguruan",
    "subCluster_en": "Education & Pedagogy",
    "whatIsStudied": "Mempelajari pedagogi kejuruan otomotif (didaktik kejuruan): sistem injeksi bahan bakar elektronik (EFI), sistem kelistrikan bodi kendaraan, transmisi otomatis, konversi motor listrik (EV conversion), dan manajemen bengkel kerja SMK.",
    "whatIsStudied_en": "Studies vocational automotive didactics, electronic fuel injection (EFI), automotive chassis electronics, automatic transmissions, EV motor conversion, and vocational workshop safety management.",
    "topInstitutions": [
      "UPI (Bandung)",
      "UNY (Yogyakarta)",
      "Universitas Negeri Malang (UM)",
      "UNJ (Jakarta)",
      "Universitas Negeri Padang (UNP)"
    ],
    "primaryCompetencies": [
      "systems",
      "problem_solving",
      "structured"
    ],
    "secondaryCompetencies": [
      "social",
      "spatial"
    ],
    "probingTags": [
      "automotive_didactics",
      "ev_conversion_pedagogy",
      "smk_workshop_mgmt"
    ],
    "careerOpportunities": [
      "Guru Produktif SMK Jurusan Teknik Otomotif / Kendaraan Ringan",
      "Kepala Bengkel Praktik Kejuruan Sekolah",
      "Instruktur Balai Latihan Kerja (BLK) Pemerintah",
      "Technical Trainer di Agen Tunggal Pemegang Merek (ATPM)"
    ],
    "careerOpportunities_en": [
      "Vocational Automotive High School Teacher",
      "Vocational Workshop General Manager",
      "Government Vocational Training Instructor",
      "Automotive OEM Technical Trainer"
    ],
    "keyCompetenciesDeveloped": [
      "Pengajaran teknik diagnosis masalah mesin menggunakan scanner OBD-II",
      "Pelatihan bongkar-pasang transmisi dan overhaul mesin presisi bagi siswa",
      "Penerapan standar keselamatan kerja bengkel berstandar industri (5S / 5R)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Automotive diagnostic trouble shooting using computerized OBD-II tools",
      "Engine overhaul and precision transmission rebuild instruction",
      "Industrial 5S workshop organization and safety standard enforcement"
    ],
    "thingsToExplore": "Bimbing siswa SMK merakit atau mengonversi sebuah sepeda motor bensin tua menjadi motor listrik ramah lingkungan.",
    "thingsToExplore_en": "Mentor vocational students retrofitting an old moped engine into a clean battery electric commuter vehicle.",
    "whyUnique": "Melahirkan mekanik dan teknisi unggul berstandar industri global yang menjadi tulang punggung mobilitas bangsa.",
    "whyUnique_en": "Prepares world-class vocational master technicians driving the mechanical mobility of the nation.",
    "disciplineCluster": "Pendidikan dan Keguruan",
    "disciplineCluster_en": "Education & Teacher Training"
  },
  {
    "id": "art_seni_rupa_murni",
    "name": "Seni Rupa Murni",
    "name_en": "Fine Arts (Painting & Sculpture)",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari seni lukis kanvas, seni patung tiga dimensi, seni grafis cetak manual (printmaking), seni instalasi kontemporer, anatomi plastis seniman, teori estetika posmodern, dan eksplorasi material seni eksperimental.",
    "whatIsStudied_en": "Studies canvas painting, 3D sculpture, manual printmaking, contemporary installation art, human artistic anatomy, postmodern aesthetic philosophy, and avant-garde material exploration.",
    "topInstitutions": [
      "Institut Seni Indonesia (ISI) Yogyakarta",
      "ITB (Bandung) (FSRD)",
      "Institut Kesenian Jakarta (IKJ)",
      "ISI Surakarta",
      "ISI Denpasar"
    ],
    "primaryCompetencies": [
      "creative",
      "reflective",
      "spatial"
    ],
    "secondaryCompetencies": [
      "persistence",
      "curiosity"
    ],
    "probingTags": [
      "canvas_painting",
      "sculpture_installation",
      "printmaking_fineart"
    ],
    "careerOpportunities": [
      "Seniman Profesional (Pelukis / Pemahat / Artist)",
      "Kurator Galeri Seni Kontemporer",
      "Art Director Proyek Kreatif Budaya",
      "Restorator Konservasi Lukisan Bersejarah"
    ],
    "careerOpportunities_en": [
      "Professional Fine Artist",
      "Contemporary Art Gallery Curator",
      "Creative Cultural Art Director",
      "Historic Painting Conservator"
    ],
    "keyCompetenciesDeveloped": [
      "Penguasaan teknik cat minyak, akrilik, dan medium campuran (mixed media)",
      "Eksplorasi pembuatan patung dengan teknik cor logam, pahat kayu, dan batu",
      "Penyusunan konsep artistik dan pameran tunggal (solo exhibition)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Mastery of oil, acrylic, and mixed-media painting techniques",
      "Sculptural casting, stone carving, and wood assemblage techniques",
      "Artistic conceptual statement drafting and solo gallery curation"
    ],
    "thingsToExplore": "Buat sebuah karya seni ekspresi di atas kanvas kecil yang menggambarkan perasaanmu hari ini tanpa menggunakan kata-kata.",
    "thingsToExplore_en": "Create an expressive artwork translating an unspoken emotion into textured color and form on canvas.",
    "whyUnique": "Pencarian kebebasan jiwa dan ekspresi estetik terdalam yang menyentuh nurani dan membuka perenungan manusia.",
    "whyUnique_en": "A fearless quest into raw visual expression touching the innermost contemplation of the human soul.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_seni_kriya",
    "name": "Seni Kriya (Crafts & Tekstil)",
    "name_en": "Crafts & Textile Arts",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari kriya tekstil nusantara (batik, tenun ikat, songket), kriya keramik glasir suhu tinggi, kriya kayu ukir, kriya logam perhiasan, dan sintesis kerajinan tradisi dengan desain produk kontemporer.",
    "whatIsStudied_en": "Studies textile crafts (batik, ikat, songket weaving), high-fire glazed ceramics, woodcarving, jewelry metalsmithing, and fusing ancestral crafts with modern designer products.",
    "topInstitutions": [
      "ISI Yogyakarta",
      "ITB (Bandung)",
      "ISI Surakarta",
      "ISI Denpasar"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "persistence"
    ],
    "secondaryCompetencies": [
      "structured",
      "reflective"
    ],
    "probingTags": [
      "textile_weaving_batik",
      "ceramic_glaze",
      "metalsmithing_jewelry"
    ],
    "careerOpportunities": [
      "Desainer Kriya Tekstil & Fashion Etnik",
      "Ceramicist & Pemilik Studio Keramik Seni",
      "Jewelry Designer Perhiasan Logam Mulia",
      "Kurator Produk Kriya Kerajinan Ekspor"
    ],
    "careerOpportunities_en": [
      "Textile & Ethnic Fashion Craft Designer",
      "Art Ceramicist & Studio Owner",
      "Precious Jewelry Designer",
      "Craft Export Design Curator"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik pewarnaan alami tekstil menggunakan indigo dan kulit kayu",
      "Pembentukan keramik menggunakan teknik meja putar dan pembakaran glasir",
      "Desain perhiasan perak dan tembaga dengan teknik filigri halus"
    ],
    "keyCompetenciesDeveloped_en": [
      "Natural botanical textile dyeing utilizing indigo and plant barks",
      "Ceramic wheel-throwing and high-temperature kiln glaze firing",
      "Fine filigree jewelry metalsmithing in silver and brass"
    ],
    "thingsToExplore": "Cobalah membuat cangkir keramik tanah liat sederhana dengan tanganmu sendiri dan rasakan sentuhan material bumi yang lentur.",
    "thingsToExplore_en": "Shape a simple clay vessel on a potter's wheel, connecting with the elemental earth beneath your hands.",
    "whyUnique": "Menghidupkan kembali kearifan tangan terampil para empu nusantara dalam karya fungsional bernilai seni tinggi.",
    "whyUnique_en": "Breathes living contemporary elegance into centuries of artisanal craftsmanship and natural materials.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_seni_tari",
    "name": "Seni Tari & Koreografi",
    "name_en": "Dance & Choreography",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari wiraga, wirama, wirasa tari tradisional nusantara (Jawa, Bali, Sunda, Minang), koreografi tari kontemporer, dramaturgi panggung pertunjukan, improvisasi gerak tubuh, dan manajemen produksi tari.",
    "whatIsStudied_en": "Studies traditional classical dance (Javanese, Balinese, Sundanese, Sumatran), contemporary choreography, bodily kinesphere improvisation, stage dramaturgy, and dance production management.",
    "topInstitutions": [
      "ISI Surakarta",
      "ISI Yogyakarta",
      "ISI Denpasar",
      "Institut Kesenian Jakarta (IKJ)",
      "ISI Padangpanjang"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "persistence",
      "reflective"
    ],
    "probingTags": [
      "dance_choreography",
      "traditional_indonesian_dance",
      "stage_dramaturgy"
    ],
    "careerOpportunities": [
      "Koreografer Tari Profesional",
      "Penari Pertunjukan Tari Internasional",
      "Art Director Teater Musikal & Pertunjukan Kolosal",
      "Peneliti Antropologi Tari Nusantara"
    ],
    "careerOpportunities_en": [
      "Professional Choreographer",
      "International Touring Dance Performer",
      "Musical Theater & Stage Art Director",
      "Dance Anthropologist"
    ],
    "keyCompetenciesDeveloped": [
      "Penguasaan ragam gerak tari klasik istana dan tari rakyat nusantara",
      "Penciptaan karya koreografi kontemporer bertema isu kemanusiaan",
      "Penataan tata lampu, kostum, dan iringan musik pertunjukan tari"
    ],
    "keyCompetenciesDeveloped_en": [
      "Mastery of classical royal court and folk regional dance vocabularies",
      "Choreographing contemporary movement pieces addressing social themes",
      "Lighting, costume, and sonic score integration for theater stages"
    ],
    "thingsToExplore": "Amati kehalusan gerak jari dan lirikan mata (seledet) penari Bali yang memancarkan energi spiritual yang luar biasa.",
    "thingsToExplore_en": "Observe the subtle eye movements (seledet) and finger vibrations in classical Balinese dance evoking sacred energy.",
    "whyUnique": "Merayakan keindahan tubuh manusia sebagai bait puisi bergerak yang menceritakan mitos, sejarah, dan emosi jiwa.",
    "whyUnique_en": "Celebrates the human body as living moving poetry narrating cultural myths, history, and spiritual devotion.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_seni_musik",
    "name": "Seni Musik & Komposisi",
    "name_en": "Music & Composition",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari teori harmoni musik barat dan modal nusantara (karawitan), orkestrasi simfoni, aransemen musik film (film scoring), teknik instrumen mayor klasik/jazz, rekaman audio studio digital (DAW), dan komposisi musik kontemporer.",
    "whatIsStudied_en": "Studies Western and traditional modal music theory, orchestral scoring, cinematic film composition, classical/jazz performance mastery, digital audio recording (DAW), and contemporary composition.",
    "topInstitutions": [
      "ISI Yogyakarta",
      "Institut Kesenian Jakarta (IKJ)",
      "Universitas Negeri Yogyakarta (UNY)",
      "Universitas Pelita Harapan (UPH)"
    ],
    "primaryCompetencies": [
      "creative",
      "reflective",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "structured",
      "communication"
    ],
    "probingTags": [
      "film_scoring",
      "orchestral_composition",
      "daw_music_production"
    ],
    "careerOpportunities": [
      "Komposer Musik Film & Iklan (Film Scorer)",
      "Musisi / Solois Orkestra Simfoni",
      "Music Producer & Arranger di Industri Musik",
      "Sound Designer Game dan Animasi"
    ],
    "careerOpportunities_en": [
      "Film & Media Music Composer",
      "Symphony Orchestra Performer",
      "Commercial Music Producer & Arranger",
      "Interactive Gaming Sound Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Orkestrasi partitur musik instrumen akustik lengkap (Sibelius / Dorico)",
      "Produksi musik digital multi-track pada DAW (Logic Pro, Ableton, Cubase)",
      "Penciptaan komposisi musik eksperimental memadukan instrumen etnik dan modern"
    ],
    "keyCompetenciesDeveloped_en": [
      "Full acoustic orchestral score notation and arrangement (Sibelius)",
      "Multi-track DAW digital production and mixing (Logic Pro/Ableton)",
      "Fusion composition blending traditional gamelan modes with modern synths"
    ],
    "thingsToExplore": "Dengarkan musik tema film (seperti Star Wars atau film Indonesia) dan perhatikan bagaimana instrumen musik membangun emosi tegang atau haru.",
    "thingsToExplore_en": "Listen closely to a cinematic movie score, identifying how specific instruments evoke tension, sorrow, or triumph.",
    "whyUnique": "Bahasa universal tanpa kata yang menembus batasan suku dan bangsa, langsung berbicara ke dasar lubuk hati manusia.",
    "whyUnique_en": "The universal wordless language transcending human borders to converse directly with the human heart.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_dkv",
    "name": "Desain Komunikasi Visual (DKV)",
    "name_en": "Visual Communication Design (VCD)",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari tipografi, perancangan identitas visual merek (branding identity), desain antarmuka digital (UI/UX), ilustrasi digital, desain kemasan produk (packaging), motion graphics, dan periklanan kreatif.",
    "whatIsStudied_en": "Studies typography, corporate brand identity, UI/UX interaction design, digital illustration, consumer packaging design, motion graphic design, and integrated visual advertising.",
    "topInstitutions": [
      "ITB (Bandung) (FSRD ITB)",
      "Binus University (Jakarta)",
      "ISI Yogyakarta",
      "Universitas Multimedia Nusantara (UMN)",
      "Telkom University (Bandung)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "communication",
      "systems"
    ],
    "probingTags": [
      "branding_identity",
      "ui_ux_design",
      "motion_graphics"
    ],
    "careerOpportunities": [
      "Creative Director & Art Director di Creative Agency",
      "Product UI/UX Designer di Perusahaan Teknologi",
      "Brand Identity Designer Spesialis Logo & Tipografi",
      "Motion Graphic Designer & Digital Illustrator"
    ],
    "careerOpportunities_en": [
      "Creative Director / Art Director",
      "Lead UI/UX Product Designer",
      "Brand Identity & Typographic Designer",
      "Motion Graphics Designer & Illustrator"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan sistem identitas merek lengkap (Brand Guidelines)",
      "Pembuatan prototipe interaktif antarmuka aplikasi mobile (Figma)",
      "Eksplorasi tipografi kustom dan animasi gerak dua dimensi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Comprehensive brand guidelines and visual identity system architecture",
      "High-fidelity mobile UI/UX interactive prototyping in Figma",
      "Custom display typography and 2D kinetic motion design"
    ],
    "thingsToExplore": "Perhatikan logo-logo terkenal di sekitarmu dan telaah mengapa bentuk geometris dan warnanya begitu mudah diingat.",
    "thingsToExplore_en": "Examine why minimalist corporate logos imprint themselves permanently on consumer subconscious memory.",
    "whyUnique": "Mengubah gagasan rumit menjadi bahasa visual yang memikat, berdaya pikat tinggi, dan menggerakkan tindakan.",
    "whyUnique_en": "Transforms complex concepts into striking visual languages that captivate attention and ignite human action.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_desain_interior",
    "name": "Desain Interior",
    "name_en": "Interior Design",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari penataan ruang dalam gedung: ergonomi manusia, pemilihan material lantai/dinding/plafon, perancangan perabot khusus (custom furniture), pencahayaan interior, akustik ruang, dan penyusunan anggaran biaya interior (RAB).",
    "whatIsStudied_en": "Studies interior space planning: human ergonomics, decorative materiality, custom millwork and furniture design, mood lighting, interior acoustics, and interior estimation budgeting.",
    "topInstitutions": [
      "ITB (Bandung)",
      "ISI Yogyakarta",
      "Telkom University (Bandung)",
      "Universitas Trisakti (Jakarta)",
      "Universitas Kristen Petra (Surabaya)"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "structured"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "collaboration"
    ],
    "probingTags": [
      "interior_space_planning",
      "custom_furniture_design",
      "lighting_ambiance"
    ],
    "careerOpportunities": [
      "Principal Interior Designer Kantor / Hotel / Residensial",
      "Commercial Retail Space Designer (Kafe, Butik, Mall)",
      "Lighting & Furniture Designer",
      "Set Designer Panggung & Studio Televisi"
    ],
    "careerOpportunities_en": [
      "Principal Interior Designer",
      "Commercial Retail & Hospitality Space Designer",
      "Bespoke Furniture Designer",
      "Set & Exhibition Stage Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Perancangan gambar kerja denah interior dan layout perabot detail",
      "Pembuatan visualisasi 3D rendering fotorealistik (SketchUp / 3ds Max / V-Ray)",
      "Pemilihan skema warna dan material komposit tahan lama"
    ],
    "keyCompetenciesDeveloped_en": [
      "Detailed interior space planning and millwork shop drawings",
      "Photorealistic 3D interior rendering visualization (3ds Max/V-Ray)",
      "Material palette, textile, and sustainable finish curation"
    ],
    "thingsToExplore": "Rancang ulang tata letak kamarmu sendiri agar terasa dua kali lebih luas dan memiliki pencahayaan alami yang optimal.",
    "thingsToExplore_en": "Sketch a rearranged layout of your bedroom optimizing daylight, circulation, and functional study focus.",
    "whyUnique": "Menciptakan ruang hidup yang tidak hanya memukau mata, tetapi menghadirkan ketenangan jiwa dan kenyamanan sejati.",
    "whyUnique_en": "Creates living spaces that not only dazzle the eye but bestow genuine sanctuary, health, and serenity.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_desain_produk",
    "name": "Desain Produk & Rekayasa Industri Kreatif",
    "name_en": "Product Design & Industrial Design",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari perancangan produk industri fisik: ergonomi fisik manusia, sains material plastik/logam/kayu, sketsa konsep ide (product sketching), pemodelan 3D CAD, rapid prototyping 3D printing, dan desain kemudahan manufaktur (DFM).",
    "whatIsStudied_en": "Studies industrial product design: physical human ergonomics, materials selection (plastics, composites, metals), concept sketching, 3D CAD modeling, rapid 3D printing, and design for manufacturing (DFM).",
    "topInstitutions": [
      "ITB (Bandung)",
      "ITS (Surabaya)",
      "Telkom University (Bandung)",
      "Universitas Trisakti (Jakarta)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "systems"
    ],
    "probingTags": [
      "industrial_product_design",
      "ergonomic_hardware",
      "3d_cad_prototyping"
    ],
    "careerOpportunities": [
      "Industrial Product Designer (Elektronik, Otomotif, Perabot)",
      "Consumer Hardware Design Engineer",
      "Packaging & Ergonomic Specialist",
      "Inovator Produk Medis & Alat Bantu Disabilitas"
    ],
    "careerOpportunities_en": [
      "Industrial Product Designer",
      "Consumer Hardware Designer",
      "Ergonomic Product Specialist",
      "Assistive Medical Device Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Sketsa konsep ide produk cepat dengan perspektif akurat",
      "Pemodelan permukaan 3D presisi (Rhino / SolidWorks)",
      "Pembuatan purwarupa fisik fungsional menggunakan 3D printer dan mesin CNC"
    ],
    "keyCompetenciesDeveloped_en": [
      "Rapid concept ideation sketching with accurate perspective",
      "Precision class-A 3D surface modeling (Rhino/SolidWorks)",
      "Functional physical rapid prototyping utilizing 3D printers and CNCs"
    ],
    "thingsToExplore": "Amati sebuah kursi kantor atau botol minum dan analisis mengapa bentuk lekukannya pas dengan genggaman tangan manusia.",
    "thingsToExplore_en": "Analyze an ergonomic chair or water bottle to decode why its curvature fits human anatomical contours effortlessly.",
    "whyUnique": "Melahirkan benda-benda fisik cerdas dan indah yang kita sentuh dan gunakan setiap hari dalam kehidupan modern.",
    "whyUnique_en": "Brings intelligent, beautiful physical objects into being that elevate human comfort in daily life.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_tata_kelola_seni",
    "name": "Tata Kelola Seni (Art Management & Kuratorial)",
    "name_en": "Arts Management & Curatorial Studies",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari manajemen galeri seni, kurasi pameran seni rupa kontemporer, pasar lelang seni rupa dunia (art auction), diplomasi kebudayaan, hukum hak cipta karya seni, dan penggalangan dana festival seni budaya.",
    "whatIsStudied_en": "Studies art gallery management, contemporary art exhibition curating, international art market auctions, cultural diplomacy, copyright law, and cultural festival fundraising.",
    "topInstitutions": [
      "ISI Yogyakarta (Jurusan Tata Kelola Seni pertama di Indonesia)",
      "Institut Kesenian Jakarta (IKJ)"
    ],
    "primaryCompetencies": [
      "social",
      "leadership",
      "reflective"
    ],
    "secondaryCompetencies": [
      "communication",
      "structured"
    ],
    "probingTags": [
      "art_curation",
      "gallery_management",
      "cultural_festivals"
    ],
    "careerOpportunities": [
      "Kurator Pameran Seni Rupa & Bienale",
      "Direktur Galeri Seni & Museum Seni Kontemporer",
      "Art Consultant / Penasihat Koleksi Seni Perorangan & Korporasi",
      "Manajer Festival Seni Budaya Internasional"
    ],
    "careerOpportunities_en": [
      "Art Exhibition & Biennale Curator",
      "Contemporary Art Museum Director",
      "Corporate Art Collection Advisor",
      "International Cultural Festival Director"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan esai kuratorial kritis pameran seni rupa",
      "Manajemen logistik transportasi karya seni bernilai tinggi (art handling)",
      "Penyusunan anggaran dan sponsorship perhelatan festival seni rupa akbar"
    ],
    "keyCompetenciesDeveloped_en": [
      "Critical curatorial essay and exhibition narrative drafting",
      "High-value museum art handling and conservation logistics",
      "Festival sponsorship structuring and cultural philanthropy development"
    ],
    "thingsToExplore": "Kunjungi pameran seni rupa (seperti Art Jog) dan baca catatan kuratorialnya untuk memahami tema besar di balik karya-karyanya.",
    "thingsToExplore_en": "Visit an art exhibition (e.g. Art Jakarta or Art Jog) and analyze how the curatorial statement ties the collection together.",
    "whyUnique": "Jembatan intelektual dan manajerial yang mempertemukan kejeniusan seniman dengan apresiasi publik dan pasar dunia.",
    "whyUnique_en": "The intellectual and managerial bridge connecting artist genius with public appreciation and global collectors.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_film_animasi",
    "name": "Film, Televisi, dan Animasi",
    "name_en": "Film, Television & Animation",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari penulisan skenario film panjang, animasi 2D & 3D (Blender/Maya), sinematografi, visual effects (VFX CGI), desain suara (sound design), penyutradaraan, dan distribusi film di bioskop serta platform streaming (OTT).",
    "whatIsStudied_en": "Studies feature screenwriting, 2D/3D animation (Maya/Blender), cinematography, visual effects (VFX/CGI), sound design, narrative directing, and theatrical/OTT streaming distribution.",
    "topInstitutions": [
      "Institut Kesenian Jakarta (IKJ)",
      "ISI Yogyakarta",
      "Universitas Multimedia Nusantara (UMN)",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "collaboration"
    ],
    "secondaryCompetencies": [
      "persistence",
      "communication"
    ],
    "probingTags": [
      "animation_3d",
      "feature_screenwriting",
      "vfx_cgi"
    ],
    "careerOpportunities": [
      "Sutradara Film Panjang & Serial Televisi",
      "3D Animator / Character Rigging Specialist di Studio Animasi Global",
      "Penulis Skenario Film Layar Lebar",
      "VFX Compositor & CGI Artist"
    ],
    "careerOpportunities_en": [
      "Feature Film & Series Director",
      "3D Character Animator / Rigger",
      "Feature Film Screenwriter",
      "VFX Compositing & CGI Artist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan skenario film format standar industri Hollywood (Final Draft)",
      "Animasi gerak karakter 3D berbasis prinsip 12 prinsip animasi",
      "Compositing efek visual realistis berlapis di Nuke / After Effects"
    ],
    "keyCompetenciesDeveloped_en": [
      "Industry-standard screenplay structuring (Final Draft format)",
      "3D character motion acting grounded in the 12 principles of animation",
      "Multi-layer photorealistic VFX compositing in Nuke/After Effects"
    ],
    "thingsToExplore": "Pelajari 12 prinsip animasi dasar (seperti Squash and Stretch) dan coba terapkan pada animasi bola memantul.",
    "thingsToExplore_en": "Animate a bouncing ball applying squash and stretch, experiencing the core magic of character animation.",
    "whyUnique": "Menciptakan dunia imajinasi tanpa batas yang menghidupkan karakter fantasi dan menggetarkan air mata serta tawa penonton.",
    "whyUnique_en": "Conjures boundless imaginative worlds that breathe life into beloved characters moving millions to tears and wonder.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_musik",
    "name": "Musik",
    "name_en": "Music Performance & Arts",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari kemahiran instrumen musik tunggal virtuoso (piano klasik, biola, gitar, perkusi, vokal), ensemble kamar (chamber music), sejarah musik barat & nusantara, improvisasi jazz, dan teknik recital panggung.",
    "whatIsStudied_en": "Studies solo virtuoso instrumental performance (classical piano, violin, guitar, vocal), chamber music ensemble, Western and archipelagic musicology, jazz improvisation, and concert stage presence.",
    "topInstitutions": [
      "ISI Yogyakarta",
      "Universitas Pelita Harapan (UPH)",
      "Institut Kesenian Jakarta (IKJ)",
      "ISI Surakarta"
    ],
    "primaryCompetencies": [
      "creative",
      "reflective",
      "persistence"
    ],
    "secondaryCompetencies": [
      "social",
      "structured"
    ],
    "probingTags": [
      "instrumental_virtuosity",
      "jazz_improvisation",
      "chamber_ensemble"
    ],
    "careerOpportunities": [
      "Musisi Konser Solo / Instrumentalis Panggung Profesional",
      "Pengajar Musik Klasik / Jazz Bersertifikat Internasional (ABRSM/Yamaha)",
      "Session Musician Rekaman Artis Papan Atas",
      "Arranger Musik Orkestra"
    ],
    "careerOpportunities_en": [
      "Concert Soloist / Professional Stage Instrumentalist",
      "Certified Master Music Instructor (ABRSM/Trinity)",
      "Top-Tier Studio Session Musician",
      "Orchestral Arranger"
    ],
    "keyCompetenciesDeveloped": [
      "Penguasaan teknik instrumen tingkat mahir dan etude virtuoso",
      "Improvisasi tangga nada modal dan harmoni progresi akor kompleks",
      "Penampilan panggung solo recital di hadapan penonton langsung"
    ],
    "keyCompetenciesDeveloped_en": [
      "Virtuoso instrumental technique and advanced etude interpretation",
      "Modal scales improvisation and complex chord progression substitution",
      "Solo recital stage presence and acoustic resonance control"
    ],
    "thingsToExplore": "Mainkan sebaris melodi lagu sederhana pada alat musik dan coba variasikan ritme serta dinamika suaranya dari lembut ke keras.",
    "thingsToExplore_en": "Experiment varying tempo and dynamic touch (pianissimo to fortissimo) on an acoustic instrument.",
    "whyUnique": "Kekuatan melodi murni yang mengekspresikan kedalaman rasa manusia melampaui segala batas bahasa kata-kata.",
    "whyUnique_en": "Pure melodic mastery that captures the transcendent depths of human feeling beyond all spoken language.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_tata_rias",
    "name": "Tata Rias & Seni Rias Karakter",
    "name_en": "Prosthetic Makeup & Theatrical Cosmetology",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari rias wajah korektif, tata rias pengantin adat nusantara (Paes Jawa, Suntiang Padang), tata rias efek khusus film (Special Effects / SFX Makeup luka/monster/tua), sains kosmetika kulit, dan seni tata rambut panggung.",
    "whatIsStudied_en": "Studies corrective aesthetic cosmetology, traditional Indonesian bridal adornment (Paes, Suntiang), movie Special Effects (SFX) prosthetic makeup, cosmetic dermatology, and theatrical hair sculpting.",
    "topInstitutions": [
      "Universitas Negeri Jakarta (UNJ)",
      "Universitas Negeri Yogyakarta (UNY)",
      "Universitas Negeri Padang (UNP)"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "persistence"
    ],
    "secondaryCompetencies": [
      "social",
      "structured"
    ],
    "probingTags": [
      "sfx_movie_makeup",
      "traditional_bridal_paes",
      "cosmetic_science"
    ],
    "careerOpportunities": [
      "Special Effects (SFX) Makeup Artist Film & Teater",
      "Master Makeup Artist Pengantin Tradisional & Modern",
      "Beauty Influencer & Konsultan Kosmetik Brand Mewah",
      "Artistic Director Salon & Rumah Rias"
    ],
    "careerOpportunities_en": [
      "Movie SFX Prosthetic Makeup Artist",
      "Traditional Bridal Beauty Master",
      "Luxury Brand Cosmetic Consultant",
      "Theatrical Beauty Artistic Director"
    ],
    "keyCompetenciesDeveloped": [
      "Pembuatan prostetik silikon dan gelatin untuk efek luka realistis film horor/aksi",
      "Seni melukis paes dahi pengantin Jawa yang sarat makna filosofis sakral",
      "Analisis warna kulit (color wheel) untuk koreksi warna rias wajah sempurna"
    ],
    "keyCompetenciesDeveloped_en": [
      "Silicone and gelatin prosthetic fabrication for realistic cinematic wounds",
      "Traditional sacred bridal forehead painting (Paes) geometry",
      "Color theory skin undertone matching and corrective contouring"
    ],
    "thingsToExplore": "Eksplorasi bagaimana efek makeup prostetik dapat mengubah aktor muda menjadi kakek berusia 80 tahun di film.",
    "thingsToExplore_en": "Investigate how silicone prosthetics and latex transform young actors into aged elders on cinema sets.",
    "whyUnique": "Seni menyulap wajah dan rupa manusia menjadi kanvas hidup yang menakjubkan bagi panggung drama dan sinema.",
    "whyUnique_en": "Transforms the human face into a living, breathtaking canvas for theatrical storytelling and cinematic illusions.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_tata_busana",
    "name": "Tata Busana & Desain Mode",
    "name_en": "Fashion Design & Haute Couture",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari ilustrasi fashion sketsa busana (fashion sketching), konstruksi pola datar & draping di manekin, teknologi tekstil kain, sejarah mode dunia, tren mode (trend forecasting), dan produksi busana adibusana (haute couture) serta ready-to-wear.",
    "whatIsStudied_en": "Studies fashion illustration sketching, patternmaking and mannequin draping, textile science, fashion history, trend forecasting, and haute couture/ready-to-wear garment manufacturing.",
    "topInstitutions": [
      "Universitas Negeri Jakarta (UNJ)",
      "Universitas Negeri Surabaya (Unesa)",
      "ISI Denpasar",
      "Binus University (Jakarta)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "structured"
    ],
    "secondaryCompetencies": [
      "persistence",
      "communication"
    ],
    "probingTags": [
      "fashion_draping",
      "haute_couture_pattern",
      "trend_forecasting"
    ],
    "careerOpportunities": [
      "Fashion Designer / Perancang Busana Mandiri",
      "Creative Director Brand Busana Muslim / Ready-to-Wear",
      "Pattern Maker Busana Adibusana Tingkat Tinggi",
      "Fashion Stylist Selebriti & Majalah Mode"
    ],
    "careerOpportunities_en": [
      "Independent Fashion Designer",
      "Modest Fashion / Apparel Creative Director",
      "Haute Couture Master Patternmaker",
      "Celebrity & Editorial Fashion Stylist"
    ],
    "keyCompetenciesDeveloped": [
      "Konstruksi pola busana rumit dengan teknik draping kain di atas manekin",
      "Pemilihan material tekstil dan aksesoris yang selaras dengan tema koleksi",
      "Penyelenggaraan peragaan busana runway fashion show berstandar profesional"
    ],
    "keyCompetenciesDeveloped_en": [
      "Complex 3D mannequin draping and haute couture pattern construction",
      "Textile material sourcing aligned with seasonal collections",
      "Runway fashion show production and backstage choreography"
    ],
    "thingsToExplore": "Sketsa tiga ide rancangan busana modern yang memadukan kain tenun atau batik nusantara dengan gaya kasual modern.",
    "thingsToExplore_en": "Sketch three contemporary fashion silhouettes integrating traditional Indonesian woven textiles into streetwear.",
    "whyUnique": "Menciptakan karya seni yang dikenakan pada tubuh manusia, mengekspresikan identitas, pesona, dan martabat pemakainya.",
    "whyUnique_en": "Crafts wearable sculptural art, celebrating personal identity, elegance, and cultural dignity through garments.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "art_tata_boga",
    "name": "Seni Kuliner & Tata Boga",
    "name_en": "Culinary Arts & Gastronomy",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari teknik memasak klasik dunia (French culinary), gastronomi molekuler, seni memasak adiluhung masakan nusantara, seni pastry & bakery roti/kue, penataan piring artistik (food plating), dan manajemen dapur restoran bintang lima.",
    "whatIsStudied_en": "Studies classical French culinary techniques, molecular gastronomy, heritage Indonesian regional cuisine, pastry and bakery baking, artistic plate presentation, and executive brigade kitchen management.",
    "topInstitutions": [
      "Universitas Negeri Jakarta (UNJ)",
      "Universitas Negeri Malang (UM)",
      "Politeknik Pariwisata NHI Bandung"
    ],
    "primaryCompetencies": [
      "creative",
      "structured",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "persistence",
      "spatial"
    ],
    "probingTags": [
      "molecular_gastronomy",
      "pastry_bakery_art",
      "food_plating_styling"
    ],
    "careerOpportunities": [
      "Executive Chef Restoran Mewah / Hotel Bintang Lima",
      "Pastry Chef & Chocolatier Spesialis Roti dan Dessert",
      "Food Stylist Fotografi Makanan Komersial",
      "Restaurateur / Pemilik Usaha Kuliner Sukses"
    ],
    "careerOpportunities_en": [
      "Five-Star Hotel Executive Chef",
      "Pastry Chef & Chocolatier",
      "Commercial Food Stylist & Photographer",
      "Restaurateur & Culinary Entrepreneur"
    ],
    "keyCompetenciesDeveloped": [
      "Penguasaan teknik pisau presisi (julienne, brunoise) dan saus dasar (mother sauces)",
      "Penerapan ilmu sains gastronomi molekuler (spherification, sous-vide)",
      "Perancangan menu multi-course dengan keseimbangan rasa umami, asam, manis, dan tekstur"
    ],
    "keyCompetenciesDeveloped_en": [
      "Precision classical French knife cuts and grand mother sauces mastery",
      "Molecular gastronomy techniques (sous-vide cooking, spherification)",
      "Multi-course tasting menu engineering balancing aroma, umami, and texture"
    ],
    "thingsToExplore": "Cobalah menata sebuah hidangan makanan di atas piring putih dengan memperhatikan kontras warna, tinggi tumpukan, dan percikan saus artistik.",
    "thingsToExplore_en": "Plate a simple home-cooked dish focusing on visual elevation, color contrast, and sauce symmetry like a master chef.",
    "whyUnique": "Seni yang memanjakan seluruh pancaindra manusia: rasa, aroma, keindahan visual, dan kehangatan kebersamaan di meja makan.",
    "whyUnique_en": "Delights all five human senses: taste, aroma, visual majesty, and communal warmth at the dining table.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "vokasi_sekretaris_administrasi",
    "name": "Sekretaris & Administrasi Perkantoran Terapan",
    "name_en": "Executive Secretarial & Digital Office Administration (Applied)",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari tata kelola administrasi eksekutif level C-Suite, korespondensi bisnis dwibahasa, manajemen jadwal rapat dewan direksi, aturan protokoler kenegaraan, dan otomatisasi aplikasi perkantoran berbasis cloud.",
    "whatIsStudied_en": "Studies C-Suite executive administrative workflows, bilingual corporate correspondence, board meeting scheduling, diplomatic state protocol, and cloud enterprise office automation.",
    "topInstitutions": [
      "Politeknik Negeri Jakarta (PNJ)",
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Bandung (Polban)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "structured",
      "communication",
      "social"
    ],
    "secondaryCompetencies": [
      "systems",
      "problem_solving"
    ],
    "probingTags": [
      "executive_secretarial",
      "board_meeting_protocol",
      "office_automation"
    ],
    "careerOpportunities": [
      "Executive Assistant Direktur Utama Korporasi / BUMN",
      "Corporate Secretariat Specialist di Perusahaan Publik (Tbk)",
      "Office Operations Manager",
      "Protokoler Lembaga Tinggi Negara"
    ],
    "careerOpportunities_en": [
      "C-Suite Executive Assistant",
      "Corporate Secretariat Specialist",
      "Executive Office Operations Manager",
      "State Diplomatic Protocol Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan risalah rapat dewan direksi (Minutes of Meeting) formal berstandar hukum",
      "Manajemen kalender eksekutif dan perjalanan bisnis internasional multizona waktu",
      "Pengelolaan sistem kearsipan digital perkantoran tanpa kertas (paperless office)"
    ],
    "keyCompetenciesDeveloped_en": [
      "High-stakes executive Board Minutes drafting with legal accuracy",
      "Multi-timezone executive flight and calendar scheduling logistics",
      "Cloud enterprise paperless archive system deployment"
    ],
    "thingsToExplore": "Simulasikan penyusunan agenda rapat kerja tahunan direksi lengkap dengan undangan, rundown, dan draf notulen rapat.",
    "thingsToExplore_en": "Draft a formal Board of Directors annual meeting dossier including executive briefs, agendas, and resolutions.",
    "whyUnique": "Tangan kanan pimpinan tertinggi korporasi yang memastikan seluruh keputusan strategis tereksekusi dengan kesempurnaan presisi.",
    "whyUnique_en": "The indispensable right-hand partner to top corporate leaders orchestrating seamless executive execution.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_asuransi_aktuaria",
    "name": "Administrasi Asuransi dan Aktuaria Terapan",
    "name_en": "Applied Insurance & Actuarial Administration",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Keuangan & Asuransi Terapan",
    "subCluster_en": "Applied Finance & Insurance",
    "whatIsStudied": "Mempelajari praktik operasional underwriting polis asuransi jiwa & umum, proses investigasi dan penyelesaian klaim (claim settlement), pemrosesan reasuransi, dan administrasi database premi aktuaria.",
    "whatIsStudied_en": "Studies operational policy underwriting, claims fraud investigation and settlement, reinsurance administration, and practical actuarial premium database processing.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI) (Satu-satunya vokasi asuransi tertua di Indonesia)",
      "Politeknik Negeri Bandung"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "systems"
    ],
    "probingTags": [
      "insurance_underwriting",
      "claim_investigation",
      "reinsurance_ops"
    ],
    "careerOpportunities": [
      "Insurance Underwriter Polis Asuransi",
      "Claims Specialist & Fraud Investigator di Perusahaan Asuransi Terkemuka",
      "Reinsurance Operations Officer",
      "Bancassurance Specialist di Perbankan"
    ],
    "careerOpportunities_en": [
      "Commercial Insurance Underwriter",
      "Claims Settlement & Fraud Investigator",
      "Reinsurance Operations Officer",
      "Bancassurance Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penilaian profil risiko nasabah dan penetapan premi asuransi (underwriting)",
      "Verifikasi bukti forensik klaim asuransi kesehatan dan kendaraan",
      "Administrasi dokumen penutupan reasuransi treaty dan fakultatif"
    ],
    "keyCompetenciesDeveloped_en": [
      "Policy risk profiling and premium rating underwriting",
      "Medical and property claim forensic verification and settlement",
      "Treaty and facultative reinsurance placement documentation"
    ],
    "thingsToExplore": "Pelajari bagaimana perusahaan asuransi menghitung klaim ganti rugi saat terjadi kecelakaan mobil berdasarkan bukti di lapangan.",
    "thingsToExplore_en": "Examine how automobile claims adjusters calculate vehicle damage compensations based on accident site evidence.",
    "whyUnique": "Menjaga ketenangan dan kepastian finansial jutaan keluarga saat tertimpa risiko tak terduga dalam kehidupan.",
    "whyUnique_en": "Safeguards family financial peace of mind, providing rapid restitution during life's most unexpected hardships.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_keuangan_perbankan",
    "name": "Administrasi Keuangan dan Perbankan Terapan",
    "name_en": "Applied Banking & Financial Operations",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Keuangan & Asuransi Terapan",
    "subCluster_en": "Applied Finance & Insurance",
    "whatIsStudied": "Mempelajari operasional perbankan harian: customer service excellence, transaksi teller & kliring BI-FAST, pemrosesan aplikasi kredit mikro/ritel, kepatuhan antipencucian uang (APU-PPT / AML), dan treasury back-office.",
    "whatIsStudied_en": "Studies frontline banking operations: customer service excellence, BI-FAST clearing transactions, retail credit loan processing, Anti-Money Laundering (AML) compliance, and treasury operations.",
    "topInstitutions": [
      "Politeknik Negeri Bandung (Polban)",
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Medan",
      "Politeknik Negeri Malang"
    ],
    "primaryCompetencies": [
      "structured",
      "social",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "communication",
      "problem_solving"
    ],
    "probingTags": [
      "banking_teller_ops",
      "credit_loan_processing",
      "aml_compliance"
    ],
    "careerOpportunities": [
      "Relationship Manager Funding & Lending Perbankan",
      "Branch Operations Supervisor Kantor Cabang Bank",
      "Anti-Money Laundering (AML) Compliance Specialist",
      "Credit Analyst Pembiayaan UMKM"
    ],
    "careerOpportunities_en": [
      "Banking Funding & Lending Relationship Manager",
      "Bank Branch Operations Supervisor",
      "AML Financial Crime Compliance Specialist",
      "SME Credit Processing Underwriter"
    ],
    "keyCompetenciesDeveloped": [
      "Pengoperasian core banking system untuk transaksi multivalas",
      "Analisis kelayakan debitur pembiayaan mikro dan survei lapangan usaha",
      "Penerapan prinsip Know Your Customer (KYC) dan pelaporan transaksi mencurigakan (PPATK)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Core banking systems terminal operations for multi-currency transactions",
      "Micro-credit applicant cash flow auditing and physical collateral appraisal",
      "Mandatory KYC protocols and suspicious transaction reporting (PPATK)"
    ],
    "thingsToExplore": "Kunjungi kantor cabang bank dan amati bagaimana staf perbankan melayani nasabah dengan keramahan dan ketelitian angka.",
    "thingsToExplore_en": "Observe the rigorous operational precision and warm service choreography executed at commercial bank branch counters.",
    "whyUnique": "Menjalankan operasional perbankan di garda depan dengan ketelitian angka absolut dan senyuman ramah.",
    "whyUnique_en": "Executes the high-trust daily operational heartbeat of banking with absolute numeric precision and warm integrity.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_administrasi_perpajakan",
    "name": "Administrasi Perpajakan Terapan (Akuntansi Perpajakan)",
    "name_en": "Applied Taxation & Tax Accounting",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari pengoperasian aplikasi e-Faktur, e-Bupot, dan e-SPT DJP, perhitungan pemotongan PPh 21/23/25/26, perhitungan PPN & PPnBM, penyusunan laporan keuangan fiskal, dan pendampingan audit pemeriksaan pajak.",
    "whatIsStudied_en": "Studies direct operational tax systems: e-Faktur, e-Bupot, e-SPT filings, PPh withholding tax calculation, VAT (PPN) returns, fiscal accounting reconciliations, and tax audit defense.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Jakarta (PNJ)",
      "Politeknik Negeri Bandung",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "structured",
      "quantitative",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "systems"
    ],
    "probingTags": [
      "e_faktur_tax_filing",
      "pph_ppn_calculation",
      "fiscal_reconciliation"
    ],
    "careerOpportunities": [
      "Tax Specialist / Tax Accountant di Korporasi",
      "Konsultan Pajak Muda di Kantor Konsultan Pajak (KKP)",
      "Tax Compliance & Reporting Lead",
      "Pemeriksa Pajak Pratama"
    ],
    "careerOpportunities_en": [
      "Corporate Tax Accountant Specialist",
      "Tax Compliance Consultant",
      "Tax Reporting & Compliance Lead",
      "Municipal Tax Auditor"
    ],
    "keyCompetenciesDeveloped": [
      "Penerbitan faktur pajak elektronik (e-Faktur) dan bukti potong unifikasi",
      "Penyusunan kertas kerja perhitungan PPh Pasal 21 ribuan karyawan",
      "Rekonsiliasi peredaran bruto antara SPT PPN dan Laporan Laba Rugi Akuntansi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Electronic VAT invoice (e-Faktur) issuance and withholding receipt filings",
      "Enterprise payroll PPh 21 withholding ledger reconciliation",
      "Cross-reconciliation between VAT revenue filings and accounting P&L ledgers"
    ],
    "thingsToExplore": "Pelajari cara menghitung pajak penghasilan (PPh 21) seorang karyawan dengan memperhitungkan Penghasilan Tidak Kena Pajak (PTKP).",
    "thingsToExplore_en": "Calculate the net take-home pay and PPh 21 tax liability of a salaried professional applying standard deductions.",
    "whyUnique": "Keahlian terapan yang selalu dicari setiap perusahaan untuk memastikan kewajiban pajak tuntas tanpa denda.",
    "whyUnique_en": "An indispensable applied skill required by every operating enterprise to maintain pristine tax compliance.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_administrasi_bisnis",
    "name": "Administrasi Bisnis Terapan",
    "name_en": "Applied Business Administration",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari prosedur operasional bisnis terpadu: administrasi pengadaan barang/jasa (procurement), manajemen inventaris pergudangan (warehouse management), negosiasi kontrak supplier, dan layanan pelanggan purnajual.",
    "whatIsStudied_en": "Studies integrated business operations: corporate procurement workflows, warehouse inventory control, supplier vendor negotiations, and post-sale customer support systems.",
    "topInstitutions": [
      "Politeknik Negeri Bandung (Polban)",
      "Politeknik Negeri Semarang (Polines)",
      "Politeknik Negeri Medan"
    ],
    "primaryCompetencies": [
      "structured",
      "communication",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "leadership"
    ],
    "probingTags": [
      "procurement_sourcing",
      "warehouse_inventory_control",
      "supplier_negotiation"
    ],
    "careerOpportunities": [
      "Procurement & Purchasing Specialist Korporasi",
      "Warehouse & Inventory Operations Supervisor",
      "Operations Logistics Coordinator",
      "Customer Operations Specialist"
    ],
    "careerOpportunities_en": [
      "Corporate Procurement Specialist",
      "Warehouse Operations Supervisor",
      "Logistics Operations Coordinator",
      "Customer Operations Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan dokumen tender pengadaan dan negosiasi harga supplier (Request for Proposal / RFP)",
      "Pengelolaan safety stock dan penghitungan Economic Order Quantity (EOQ)",
      "Monitoring Service Level Agreement (SLA) vendor pengiriman barang"
    ],
    "keyCompetenciesDeveloped_en": [
      "Commercial tender documentation and supplier RFP negotiation",
      "Safety stock calculation and automated inventory replenishment triggers",
      "Vendor logistics Service Level Agreement (SLA) compliance tracking"
    ],
    "thingsToExplore": "Kaji bagaimana pusat pemenuhan pesanan (fulfillment center) e-commerce memproses ribuan paket pesanan per jam secara efisien.",
    "thingsToExplore_en": "Trace how automated fulfillment hubs pick, pack, and dispatch thousands of parcel orders per hour error-free.",
    "whyUnique": "Menjaga rantai operasional bisnis perusahaan berjalan lancar tanpa ada pasokan barang yang terlambat.",
    "whyUnique_en": "Keeps corporate supply pipelines and daily operations running seamlessly without a single minute of delay.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_fisioterapi",
    "name": "Fisioterapi Terapan",
    "name_en": "Applied Physical Therapy & Physiotherapy",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Kesehatan Terapan (Vokasi)",
    "subCluster_en": "Applied Healthcare Sciences",
    "whatIsStudied": "Mempelajari terapi modalitas fisik (elektroterapi, US terapi, traksi tulang), terapi latihan manual mobilitas sendi (manual therapy), rehabilitasi pascastroke, fisioterapi cedera olahraga atlet, dan pemulihan gerak fungsional lansia.",
    "whatIsStudied_en": "Studies physical therapeutic modalities (electrotherapy, ultrasound therapy), manual joint mobilization, post-stroke neuro-rehabilitation, athletic sports injury rehab, and geriatric functional mobility.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Poltekkes Kemenkes Surakarta",
      "Poltekkes Kemenkes Jakarta III"
    ],
    "primaryCompetencies": [
      "scientific",
      "social",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "spatial",
      "persistence"
    ],
    "probingTags": [
      "manual_joint_therapy",
      "stroke_rehabilitation",
      "sports_injury_rehab"
    ],
    "careerOpportunities": [
      "Fisioterapis Rumah Sakit & Klinik Rehabilitasi Medis",
      "Sports Physiotherapist Klub Sepak Bola / Atlet Nasional",
      "Fisioterapis Praktik Mandiri Fisioterapi (SIPF)",
      "Konsultan Ergonomi Gerak Kerja Perusahaan"
    ],
    "careerOpportunities_en": [
      "Clinical Hospital Physiotherapist",
      "National Sports Team Physiotherapist",
      "Independent Licensed Physical Therapist",
      "Workplace Ergonomic Physical Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Pemeriksaan lingkup gerak sendi (Goniometri) dan tes kekuatan otot (MMT)",
      "Penerapan teknik mobilisasi sendi manual untuk mengurangi nyeri kronis",
      "Perancangan program latihan fungsional berjalan bagi pasien pascaoperasi sendi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Goniometric joint range-of-motion and manual muscle testing (MMT)",
      "Joint manual mobilization techniques alleviating chronic musculo-skeletal pain",
      "Functional gait re-education protocols for post-surgical orthopedic patients"
    ],
    "thingsToExplore": "Amati bagaimana fisioterapis membantu pasien yang baru pulih dari patah kaki kembali belajar berdiri dan berjalan tegak.",
    "thingsToExplore_en": "Observe how physical therapists systematically retrain neurological balance and gait in recovering orthopedic patients.",
    "whyUnique": "Mengembalikan harapan dan kemampuan seseorang untuk kembali bergerak, berjalan, dan beraktivitas bebas dari rasa sakit.",
    "whyUnique_en": "Restores the precious gift of pain-free bodily movement, independence, and dignity to human lives.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "vokasi_okupasi_terapi",
    "name": "Okupasi Terapi Terapan",
    "name_en": "Applied Occupational Therapy",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Kesehatan Terapan (Vokasi)",
    "subCluster_en": "Applied Healthcare Sciences",
    "whatIsStudied": "Mempelajari terapi aktivitas fungsional: sensori integrasi anak autisme & ADHD, adaptasi alat bantu makan/mandi bagi pasien pascastroke, modifikasi lingkungan rumah ramah disabilitas, dan pemulihan kemandirian aktivitas hidup sehari-hari (ADL).",
    "whatIsStudied_en": "Studies functional occupational therapy: pediatric sensory integration (autism, ADHD), adaptive assistive device training, inclusive home environment retrofitting, and restoring Activities of Daily Living (ADL).",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Poltekkes Kemenkes Surakarta"
    ],
    "primaryCompetencies": [
      "social",
      "creative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "structured",
      "persistence"
    ],
    "probingTags": [
      "sensory_integration_therapy",
      "activities_of_daily_living",
      "assistive_home_modification"
    ],
    "careerOpportunities": [
      "Okupasi Terapis Anak di Klinik Tumbuh Kembang",
      "Okupasi Terapis Rumah Sakit Rehabilitasi Medis",
      "Konsultan Desain Rumah & Fasilitas Inklusif Disabilitas",
      "Terapis Kemandirian Gerak Lansia"
    ],
    "careerOpportunities_en": [
      "Pediatric Occupational Therapist",
      "Hospital Neuro-Rehabilitation Occupational Therapist",
      "Universal Accessible Design Consultant",
      "Geriatric Functional Independence Therapist"
    ],
    "keyCompetenciesDeveloped": [
      "Pelaksanaan terapi sensori integrasi di ruang terapi sensory gym",
      "Pelatihan penggunaan sendok khusus adaptif bagi pasien tremor",
      "Modifikasi tata ruang rumah agar pasien kursi roda dapat mandiri ke kamar mandi"
    ],
    "keyCompetenciesDeveloped_en": [
      "Sensory integration therapy administration in specialized pediatric gyms",
      "Adaptive feeding and dressing assistive equipment training",
      "Home accessibility modifications enabling safe wheelchair living"
    ],
    "thingsToExplore": "Coba rancang sebuah sendok makan khusus dengan gagang tebal yang mudah digenggam oleh penderita stroke atau lansia.",
    "thingsToExplore_en": "Design an adaptive thick-handled utensil enabling an individual with hand tremors to eat meals independently.",
    "whyUnique": "Membantu seseorang merebut kembali kemandirian hidupnya: makan, berpakaian, dan bekerja dengan bangga tanpa ketergantungan.",
    "whyUnique_en": "Empowers individuals to reclaim their sovereign independence in daily living, self-care, and meaningful vocations.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "vokasi_humas",
    "name": "Hubungan Masyarakat Terapan (Applied PR)",
    "name_en": "Applied Public Relations & Corporate Affairs",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Komunikasi Terapan",
    "subCluster_en": "Applied Business & Communication",
    "whatIsStudied": "Mempelajari keterampilan praktis kehumasan: penulisan rilis berita kilat (press release writing), public speaking & master of ceremony (MC) protokol kenegaraan, pengelolaan akun media sosial resmi korporasi, dan media monitoring reputasi.",
    "whatIsStudied_en": "Studies hands-on PR execution: rapid press release drafting, master of ceremony (MC) protocol facilitation, official corporate social media management, and real-time media reputation clipping.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Jakarta (PNJ)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "communication",
      "social",
      "creative"
    ],
    "secondaryCompetencies": [
      "structured",
      "leadership"
    ],
    "probingTags": [
      "press_release_crafting",
      "corporate_social_media_mgmt",
      "event_mc_protocol"
    ],
    "careerOpportunities": [
      "Public Relations Officer di Lembaga BUMN / Korporasi",
      "Social Media Manager & Community Lead",
      "Media Relations Coordinator",
      "Corporate Event & Press Conference Organizer"
    ],
    "careerOpportunities_en": [
      "Corporate Public Relations Officer",
      "Social Media Brand Manager",
      "Media Relations Coordinator",
      "Press Conference Organizer"
    ],
    "keyCompetenciesDeveloped": [
      "Penulisan siaran pers media yang siap muat di portal berita nasional",
      "Pengelolaan live coverage acara resmi perusahaan di berbagai platform digital",
      "Monitoring kliping berita dan analisis sentimen media harian"
    ],
    "keyCompetenciesDeveloped_en": [
      "Drafting compelling press releases picked up instantly by national news wires",
      "Real-time digital event broadcasting and corporate social storytelling",
      "Daily automated news clipping and sentiment trend reporting"
    ],
    "thingsToExplore": "Tulis sebuah draf siaran pers 300 kata tentang peluncuran beasiswa pendidikan dari sebuah perusahaan teknologi.",
    "thingsToExplore_en": "Draft a crisp 300-word press release highlighting a corporate scholarship program for underprivileged students.",
    "whyUnique": "Juru bicara terampil yang menjaga citra positif dan membangun hubungan hangat antara perusahaan dan masyarakat.",
    "whyUnique_en": "The articulate frontline storyteller safeguarding institutional goodwill and inspiring community trust.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_manajemen_informasi",
    "name": "Manajemen Informasi dan Dokumentasi Digital Terapan",
    "name_en": "Applied Information & Digital Documentation Management",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari digitalisasi berkas dokumen fisik (scanning OCR skala massal), pengelolaan metadata basis data dokumen korporasi, implementasi sistem Electronic Document Management System (EDMS), dan otomasi pencarian data arsip.",
    "whatIsStudied_en": "Studies high-volume OCR document scanning digitization, corporate electronic document management systems (EDMS), metadata indexing, and automated enterprise archival search retrieval.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "structured",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "persistence"
    ],
    "probingTags": [
      "document_digitization_ocr",
      "edms_implementation",
      "enterprise_search_taxonomy"
    ],
    "careerOpportunities": [
      "Digital Documentation Specialist di Industri Perbankan & Legal",
      "Electronic Document Management System (EDMS) Administrator",
      "Information Asset Controller BUMN",
      "Data Capture & Indexing Supervisor"
    ],
    "careerOpportunities_en": [
      "Digital Documentation Specialist",
      "Enterprise EDMS Administrator",
      "Corporate Information Asset Controller",
      "Data Indexing Supervisor"
    ],
    "keyCompetenciesDeveloped": [
      "Konfigurasi hak akses keamanan dokumen digital (access permission levels)",
      "Implementasi alur kerja persetujuan dokumen digital (digital signature workflow)",
      "Audit integritas berkas digital melawan risiko kehilangan data"
    ],
    "keyCompetenciesDeveloped_en": [
      "Configuring role-based digital document access permission matrices",
      "Digital cryptographic signature approval workflow deployment",
      "Enterprise digital asset integrity and disaster recovery auditing"
    ],
    "thingsToExplore": "Pahami bagaimana dokumen sertifikat tanah atau akta kelahiran kuno diubah menjadi file digital yang aman tersimpan di cloud.",
    "thingsToExplore_en": "Explore how historical municipal land deeds are scanned and cryptographically secured in cloud archives.",
    "whyUnique": "Mengamankan dokumen-dokumen paling berharga perusahaan agar tidak pernah hilang dan mudah ditemukan dalam hitungan detik.",
    "whyUnique_en": "Shields corporate intellectual capital and legal evidence so critical files are never lost and retrieved in seconds.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_pariwisata",
    "name": "Vokasional Pariwisata & Manajemen Perhotelan Terapan",
    "name_en": "Applied Hospitality & Tourism Operations",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Pariwisata & Perhotelan Terapan",
    "subCluster_en": "Applied Tourism & Hospitality",
    "whatIsStudied": "Mempelajari keterampilan operasional pariwisata: reservasi tiket penerbangan dan tur (GDS Amadeus/Sabre), pemanduan wisata profesional (tour guiding), operasional tata boga perjamuan hotel (food service), dan manajemen acara MICE (Meeting, Incentive, Convention, Exhibition).",
    "whatIsStudied_en": "Studies direct tourism execution: GDS airline reservation systems, professional tour guiding commentary, hotel banquet food service, and MICE convention event production.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Pariwisata NHI Bandung",
      "Politeknik Negeri Bali"
    ],
    "primaryCompetencies": [
      "social",
      "communication",
      "structured"
    ],
    "secondaryCompetencies": [
      "creative",
      "leadership"
    ],
    "probingTags": [
      "mice_event_management",
      "tour_guiding_commentary",
      "gds_reservation_systems"
    ],
    "careerOpportunities": [
      "MICE Event Project Manager (Konferensi & Pameran Akbar)",
      "Professional Inbound Tour Guide Berlisensi HPI",
      "Front Office & Guest Relations Manager Resor Bintang Lima",
      "Travel Operations Specialist di Online Travel Agent"
    ],
    "careerOpportunities_en": [
      "MICE Exhibition Project Manager",
      "Licensed Inbound Tour Guiding Specialist",
      "Five-Star Resort Guest Relations Manager",
      "OTA Travel Operations Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Pengoperasian software reservasi penerbangan internasional GDS",
      "Penyusunan anggaran dan denah stan pameran konferensi internasional (MICE)",
      "Pemberian pemanduan wisata langsung yang memikat para turis asing"
    ],
    "keyCompetenciesDeveloped_en": [
      "Operating global distribution flight booking engines (Amadeus/Sabre)",
      "International exhibition floorplan and sponsorship budget execution",
      "Delivering captivating, culturally sensitive live tourist guiding commentary"
    ],
    "thingsToExplore": "Rancang sebuah itinerary perjalanan wisata 3 hari di Bali yang menggabungkan keindahan alam, seni tradisional, dan kuliner khas.",
    "thingsToExplore_en": "Design an authentic 3-day experiential cultural itinerary connecting hidden temple ruins, weaving villages, and cuisine.",
    "whyUnique": "Menghidupkan pengalaman liburan yang berkesan mendalam bagi para wisatawan dari seluruh penjuru bumi.",
    "whyUnique_en": "Brings magical, unforgettable hospitality experiences to life for travelers across the world.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_penyiaran_multimedia",
    "name": "Penyiaran Multimedia & Produksi Siaran Terapan",
    "name_en": "Applied Broadcast & Multimedia Production",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Media & Kreatif Terapan",
    "subCluster_en": "Applied Media & Creative Arts",
    "whatIsStudied": "Mempelajari keterampilan teknis operasional penyiaran: switcher video multicam siaran langsung (live streaming broadcast), tata suara audio mixing konsol, pengoperasian kamera studio, penyuntingan video cepat (editing on-the-spot), dan podcast production.",
    "whatIsStudied_en": "Studies live broadcast switching engineering, digital audio mixing console operation, studio camera pedestals, real-time news video editing, and multi-camera live podcast streaming production.",
    "topInstitutions": [
      "Politeknik Negeri Media Kreatif (Polimedia Jakarta)",
      "Universitas Indonesia (Vokasi UI)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "spatial",
      "creative",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "collaboration"
    ],
    "probingTags": [
      "live_broadcast_switching",
      "audio_mixing_live",
      "multicam_live_streaming"
    ],
    "careerOpportunities": [
      "Technical Broadcast Operator Stasiun Televisi",
      "Live Stream Production Director (Konser Musik, Olahraga, Esports)",
      "Audio Engineer Studio Rekaman & Siaran",
      "Master Control Room (MCR) Specialist"
    ],
    "careerOpportunities_en": [
      "Live Television Broadcast Technician",
      "Live Esports & Concert Stream Director",
      "Broadcast Audio Mixing Engineer",
      "Master Control Room (MCR) Operator"
    ],
    "keyCompetenciesDeveloped": [
      "Pengoperasian video switcher multikamera siaran langsung tanpa jeda (ATEM Blackmagic)",
      "Kalibrasi sinyal audio live menghindari clipping dan noise",
      "Pengaturan grafis on-air (lower third dan skor) secara real-time"
    ],
    "keyCompetenciesDeveloped_en": [
      "Operating multi-input live production video switchers with zero latency",
      "Live audio console frequency equalization and compression calibration",
      "Real-time on-air dynamic graphics and scoreboard overlay triggers"
    ],
    "thingsToExplore": "Operasikan sebuah setup live streaming 2 kamera untuk menyiarkan pertandingan olahraga sekolah ke YouTube.",
    "thingsToExplore_en": "Run a live multi-camera broadcast of a school sports match with real-time commentary and scoreboard graphics.",
    "whyUnique": "Mengendalikan seluruh tombol teknis di balik layar yang menyajikan siaran langsung spektakuler ke jutaan penonton.",
    "whyUnique_en": "Directs the complex technical console behind the scenes delivering flawless live spectacles to millions of screens.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "vokasi_periklanan_kreatif",
    "name": "Periklanan Kreatif & Komunikasi Pemasaran Terapan",
    "name_en": "Applied Creative Advertising",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Media & Kreatif Terapan",
    "subCluster_en": "Applied Media & Creative Arts",
    "whatIsStudied": "Mempelajari pembuatan materi iklan komersial: copywriting persuasif, pembuatan storyboard iklan video komersial, perancangan visual poster iklan luar ruang (billboard), media placement di media sosial (Meta Ads, TikTok Ads), dan penulisan naskah iklan radio/podcast.",
    "whatIsStudied_en": "Studies commercial creative advertising execution: high-conversion copywriting, video commercial storyboarding, billboard art direction, paid social ad placements, and commercial radio scriptwriting.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Media Kreatif (Polimedia)"
    ],
    "primaryCompetencies": [
      "creative",
      "communication",
      "social"
    ],
    "secondaryCompetencies": [
      "structured",
      "analytical"
    ],
    "probingTags": [
      "advertising_copywriting",
      "video_commercial_storyboard",
      "paid_social_ads"
    ],
    "careerOpportunities": [
      "Copywriter Kreatif di Advertising Agency Ternama",
      "Art Director Iklan Komersial",
      "Media Buying & Performance Ads Specialist",
      "Creative Campaign Strategist Brand Korporasi"
    ],
    "careerOpportunities_en": [
      "Commercial Copywriter",
      "Advertising Art Director",
      "Media Buying & Social Ads Specialist",
      "Brand Creative Campaign Strategist"
    ],
    "keyCompetenciesDeveloped": [
      "Penulisan headline iklan yang memicu rasa penasaran dan aksi beli seketika",
      "Perancangan visual storyboard iklan televisi 30 detik yang memikat emosi",
      "Optimasi belanja iklan digital harian berbasis metrik Cost Per Click (CPC)"
    ],
    "keyCompetenciesDeveloped_en": [
      "Drafting irresistible advertising headlines driving instant purchase clicks",
      "30-second emotional television commercial storyboard choreography",
      "Daily digital advertising budget optimization targeting low CPC and high ROI"
    ],
    "thingsToExplore": "Buat sebuah slogan iklan satu kalimat yang jenius dan mudah diingat untuk produk minuman cokelat lokal.",
    "thingsToExplore_en": "Write a witty, unforgettable one-line tagline for an eco-friendly everyday tote bag.",
    "whyUnique": "Menciptakan ide-ide iklan kreatif yang menempel di benak masyarakat dan melipatgandakan penjualan produk.",
    "whyUnique_en": "Creates magnetic advertising ideas that etch themselves into popular culture and multiply consumer demand.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "vokasi_akuntansi",
    "name": "Akuntansi Sektor Publik Terapan",
    "name_en": "Applied Public Sector Accounting",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari pencatatan akuntansi keuangan pemerintah pusat dan daerah (Standar Akuntansi Pemerintahan / SAP), sistem aplikasi Sistem Informasi Manajemen Daerah (SIMDA / SIPD), audit kepatuhan BPK, dan pertanggungjawaban APBN/APBD.",
    "whatIsStudied_en": "Studies government financial accounting standards (SAP), municipal financial accounting software (SIPD), state audit compliance (BPK), and national fiscal accountability execution.",
    "topInstitutions": [
      "Politeknik Negeri Bandung (Polban)",
      "Universitas Indonesia (Vokasi UI)",
      "Politeknik Negeri Jakarta (PNJ)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "systems",
      "problem_solving"
    ],
    "probingTags": [
      "sap_government_accounting",
      "sipd_regional_budgeting",
      "bpk_compliance_audit"
    ],
    "careerOpportunities": [
      "Analis Keuangan Sektor Publik di Kementerian / Lembaga Negara",
      "Auditor Keuangan Negara di Badan Pemeriksa Keuangan (BPK / BPKP)",
      "Bendahara Pengeluaran Pemerintah Daerah",
      "Konsultan Akuntansi BLU / BUMD"
    ],
    "careerOpportunities_en": [
      "Public Sector Financial Analyst",
      "State Financial Auditor (BPK / BPKP)",
      "Municipal Government Treasury Officer",
      "Public Enterprise (BUMD) Financial Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan Laporan Keuangan Pemerintah Daerah (LKPD) berbasis akrual",
      "Pemeriksaan kepatuhan bukti belanja negara terhadap peraturan perbendaharaan",
      "Penyusunan dokumen pertanggungjawaban realisasi anggaran instansi negara"
    ],
    "keyCompetenciesDeveloped_en": [
      "Accrual-based Local Government Financial Statement (LKPD) preparation",
      "Public expenditure voucher compliance testing against treasury laws",
      "State agency budgetary realization accountability dossier auditing"
    ],
    "thingsToExplore": "Pelajari bagaimana BPK memberikan opini Wajar Tanpa Pengecualian (WTP) terhadap laporan keuangan kementerian dan pemerintah daerah.",
    "thingsToExplore_en": "Examine how state supreme audit agencies grant Unqualified Opinions (WTP) assessing clean public money management.",
    "whyUnique": "Menjaga setiap rupiah uang rakyat dari pajak agar dipertanggungjawabkan secara transparan, akuntabel, dan bebas korupsi.",
    "whyUnique_en": "Guards every penny of public taxpayer revenue ensuring pristine transparency and anti-corruption accountability.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_administrasi_rs",
    "name": "Administrasi Perumahsakitan Terapan",
    "name_en": "Applied Hospital Administration",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Kesehatan Terapan (Vokasi)",
    "subCluster_en": "Applied Healthcare Sciences",
    "whatIsStudied": "Mempelajari alur operasional pasien rumah sakit (admission hingga discharge), manajemen klaim BPJS Kesehatan (coding INA-CBGs), manajemen rekam medis elektronik (RME), pengelolaan logistik farmasi rumah sakit, dan akreditasi mutu RS (KARS).",
    "whatIsStudied_en": "Studies hospital patient flow management, health insurance claims (INA-CBGs clinical coding), electronic medical records (EMR), hospital pharmacy supply logistics, and hospital accreditation standards.",
    "topInstitutions": [
      "Universitas Indonesia (Vokasi UI)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "structured",
      "systems",
      "social"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "communication"
    ],
    "probingTags": [
      "hospital_operations_flow",
      "ina_cbgs_coding",
      "electronic_medical_records"
    ],
    "careerOpportunities": [
      "Manajer Operasional Rumah Sakit",
      "Koordinator Klaim BPJS Kesehatan & Asuransi Swasta RS",
      "Kepala Bagian Rekam Medis & Informasi Kesehatan",
      "Hospital Quality & Patient Safety Officer"
    ],
    "careerOpportunities_en": [
      "Hospital Operations Manager",
      "Health Insurance & BPJS Clinical Coder",
      "Head of Medical Records & Health Informatics",
      "Hospital Quality Accreditation Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Pengkodean diagnosis penyakit menggunakan standar internasional ICD-10 dan ICD-9 CM",
      "Penyusunan alur antrean pasien IGD dan poliklinik untuk meminimalkan waktu tunggu",
      "Audit kepatuhan standar akreditasi rumah sakit (SNARS)"
    ],
    "keyCompetenciesDeveloped_en": [
      "ICD-10 clinical diagnostic and procedural coding for claims verification",
      "Emergency department and outpatient triage queue flow optimization",
      "Hospital accreditation quality compliance monitoring (KARS/SNARS)"
    ],
    "thingsToExplore": "Pelajari bagaimana sistem digital rekam medis elektronik membantu dokter langsung membaca riwayat alergi obat pasien dalam hitungan detik.",
    "thingsToExplore_en": "Examine how electronic medical records protect patient safety by alerting doctors to medication allergies instantly.",
    "whyUnique": "Memastikan rumah sakit beroperasi efisien, tertib, dan manusiawi demi menyelamatkan nyawa pasien dengan pelayanan terbaik.",
    "whyUnique_en": "Ensures hospitals run like clockwork so healthcare teams deliver seamless, humane, life-saving care.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences"
  },
  {
    "id": "vokasi_desain_grafis",
    "name": "Desain Grafis Terapan",
    "name_en": "Applied Graphic Design",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari keterampilan grafis komersial: penguasaan software Adobe Illustrator, Photoshop, dan InDesign, teknik separasi warna cetak offset & sablon, desain publikasi buku/majalah (editorial design), dan aset konten media sosial visual.",
    "whatIsStudied_en": "Studies commercial graphic execution: mastery of Adobe Illustrator/Photoshop/InDesign, prepress color separation for offset printing, editorial magazine layout, and dynamic social media visual assets.",
    "topInstitutions": [
      "Politeknik Negeri Media Kreatif (Polimedia Jakarta)",
      "Politeknik Negeri Jakarta (PNJ)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "structured"
    ],
    "secondaryCompetencies": [
      "persistence",
      "problem_solving"
    ],
    "probingTags": [
      "adobe_suite_mastery",
      "prepress_color_separation",
      "editorial_magazine_design"
    ],
    "careerOpportunities": [
      "Graphic Designer di Creative Studio / Digital Agency",
      "Pre-Press & Print Production Specialist",
      "Editorial & Book Cover Designer",
      "Brand Visual Asset Designer"
    ],
    "careerOpportunities_en": [
      "Commercial Graphic Designer",
      "Pre-Press Production Specialist",
      "Editorial Layout & Book Cover Designer",
      "Digital Asset Designer"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan berkas cetak siap kirim (print-ready files) dengan color profile CMYK presisi",
      "Pembuatan layout majalah dengan hierarki tipografi dan grid modular rapi",
      "Retouching foto produk beresolusi tinggi untuk keperluan katalog komersial"
    ],
    "keyCompetenciesDeveloped_en": [
      "Preparing print-ready prepress files with precise CMYK color profiles and bleeds",
      "Modular grid typography layout for multi-page commercial publications",
      "High-end commercial product photo retouching and color grading"
    ],
    "thingsToExplore": "Bandingkan perbedaan tampilan warna sebuah gambar di layar ponsel (RGB) dengan hasil cetak di atas kertas (CMYK).",
    "thingsToExplore_en": "Compare why vibrant RGB digital screen colors require precise mathematical shifts to print accurately on CMYK paper.",
    "whyUnique": "Keahlian teknis visual yang mengubah ide kreatif menjadi cetakan nyata dan karya grafis yang memikat pandangan mata.",
    "whyUnique_en": "Translates creative inspiration into tactile, beautifully printed objects and captivating visual designs.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "vokasi_batik_fashion",
    "name": "Kriya Batik dan Desain Mode Terapan",
    "name_en": "Applied Batik Crafts & Fashion Design",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari teknik membatik tradisional (canting tulis malam panas, cap tembaga), pewarnaan alami ramah lingkungan, perancangan busana siap pakai berbasis batik, manajemen sanggar batik, dan sertifikasi Batikmark Indonesia.",
    "whatIsStudied_en": "Studies authentic wax-resist batik techniques (canting wax-drawing, copper stamps), eco-friendly botanical dyeing, ready-to-wear batik fashion styling, batik workshop administration, and Batikmark certification.",
    "topInstitutions": [
      "ISI Surakarta",
      "ISI Yogyakarta",
      "Universitas Negeri Semarang (Unnes)"
    ],
    "primaryCompetencies": [
      "creative",
      "spatial",
      "persistence"
    ],
    "secondaryCompetencies": [
      "structured",
      "reflective"
    ],
    "probingTags": [
      "canting_wax_batik",
      "natural_indigo_dye",
      "batikmark_preservation"
    ],
    "careerOpportunities": [
      "Desainer Busana Batik Kontemporer",
      "Pemilik Sanggar & Workshop Kriya Batik Nusantara",
      "Quality Controller Kain Batik Ekspor",
      "Kurator Motif Batik Tradisional"
    ],
    "careerOpportunities_en": [
      "Contemporary Batik Fashion Designer",
      "Artisanal Batik Workshop Studio Owner",
      "Export Batik Textile Quality Inspector",
      "Traditional Batik Motif Historian"
    ],
    "keyCompetenciesDeveloped": [
      "Teknik melukis malam panas menggunakan canting dengan ketukan tangan stabil",
      "Formulasi pasta pewarna alam dari daun tarum (indigo) dan kayu tingi",
      "Konstruksi busana modern tanpa merusak pakem filosofis motif batik sakral"
    ],
    "keyCompetenciesDeveloped_en": [
      "Fine canting hot-wax drawing with steady manual hand control",
      "Formulating natural indigo and botanical bark dye baths",
      "Modern garment cutting that preserves the sacred narrative alignment of motifs"
    ],
    "thingsToExplore": "Cobalah melukis sehelai kain menggunakan canting dan malam panas, lalu rasakan kesabaran dan keheningan jiwa yang dibutuhkan.",
    "thingsToExplore_en": "Draw hot wax on cotton with a canting pen, experiencing the meditative patience demanded by master batik artisans.",
    "whyUnique": "Menjaga warisan mahakarya kemanusiaan dunia dari UNESCO (Masterpiece of the Oral and Intangible Heritage of Humanity) agar tetap lestari dan modis.",
    "whyUnique_en": "Stewards UNESCO-recognized masterworks of human cultural heritage, making ancient batik vibrant in modern global fashion.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries"
  },
  {
    "id": "vokasi_bisnis_internasional",
    "name": "Bisnis Internasional Terapan",
    "name_en": "Applied International Trade & Business",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari praktik teknis perdagangan internasional: prosedur kepabeanan ekspor-impor (customs clearance), penanganan dokumen Letter of Credit (L/C) perbankan, pemilihan Incoterms 2020, logistik kargo kontainer laut/udara, dan kepatuhan karantina internasional.",
    "whatIsStudied_en": "Studies operational international trade: export-import customs clearance, documentary letters of credit (L/C), Incoterms 2020 delivery terms, container freight forwarding, and international quarantine compliance.",
    "topInstitutions": [
      "Politeknik Negeri Jakarta (PNJ)",
      "Politeknik Negeri Bandung",
      "Universitas Padjadjaran (Vokasi Unpad)"
    ],
    "primaryCompetencies": [
      "structured",
      "communication",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "systems",
      "social"
    ],
    "probingTags": [
      "export_import_procedures",
      "incoterms_logistics",
      "letter_of_credit_clearance"
    ],
    "careerOpportunities": [
      "Export-Import Officer Perusahaan Manufaktur / Trading",
      "Freight Forwarding & Customs Clearance Specialist",
      "International Logistics Coordinator",
      "Trade Compliance Analyst"
    ],
    "careerOpportunities_en": [
      "Export-Import Specialist",
      "Freight Forwarding & Customs Brokerage Agent",
      "International Ocean Cargo Logistics Coordinator",
      "Trade Compliance Analyst"
    ],
    "keyCompetenciesDeveloped": [
      "Pemeriksaan dokumen ekspor (Invoice, Packing List, Bill of Lading, Certificate of Origin)",
      "Perhitungan bea masuk, pajak impor, dan tarif HS Code produk",
      "Koordinasi booking kontainer dan pengiriman kargo kapal samudera"
    ],
    "keyCompetenciesDeveloped_en": [
      "Vetting international trade documentation against strict customs regulations",
      "Harmonized System (HS) code classification and import tariff calculation",
      "Ocean shipping container booking and multimodal logistics tracking"
    ],
    "thingsToExplore": "Pelajari dokumen Bill of Lading (B/L) dan pahami mengapa selembar kertas ini bernilai seperti sertifikat kepemilikan muatan kapal kargo.",
    "thingsToExplore_en": "Explore a maritime Bill of Lading document to understand why it functions as a legally binding document of cargo title.",
    "whyUnique": "Memastikan barang-barang kebanggaan Indonesia berlayar melintasi samudra dunia dan tiba di tangan pembeli internasional tanpa hambatan.",
    "whyUnique_en": "Ensures Indonesian export commodities sail effortlessly across planetary oceans directly into foreign markets.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "vokasi_pemasaran_digital",
    "name": "Pemasaran Digital & E-Commerce Terapan",
    "name_en": "Applied Digital Marketing & E-Commerce",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Komunikasi Terapan",
    "subCluster_en": "Applied Business & Communication",
    "whatIsStudied": "Mempelajari praktik pemasaran digital langsung: Search Engine Optimization (SEO teknis & konten), manajemen kampanye iklan berbayar (Google Ads, Meta Ads), optimasi toko online marketplace (Shopee, Tokopedia, TikTok Shop), email marketing automation, dan analitika Google Analytics 4 (GA4).",
    "whatIsStudied_en": "Studies hands-on digital marketing execution: technical and on-page SEO, paid ad campaign management (Google/Meta), marketplace store optimization, automated CRM email sequences, and GA4 analytics.",
    "topInstitutions": [
      "Politeknik Negeri Jakarta (PNJ)",
      "Universitas Indonesia (Vokasi UI)",
      "Universitas Brawijaya (Vokasi UB)"
    ],
    "primaryCompetencies": [
      "analytical",
      "creative",
      "systems"
    ],
    "secondaryCompetencies": [
      "communication",
      "problem_solving"
    ],
    "probingTags": [
      "seo_technical_content",
      "marketplace_store_growth",
      "performance_ads_ga4"
    ],
    "careerOpportunities": [
      "Digital Marketing Specialist & Media Buyer",
      "SEO Specialist / Search Engine Strategist",
      "E-Commerce Marketplace Manager",
      "CRM & Email Marketing Specialist"
    ],
    "careerOpportunities_en": [
      "Performance Digital Marketing Specialist",
      "SEO Technical & Content Strategist",
      "E-Commerce Marketplace Operations Manager",
      "CRM & Email Marketing Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Riset kata kunci (keyword research) dan optimasi konten website agar peringkat 1 di Google",
      "Pengaturan kampanye iklan berbayar dengan penargetan audiens spesifik (lookalike audience)",
      "Analisis data performa kampanye (CTR, ROAS, CPA) pada dashboard GA4"
    ],
    "keyCompetenciesDeveloped_en": [
      "Comprehensive keyword research and technical on-page SEO audits",
      "Configuring high-converting Meta and Google Ads with custom audiences",
      "Interpreting ROAS, conversion paths, and bounce rates in Google Analytics 4"
    ],
    "thingsToExplore": "Analisis mengapa kata kunci tertentu bisa menempatkan sebuah toko online di urutan teratas hasil pencarian Google.",
    "thingsToExplore_en": "Inspect a high-ranking e-commerce landing page to uncover its metadata, keyword density, and site speed optimization.",
    "whyUnique": "Keahlian mutlak di era digital yang mengubah klik di layar ponsel menjadi omzet penjualan nyata bagi bisnis.",
    "whyUnique_en": "Turns digital clicks into real-world transactions, driving exponential sales growth for modern businesses.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management"
  },
  {
    "id": "soshum_administrasi_keuangan_publik",
    "name": "Administrasi Keuangan Publik",
    "name_en": "Public Financial Administration",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Bisnis & Administrasi Terapan",
    "subCluster_en": "Applied Business & Administration",
    "whatIsStudied": "Mempelajari cara uang negara, daerah, dan desa direncanakan, dibagi, dipakai, dan dipertanggungjawabkan: penyusunan anggaran, perbendaharaan, dan pengawasan keuangan publik.",
    "whatIsStudied_en": "Studies how state, regional and village money is planned, shared, spent and accounted for: budgeting, treasury work and public financial oversight.",
    "topInstitutions": [
      "Universitas Padjadjaran (Unpad)"
    ],
    "primaryCompetencies": [
      "structured",
      "analytical",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "social",
      "systems"
    ],
    "probingTags": [
      "public_budgeting",
      "village_fund",
      "public_treasury"
    ],
    "careerOpportunities": [
      "Perencana Anggaran di Pemerintah Daerah / Kementerian",
      "Bendahara Instansi Pemerintah",
      "Analis Laporan Keuangan",
      "Auditor Internal"
    ],
    "careerOpportunities_en": [
      "Budget Planner in Local or National Government",
      "Government Treasury Officer",
      "Financial Report Analyst",
      "Internal Auditor"
    ],
    "keyCompetenciesDeveloped": [
      "Penyusunan rencana anggaran untuk program pemerintah",
      "Pengelolaan penerimaan dan pengeluaran uang publik sesuai aturan",
      "Penilaian apakah uang publik sudah dipakai tepat sasaran"
    ],
    "keyCompetenciesDeveloped_en": [
      "Drafting budgets for government programmes",
      "Managing public income and spending within the rules",
      "Judging whether public money reached its target"
    ],
    "thingsToExplore": "Lihat papan informasi anggaran di kantor desa atau kelurahanmu: program apa yang mendapat uang paling banyak, dan kenapa?",
    "thingsToExplore_en": "Look at the budget board at your village office: which programme gets the most money, and why?",
    "whyUnique": "Kamu ikut menentukan ke mana uang bersama pergi, sebelum uang itu dibelanjakan.",
    "whyUnique_en": "You help decide where shared money goes before it is spent.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management",
    "addedLater": true
  },
  {
    "id": "mipa_sains_data",
    "name": "Sains Data",
    "name_en": "Data Science",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "MIPA (Matematika & Sains Alam)",
    "subCluster_en": "Natural Sciences & Mathematics",
    "whatIsStudied": "Menggabungkan statistika, matematika, dan pemrograman untuk mengolah data yang sangat banyak, menemukan pola, dan melatih komputer membuat perkiraan (machine learning).",
    "whatIsStudied_en": "Combines statistics, mathematics and programming to handle very large data, find patterns and train computers to make predictions (machine learning).",
    "topInstitutions": [
      "Institut Teknologi Sepuluh Nopember (ITS)",
      "UPN \"Veteran\" Jawa Timur",
      "Telkom University"
    ],
    "primaryCompetencies": [
      "quantitative",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "problem_solving"
    ],
    "probingTags": [
      "machine_learning",
      "big_data",
      "data_modelling"
    ],
    "careerOpportunities": [
      "Ilmuwan Data (Data Scientist)",
      "Analis Data & Business Intelligence",
      "Machine Learning Engineer",
      "Data Engineer"
    ],
    "careerOpportunities_en": [
      "Data Scientist",
      "Data & Business Intelligence Analyst",
      "Machine Learning Engineer",
      "Data Engineer"
    ],
    "keyCompetenciesDeveloped": [
      "Pembersihan dan pengolahan data besar dengan program",
      "Pembuatan model yang bisa memperkirakan kejadian berikutnya",
      "Penyajian temuan data dengan grafik yang mudah dipahami"
    ],
    "keyCompetenciesDeveloped_en": [
      "Cleaning and processing large data with code",
      "Building models that predict what happens next",
      "Presenting findings in charts people understand"
    ],
    "thingsToExplore": "Catat waktu tidur dan rasa mengantukmu selama dua minggu di tabel. Pola apa yang muncul?",
    "thingsToExplore_en": "Log your sleep and how drowsy you feel for two weeks in a table. What pattern appears?",
    "whyUnique": "Kamu tidak hanya membaca data, tetapi juga mengajari komputer belajar darinya.",
    "whyUnique_en": "You do not just read data; you teach a computer to learn from it.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology",
    "addedLater": true
  },
  {
    "id": "comp_keamanan_siber",
    "name": "Keamanan Siber",
    "name_en": "Cyber Security",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Komputer & Teknologi",
    "subCluster_en": "Computer & Information Technology",
    "whatIsStudied": "Mempelajari cara melindungi jaringan, aplikasi, dan data dari serangan: mencari celah keamanan, menguji sistem dengan izin, penyandian, dan penyelidikan jejak digital.",
    "whatIsStudied_en": "Studies how to protect networks, apps and data from attack: finding weaknesses, authorised testing, encryption and digital forensics.",
    "topInstitutions": [
      "Politeknik Siber dan Sandi Negara (Poltek SSN)",
      "Politeknik Negeri Batam (Polibatam)"
    ],
    "primaryCompetencies": [
      "analytical",
      "systems",
      "problem_solving"
    ],
    "secondaryCompetencies": [
      "curiosity",
      "persistence"
    ],
    "probingTags": [
      "network_security",
      "ethical_hacking",
      "digital_forensics"
    ],
    "careerOpportunities": [
      "Analis Keamanan Siber (SOC)",
      "Penguji Keamanan Sistem (Penetration Tester)",
      "Penyelidik Forensik Digital",
      "Konsultan Keamanan Informasi"
    ],
    "careerOpportunities_en": [
      "Cyber Security (SOC) Analyst",
      "Penetration Tester",
      "Digital Forensics Investigator",
      "Information Security Consultant"
    ],
    "keyCompetenciesDeveloped": [
      "Pencarian dan penutupan celah pada jaringan dan aplikasi",
      "Pemantauan dan penanganan serangan siber",
      "Penelusuran jejak digital setelah kejadian"
    ],
    "keyCompetenciesDeveloped_en": [
      "Finding and closing gaps in networks and apps",
      "Monitoring and responding to cyber attacks",
      "Tracing digital evidence after an incident"
    ],
    "thingsToExplore": "Periksa akunmu sendiri: mana yang sandinya sama, dan mana yang belum memakai verifikasi dua langkah?",
    "thingsToExplore_en": "Check your own accounts: which share a password, and which have no two-step verification yet?",
    "whyUnique": "Kamu belajar berpikir seperti penyerang supaya bisa melindungi orang banyak.",
    "whyUnique_en": "You learn to think like an attacker so you can protect others.",
    "disciplineCluster": "Komputer dan Teknologi Informasi",
    "disciplineCluster_en": "Computer Science & Information Technology",
    "addedLater": true
  },
  {
    "id": "eng_teknik_otomotif",
    "name": "Teknik Otomotif",
    "name_en": "Automotive Engineering",
    "category": "Saintek",
    "category_en": "STEM",
    "subCluster": "Teknik Rekayasa",
    "subCluster_en": "Engineering & Applied Technology",
    "whatIsStudied": "Mempelajari perancangan, pengujian, dan perawatan kendaraan bermotor: mesin, rem, kemudi, rangka, sistem elektronik, sampai kendaraan listrik.",
    "whatIsStudied_en": "Studies the design, testing and maintenance of motor vehicles: engines, brakes, steering, chassis, electronics and electric vehicles.",
    "topInstitutions": [
      "Universitas Negeri Malang (UM)",
      "Politeknik Negeri Malang (Polinema)"
    ],
    "primaryCompetencies": [
      "problem_solving",
      "systems",
      "analytical"
    ],
    "secondaryCompetencies": [
      "persistence",
      "spatial"
    ],
    "probingTags": [
      "vehicle_engineering",
      "electric_vehicle",
      "engine_diagnostics"
    ],
    "careerOpportunities": [
      "Insinyur / Teknolog Otomotif di Pabrik Kendaraan",
      "Teknisi Ahli Kendaraan Listrik",
      "Penguji Kendaraan",
      "Kepala Bengkel"
    ],
    "careerOpportunities_en": [
      "Automotive Engineer or Technologist",
      "Electric Vehicle Specialist",
      "Vehicle Test Engineer",
      "Workshop Manager"
    ],
    "keyCompetenciesDeveloped": [
      "Pencarian penyebab kerusakan kendaraan secara runtut",
      "Perawatan mesin, rem, dan sistem elektronik kendaraan",
      "Pengujian keamanan dan kinerja kendaraan"
    ],
    "keyCompetenciesDeveloped_en": [
      "Tracing vehicle faults step by step",
      "Maintaining engines, brakes and vehicle electronics",
      "Testing vehicle safety and performance"
    ],
    "thingsToExplore": "Mampirlah ke bengkel dan tanyakan apa beda merawat motor bensin dan motor listrik.",
    "thingsToExplore_en": "Visit a garage and ask how servicing a petrol motorbike differs from an electric one.",
    "whyUnique": "Hasil kerjamu langsung terasa: kendaraan yang tadinya mogok kembali jalan dengan aman.",
    "whyUnique_en": "You feel the result at once: a stalled vehicle runs safely again.",
    "disciplineCluster": "Teknik dan Rekayasa",
    "disciplineCluster_en": "Engineering & Applied Technology",
    "addedLater": true
  },
  {
    "id": "econ_logistik",
    "name": "Logistik & Rantai Pasok",
    "name_en": "Logistics & Supply Chain",
    "category": "Soshum",
    "category_en": "Social & Humanities",
    "subCluster": "Ekonomi & Bisnis",
    "subCluster_en": "Economics & Business",
    "whatIsStudied": "Mempelajari cara barang bergerak dari pembuat sampai ke pembeli: pengadaan, gudang, persediaan, transportasi, dan rute, supaya tepat waktu dan hemat biaya. Di beberapa kampus namanya Teknik Logistik.",
    "whatIsStudied_en": "Studies how goods move from maker to buyer: purchasing, warehousing, stock, transport and routes, on time and at low cost. Some campuses call it Logistics Engineering.",
    "topInstitutions": [
      "Universitas Pertamina",
      "Telkom University",
      "Universitas Pendidikan Indonesia (UPI)"
    ],
    "primaryCompetencies": [
      "systems",
      "structured",
      "quantitative"
    ],
    "secondaryCompetencies": [
      "problem_solving",
      "collaboration"
    ],
    "probingTags": [
      "supply_chain",
      "warehouse_management",
      "route_planning"
    ],
    "careerOpportunities": [
      "Perencana Rantai Pasok",
      "Manajer Gudang & Distribusi",
      "Analis Transportasi & Rute",
      "Staf Pengadaan Barang"
    ],
    "careerOpportunities_en": [
      "Supply Chain Planner",
      "Warehouse & Distribution Manager",
      "Transport & Route Analyst",
      "Procurement Officer"
    ],
    "keyCompetenciesDeveloped": [
      "Perencanaan stok supaya tidak kurang dan tidak menumpuk",
      "Pengaturan rute dan jadwal kirim yang hemat",
      "Pengelolaan gudang dan pelacakan barang"
    ],
    "keyCompetenciesDeveloped_en": [
      "Planning stock so it neither runs out nor piles up",
      "Planning low-cost routes and schedules",
      "Running warehouses and tracking goods"
    ],
    "thingsToExplore": "Lacak satu paket belanja daring dari toko sampai rumahmu: berapa kali paket itu singgah, dan kenapa di sana?",
    "thingsToExplore_en": "Track one online parcel from shop to home: how many stops did it make, and why there?",
    "whyUnique": "Indonesia terdiri dari ribuan pulau, jadi orang yang bisa membuat barang sampai ke mana-mana sangat berguna.",
    "whyUnique_en": "Indonesia has thousands of islands, so people who can get goods everywhere are very useful.",
    "disciplineCluster": "Ekonomi, Bisnis, dan Manajemen",
    "disciplineCluster_en": "Economics, Business & Management",
    "addedLater": true
  },
  {
    "id": "voc_radiologi",
    "name": "Teknologi Radiologi Pencitraan",
    "name_en": "Radiologic Imaging Technology",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Kesehatan Terapan (Vokasi)",
    "subCluster_en": "Applied Healthcare Sciences",
    "whatIsStudied": "Mempelajari cara mengambil gambar bagian dalam tubuh dengan rontgen, CT scan, MRI, dan alat lain secara aman, supaya dokter bisa menemukan penyakit.",
    "whatIsStudied_en": "Studies how to take pictures inside the body safely with X-ray, CT, MRI and other machines so doctors can find disease.",
    "topInstitutions": [
      "Universitas Airlangga (Unair)",
      "Poltekkes Kemenkes Semarang"
    ],
    "primaryCompetencies": [
      "scientific",
      "spatial",
      "structured"
    ],
    "secondaryCompetencies": [
      "social",
      "systems"
    ],
    "probingTags": [
      "medical_imaging",
      "radiation_safety",
      "anatomy_imaging"
    ],
    "careerOpportunities": [
      "Radiografer di Rumah Sakit / Klinik",
      "Petugas Proteksi Radiasi",
      "Spesialis Aplikasi Alat Pencitraan"
    ],
    "careerOpportunities_en": [
      "Hospital or Clinic Radiographer",
      "Radiation Protection Officer",
      "Imaging Equipment Application Specialist"
    ],
    "keyCompetenciesDeveloped": [
      "Pengoperasian alat pencitraan tubuh dengan benar",
      "Penjagaan keselamatan pasien dan petugas dari radiasi",
      "Pengaturan posisi pasien supaya gambar jelas"
    ],
    "keyCompetenciesDeveloped_en": [
      "Operating body-imaging machines correctly",
      "Keeping patients and staff safe from radiation",
      "Positioning patients for a clear picture"
    ],
    "thingsToExplore": "Cari tahu beda gambar rontgen, USG, dan MRI: kapan masing-masing dipakai?",
    "thingsToExplore_en": "Find out how X-ray, ultrasound and MRI pictures differ: when is each one used?",
    "whyUnique": "Lewat gambar yang kamu ambil, dokter bisa melihat hal yang tidak tampak dari luar.",
    "whyUnique_en": "Your pictures let doctors see what cannot be seen from outside.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences",
    "addedLater": true
  },
  {
    "id": "voc_teknologi_lab_medis",
    "name": "Teknologi Laboratorium Medis (Analis Kesehatan)",
    "name_en": "Medical Laboratory Technology",
    "category": "Vokasi",
    "category_en": "Applied Vocational",
    "subCluster": "Kesehatan Terapan (Vokasi)",
    "subCluster_en": "Applied Healthcare Sciences",
    "whatIsStudied": "Mempelajari pemeriksaan darah, urine, dan contoh tubuh lain di laboratorium untuk menemukan kuman, zat, atau sel yang tidak normal dan membantu dokter memastikan penyakit.",
    "whatIsStudied_en": "Studies testing blood, urine and other samples in the lab to find germs, substances or abnormal cells and help doctors confirm an illness.",
    "topInstitutions": [
      "Universitas Airlangga (Unair)",
      "Universitas Muhammadiyah Surabaya",
      "Universitas Pelita Harapan (UPH)"
    ],
    "primaryCompetencies": [
      "scientific",
      "structured",
      "persistence"
    ],
    "secondaryCompetencies": [
      "analytical",
      "curiosity"
    ],
    "probingTags": [
      "clinical_laboratory",
      "microbiology_lab",
      "blood_testing"
    ],
    "careerOpportunities": [
      "Ahli Teknologi Laboratorium Medis di Rumah Sakit / Klinik",
      "Petugas Laboratorium Unit Donor Darah",
      "Asisten Peneliti Laboratorium Kesehatan"
    ],
    "careerOpportunities_en": [
      "Medical Laboratory Technologist",
      "Blood Centre Laboratory Officer",
      "Health Laboratory Research Assistant"
    ],
    "keyCompetenciesDeveloped": [
      "Pemeriksaan contoh darah dan jaringan dengan langkah baku",
      "Pengenalan kuman dan sel lewat mikroskop",
      "Penjagaan mutu dan ketelitian hasil lab"
    ],
    "keyCompetenciesDeveloped_en": [
      "Testing blood and tissue samples by standard steps",
      "Recognising germs and cells under a microscope",
      "Keeping lab results accurate"
    ],
    "thingsToExplore": "Kalau punya kertas hasil lab keluarga, tanyakan arti dua angka di sana kepada tenaga kesehatan.",
    "thingsToExplore_en": "If your family has a lab result sheet, ask a health worker what two of the numbers mean.",
    "whyUnique": "Pasien jarang bertemu kamu, tetapi hasil kerjamu sering menentukan pengobatannya.",
    "whyUnique_en": "Patients seldom meet you, yet your results often decide their treatment.",
    "disciplineCluster": "Kesehatan dan Ilmu Kedokteran",
    "disciplineCluster_en": "Health & Medical Sciences",
    "addedLater": true
  },
  {
    "id": "art_seni_teater",
    "name": "Seni Teater",
    "name_en": "Theatre Arts",
    "category": "Kependidikan & Seni",
    "category_en": "Education & Arts",
    "subCluster": "Seni & Desain",
    "subCluster_en": "Art & Design",
    "whatIsStudied": "Mempelajari akting, penyutradaraan, penulisan naskah, dan tata panggung, dari teater tradisi Nusantara sampai pertunjukan modern.",
    "whatIsStudied_en": "Studies acting, directing, playwriting and stage design, from traditional Indonesian theatre to modern performance.",
    "topInstitutions": [
      "Institut Seni Indonesia (ISI) Yogyakarta",
      "Institut Seni Indonesia (ISI) Surakarta"
    ],
    "primaryCompetencies": [
      "creative",
      "communication",
      "reflective"
    ],
    "secondaryCompetencies": [
      "collaboration",
      "leadership"
    ],
    "probingTags": [
      "acting",
      "stage_directing",
      "playwriting"
    ],
    "careerOpportunities": [
      "Aktor Teater, Film, atau Pengisi Suara",
      "Sutradara Pertunjukan",
      "Penulis Naskah",
      "Pelatih Teater & Pengelola Sanggar"
    ],
    "careerOpportunities_en": [
      "Stage, Film or Voice Actor",
      "Stage Director",
      "Scriptwriter",
      "Drama Coach & Studio Manager"
    ],
    "keyCompetenciesDeveloped": [
      "Pengolahan suara, tubuh, dan perasaan untuk memerankan tokoh",
      "Penyutradaraan adegan dan kerja sama kelompok pertunjukan",
      "Penulisan dan pengolahan naskah"
    ],
    "keyCompetenciesDeveloped_en": [
      "Using voice, body and emotion to play a character",
      "Directing scenes and working as a company",
      "Writing and adapting scripts"
    ],
    "thingsToExplore": "Tonton satu pertunjukan teater sekolah atau daerah, lalu perhatikan apa yang membuatmu percaya pada tokohnya.",
    "thingsToExplore_en": "Watch one school or regional play and notice what makes you believe a character.",
    "whyUnique": "Kamu belajar memahami banyak orang dengan cara menjadi mereka di atas panggung.",
    "whyUnique_en": "You learn to understand many people by becoming them on stage.",
    "disciplineCluster": "Seni, Desain, dan Industri Kreatif",
    "disciplineCluster_en": "Arts, Design & Creative Industries",
    "addedLater": true
  }
];
