export interface DirectLinkItem {
  title: string;
  uri: string;
  category?: string;
  description?: string;
  domain?: string;
  isOfficial?: boolean;
  subpageType?: 'jadwal' | 'ukt' | 'dayatampung' | 'mandiri' | 'beasiswa' | 'portal';
}

export interface CollegeSearchResponse {
  success: boolean;
  text: string;
  sources: DirectLinkItem[];
  searchQueries: string[];
  directLinks?: DirectLinkItem[];
  targetedQuery?: string;
  databaseFilter?: string;
  activeIntent?: string;
  isCuratedFallback?: boolean;
  isCached?: boolean;
  notice?: string;
}

export const COMMON_OFFICIAL_PORTALS: Record<string, DirectLinkItem> = {
  // ==========================================
  // SELEKSI NASIONAL SNPMB & KEMDIKBUD (DEEP LINKS)
  // ==========================================
  snpmb_portal: {
    title: "Portal Resmi SNPMB BPPP Kemendikbudristek",
    uri: "https://snpmb.bppp.kemdikbud.go.id/",
    category: "Seleksi Nasional",
    description: "Pusat registrasi akun SNPMB siswa, verifikasi nilai rapor PDSS, dan pendaftaran UTBK.",
    domain: "snpmb.bppp.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "portal",
  },
  snpmb_jadwal: {
    title: "Linimasa Resmi Jadwal SNBP & SNBT 2026",
    uri: "https://snpmb.bppp.kemdikbud.go.id/jadwal-snpmb/",
    category: "Halaman Jadwal Resmi",
    description: "Kalender lengkap pendaftaran SNBP (Prestasi), registrasi UTBK, dan pengunduhan sertifikat skor.",
    domain: "snpmb.bppp.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  snpmb_kuota: {
    title: "Pengumuman Kuota Sekolah & Siswa Eligible SNBP",
    uri: "https://snpmb.bppp.kemdikbud.go.id/kuota-sekolah/",
    category: "Daya Tampung Nasional",
    description: "Cek kuota akreditasi sekolah (Akreditasi A: 40%, B: 25%) dan status keabsahan PDSS.",
    domain: "snpmb.bppp.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "dayatampung",
  },
  pddikti: {
    title: "Pangkalan Data Pendidikan Tinggi (PDDikti Kemdikbud)",
    uri: "https://pddikti.kemdikbud.go.id/",
    category: "Basis Data Akreditasi",
    description: "Cek akreditasi resmi program studi, profil kampus, dan rasio dosen-mahasiswa se-Indonesia.",
    domain: "pddikti.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "portal",
  },

  // ==========================================
  // BEASISWA RESMI PEMERINTAH & MITRA (DEEP LINKS)
  // ==========================================
  kipk_portal: {
    title: "Portal Pendaftaran KIP Kuliah 2026",
    uri: "https://kip-kuliah.kemdikbud.go.id/",
    category: "Beasiswa Pemerintah",
    description: "Pendaftaran pembebasan biaya kuliah 100% dan bantuan uang saku bulanan dari Kemendikbudristek.",
    domain: "kip-kuliah.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  kipk_panduan: {
    title: "Jadwal & Panduan Pendaftaran KIP Kuliah 2026",
    uri: "https://kip-kuliah.kemdikbud.go.id/panduan",
    category: "Halaman Jadwal Beasiswa",
    description: "Alur registrasi akun siswa baru dan tata cara sinkronisasi nomor KIP Kuliah di portal SNPMB.",
    domain: "kip-kuliah.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  kipk_syarat: {
    title: "Kriteria & Syarat Kelayakan Ekonomi KIP Kuliah",
    uri: "https://kip-kuliah.kemdikbud.go.id/syarat-pendaftaran",
    category: "Halaman Syarat Beasiswa",
    description: "Ketentuan penerima DTKS Kemensos, desil 1-3 P3KE, dan batas pendapatan kotor orang tua.",
    domain: "kip-kuliah.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  beasiswa_unggulan: {
    title: "Portal Resmi Beasiswa Unggulan Kemendikbud",
    uri: "https://beasiswaunggulan.kemdikbud.go.id/",
    category: "Beasiswa Pemerintah",
    description: "Beasiswa penuh biaya kuliah S1 untuk mahasiswa baru berprestasi nasional/internasional.",
    domain: "beasiswaunggulan.kemdikbud.go.id",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  djarum: {
    title: "Portal Djarum Beasiswa Plus",
    uri: "https://djarumbeasiswaplus.org/",
    category: "Beasiswa Mitra",
    description: "Bantuan dana perkuliahan Rp 1.000.000/bulan dan pembekalan kepemimpinan nasional Djarum Foundation.",
    domain: "djarumbeasiswaplus.org",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  tanoto: {
    title: "Program TELADAN Tanoto Foundation",
    uri: "https://tanotofoundation.org/id/teladan/",
    category: "Beasiswa Mitra",
    description: "Beasiswa penuh UKT, tunjangan bulanan, dan program kepemimpinan berjangka di universitas mitra.",
    domain: "tanotofoundation.org",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  bca: {
    title: "Portal Beasiswa BCA Finance Peduli",
    uri: "https://bcafinance.co.id/beasiswa/",
    category: "Beasiswa Mitra",
    description: "Bantuan pembiayaan semesteran dan persiapan karier dari BCA Finance.",
    domain: "bcafinance.co.id",
    isOfficial: true,
    subpageType: "beasiswa",
  },
  bi: {
    title: "Informasi Beasiswa Bank Indonesia (GenBI)",
    uri: "https://www.bi.go.id/",
    category: "Beasiswa Lembaga",
    description: "Bantuan pendidikan untuk mahasiswa reguler PTN mitra dan komunitas kepemimpinan GenBI.",
    domain: "bi.go.id",
    isOfficial: true,
    subpageType: "beasiswa",
  },

  // ==========================================
  // UNIVERSITAS INDONESIA (UI) - DEEP LINKS
  // ==========================================
  ui_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri SIMAK UI 2026",
    uri: "https://penerimaan.ui.ac.id/id/period/index/",
    category: "Halaman Jadwal Seleksi",
    description: "Kalender resmi pembukaan pendaftaran SIMAK UI, PPKB, dan Talent Scouting.",
    domain: "penerimaan.ui.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  ui_ukt: {
    title: "Rincian Biaya UKT Jalur Mandiri & Nasional UI",
    uri: "https://penerimaan.ui.ac.id/page/biaya-pendidikan",
    category: "Halaman Biaya UKT",
    description: "Tabel nominal UKT Golongan 1 s.d. 11 dan skema Iuran Pengembangan Institusi (IPI) SIMAK UI.",
    domain: "penerimaan.ui.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  ui_mandiri: {
    title: "Pusat Penerimaan Mahasiswa Baru SIMAK UI",
    uri: "https://penerimaan.ui.ac.id/",
    category: "Admisi Kampus",
    description: "Portal pendaftaran online resmi program Sarjana dan Vokasi Universitas Indonesia.",
    domain: "penerimaan.ui.ac.id",
    isOfficial: true,
    subpageType: "mandiri",
  },
  ui_web: {
    title: "Website Resmi Universitas Indonesia (UI)",
    uri: "https://www.ui.ac.id/",
    category: "Website Universitas",
    description: "Profil fakultas, riset, fasilitas kampus Depok & Salemba, dan akreditasi internasional.",
    domain: "ui.ac.id",
    isOfficial: true,
    subpageType: "portal",
  },

  // ==========================================
  // INSTITUT TEKNOLOGI BANDUNG (ITB) - DEEP LINKS
  // ==========================================
  itb_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri ITB (SM-ITB) 2026",
    uri: "https://admission.itb.ac.id/sarjana/seleksi-mandiri/",
    category: "Halaman Jadwal Seleksi",
    description: "Linimasa pendaftaran SM-ITB, tanggal pelaksanaan Ujian Daring Matematika ITB, dan pengumuman.",
    domain: "admission.itb.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  itb_ukt: {
    title: "Biaya UKT Jalur Mandiri & Pendidikan ITB",
    uri: "https://admission.itb.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Daftar UKT semesteran dan Iuran Pengembangan Institusi (IPI) fakultas teknik dan sains ITB.",
    domain: "admission.itb.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  itb_dayatampung: {
    title: "Daya Tampung & Kuota Fakultas STEI, FTTM, SBM ITB",
    uri: "https://admission.itb.ac.id/sarjana/daya-tampung/",
    category: "Halaman Daya Tampung",
    description: "Alokasi kursi mahasiswa baru jalur SNBP, SNBT, dan SM-ITB pada setiap fakultas.",
    domain: "admission.itb.ac.id",
    isOfficial: true,
    subpageType: "dayatampung",
  },
  itb_web: {
    title: "Website Resmi Institut Teknologi Bandung (ITB)",
    uri: "https://www.itb.ac.id/",
    category: "Website Universitas",
    description: "Informasi kurikulum TPB ITB, riset rekayasa dan teknologi, serta akreditasi IABEE/ASIIN.",
    domain: "itb.ac.id",
    isOfficial: true,
    subpageType: "portal",
  },

  // ==========================================
  // UNIVERSITAS GADJAH MADA (UGM) - DEEP LINKS
  // ==========================================
  ugm_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri UM-UGM CBT 2026",
    uri: "https://um.ugm.ac.id/jadwal-kegiatan/",
    category: "Halaman Jadwal Seleksi",
    description: "Jadwal pelaksanaan Ujian Mandiri Komputer (UM UGM CBT) di Yogyakarta, Jakarta, dan kota mitra.",
    domain: "um.ugm.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  ugm_ukt: {
    title: "Biaya UKT Jalur Mandiri & Pendidikan Unggul UGM",
    uri: "https://um.ugm.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Besaran UKT Pendidikan Unggul Bersubsidi 100%, 75%, 50%, dan 25% Universitas Gadjah Mada.",
    domain: "um.ugm.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  ugm_dayatampung: {
    title: "Daya Tampung & Kuota Jurusan UGM 2026",
    uri: "https://um.ugm.ac.id/daya-tampung/",
    category: "Halaman Daya Tampung",
    description: "Keketatan dan kuota kursi program Sarjana dan Sarjana Terapan Sekolah Vokasi UGM.",
    domain: "um.ugm.ac.id",
    isOfficial: true,
    subpageType: "dayatampung",
  },
  ugm_web: {
    title: "Website Resmi Universitas Gadjah Mada (UGM)",
    uri: "https://ugm.ac.id/",
    category: "Website Universitas",
    description: "Informasi 18 fakultas, Sekolah Vokasi, dan Sekolah Pascasarjana di Bulaksumur Yogyakarta.",
    domain: "ugm.ac.id",
    isOfficial: true,
    subpageType: "portal",
  },

  // ==========================================
  // UNIVERSITAS PADJADJARAN (UNPAD) - DEEP LINKS
  // ==========================================
  unpad_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Masuk Unpad (SMUP) 2026",
    uri: "https://smup.unpad.ac.id/jadwal-kegiatan/",
    category: "Halaman Jadwal Seleksi",
    description: "Kalender pendaftaran SMUP Jalur Nilai UTBK, Jalur Ujian Mandiri Daring, dan Jalur Prestasi.",
    domain: "smup.unpad.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  unpad_ukt: {
    title: "Biaya UKT Jalur Mandiri & IPI Universitas Padjadjaran",
    uri: "https://smup.unpad.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Rincian penetapan UKT semesteran dan Iuran Pengembangan Institusi (IPI) SMUP Unpad.",
    domain: "smup.unpad.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  unpad_mandiri: {
    title: "Portal Seleksi Masuk Universitas Padjadjaran (SMUP)",
    uri: "https://smup.unpad.ac.id/",
    category: "Admisi Kampus",
    description: "Pusat informasi dan pendaftaran mahasiswa baru program Sarjana dan Sarjana Terapan Unpad.",
    domain: "smup.unpad.ac.id",
    isOfficial: true,
    subpageType: "mandiri",
  },

  // ==========================================
  // INSTITUT TEKNOLOGI SEPULUH NOPEMBER (ITS) - DEEP LINKS
  // ==========================================
  its_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri ITS Surabaya 2026",
    uri: "https://admission.its.ac.id/sarjana/seleksi-mandiri/",
    category: "Halaman Jadwal Seleksi",
    description: "Jadwal pendaftaran Seleksi Mandiri Beasiswa, Mandiri Prestasi, dan Kemitraan ITS.",
    domain: "admission.its.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  its_ukt: {
    title: "Biaya UKT Jalur Mandiri & Sumbangan SPI ITS",
    uri: "https://admission.its.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Struktur nominal UKT per semester dan Sumbangan Pengembangan Institusi (SPI) ITS Surabaya.",
    domain: "admission.its.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  its_adm: {
    title: "Portal Admission Institut Teknologi Sepuluh Nopember",
    uri: "https://admission.its.ac.id/",
    category: "Admisi Kampus",
    description: "Pusat pendaftaran mahasiswa baru program Sarjana dan Vokasi Terapan ITS Surabaya.",
    domain: "admission.its.ac.id",
    isOfficial: true,
    subpageType: "mandiri",
  },

  // ==========================================
  // UNIVERSITAS AIRLANGGA (UNAIR) - DEEP LINKS
  // ==========================================
  unair_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri PPMB Unair 2026",
    uri: "https://ppmb.unair.ac.id/jadwal-seleksi/",
    category: "Halaman Jadwal Seleksi",
    description: "Jadwal pendaftaran Seleksi Mandiri Prestasi, UTBK Plus, dan Ujian Tulis Mandiri Unair.",
    domain: "ppmb.unair.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  unair_ukt: {
    title: "Biaya UKT Jalur Mandiri & UKA Universitas Airlangga",
    uri: "https://ppmb.unair.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Tarif UKT semesteran dan Uang Kuliah Awal (UKA) Kedokteran, Farmasi, dan Bisnis Unair.",
    domain: "ppmb.unair.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
  unair_adm: {
    title: "Pusat Penerimaan Mahasiswa Baru Universitas Airlangga",
    uri: "https://ppmb.unair.ac.id/",
    category: "Admisi Kampus",
    description: "Portal pendaftaran daring jalur seleksi nasional dan jalur mandiri Universitas Airlangga.",
    domain: "ppmb.unair.ac.id",
    isOfficial: true,
    subpageType: "mandiri",
  },

  // ==========================================
  // UNIVERSITAS DIPONEGORO (UNDIP) - DEEP LINKS
  // ==========================================
  undip_jadwal: {
    title: "Jadwal Pendaftaran Ujian Mandiri (UM) Undip 2026",
    uri: "https://pmb.undip.ac.id/jalur-sarjana/",
    category: "Halaman Jadwal Seleksi",
    description: "Jadwal pembukaan pendaftaran UM Undip Semarang, ujian online, dan pengumuman.",
    domain: "pmb.undip.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  undip_ukt: {
    title: "Biaya UKT Jalur Mandiri & SPI Universitas Diponegoro",
    uri: "https://pmb.undip.ac.id/biaya-studi/",
    category: "Halaman Biaya UKT",
    description: "Golongan UKT 1-8 dan Sumbangan Pengembangan Institusi (SPI) Sarjana Undip.",
    domain: "pmb.undip.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },

  // ==========================================
  // IPB UNIVERSITY - DEEP LINKS
  // ==========================================
  ipb_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Admisi IPB University 2026",
    uri: "https://admisi.ipb.ac.id/jadwal-masuk/",
    category: "Halaman Jadwal Seleksi",
    description: "Linimasa Jalur Ketua OSIS, Jalur PIN Prestasi Internasional/Nasional, dan SM-IPB.",
    domain: "admisi.ipb.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  ipb_ukt: {
    title: "Biaya UKT Jalur Mandiri & BPIF IPB University",
    uri: "https://admisi.ipb.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Besaran UKT dan Biaya Pengembangan Institusi dan Fasilitas (BPIF) program Sarjana IPB.",
    domain: "admisi.ipb.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },

  // ==========================================
  // UNIVERSITAS BRAWIJAYA (UB) - DEEP LINKS
  // ==========================================
  ub_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri SELMA UB 2026",
    uri: "https://selma.ub.ac.id/jadwal-kegiatan/",
    category: "Halaman Jadwal Seleksi",
    description: "Jadwal jalur Seleksi Mandiri Nilai Rapor dan Nilai UTBK Universitas Brawijaya Malang.",
    domain: "selma.ub.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  ub_ukt: {
    title: "Biaya UKT Jalur Mandiri & IPI Universitas Brawijaya",
    uri: "https://selma.ub.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Daftar UKT per semester dan Iuran Pengembangan Institusi (IPI) SELMA UB Malang.",
    domain: "selma.ub.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },

  // ==========================================
  // UNIVERSITAS SEBELAS MARET (UNS) - DEEP LINKS
  // ==========================================
  uns_jadwal: {
    title: "Jadwal Pendaftaran Seleksi Mandiri SPMB UNS 2026",
    uri: "https://spmb.uns.ac.id/jadwal-seleksi/",
    category: "Halaman Jadwal Seleksi",
    description: "Linimasa Seleksi Mandiri Jalur Ujian (SMJU) dan Jalur Prestasi UNS Solo.",
    domain: "spmb.uns.ac.id",
    isOfficial: true,
    subpageType: "jadwal",
  },
  uns_ukt: {
    title: "Biaya UKT Jalur Mandiri & SPI UNS Solo",
    uri: "https://spmb.uns.ac.id/biaya-pendidikan/",
    category: "Halaman Biaya UKT",
    description: "Tabel golongan UKT dan Sumbangan Pengembangan Institusi SPMB Universitas Sebelas Maret.",
    domain: "spmb.uns.ac.id",
    isOfficial: true,
    subpageType: "ukt",
  },
};

