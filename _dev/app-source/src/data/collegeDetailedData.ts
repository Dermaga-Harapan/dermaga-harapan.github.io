export interface UKTBreakdown {
  golongan: number;
  label: string;
  nominalRupiah: number;
  formattedNominal: string;
  incomeRange: string;
}

export interface UniversityMajorProfile {
  id: string;
  majorName: string;
  majorNameEn: string;
  universityName: string;
  universityShort: string;
  campusCity: string;
  faculty: string;
  cluster: 'Saintek' | 'Soshum' | 'Vokasi';
  accreditation: string;
  dayaTampungSNBP: number;
  dayaTampungSNBT: number;
  dayaTampungMandiri: number;
  totalPeminatTahunLalu: number;
  rasioKeketatanPersen: number; // e.g. 1.8%
  keketatanRatioString: string; // e.g. "1 : 55"
  skorAmanUtbkMin: number;
  skorAmanUtbkMax: number;
  subtesKunci: string[];
  uktMin: number;
  uktMax: number;
  uktBreakdown: UKTBreakdown[];
  ipiMandiriMin: number;
  ipiMandiriMax: number;
  jalurSeleksiTersedia: { name: string; url: string; kuotaPct: string }[];
  beasiswaTersedia: { name: string; cakupan: string; url: string }[];
  prospekKarier: string[];
  alumniTop: { name: string; role: string }[];
  portalResmiUrl: string;
}

export interface UniversityProfile {
  id: string;
  name: string;
  shortName: string;
  city: string;
  province: string;
  accreditation: string;
  portalUrl: string;
  admissionPortalUrl: string;
  biayaPortalUrl: string;
  beasiswaPortalUrl: string;
  alumniJaringanUrl: string;
  deskripsi: string;
}

export interface ScholarshipItem {
  id: string;
  name: string;
  provider: string;
  category: 'Pemerintah' | 'BUMN & Bank' | 'Yayasan Swasta' | 'Internasional';
  targetAudience: string;
  syaratUtama: string[];
  komponenBantuan: string[];
  nominalUangSakuBulanan: string;
  jadwalPendaftaran: string;
  officialUrl: string;
}

export interface AdmissionTimelineStage {
  id: string;
  month: string;
  stageName: string;
  jalur: 'SNBP' | 'SNBT' | 'Mandiri' | 'Semua';
  dateRange: string;
  description: string;
  actionItems: string[];
  officialUrl: string;
}

// DAFTAR PERGURUAN TINGGI NEGERI UNGGULAN
export const TOP_UNIVERSITIES: UniversityProfile[] = [
  {
    id: 'ui',
    name: 'Universitas Indonesia',
    shortName: 'UI',
    city: 'Depok & Jakarta',
    province: 'Jawa Barat / DKI Jakarta',
    accreditation: 'Unggul & QS Top 200 Dunia',
    portalUrl: 'https://www.ui.ac.id/',
    admissionPortalUrl: 'https://penerimaan.ui.ac.id/',
    biayaPortalUrl: 'https://www.ui.ac.id/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://beasiswa.ui.ac.id/',
    alumniJaringanUrl: 'https://iluni.ui.ac.id/',
    deskripsi: 'PTN tertua dan salah satu yang paling prestisius di Indonesia dengan program studi kedokteran, hukum, ekonomi, dan teknik terdepan.',
  },
  {
    id: 'itb',
    name: 'Institut Teknologi Bandung',
    shortName: 'ITB',
    city: 'Bandung & Jatinangor',
    province: 'Jawa Barat',
    accreditation: 'Unggul & Akreditasi ABET/ASIIN Internasional',
    portalUrl: 'https://www.itb.ac.id/',
    admissionPortalUrl: 'https://admission.itb.ac.id/',
    biayaPortalUrl: 'https://admission.itb.ac.id/info/ukt-dan-ipi/',
    beasiswaPortalUrl: 'https://kemahasiswaan.itb.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://iaitb.or.id/',
    deskripsi: 'Pusat sains, rekayasa teknologi, seni desain, dan komputasi terkemuka di Asia Tenggara dengan seleksi klaster fakultas di tahun pertama (TPB).',
  },
  {
    id: 'ugm',
    name: 'Universitas Gadjah Mada',
    shortName: 'UGM',
    city: 'Sleman / Yogyakarta',
    province: 'DI Yogyakarta',
    accreditation: 'Unggul & Peringkat #1 Nasional',
    portalUrl: 'https://ugm.ac.id/',
    admissionPortalUrl: 'https://um.ugm.ac.id/',
    biayaPortalUrl: 'https://um.ugm.ac.id/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://ditmawa.ugm.ac.id/kategori/beasiswa/',
    alumniJaringanUrl: 'https://kagama.id/',
    deskripsi: 'Universitas kerakyatan terluas dengan ragam disiplin ilmu lengkap dari kedokteran, pertanian, kehutanan, sospol, hingga teknik dan filsafat.',
  },
  {
    id: 'its',
    name: 'Institut Teknologi Sepuluh Nopember',
    shortName: 'ITS',
    city: 'Surabaya',
    province: 'Jawa Timur',
    accreditation: 'Unggul & Akreditasi IABEE Internasional',
    portalUrl: 'https://www.its.ac.id/',
    admissionPortalUrl: 'https://admission.its.ac.id/',
    biayaPortalUrl: 'https://www.its.ac.id/admission/sarjana/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://www.its.ac.id/kemahasiswaan/beasiswa/',
    alumniJaringanUrl: 'https://alumni.its.ac.id/',
    deskripsi: 'Institut teknologi maritim, rekayasa industri, informatika, dan robotika kelas dunia di kawasan Indonesia Timur.',
  },
  {
    id: 'unair',
    name: 'Universitas Airlangga',
    shortName: 'Unair',
    city: 'Surabaya',
    province: 'Jawa Timur',
    accreditation: 'Unggul & Top 300 Dunia',
    portalUrl: 'https://unair.ac.id/',
    admissionPortalUrl: 'https://ppmb.unair.ac.id/',
    biayaPortalUrl: 'https://ppmb.unair.ac.id/biaya-kuliah/',
    beasiswaPortalUrl: 'https://kemahasiswaan.unair.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://alumni.unair.ac.id/',
    deskripsi: 'Unggul dalam rumpun kedokteran tropis, farmasi, sains hayati, hukum bisnis, dan psikologi klinis.',
  },
  {
    id: 'undip',
    name: 'Universitas Diponegoro',
    shortName: 'Undip',
    city: 'Semarang',
    province: 'Jawa Tengah',
    accreditation: 'Unggul',
    portalUrl: 'https://www.undip.ac.id/',
    admissionPortalUrl: 'https://pmb.undip.ac.id/',
    biayaPortalUrl: 'https://pmb.undip.ac.id/biaya-studi/',
    beasiswaPortalUrl: 'https://bak.undip.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://ikanasundip.org/',
    deskripsi: 'PTN riset terkemuka di Jawa Tengah dengan keunggulan riset pesisir tropis, kelautan, hukum, dan teknik sipil.',
  },
  {
    id: 'ipb',
    name: 'IPB University',
    shortName: 'IPB',
    city: 'Bogor',
    province: 'Jawa Barat',
    accreditation: 'Unggul & QS Top 50 Dunia Bidang Pertanian',
    portalUrl: 'https://ipb.ac.id/',
    admissionPortalUrl: 'https://admisi.ipb.ac.id/',
    biayaPortalUrl: 'https://admisi.ipb.ac.id/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://kemahasiswaan.ipb.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://haipb.or.id/',
    deskripsi: 'Pusat keunggulan biosains, agromaritim 4.0, bioteknologi, kedokteran hewan, dan statistika/data science.',
  },
  {
    id: 'unpad',
    name: 'Universitas Padjadjaran',
    shortName: 'Unpad',
    city: 'Jatinangor & Bandung',
    province: 'Jawa Barat',
    accreditation: 'Unggul',
    portalUrl: 'https://www.unpad.ac.id/',
    admissionPortalUrl: 'https://smup.unpad.ac.id/',
    biayaPortalUrl: 'https://smup.unpad.ac.id/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://kemahasiswaan.unpad.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://ika.unpad.ac.id/',
    deskripsi: 'Kampus favorit nasional dengan pendaftar SNBP/SNBT tertinggi, unggul di rumpun komunikasi, kedokteran, farmasi, dan hukum.',
  },
  {
    id: 'ub',
    name: 'Universitas Brawijaya',
    shortName: 'UB',
    city: 'Malang',
    province: 'Jawa Timur',
    accreditation: 'Unggul',
    portalUrl: 'https://ub.ac.id/',
    admissionPortalUrl: 'https://selma.ub.ac.id/',
    biayaPortalUrl: 'https://selma.ub.ac.id/biaya-pendidikan/',
    beasiswaPortalUrl: 'https://kemahasiswaan.ub.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://ika.ub.ac.id/',
    deskripsi: 'Penerima mahasiswa terbanyak di Indonesia dengan daya tampung luas, riset agrokompleks, ilmu komputer, dan bisnis.',
  },
  {
    id: 'uns',
    name: 'Universitas Sebelas Maret',
    shortName: 'UNS',
    city: 'Surakarta',
    province: 'Jawa Tengah',
    accreditation: 'Unggul',
    portalUrl: 'https://uns.ac.id/',
    admissionPortalUrl: 'https://spmb.uns.ac.id/',
    biayaPortalUrl: 'https://spmb.uns.ac.id/biaya/',
    beasiswaPortalUrl: 'https://mawa.uns.ac.id/beasiswa/',
    alumniJaringanUrl: 'https://ika.uns.ac.id/',
    deskripsi: 'Pusat pendidikan terdepan di Solo Raya dengan kekuatan di bidang kedokteran, kependidikan, seni rupa, dan teknik sipil.',
  },
];

// PROGRAM STUDI DETAIL DENGAN ANGKA DAYA TAMPUNG, SKOR UTBK, GOLONGAN UKT, IPI MANDIRI, DAN SUMBER ASLI
export const DETAILED_MAJOR_PROFILES: UniversityMajorProfile[] = [
  // 1. KEDOKTERAN UI
  {
    id: 'ui_fk_dokter',
    majorName: 'Pendidikan Dokter',
    majorNameEn: 'Medicine',
    universityName: 'Universitas Indonesia',
    universityShort: 'UI',
    campusCity: 'Salemba & Depok',
    faculty: 'Fakultas Kedokteran (FK)',
    cluster: 'Saintek',
    accreditation: 'Unggul',
    dayaTampungSNBP: 60,
    dayaTampungSNBT: 90,
    dayaTampungMandiri: 75,
    totalPeminatTahunLalu: 3820,
    rasioKeketatanPersen: 2.35,
    keketatanRatioString: '1 : 42',
    skorAmanUtbkMin: 720,
    skorAmanUtbkMax: 765,
    subtesKunci: ['Penalaran Matematika (730+)', 'Pengetahuan Kuantitatif (720+)', 'Literasi Bahasa Inggris (710+)', 'Penalaran Umum (720+)'],
    uktMin: 500000,
    uktMax: 20000000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I (BOP-B)', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 3500000, formattedNominal: 'Rp 3.500.000', incomeRange: 'Rp 3.000.000 - Rp 6.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 7000000, formattedNominal: 'Rp 7.000.000', incomeRange: 'Rp 6.000.000 - Rp 10.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 11000000, formattedNominal: 'Rp 11.000.000', incomeRange: 'Rp 10.000.000 - Rp 15.000.000' },
      { golongan: 6, label: 'Golongan VI', nominalRupiah: 15000000, formattedNominal: 'Rp 15.000.000', incomeRange: 'Rp 15.000.000 - Rp 22.000.000' },
      { golongan: 7, label: 'Golongan VII', nominalRupiah: 18000000, formattedNominal: 'Rp 18.000.000', incomeRange: 'Rp 22.000.000 - Rp 30.000.000' },
      { golongan: 8, label: 'Golongan VIII (Maksimal)', nominalRupiah: 20000000, formattedNominal: 'Rp 20.000.000', incomeRange: '> Rp 30.000.000 / bln' },
    ],
    ipiMandiriMin: 0, // 0 for SNBP/SNBT, 50-150jt for SIMAK UI Mandiri
    ipiMandiriMax: 150000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor Nasional)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '27%' },
      { name: 'SNBT (UTBK Tertulis Nasional)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '40%' },
      { name: 'SIMAK UI (Ujian Seleksi Mandiri UI)', url: 'https://penerimaan.ui.ac.id/', kuotaPct: '33%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas UKT 100% + Uang Saku Rp 1.400.000/bln', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Indonesia Maju (BIM)', cakupan: 'Biaya Pendidikan Penuh & Riset Biomedis', url: 'https://puspresnas.kemdikbud.go.id/' },
      { name: 'Beasiswa Alumni FK UI', cakupan: 'Bantuan Alat Stetoskop, Buku Kedokteran, & Subsidi UKT', url: 'https://iluni.ui.ac.id/' },
    ],
    prospekKarier: [
      'Dokter Umum di Rumah Sakit & Puskesmas',
      'Dokter Spesialis / Subspesialis Bedah, Kardio, Obgyn',
      'Peneliti Biomedis & Vaksinologi Internasional',
      'Health Consultant di WHO & Kementerian Kesehatan',
    ],
    alumniTop: [
      { name: 'Prof. Dr. dr. Siti Fadilah Supari', role: 'Mantan Menteri Kesehatan RI' },
      { name: 'dr. Tirta Mandira Hudhi', role: 'Dokter, Entrepreneur Edukasi Kesehatan' },
      { name: 'dr. Reisa Broto Asmoro', role: 'Praktisi Medis & Edukator Kesehatan Publik' },
    ],
    portalResmiUrl: 'https://fk.ui.ac.id/',
  },

  // 2. INFORMATIKA & KOMPUTER ITB (STEI-K)
  {
    id: 'itb_stei_komputasi',
    majorName: 'Teknik Informatika & STI (STEI-K)',
    majorNameEn: 'Computer Science & Software Engineering',
    universityName: 'Institut Teknologi Bandung',
    universityShort: 'ITB',
    campusCity: 'Ganesha, Bandung',
    faculty: 'Sekolah Teknik Elektro dan Informatika (STEI)',
    cluster: 'Saintek',
    accreditation: 'Internasional (ASIIN/ABET)',
    dayaTampungSNBP: 95,
    dayaTampungSNBT: 125,
    dayaTampungMandiri: 80,
    totalPeminatTahunLalu: 4350,
    rasioKeketatanPersen: 1.58,
    keketatanRatioString: '1 : 63',
    skorAmanUtbkMin: 710,
    skorAmanUtbkMax: 760,
    subtesKunci: ['Penalaran Matematika (735+)', 'Pengetahuan Kuantitatif (730+)', 'Penalaran Umum (715+)', 'Literasi Bahasa Indonesia (700+)'],
    uktMin: 500000,
    uktMax: 14500000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I (Subsidi Penuh)', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 4000000, formattedNominal: 'Rp 4.000.000', incomeRange: 'Rp 3.000.000 - Rp 7.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 7500000, formattedNominal: 'Rp 7.500.000', incomeRange: 'Rp 7.000.000 - Rp 12.000.000' },
      { golongan: 5, label: 'Golongan V (Reguler Tertinggi)', nominalRupiah: 14500000, formattedNominal: 'Rp 14.500.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 50000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor)', url: 'https://admission.itb.ac.id/info/snbp/', kuotaPct: '32%' },
      { name: 'SNBT (UTBK Nasional)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '42%' },
      { name: 'SM-ITB (Seleksi Mandiri ITB)', url: 'https://admission.itb.ac.id/info/seleksi-mandiri/', kuotaPct: '26%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas UKT 100% + Uang Saku Bulanan', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Djarum Plus', cakupan: 'Uang Saku Rp 1.000.000/bln + Pelatihan Kepemimpinan', url: 'https://djarumbeasiswaplus.org/' },
      { name: 'Beasiswa Tanoto Foundation', cakupan: 'Biaya Kuliah Penuh & Pelatihan Karir Digital', url: 'https://tanotofoundation.org/' },
    ],
    prospekKarier: [
      'Software Architect & Senior Fullstack Engineer',
      'Machine Learning & Artificial Intelligence Engineer',
      'Chief Technology Officer (CTO) Startup & Enterprise',
      'Cybersecurity Specialist & Penetration Tester',
    ],
    alumniTop: [
      { name: 'Achmad Zaky', role: 'Founder & Mantan CEO Bukalapak' },
      { name: 'Fajrin Rasyid', role: 'Direktur Bisnis Digital Telkom Indonesia' },
      { name: 'Nugroho Herucahyono', role: 'Co-Founder Bukalapak & Investor Teknologi' },
    ],
    portalResmiUrl: 'https://stei.itb.ac.id/',
  },

  // 3. ILMU HUKUM UGM
  {
    id: 'ugm_fh_hukum',
    majorName: 'Ilmu Hukum',
    majorNameEn: 'Law',
    universityName: 'Universitas Gadjah Mada',
    universityShort: 'UGM',
    campusCity: 'Bulaksumur, Yogyakarta',
    faculty: 'Fakultas Hukum (FH)',
    cluster: 'Soshum',
    accreditation: 'Unggul',
    dayaTampungSNBP: 85,
    dayaTampungSNBT: 110,
    dayaTampungMandiri: 135,
    totalPeminatTahunLalu: 4210,
    rasioKeketatanPersen: 2.61,
    keketatanRatioString: '1 : 38',
    skorAmanUtbkMin: 665,
    skorAmanUtbkMax: 710,
    subtesKunci: ['Literasi Bahasa Indonesia (690+)', 'Penalaran Umum (680+)', 'Literasi Bahasa Inggris (660+)', 'Pemahaman Bacaan & Menulis (670+)'],
    uktMin: 500000,
    uktMax: 10000000,
    uktBreakdown: [
      { golongan: 1, label: 'UKT Pendidikan Unggul Bersubsidi 100% (Gol 1)', nominalRupiah: 0, formattedNominal: 'Rp 0', incomeRange: 'Penerima KIP-K / Desil 1-2' },
      { golongan: 2, label: 'UKT Subsidi 75% (Gol 2)', nominalRupiah: 2475000, formattedNominal: 'Rp 2.475.000', incomeRange: 'Rp 2.000.000 - Rp 4.500.000' },
      { golongan: 3, label: 'UKT Subsidi 50% (Gol 3)', nominalRupiah: 4950000, formattedNominal: 'Rp 4.950.000', incomeRange: 'Rp 4.500.000 - Rp 8.000.000' },
      { golongan: 4, label: 'UKT Subsidi 25% (Gol 4)', nominalRupiah: 7425000, formattedNominal: 'Rp 7.425.000', incomeRange: 'Rp 8.000.000 - Rp 15.000.000' },
      { golongan: 5, label: 'UKT Pendidikan Unggul Penuh (Gol 5)', nominalRupiah: 9900000, formattedNominal: 'Rp 9.900.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 30000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Nilai Rapor)', url: 'https://um.ugm.ac.id/snbp/', kuotaPct: '26%' },
      { name: 'SNBT (UTBK BPPP)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '34%' },
      { name: 'UM UGM CBT (Ujian Mandiri Komputer)', url: 'https://um.ugm.ac.id/um-ugm-cbt/', kuotaPct: '40%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah UGM', cakupan: 'Bebas Biaya Kuliah 100% + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Bank Indonesia (GenBI)', cakupan: 'Bantuan Biaya Rp 12.000.000/tahun + Pelatihan Leadership', url: 'https://ditmawa.ugm.ac.id/' },
      { name: 'Beasiswa BCA Finance', cakupan: 'Bantuan Kuliah Semester + Persiapan Karier Korporasi', url: 'https://bcafinance.co.id/' },
    ],
    prospekKarier: [
      'Hakim, Jaksa, dan Panitera Pengadilan',
      'Corporate Legal Counsel di Perusahaan Multinasional',
      'Advokat / Litigator di Top Law Firm Jakarta',
      'Diplomat & Legal Drafter di Kementerian Luar Negeri',
    ],
    alumniTop: [
      { name: 'Prof. Mahfud MD', role: 'Mantan Ketua Mahkamah Konstitusi & Menko Polhukam' },
      { name: 'Prof. Dr. Denny Indrayana', role: 'Pakar Hukum Tata Negara & Advokat Internasional' },
      { name: 'Hotman Paris Hutapea (Program Doktor)', role: 'Advokat & Praktisi Hukum Kepailitan' },
    ],
    portalResmiUrl: 'https://law.ugm.ac.id/',
  },

  // 4. TEKNIK MESIN ITS
  {
    id: 'its_ftirs_mesin',
    majorName: 'Teknik Mesin',
    majorNameEn: 'Mechanical Engineering',
    universityName: 'Institut Teknologi Sepuluh Nopember',
    universityShort: 'ITS',
    campusCity: 'Sukolilo, Surabaya',
    faculty: 'Fakultas Teknologi Industri dan Rekayasa Sistem (FTIRS)',
    cluster: 'Saintek',
    accreditation: 'Internasional (IABEE)',
    dayaTampungSNBP: 55,
    dayaTampungSNBT: 85,
    dayaTampungMandiri: 70,
    totalPeminatTahunLalu: 2290,
    rasioKeketatanPersen: 3.71,
    keketatanRatioString: '1 : 27',
    skorAmanUtbkMin: 650,
    skorAmanUtbkMax: 695,
    subtesKunci: ['Penalaran Matematika (670+)', 'Pengetahuan Kuantitatif (660+)', 'Penalaran Umum (650+)', 'Literasi Bahasa Indonesia (640+)'],
    uktMin: 500000,
    uktMax: 12500000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 4000000, formattedNominal: 'Rp 4.000.000', incomeRange: 'Rp 3.000.000 - Rp 6.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 7500000, formattedNominal: 'Rp 7.500.000', incomeRange: 'Rp 6.000.000 - Rp 10.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 10000000, formattedNominal: 'Rp 10.000.000', incomeRange: 'Rp 10.000.000 - Rp 15.000.000' },
      { golongan: 6, label: 'Golongan VI', nominalRupiah: 12500000, formattedNominal: 'Rp 12.500.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 40000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor)', url: 'https://admission.its.ac.id/', kuotaPct: '26%' },
      { name: 'SNBT (UTBK Tertulis)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '40%' },
      { name: 'Seleksi Mandiri ITS (SM-ITS)', url: 'https://admission.its.ac.id/', kuotaPct: '34%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas UKT + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Ikatan Alumni ITS (IKA ITS)', cakupan: 'Subsidi UKT & Asrama Kampus', url: 'https://alumni.its.ac.id/' },
      { name: 'Beasiswa Pertamina Foundation (Sobat Bumi)', cakupan: 'Bantuan Kuliah & Aksi Lingkungan', url: 'https://pertaminafoundation.org/' },
    ],
    prospekKarier: [
      'Project Engineer di Industri Energi & Migas (Pertamina, Schlumberger)',
      'Automotive Design & Manufacturing Specialist (Toyota, Hyundai)',
      'Robotics & Automation Engineer',
      'Power Plant & Turbine Maintenance Specialist (PLN)',
    ],
    alumniTop: [
      { name: 'Dwi Soetjipto', role: 'Kepala SKK Migas & Mantan Dirut Pertamina' },
      { name: 'Prof. Muhammad Nuh', role: 'Mantan Menteri Pendidikan Nasional & Rektor ITS' },
    ],
    portalResmiUrl: 'https://www.its.ac.id/tmesin/',
  },

  // 5. MANAJEMEN & BISNIS UNAIR
  {
    id: 'unair_feb_manajemen',
    majorName: 'Manajemen',
    majorNameEn: 'Management & Business',
    universityName: 'Universitas Airlangga',
    universityShort: 'Unair',
    campusCity: 'Dharmawangsa, Surabaya',
    faculty: 'Fakultas Ekonomi dan Bisnis (FEB)',
    cluster: 'Soshum',
    accreditation: 'Internasional (ABEST21 / FIBAA)',
    dayaTampungSNBP: 75,
    dayaTampungSNBT: 105,
    dayaTampungMandiri: 90,
    totalPeminatTahunLalu: 3680,
    rasioKeketatanPersen: 2.85,
    keketatanRatioString: '1 : 35',
    skorAmanUtbkMin: 660,
    skorAmanUtbkMax: 705,
    subtesKunci: ['Penalaran Umum (675+)', 'Pengetahuan Kuantitatif (660+)', 'Literasi Bahasa Indonesia (670+)', 'Literasi Bahasa Inggris (650+)'],
    uktMin: 500000,
    uktMax: 10000000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 3000000, formattedNominal: 'Rp 3.000.000', incomeRange: 'Rp 3.000.000 - Rp 6.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 6000000, formattedNominal: 'Rp 6.000.000', incomeRange: 'Rp 6.000.000 - Rp 10.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 8000000, formattedNominal: 'Rp 8.000.000', incomeRange: 'Rp 10.000.000 - Rp 15.000.000' },
      { golongan: 6, label: 'Golongan VI (Maksimal)', nominalRupiah: 10000000, formattedNominal: 'Rp 10.000.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 35000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Akademik)', url: 'https://ppmb.unair.ac.id/', kuotaPct: '28%' },
      { name: 'SNBT (UTBK BPPP)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '39%' },
      { name: 'Mandiri Reguler & Kemitraan Unair', url: 'https://ppmb.unair.ac.id/', kuotaPct: '33%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas Biaya Kuliah 100% + Uang Saku Bulanan', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa CIMB Niaga', cakupan: 'Biaya Kuliah + Laptop Operasional Riset', url: 'https://www.cimbniaga.co.id/' },
      { name: 'Beasiswa Djarum Plus FEB', cakupan: 'Uang Saku Rp 12.000.000/tahun + Workshop Leadership', url: 'https://djarumbeasiswaplus.org/' },
    ],
    prospekKarier: [
      'Brand & Product Marketing Manager di Tech Unicorn',
      'Investment Banker & Financial Analyst',
      'Management Consultant di Big 4 & MBB Firm',
      'Human Capital Strategic Partner di BUMN Perbankan',
    ],
    alumniTop: [
      { name: 'Khofifah Indar Parawansa', role: 'Gubernur Jawa Timur & Mantan Menteri Sosial' },
      { name: 'Ignasius Jonan', role: 'Mantan Menteri ESDM & Mantan Dirut PT KAI' },
    ],
    portalResmiUrl: 'https://feb.unair.ac.id/',
  },

  // 6. ILMU KOMUNIKASI UNPAD
  {
    id: 'unpad_fikom_komunikasi',
    majorName: 'Ilmu Komunikasi',
    majorNameEn: 'Communication Science & Media',
    universityName: 'Universitas Padjadjaran',
    universityShort: 'Unpad',
    campusCity: 'Jatinangor, Sumedang',
    faculty: 'Fakultas Ilmu Komunikasi (Fikom)',
    cluster: 'Soshum',
    accreditation: 'Unggul',
    dayaTampungSNBP: 45,
    dayaTampungSNBT: 70,
    dayaTampungMandiri: 55,
    totalPeminatTahunLalu: 3950,
    rasioKeketatanPersen: 1.77,
    keketatanRatioString: '1 : 56',
    skorAmanUtbkMin: 665,
    skorAmanUtbkMax: 708,
    subtesKunci: ['Literasi Bahasa Indonesia (690+)', 'Penalaran Umum (675+)', 'Pemahaman Bacaan & Menulis (670+)', 'Literasi Bahasa Inggris (655+)'],
    uktMin: 500000,
    uktMax: 9000000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 2500000, formattedNominal: 'Rp 2.500.000', incomeRange: 'Rp 3.000.000 - Rp 5.500.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 4500000, formattedNominal: 'Rp 4.500.000', incomeRange: 'Rp 5.500.000 - Rp 8.500.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 6500000, formattedNominal: 'Rp 6.500.000', incomeRange: 'Rp 8.500.000 - Rp 12.000.000' },
      { golongan: 6, label: 'Golongan VI', nominalRupiah: 8000000, formattedNominal: 'Rp 8.000.000', incomeRange: 'Rp 12.000.000 - Rp 16.000.000' },
      { golongan: 7, label: 'Golongan VII', nominalRupiah: 9000000, formattedNominal: 'Rp 9.000.000', incomeRange: '> Rp 16.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 30000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor)', url: 'https://smup.unpad.ac.id/', kuotaPct: '26%' },
      { name: 'SNBT (UTBK Nasional)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '41%' },
      { name: 'SMUP Jalur Nilai Ujian & Prestasi', url: 'https://smup.unpad.ac.id/', kuotaPct: '33%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas Biaya Pendidikan Penuh + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Jabar Future Leaders (JFLS)', cakupan: 'Bantuan Kuliah Khusus Siswa KTP Jawa Barat', url: 'https://jfls.jabarprov.go.id/' },
      { name: 'Beasiswa Bank Indonesia', cakupan: 'Dukungan Dana Komunikasi & Program Kepemimpinan', url: 'https://kemahasiswaan.unpad.ac.id/' },
    ],
    prospekKarier: [
      'Corporate Communications & PR Specialist di Perusahaan Global',
      'Media Strategic Planner & Digital Content Producer',
      'Jurnalis Investigasi & News Anchor Televisi Nasional',
      'Strategic Brand Consultant & Social Media Lead',
    ],
    alumniTop: [
      { name: 'Desi Anwar', role: 'Jurnalis Senior & Pewawancara Tokoh Dunia' },
      { name: 'Andy F. Noya (Kick Andy)', role: 'Jurnalis Tokoh Inspiratif & Filantropis' },
    ],
    portalResmiUrl: 'https://fikom.unpad.ac.id/',
  },

  // 7. ARSITEKTUR ITB
  {
    id: 'itb_sappk_arsitektur',
    majorName: 'Arsitektur',
    majorNameEn: 'Architecture & Built Environment',
    universityName: 'Institut Teknologi Bandung',
    universityShort: 'ITB',
    campusCity: 'Ganesha, Bandung',
    faculty: 'Sekolah Arsitektur, Perencanaan dan Pengembangan Kebijakan (SAPPK)',
    cluster: 'Saintek',
    accreditation: 'Internasional (KAAB)',
    dayaTampungSNBP: 35,
    dayaTampungSNBT: 45,
    dayaTampungMandiri: 30,
    totalPeminatTahunLalu: 2450,
    rasioKeketatanPersen: 1.83,
    keketatanRatioString: '1 : 54',
    skorAmanUtbkMin: 685,
    skorAmanUtbkMax: 735,
    subtesKunci: ['Portofolio Gambar Arsitektur (Wajib)', 'Penalaran Matematika (680+)', 'Pengetahuan Kuantitatif (670+)', 'Penalaran Umum (680+)'],
    uktMin: 500000,
    uktMax: 14500000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 4000000, formattedNominal: 'Rp 4.000.000', incomeRange: 'Rp 3.000.000 - Rp 7.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 7500000, formattedNominal: 'Rp 7.500.000', incomeRange: 'Rp 7.000.000 - Rp 12.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 14500000, formattedNominal: 'Rp 14.500.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 60000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi + Portofolio Seni Rupa)', url: 'https://admission.itb.ac.id/', kuotaPct: '32%' },
      { name: 'SNBT (UTBK + Portofolio Arsitektur)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '41%' },
      { name: 'SM-ITB (Seleksi Mandiri + Tes Kemampuan Seni)', url: 'https://admission.itb.ac.id/', kuotaPct: '27%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas UKT 100% + Uang Saku Bulanan', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Arsitektur IAI (Ikatan Arsitek Indonesia)', cakupan: 'Subsidi Studio & Pameran Karya', url: 'https://iai-pusat.org/' },
      { name: 'Beasiswa Tanoto Foundation', cakupan: 'Dukungan Biaya Studi & Magang Internasional', url: 'https://tanotofoundation.org/' },
    ],
    prospekKarier: [
      'Lead Architect di Biro Arsitektur Nasional & Mancanegara',
      'Urban Designer & Perencana Tata Kota Cerdas (Smart City)',
      'Interior Architecture & Spatial Experience Specialist',
      'Heritage Conservationist & Konsultan Green Building',
    ],
    alumniTop: [
      { name: 'Ir. Soekarno', role: 'Presiden Pertama RI & Insinyur Sipil/Arsitek' },
      { name: 'Dr. (H.C.) Ridwan Kamil, S.T., M.U.D.', role: 'Arsitek Urban & Mantan Gubernur Jawa Barat' },
      { name: 'Andra Matin', role: 'Arsitek Kontemporer Indonesia Peraih Venice Biennale' },
    ],
    portalResmiUrl: 'https://sappk.itb.ac.id/',
  },

  // 8. FARMASI UI
  {
    id: 'ui_ff_farmasi',
    majorName: 'Farmasi',
    majorNameEn: 'Pharmacy',
    universityName: 'Universitas Indonesia',
    universityShort: 'UI',
    campusCity: 'Depok, Jawa Barat',
    faculty: 'Fakultas Farmasi (FF)',
    cluster: 'Saintek',
    accreditation: 'Unggul',
    dayaTampungSNBP: 30,
    dayaTampungSNBT: 45,
    dayaTampungMandiri: 35,
    totalPeminatTahunLalu: 2150,
    rasioKeketatanPersen: 2.09,
    keketatanRatioString: '1 : 48',
    skorAmanUtbkMin: 685,
    skorAmanUtbkMax: 725,
    subtesKunci: ['Penalaran Matematika (690+)', 'Pengetahuan Kuantitatif (680+)', 'Penalaran Umum (685+)', 'Literasi Bahasa Inggris (670+)'],
    uktMin: 500000,
    uktMax: 14000000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 3500000, formattedNominal: 'Rp 3.500.000', incomeRange: 'Rp 3.000.000 - Rp 6.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 6500000, formattedNominal: 'Rp 6.500.000', incomeRange: 'Rp 6.000.000 - Rp 10.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 9500000, formattedNominal: 'Rp 9.500.000', incomeRange: 'Rp 10.000.000 - Rp 15.000.000' },
      { golongan: 6, label: 'Golongan VI', nominalRupiah: 12000000, formattedNominal: 'Rp 12.000.000', incomeRange: 'Rp 15.000.000 - Rp 22.000.000' },
      { golongan: 7, label: 'Golongan VII', nominalRupiah: 14000000, formattedNominal: 'Rp 14.000.000', incomeRange: '> Rp 22.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 40000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor Sains)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '27%' },
      { name: 'SNBT (UTBK BPPP)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '41%' },
      { name: 'SIMAK UI Reguler', url: 'https://penerimaan.ui.ac.id/', kuotaPct: '32%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah UI', cakupan: 'Bebas Biaya Pendidikan Penuh + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Kimia Farma / Bio Farma', cakupan: 'Bantuan Kuliah & Prioritas Rekrutmen BUMN Farmasi', url: 'https://www.biofarma.co.id/' },
      { name: 'Beasiswa Yayasan Kalbe', cakupan: 'Bantuan Riset Obat & Skripsi Farmasi Klinis', url: 'https://www.kalbe.co.id/' },
    ],
    prospekKarier: [
      'Apoteker Klinis & Farmasi Rumah Sakit',
      'Formulator Obat & RnD di Industri Farmasi Multinasional',
      'Regulatory Affairs Specialist di BPOM & Kementerian Kesehatan',
      'Quality Assurance & Quality Control Produk Farmasi',
    ],
    alumniTop: [
      { name: 'Dra. Lucky S. Slamet, M.Sc.', role: 'Mantan Kepala Badan Pengawas Obat dan Makanan (BPOM)' },
      { name: 'Dr. rer. nat. Budiawan', role: 'Pakar Toksikologi Farmasi Nasional' },
    ],
    portalResmiUrl: 'https://farmasi.ui.ac.id/',
  },

  // 9. AKUNTANSI UGM
  {
    id: 'ugm_feb_akuntansi',
    majorName: 'Akuntansi',
    majorNameEn: 'Accounting & Auditing',
    universityName: 'Universitas Gadjah Mada',
    universityShort: 'UGM',
    campusCity: 'Bulaksumur, Yogyakarta',
    faculty: 'Fakultas Ekonomika dan Bisnis (FEB)',
    cluster: 'Soshum',
    accreditation: 'Internasional (AACSB Terakreditasi Global)',
    dayaTampungSNBP: 60,
    dayaTampungSNBT: 80,
    dayaTampungMandiri: 90,
    totalPeminatTahunLalu: 3100,
    rasioKeketatanPersen: 2.58,
    keketatanRatioString: '1 : 39',
    skorAmanUtbkMin: 675,
    skorAmanUtbkMax: 720,
    subtesKunci: ['Pengetahuan Kuantitatif (690+)', 'Penalaran Umum (685+)', 'Literasi Bahasa Indonesia (680+)', 'Literasi Bahasa Inggris (670+)'],
    uktMin: 500000,
    uktMax: 10000000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I (Subsidi 100%)', nominalRupiah: 0, formattedNominal: 'Rp 0', incomeRange: 'Penerima KIP-K / Desil 1-2' },
      { golongan: 2, label: 'Golongan II (Subsidi 75%)', nominalRupiah: 2475000, formattedNominal: 'Rp 2.475.000', incomeRange: 'Rp 2.000.000 - Rp 4.500.000' },
      { golongan: 3, label: 'Golongan III (Subsidi 50%)', nominalRupiah: 4950000, formattedNominal: 'Rp 4.950.000', incomeRange: 'Rp 4.500.000 - Rp 8.000.000' },
      { golongan: 4, label: 'Golongan IV (Subsidi 25%)', nominalRupiah: 7425000, formattedNominal: 'Rp 7.425.000', incomeRange: 'Rp 8.000.000 - Rp 15.000.000' },
      { golongan: 5, label: 'Golongan V (Unggul Penuh)', nominalRupiah: 9900000, formattedNominal: 'Rp 9.900.000', incomeRange: '> Rp 15.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 30000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP (Prestasi Rapor FEB)', url: 'https://um.ugm.ac.id/', kuotaPct: '26%' },
      { name: 'SNBT (UTBK BPPP)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '35%' },
      { name: 'UM UGM CBT & IUP Internasional', url: 'https://um.ugm.ac.id/', kuotaPct: '39%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah UGM', cakupan: 'Bebas Biaya Pendidikan Penuh + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa PwC & KPMG Talent Pool', cakupan: 'Bantuan Kuliah & Garansi Magang Big 4', url: 'https://feb.ugm.ac.id/' },
      { name: 'Beasiswa Bank Indonesia', cakupan: 'Tunjangan Pendidikan Rp 12 Juta/Tahun', url: 'https://ditmawa.ugm.ac.id/' },
    ],
    prospekKarier: [
      'Auditor Senior di Kantor Akuntan Publik Big 4 (PwC, EY, Deloitte, KPMG)',
      'Financial Controller & Corporate Tax Manager',
      'Pemeriksa Keuangan Negara di BPK & BPKP',
      'Investment Banker & Forensic Accountant',
    ],
    alumniTop: [
      { name: 'Prof. Mardiasmo', role: 'Mantan Wakil Menteri Keuangan & Ketua BPKP' },
      { name: 'Perry Warjiyo (FEB UGM)', role: 'Gubernur Bank Indonesia (BI)' },
    ],
    portalResmiUrl: 'https://feb.ugm.ac.id/',
  },

  // 10. REKAYASA PERANGKAT LUNAK TERAPAN (VOKASI ITS)
  {
    id: 'its_vokasi_rpl',
    majorName: 'Rekayasa Perangkat Lunak Terapan (D4)',
    majorNameEn: 'Applied Software Engineering (Bachelor of Applied Science)',
    universityName: 'Institut Teknologi Sepuluh Nopember',
    universityShort: 'ITS',
    campusCity: 'Sukolilo, Surabaya',
    faculty: 'Fakultas Vokasi (FV)',
    cluster: 'Vokasi',
    accreditation: 'Unggul',
    dayaTampungSNBP: 30,
    dayaTampungSNBT: 45,
    dayaTampungMandiri: 35,
    totalPeminatTahunLalu: 1850,
    rasioKeketatanPersen: 2.97,
    keketatanRatioString: '1 : 34',
    skorAmanUtbkMin: 630,
    skorAmanUtbkMax: 675,
    subtesKunci: ['Penalaran Matematika (640+)', 'Pengetahuan Kuantitatif (630+)', 'Penalaran Umum (635+)', 'Literasi Bahasa Indonesia (625+)'],
    uktMin: 500000,
    uktMax: 8500000,
    uktBreakdown: [
      { golongan: 1, label: 'Golongan I', nominalRupiah: 500000, formattedNominal: 'Rp 500.000', incomeRange: '< Rp 1.500.000 / bln' },
      { golongan: 2, label: 'Golongan II', nominalRupiah: 1000000, formattedNominal: 'Rp 1.000.000', incomeRange: 'Rp 1.500.000 - Rp 3.000.000' },
      { golongan: 3, label: 'Golongan III', nominalRupiah: 3000000, formattedNominal: 'Rp 3.000.000', incomeRange: 'Rp 3.000.000 - Rp 6.000.000' },
      { golongan: 4, label: 'Golongan IV', nominalRupiah: 5500000, formattedNominal: 'Rp 5.500.000', incomeRange: 'Rp 6.000.000 - Rp 10.000.000' },
      { golongan: 5, label: 'Golongan V', nominalRupiah: 8500000, formattedNominal: 'Rp 8.500.000', incomeRange: '> Rp 10.000.000 / bln' },
    ],
    ipiMandiriMin: 0,
    ipiMandiriMax: 25000000,
    jalurSeleksiTersedia: [
      { name: 'SNBP Vokasi (Rapor SMK/SMA)', url: 'https://admission.its.ac.id/', kuotaPct: '27%' },
      { name: 'SNBT Vokasi (UTBK BPPP)', url: 'https://snpmb.bppp.kemdikbud.go.id/', kuotaPct: '41%' },
      { name: 'Seleksi Mandiri Kemitraan Vokasi', url: 'https://admission.its.ac.id/', kuotaPct: '32%' },
    ],
    beasiswaTersedia: [
      { name: 'KIP Kuliah Kemendikbud', cakupan: 'Bebas Biaya Pendidikan Penuh + Uang Saku', url: 'https://kip-kuliah.kemdikbud.go.id/' },
      { name: 'Beasiswa Industri Mitra Vokasi', cakupan: 'Bantuan Kuliah + Ikatan Kerja Praktis', url: 'https://vokasi.its.ac.id/' },
    ],
    prospekKarier: [
      'Fullstack Web & Mobile Developer',
      'DevOps Engineer & Cloud Infrastructure Associate',
      'QA Automation & Software Tester',
      'Database Administrator & Backend Engineer',
    ],
    alumniTop: [
      { name: 'Alumni Vokasi ITS', role: 'Bekerja di Tokopedia, Shopee, Traveloka, dan BUMN IT' },
    ],
    portalResmiUrl: 'https://www.its.ac.id/vokasi/',
  },
];