/**
 * Memeriksa apakah suatu tautan berasal dari domain resmi institusi pendidikan (.ac.id),
 * instansi pemerintah (.go.id), atau yayasan beasiswa resmi yang terverifikasi.
 */
export function isAuthoritativeEducationalUri(uri: string): boolean {
  try {
    const parsed = new URL(uri);
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith(".ac.id") ||
      host.endsWith(".go.id") ||
      host.includes("kemdikbud.go.id") ||
      host.includes("djarumbeasiswaplus.org") ||
      host.includes("tanotofoundation.org") ||
      host.includes("bcafinance.co.id") ||
      host.includes("banpt.or.id") ||
      host.includes("pddikti") ||
      host.includes("snpmb") ||
      host.includes("kemenkeu.go.id") ||
      host.includes("bi.go.id")
    );
  } catch (_e) {
    return false;
  }
}

/**
 * Menghasilkan query terarah yang sangat spesifik seperti:
 * 'jadwal pendaftaran seleksi [nama universitas] 2026' atau 'biaya UKT jalur mandiri [nama universitas]'
 * untuk memaksimalkan akurasi link URL menuju subpage yang tepat.
 */
export function buildTargetedSearchQuery(
  rawQuery: string,
  databaseFilter: string = "all"
): {
  targetedSearchQuery: string;
  specificStructuredQuery: string;
  domainTargets: string[];
  filterLabel: string;
  activeIntent: 'jadwal' | 'ukt' | 'dayatampung' | 'beasiswa' | 'umum';
} {
  const q = rawQuery.toLowerCase().trim();
  const domains: string[] = [];
  let filterLabel = "Semua Basis Data Resmi";
  let activeIntent: 'jadwal' | 'ukt' | 'dayatampung' | 'beasiswa' | 'umum' = 'umum';

  // 1. Deteksi intent
  if (q.includes("ukt") || q.includes("biaya") || q.includes("tarif") || q.includes("ipi") || q.includes("spi") || q.includes("bop") || q.includes("uang gedung")) {
    activeIntent = 'ukt';
  } else if (q.includes("jadwal") || q.includes("pendaftaran") || q.includes("kapan") || q.includes("linimasa") || q.includes("buka") || q.includes("periode")) {
    activeIntent = 'jadwal';
  } else if (q.includes("daya tampung") || q.includes("kuota") || q.includes("keketatan") || q.includes("skor") || q.includes("passing grade")) {
    activeIntent = 'dayatampung';
  } else if (q.includes("beasiswa") || q.includes("kip") || q.includes("bantuan") || databaseFilter === "scholarship") {
    activeIntent = 'beasiswa';
  }

  // 2. Deteksi universitas
  let univName = "";
  if (q.includes("ui") || q.includes("simak") || q.includes("universitas indonesia")) {
    univName = "Universitas Indonesia (UI)";
    domains.push("penerimaan.ui.ac.id", "ui.ac.id");
  } else if (q.includes("itb") || q.includes("stei") || q.includes("sm-itb") || q.includes("institut teknologi bandung")) {
    univName = "Institut Teknologi Bandung (ITB)";
    domains.push("admission.itb.ac.id", "itb.ac.id");
  } else if (q.includes("ugm") || q.includes("um-ugm") || q.includes("gadjah mada")) {
    univName = "Universitas Gadjah Mada (UGM)";
    domains.push("um.ugm.ac.id", "ugm.ac.id");
  } else if (q.includes("unpad") || q.includes("smup") || q.includes("padjadjaran")) {
    univName = "Universitas Padjadjaran (Unpad)";
    domains.push("smup.unpad.ac.id", "unpad.ac.id");
  } else if (q.includes("its") || q.includes("sepuluh nopember")) {
    univName = "Institut Teknologi Sepuluh Nopember (ITS)";
    domains.push("admission.its.ac.id", "its.ac.id");
  } else if (q.includes("unair") || q.includes("airlangga") || q.includes("ppmb unair")) {
    univName = "Universitas Airlangga (Unair)";
    domains.push("ppmb.unair.ac.id", "unair.ac.id");
  } else if (q.includes("undip") || q.includes("diponegoro") || q.includes("um undip")) {
    univName = "Universitas Diponegoro (Undip)";
    domains.push("pmb.undip.ac.id", "undip.ac.id");
  } else if (q.includes("ipb") || q.includes("pertanian bogor")) {
    univName = "IPB University";
    domains.push("admisi.ipb.ac.id", "ipb.ac.id");
  } else if (q.includes("ub") || q.includes("brawijaya") || q.includes("selma")) {
    univName = "Universitas Brawijaya (UB)";
    domains.push("selma.ub.ac.id", "ub.ac.id");
  } else if (q.includes("uns") || q.includes("sebelas maret") || q.includes("spmb uns")) {
    univName = "Universitas Sebelas Maret (UNS)";
    domains.push("spmb.uns.ac.id", "uns.ac.id");
  }

  // 3. Bangun specificStructuredQuery sesuai instruksi pengguna
  let specificStructuredQuery = rawQuery;
  if (univName) {
    if (activeIntent === 'ukt') {
      specificStructuredQuery = `biaya UKT jalur mandiri ${univName}`;
    } else if (activeIntent === 'jadwal') {
      specificStructuredQuery = `jadwal pendaftaran seleksi ${univName} 2026`;
    } else if (activeIntent === 'dayatampung') {
      specificStructuredQuery = `daya tampung dan keketatan seleksi ${univName} 2026`;
    }
  } else if (activeIntent === 'beasiswa') {
    specificStructuredQuery = q.includes("kip")
      ? `jadwal dan syarat pendaftaran KIP Kuliah 2026 Kemendikbudristek`
      : `syarat dan jadwal pendaftaran beasiswa kuliah 2026`;
    domains.push("kip-kuliah.kemdikbud.go.id", "beasiswaunggulan.kemdikbud.go.id", "djarumbeasiswaplus.org", "tanotofoundation.org");
    filterLabel = "Portal Beasiswa Resmi";
  } else if (q.includes("snbp") || q.includes("snbt") || q.includes("utbk") || databaseFilter === "snpmb") {
    specificStructuredQuery = `jadwal pendaftaran seleksi SNBP SNBT 2026 portal SNPMB BPPP Kemendikbud`;
    domains.push("snpmb.bppp.kemdikbud.go.id", "pddikti.kemdikbud.go.id");
    filterLabel = "Basis Data SNPMB 2026";
  }

  if (domains.length === 0) {
    domains.push("ac.id", "kemdikbud.go.id");
  }

  const siteFilters = domains.map((d) => `site:${d}`).join(" OR ");
  const targetedSearchQuery = `${specificStructuredQuery} (${siteFilters})`;

  return {
    targetedSearchQuery,
    specificStructuredQuery,
    domainTargets: domains,
    filterLabel,
    activeIntent,
  };
}