// DAFTAR BEASISWA RESMI NASIONAL DAN SYARAT LENGKAP
export const SCHOLARSHIPS_DIRECTORY: ScholarshipItem[] = [
  {
    id: 'kip_kuliah',
    name: 'KIP Kuliah (Kartu Indonesia Pintar Kuliah) 2026',
    provider: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemendiktisaintek)',
    category: 'Pemerintah',
    targetAudience: 'Siswa SMA/SMK/MA pemegang KIP/KKS/PKH atau keluarga dengan keterbatasan ekonomi yang lulus seleksi PTN (SNBP, SNBT, atau Mandiri).',
    syaratUtama: [
      'Lulusan SMA/SMK/MA tahun 2026, 2025, atau 2024.',
      'Terdaftar di DTKS (Data Terpadu Kesejahteraan Sosial) atau berpenghasilan gabungan orang tua maks Rp 4.000.000 / dibagi jumlah tanggungan maks Rp 750.000.',
      'Diterima di PTN atau PTS terakreditasi minimal Baik Sekali (A atau B).',
      'Belum pernah menerima beasiswa sejenis dari APBN/APBD.',
    ],
    komponenBantuan: [
      'Bebas biaya pendaftaran UTBK-SNBT.',
      'Bebas biaya kuliah (UKT) 100% langsung dibayarkan negara ke universitas.',
      'Uang saku biaya hidup bulanan langsung ke rekening mahasiswa.',
    ],
    nominalUangSakuBulanan: 'Rp 800.000 s.d. Rp 1.400.000 / bulan (berdasarkan klaster wilayah kampus)',
    jadwalPendaftaran: 'Februari – November 2026 (Sinkron dengan jadwal SNBP, SNBT, dan Mandiri)',
    officialUrl: 'https://kip-kuliah.kemdikbud.go.id/',
  },
  {
    id: 'beasiswa_unggulan',
    name: 'Beasiswa Unggulan Kemendikbud',
    provider: 'Pusat Layanan Pembiayaan Pendidikan (Puslapdik)',
    category: 'Pemerintah',
    targetAudience: 'Mahasiswa baru berprestasi tingkat nasional/internasional serta penyandang disabilitas berprestasi di seluruh Indonesia.',
    syaratUtama: [
      'Memiliki Letter of Acceptance (LoA) Unconditional dari PTN minimal Akreditasi A/Unggul.',
      'Memiliki sertifikat prestasi kejuaraan minimal tingkat nasional juara 1, 2, atau 3.',
      'Membuat esai rencana studi dan kontribusi untuk bangsa Indonesia.',
      'Memiliki skor kecakapan bahasa Inggris (TOEFL/IELTS) jika memilih kelas internasional.',
    ],
    komponenBantuan: [
      'Biaya SPP/UKT penuh per semester selama 8 semester.',
      'Bantuan biaya hidup bulanan.',
      'Bantuan biaya buku dan tunjangan riset tugas akhir.',
    ],
    nominalUangSakuBulanan: 'Rp 1.400.000 / bulan',
    jadwalPendaftaran: 'Juli – Agustus 2026',
    officialUrl: 'https://beasiswaunggulan.kemdikbud.go.id/',
  },
  {
    id: 'beasiswa_indonesia_maju',
    name: 'Beasiswa Indonesia Maju (BIM) Program Sarjana',
    provider: 'Pusat Prestasi Nasional (Puspresnas) Kemendikbud',
    category: 'Pemerintah',
    targetAudience: 'Siswa peraih medali Olimpiade Sains Nasional (OSN), O2SN, FLS2N, atau lomba talenta tingkat dunia.',
    syaratUtama: [
      'Peraih medali emas, perak, atau perunggu OSN / FLS2N / O2SN yang diselenggarakan Kemendikbud.',
      'Diterima di perguruan tinggi unggulan dalam negeri atau luar negeri top 100 dunia.',
      'Komitmen menyelesaikan studi tepat waktu dan mengabdi untuk Indonesia.',
    ],
    komponenBantuan: [
      'Pembebasan seluruh UKT dan biaya operasional perkuliahan.',
      'Uang saku bulanan dan asuransi kesehatan.',
      'Pendampingan talenta nasional dan jejaring alumni berprestasi.',
    ],
    nominalUangSakuBulanan: 'Rp 1.500.000 / bulan',
    jadwalPendaftaran: 'April – Juni 2026',
    officialUrl: 'https://pusatprestasinasional.kemdikbud.go.id/',
  },
  {
    id: 'djarum_plus',
    name: 'Djarum Beasiswa Plus',
    provider: 'Djarum Foundation',
    category: 'Yayasan Swasta',
    targetAudience: 'Mahasiswa S1/D4 semester 4 di perguruan tinggi mitra Djarum Foundation di seluruh Indonesia.',
    syaratUtama: [
      'Sedang menempuh semester 4 di PTN mitra.',
      'IPK minimum 3.00 pada semester 3.',
      'Aktif mengikuti organisasi kemahasiswaan atau kegiatan sosial.',
      'Lolos seleksi berkas, tes tulis potensi akademik, dan wawancara.',
    ],
    komponenBantuan: [
      'Dana beasiswa tunai selama 1 tahun penuh.',
      'Pelatihan Soft Skills komprehensif: Character Building, Leadership Development, Nation Building.',
      'Jejaring alumni Djarum se-Indonesia (Beswan Djarum).',
    ],
    nominalUangSakuBulanan: 'Rp 1.000.000 / bulan (Total Rp 12.000.000/tahun)',
    jadwalPendaftaran: 'Maret – Mei 2026',
    officialUrl: 'https://djarumbeasiswaplus.org/',
  },
  {
    id: 'beasiswa_bank_indonesia',
    name: 'Beasiswa Bank Indonesia (Generasi Baru Indonesia / GenBI)',
    provider: 'Bank Indonesia',
    category: 'BUMN & Bank',
    targetAudience: 'Mahasiswa berprestasi dari keluarga prasejahtera atau kelompok unggulan di PTN mitra BI.',
    syaratUtama: [
      'Telah menempuh minimal 40 SKS dengan IPK minimum 3.00.',
      'Membuat resume motivasi dan surat rekomendasi dari fakultas.',
      'Bersedia aktif dalam wadah komunitas generasi baru Indonesia (GenBI) untuk sosialisasi kebanksentralan.',
    ],
    komponenBantuan: [
      'Bantuan biaya pendidikan regular.',
      'Pelatihan kepemimpinan, public speaking, dan literasi keuangan inklusif.',
      'Kesempatan magang di kantor perwakilan Bank Indonesia.',
    ],
    nominalUangSakuBulanan: 'Rp 1.000.000 / bulan',
    jadwalPendaftaran: 'Februari – April 2026 (per gelombang kampus mitra)',
    officialUrl: 'https://www.bi.go.id/',
  },
  {
    id: 'beasiswa_bca_finance',
    name: 'Beasiswa BCA Finance Peduli',
    provider: 'PT BCA Finance',
    category: 'BUMN & Bank',
    targetAudience: 'Mahasiswa PTN/PTS minimal semester 4 yang memiliki indeks prestasi kumulatif unggul.',
    syaratUtama: [
      'Mahasiswa aktif semester 4 atau 6.',
      'IPK minimal 3.20 untuk PTN atau 3.40 untuk PTS.',
      'Surat keterangan tidak sedang menerima beasiswa lain.',
    ],
    komponenBantuan: [
      'Bantuan dana perkuliahan per semester hingga semester 8.',
      'Pelatihan persiapan memasuki dunia kerja korporasi dan finansial.',
    ],
    nominalUangSakuBulanan: 'Rp 3.500.000 / semester',
    jadwalPendaftaran: 'Juni – Juli 2026',
    officialUrl: 'https://bcafinance.co.id/beasiswa/',
  },
  {
    id: 'tanoto_teladan',
    name: 'Program TELADAN Tanoto Foundation',
    provider: 'Tanoto Foundation',
    category: 'Yayasan Swasta',
    targetAudience: 'Mahasiswa semester 1 di 9 universitas mitra terkemuka (UI, ITB, UGM, IPB, Undip, Unair, UB, Unhas, Unri).',
    syaratUtama: [
      'Mahasiswa baru program S1 reguler di kampus mitra.',
      'Menunjukkan potensi kepemimpinan dan komitmen berkontribusi untuk masyarakat.',
      'Lolos 3 tahap seleksi: Administrasi, Asesmen Online, dan Wawancara.',
    ],
    komponenBantuan: [
      'Biaya kuliah (UKT) 100% dibayarkan hingga semester 8.',
      'Tunjangan biaya hidup bulanan.',
      'Program kepemimpinan terstruktur 3 tahun (Lead Self, Lead Others, Lead Community).',
      'Kesempatan magang di Tanoto Group dan studi pertukaran global.',
    ],
    nominalUangSakuBulanan: 'Tunjangan bulanan penuh disesuaikan lokasi kota',
    jadwalPendaftaran: 'Agustus – September 2026',
    officialUrl: 'https://tanotofoundation.org/id/teladan/',
  },
];