/**
 * Mengambil tautan spesifik yang langsung menuju halaman relevan (deep link subpage)
 * berdasarkan kueri universitas dan intent spesifiknya (jadwal, UKT, mandiri, beasiswa).
 */
export function getRelevantOfficialPortals(query: string): DirectLinkItem[] {
  const q = query.toLowerCase();
  const list: DirectLinkItem[] = [];
  const added = new Set<string>();

  const add = (item: DirectLinkItem) => {
    if (item && !added.has(item.uri)) {
      added.add(item.uri);
      list.push(item);
    }
  };

  const isUkt = q.includes("ukt") || q.includes("biaya") || q.includes("tarif") || q.includes("ipi") || q.includes("spi") || q.includes("bop");
  const isJadwal = q.includes("jadwal") || q.includes("pendaftaran") || q.includes("kapan") || q.includes("linimasa") || q.includes("buka");
  const isDayaTampung = q.includes("daya tampung") || q.includes("kuota") || q.includes("keketatan") || q.includes("skor");

  // UI
  if (q.includes("ui") || q.includes("simak") || q.includes("indonesia") || q.includes("salemba") || q.includes("depok")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.ui_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.ui_jadwal);
    add(COMMON_OFFICIAL_PORTALS.ui_mandiri);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.ui_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.ui_jadwal);
    add(COMMON_OFFICIAL_PORTALS.ui_web);
  }

  // ITB
  if (q.includes("itb") || q.includes("stei") || q.includes("fttm") || q.includes("sbm itb") || q.includes("sm-itb") || q.includes("bandung")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.itb_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.itb_jadwal);
    if (isDayaTampung) add(COMMON_OFFICIAL_PORTALS.itb_dayatampung);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.itb_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.itb_ukt);
    if (!isDayaTampung) add(COMMON_OFFICIAL_PORTALS.itb_dayatampung);
    add(COMMON_OFFICIAL_PORTALS.itb_web);
  }

  // UGM
  if (q.includes("ugm") || q.includes("gadjah mada") || q.includes("um-ugm") || q.includes("um ugm") || q.includes("jogja") || q.includes("yogyakarta")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.ugm_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.ugm_jadwal);
    if (isDayaTampung) add(COMMON_OFFICIAL_PORTALS.ugm_dayatampung);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.ugm_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.ugm_ukt);
    if (!isDayaTampung) add(COMMON_OFFICIAL_PORTALS.ugm_dayatampung);
    add(COMMON_OFFICIAL_PORTALS.ugm_web);
  }

  // UNPAD
  if (q.includes("unpad") || q.includes("padjadjaran") || q.includes("smup") || q.includes("jatinangor")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.unpad_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.unpad_jadwal);
    add(COMMON_OFFICIAL_PORTALS.unpad_mandiri);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.unpad_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.unpad_jadwal);
  }

  // ITS
  if (q.includes("its") || q.includes("sepuluh nopember") || q.includes("sm-its")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.its_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.its_jadwal);
    add(COMMON_OFFICIAL_PORTALS.its_adm);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.its_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.its_jadwal);
  }

  // UNAIR
  if (q.includes("unair") || q.includes("airlangga") || q.includes("ppmb unair")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.unair_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.unair_jadwal);
    add(COMMON_OFFICIAL_PORTALS.unair_adm);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.unair_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.unair_jadwal);
  }

  // UNDIP
  if (q.includes("undip") || q.includes("diponegoro") || q.includes("um undip") || q.includes("semarang")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.undip_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.undip_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.undip_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.undip_jadwal);
  }

  // IPB
  if (q.includes("ipb") || q.includes("pertanian bogor") || q.includes("bogor") || q.includes("ketua osis")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.ipb_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.ipb_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.ipb_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.ipb_jadwal);
  }

  // UB
  if (q.includes("ub") || q.includes("brawijaya") || q.includes("selma") || q.includes("malang")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.ub_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.ub_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.ub_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.ub_jadwal);
  }

  // UNS
  if (q.includes("uns") || q.includes("sebelas maret") || q.includes("solo") || q.includes("surakarta") || q.includes("spmb uns")) {
    if (isUkt) add(COMMON_OFFICIAL_PORTALS.uns_ukt);
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.uns_jadwal);
    if (!isUkt) add(COMMON_OFFICIAL_PORTALS.uns_ukt);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.uns_jadwal);
  }

  // BEASISWA
  if (q.includes("kip") || q.includes("kipk") || q.includes("kip-k") || q.includes("sktm") || q.includes("gratis")) {
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.kipk_panduan);
    add(COMMON_OFFICIAL_PORTALS.kipk_portal);
    add(COMMON_OFFICIAL_PORTALS.kipk_syarat);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.kipk_panduan);
  }
  if (q.includes("unggulan")) {
    add(COMMON_OFFICIAL_PORTALS.beasiswa_unggulan);
  }
  if (q.includes("djarum")) {
    add(COMMON_OFFICIAL_PORTALS.djarum);
  }
  if (q.includes("tanoto") || q.includes("teladan")) {
    add(COMMON_OFFICIAL_PORTALS.tanoto);
  }
  if (q.includes("bca") || q.includes("bakti bca")) {
    add(COMMON_OFFICIAL_PORTALS.bca);
  }
  if (q.includes("bank indonesia") || q.includes("genbi")) {
    add(COMMON_OFFICIAL_PORTALS.bi);
  }

  // JADWAL NASIONAL SNPMB
  if (q.includes("snbp") || q.includes("snbt") || q.includes("utbk") || list.length === 0) {
    if (isJadwal) add(COMMON_OFFICIAL_PORTALS.snpmb_jadwal);
    add(COMMON_OFFICIAL_PORTALS.snpmb_portal);
    if (isDayaTampung) add(COMMON_OFFICIAL_PORTALS.snpmb_kuota);
    if (!isJadwal) add(COMMON_OFFICIAL_PORTALS.snpmb_jadwal);
    add(COMMON_OFFICIAL_PORTALS.pddikti);
    add(COMMON_OFFICIAL_PORTALS.kipk_portal);
  }

  return list;
}