// LINIMASA RESMI SELEKSI NASIONAL MASUK PTN 2026
export const ADMISSION_TIMELINE_2026: AdmissionTimelineStage[] = [
  {
    id: 'stage_1',
    month: 'Januari 2026',
    stageName: 'Registrasi Akun SNPMB Siswa & Kuota Sekolah',
    jalur: 'Semua',
    dateRange: '8 Januari – 15 Februari 2026',
    description: 'Sekolah mengumumkan penetapan siswa eligible berdasarkan kuota akreditasi, dan seluruh calon pendaftar wajib membuat akun SNPMB.',
    actionItems: [
      'Cek kebenaran NISN, NPSN, dan tanggal lahir di sistem Dapodik Kemendikbud.',
      'Lakukan registrasi akun siswa di portal resmi SNPMB BPPP.',
      'Simpan permanen akun SNPMB dan unduh bukti tanda simpan permanen.',
    ],
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id/',
  },
  {
    id: 'stage_2',
    month: 'Februari 2026',
    stageName: 'Pendaftaran Jalur SNBP (Prestasi Nilai Rapor)',
    jalur: 'SNBP',
    dateRange: '14 Februari – 28 Februari 2026',
    description: 'Siswa eligible memilih maksimal 2 program studi di 1 atau 2 PTN, serta mengunggah portofolio seni/olahraga bagi prodi tertentu.',
    actionItems: [
      'Tentukan Pilihan 1 (jurusan impian utama) dan Pilihan 2 (jaring pengaman realistis).',
      'Jika memilih 2 PTN, salah satu PTN wajib berada di provinsi yang sama dengan SMA/SMK asal.',
      'Unggah portofolio resmi jika memilih jurusan seni, tari, musik, atau keolahragaan.',
    ],
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id/',
  },
  {
    id: 'stage_3',
    month: 'Maret 2026',
    stageName: 'Pengumuman SNBP & Pendaftaran UTBK-SNBT 2026',
    jalur: 'SNBT',
    dateRange: '21 Maret – 5 April 2026',
    description: 'Pengumuman hasil SNBP. Siswa yang tidak lolos SNBP serta alumni gap year segera mendaftar UTBK-SNBT.',
    actionItems: [
      'Cek hasil pengumuman SNBP pukul 15.00 WIB.',
      'Siswa yang lolos SNBP TIDAK DIPERBOLEHKAN mendaftar SNBT maupun Seleksi Mandiri PTN mana pun (aturan resmi nasional).',
      'Bagi yang belum lolos, bayar biaya UTBK Rp 200.000 atau gunakan nomor KIP-Kuliah untuk bebas biaya.',
      'Pilih pusat ujian UTBK terdekat dengan domisili.',
    ],
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id/',
  },
  {
    id: 'stage_4',
    month: 'April – Mei 2026',
    stageName: 'Pelaksanaan Ujian Tertulis Berbasis Komputer (UTBK)',
    jalur: 'SNBT',
    dateRange: 'Gelombang 1: Akhir April | Gelombang 2: Awal Mei 2026',
    description: 'Pelaksanaan tes UTBK terdiri dari Tes Potensi Skolastik (TPS), Literasi dalam Bahasa Indonesia & Inggris, serta Penalaran Matematika.',
    actionItems: [
      'Cetak kartu peserta UTBK berwarna dan simpan berkas fisik.',
      'Survei lokasi gedung dan ruangan ujian 1 hari sebelum jadwal tes.',
      'Bawa Kartu Peserta, KTP/Kartu Pelajar, dan Surat Keterangan Kelas 12 yang berfoto & berstempel asli sekolah.',
    ],
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id/',
  },
  {
    id: 'stage_5',
    month: 'Juni 2026',
    stageName: 'Pengumuman Kelolosan SNBT & Unduh Sertifikat Skor',
    jalur: 'SNBT',
    dateRange: '13 Juni – 31 Juli 2026',
    description: 'Hasil pengumuman kelolosan SNBT nasional diumumkan serentak, dilanjutkan dengan periode pengunduhan sertifikat skor UTBK.',
    actionItems: [
      'Akses link mirror resmi pengumuman SNBT BPPP.',
      'Unduh sertifikat nilai UTBK dalam format PDF (dokumen ini sangat penting untuk mendaftar seleksi mandiri berbasis nilai UTBK).',
      'Lakukan registrasi ulang dan pengisian data verifikasi UKT di portal PTN penerima.',
    ],
    officialUrl: 'https://snpmb.bppp.kemdikbud.go.id/',
  },
  {
    id: 'stage_6',
    month: 'Juni – Juli 2026',
    stageName: 'Pendaftaran Seleksi Mandiri PTN (SIMAK UI, UM UGM, SM-ITB, dll.)',
    jalur: 'Mandiri',
    dateRange: 'Pertengahan Juni – Akhir Juli 2026',
    description: 'Jalur seleksi terakhir yang diselenggarakan mandiri oleh masing-masing perguruan tinggi negeri.',
    actionItems: [
      'Pilih jalur mandiri yang menggunakan nilai UTBK (tanpa tes ulang) atau jalur ujian tertulis mandiri.',
      'Periksa kemampuan finansial terkait skema Iuran Pengembangan Institusi (IPI) uang pangkal.',
      'Ajukan sanggahan atau keringanan UKT bila penetapan biaya di luar kemampuan ekonomi orang tua.',
    ],
    officialUrl: 'https://pddikti.kemdikbud.go.id/',
  },
];