/**
 * Pembersih karakter format markdown (menghapus tanda #, ##, ###, - **, dan **)
 */
export function cleanMarkdownSymbols(rawText: string): string {
  if (!rawText) return "";
  let text = rawText;

  text = text.replace(/^[ \t]*#{1,6}[ \t]*/gm, "");
  text = text.replace(/^[ \t]*-[ \t]*\*\*([^*]+)\*\*[ \t]*:?/gm, "• $1:");
  text = text.replace(/^[ \t]*-[ \t]+/gm, "• ");
  text = text.replace(/\*\*([^*]+)\*\*/g, "$1");
  text = text.replace(/\*\*/g, "");
  text = text.replace(/#/g, "");
  text = text.replace(/• • /g, "• ");

  return text.trim();
}

/**
 * Kurasi data presisi langsung yang mencakup rincian angka, jadwal, dan tautan resmi.
 */
export function getCuratedCollegeInfo(query: string, category: string = "all"): CollegeSearchResponse {
  const q = query.toLowerCase().trim();
  const directPortals = getRelevantOfficialPortals(query);
  const { specificStructuredQuery, activeIntent } = buildTargetedSearchQuery(query, category);

  // 1. UI (JADWAL ATAU UKT)
  if (q.includes("ui") || q.includes("indonesia") || q.includes("simak")) {
    const isUkt = q.includes("ukt") || q.includes("biaya");
    const raw = isUkt
      ? `INFORMASI PRESISI BIAYA UKT JALUR MANDIRI UNIVERSITAS INDONESIA (SIMAK UI 2026)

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
• Halaman Pendaftaran SIMAK UI: https://penerimaan.ui.ac.id/`
      : `INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI UNIVERSITAS INDONESIA (SIMAK UI 2026)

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
• Portal Pendaftaran SIMAK UI: https://penerimaan.ui.ac.id/`;

    return {
      success: true,
      text: cleanMarkdownSymbols(raw),
      sources: directPortals,
      directLinks: directPortals,
      targetedQuery: specificStructuredQuery,
      activeIntent,
      searchQueries: [specificStructuredQuery, query],
      isCuratedFallback: true,
      notice: "Disajikan melalui arsip data resmi Penerimaan Mahasiswa Baru Universitas Indonesia (SIMAK UI).",
    };
  }

  // 2. ITB (JADWAL ATAU UKT ATAU STEI)
  if (q.includes("itb") || q.includes("stei")) {
    const isUkt = q.includes("ukt") || q.includes("biaya");
    const raw = isUkt
      ? `INFORMASI PRESISI BIAYA UKT JALUR MANDIRI INSTITUT TEKNOLOGI BANDUNG (SM-ITB 2026)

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
• Halaman Seleksi Mandiri ITB: https://admission.itb.ac.id/sarjana/seleksi-mandiri/`
      : `INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI INSTITUT TEKNOLOGI BANDUNG (SM-ITB 2026)

Institut Teknologi Bandung menyelenggarakan Seleksi Mandiri ITB (SM-ITB) sebagai alternatif jalur SNBP dan SNBT:

1. Jadwal Tahapan Seleksi Mandiri ITB:
• Pendaftaran Akun Peserta: Akhir Mei hingga pertengahan Juni di admission.itb.ac.id.
• Ujian Daring Matematika ITB Terpusat: Akhir Juni (wajib diikuti seluruh pendaftar SM-ITB).
• Ujian Gambar (khusus FSRD): Dilaksanakan daring setelah ujian matematika.
• Pengumuman Hasil Kelulusan SM-ITB: Pertengahan Juli.

2. Tautan Langsung ke Halaman Relevan:
• Halaman Resmi Jadwal Seleksi Mandiri ITB: https://admission.itb.ac.id/sarjana/seleksi-mandiri/
• Halaman Kuota & Daya Tampung STEI ITB: https://admission.itb.ac.id/sarjana/daya-tampung/`;

    return {
      success: true,
      text: cleanMarkdownSymbols(raw),
      sources: directPortals,
      directLinks: directPortals,
      targetedQuery: specificStructuredQuery,
      activeIntent,
      searchQueries: [specificStructuredQuery, query],
      isCuratedFallback: true,
      notice: "Disajikan melalui arsip data resmi Direktorat Admisi Institut Teknologi Bandung.",
    };
  }

  // 3. UGM (JADWAL ATAU UKT)
  if (q.includes("ugm") || q.includes("gadjah mada")) {
    const isUkt = q.includes("ukt") || q.includes("biaya");
    const raw = isUkt
      ? `INFORMASI PRESISI BIAYA UKT JALUR MANDIRI UNIVERSITAS GADJAH MADA (UGM 2026)

Universitas Gadjah Mada menerapkan kebijakan UKT Pendidikan Unggul:

1. Struktur Skema UKT Pendidikan Unggul UGM:
• UKT Pendidikan Unggul Bersubsidi 100%: Rp 0 per semester (bebas biaya kuliah).
• UKT Pendidikan Unggul Bersubsidi 75%: Mahasiswa hanya membayar 25% dari nominal UKT penuh.
• UKT Pendidikan Unggul Bersubsidi 50%: Mahasiswa hanya membayar 50% dari tarif nominal.
• UKT Pendidikan Unggul Bersubsidi 25%: Mahasiswa membayar 75% dari tarif nominal.
• UKT Pendidikan Unggul (Penuh): Rp 7.500.000 s.d. Rp 24.700.000 per semester (disesuaikan dengan klaster keilmuan dan kemampuan finansial orang tua).

2. Tautan Langsung ke Halaman Relevan:
• Halaman Khusus Biaya Pendidikan & UKT UGM: https://um.ugm.ac.id/biaya-pendidikan/
• Halaman Pendaftaran UM-UGM CBT: https://um.ugm.ac.id/jadwal-kegiatan/`
      : `INFORMASI PRESISI JADWAL PENDAFTARAN SELEKSI UNIVERSITAS GADJAH MADA (UM-UGM 2026)

Jadwal resmi Seleksi Mandiri Ujian Tulis Berbasis Komputer (UM-UGM CBT):

1. Linimasa Ujian Mandiri UGM CBT:
• Pendaftaran Akun Daring: Dibuka Mei hingga pertengahan Juni melalui portal um.ugm.ac.id.
• Pelaksanaan Ujian CBT di Berbagai Kota: Akhir Juni s.d. Awal Juli (Yogyakarta, Jakarta, Medan, Surabaya, Balikpapan, Kupang).
• Pengumuman Hasil Seleksi Mandiri: Minggu kedua Juli.

2. Tautan Langsung ke Halaman Relevan:
• Halaman Kalender Jadwal Seleksi UM-UGM CBT: https://um.ugm.ac.id/jadwal-kegiatan/
• Halaman Kuota & Daya Tampung Program Studi UGM: https://um.ugm.ac.id/daya-tampung/`;

    return {
      success: true,
      text: cleanMarkdownSymbols(raw),
      sources: directPortals,
      directLinks: directPortals,
      targetedQuery: specificStructuredQuery,
      activeIntent,
      searchQueries: [specificStructuredQuery, query],
      isCuratedFallback: true,
      notice: "Disajikan melalui arsip data resmi Direktorat Pendidikan dan Pengajaran UGM.",
    };
  }

  // 4. GENERAL / DEFAULT QUERY
  const queryDisplay = specificStructuredQuery || query || "Seleksi Perguruan Tinggi Negeri";
  const raw = `PANDUAN PRESISI INFORMASI PERKULIAHAN & SELEKSI MASUK PTN: ${queryDisplay.toUpperCase()}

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
• Pangkalan Data Pendidikan Tinggi (PDDikti): https://pddikti.kemdikbud.go.id/`;

  return {
    success: true,
    text: cleanMarkdownSymbols(raw),
    sources: directPortals,
    directLinks: directPortals,
    targetedQuery: specificStructuredQuery,
    activeIntent,
    searchQueries: [specificStructuredQuery, query],
    isCuratedFallback: true,
    notice: "Disajikan melalui arsip kurasi data resmi pangkalan pendidikan tinggi nasional.",
  };
}
