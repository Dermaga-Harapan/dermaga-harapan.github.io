/* School subjects that support each university major.
   Source: Kepmendikdasmen No. 102/M/2025 (29 July 2025), attachment, column "Kurikulum Merdeka".
   The number in each group key is the row in that attachment.
   A second list ("extra") holds subjects we suggest ourselves; the site says so where they are shown. */
export type SubjectId = 'MTL' | 'MAT' | 'FIS' | 'KIM' | 'BIO' | 'GEO' | 'EKO' | 'SOS' | 'ANT' | 'PPK' | 'SEJ' | 'BIN' | 'ING' | 'ASG' | 'SEN' | 'PJK' | 'INF' | 'AGM';

export const SUBJECT_NAMES: Record<SubjectId, [string, string]> = {
  MTL: ['Matematika Tingkat Lanjut', 'Advanced Mathematics'],
  MAT: ['Matematika', 'Mathematics'],
  FIS: ['Fisika', 'Physics'],
  KIM: ['Kimia', 'Chemistry'],
  BIO: ['Biologi', 'Biology'],
  GEO: ['Geografi', 'Geography'],
  EKO: ['Ekonomi', 'Economics'],
  SOS: ['Sosiologi', 'Sociology'],
  ANT: ['Antropologi', 'Anthropology'],
  PPK: ['Pendidikan Pancasila', 'Pancasila Education'],
  SEJ: ['Sejarah', 'History'],
  BIN: ['Bahasa Indonesia Tingkat Lanjut', 'Advanced Indonesian'],
  ING: ['Bahasa Inggris Tingkat Lanjut', 'Advanced English'],
  ASG: ['Bahasa asing yang sesuai', 'The matching foreign language'],
  SEN: ['Seni Budaya', 'Arts and Culture'],
  PJK: ['PJOK', 'Physical Education (PJOK)'],
  INF: ['Informatika', 'Informatics'],
  AGM: ['Pendidikan Agama', 'Religious Education'],
};

type Row = [SubjectId[], string, SubjectId[]?];
const ROWS: Row[] = [
  /* 1 Seni */ [['SEN'], 'art_seni_kriya art_seni_rupa_murni art_tata_kelola_seni art_musik art_seni_musik art_seni_tari art_seni_teater art_film_animasi comm_tv_film art_tata_rias'],
  /* 2 Sejarah */ [['SEJ'], 'soshum_ilmu_sejarah hum_sejarah_islam soshum_arkeologi'],
  /* 4 Sastra */ [['BIN'], 'hum_sastra_indonesia hum_sastra_daerah'],
  /* 4 Sastra */ [['BIN', 'ASG'], 'hum_sastra'],
  /* 5 Filsafat */ [['SOS'], 'hum_filsafat'],
  /* 5 Filsafat (nearest group) */ [['SOS'], 'soshum_studi_agama', ['AGM']],
  /* 6 Sosial */ [['SOS'], 'soshum_sosiologi soshum_kesejahteraan_sosial soshum_kriminologi soshum_ilmu_politik'],
  /* 6 Sosial */ [['SOS'], 'soshum_hi', ['ING']],
  /* 59 Humanitas */ [['ANT', 'SOS'], 'soshum_antropologi'],
  /* 7 Ekonomi */ [['EKO', 'MAT'], 'econ_ilmu_ekonomi econ_ekonomi_pembangunan econ_ekonomi_islam econ_keuangan_perbankan vokasi_keuangan_perbankan'],
  /* 9 Psikologi */ [['SOS', 'MAT'], 'soshum_psikologi'],
  /* 10 Kimia */ [['KIM'], 'mipa_kimia'],
  /* 11 Kebumian */ [['FIS', 'MTL'], 'mipa_geologi mipa_geofisika mipa_meteorologi'],
  /* 12 Kelautan */ [['BIO'], 'agr_ilmu_kelautan'],
  /* 13 Biologi */ [['BIO'], 'mipa_biologi'],
  /* 15 Fisika */ [['FIS'], 'mipa_fisika'],
  /* 16 Astronomi */ [['FIS', 'MTL'], 'mipa_astronomi'],
  /* 17 Komputer */ [['MTL'], 'comp_ilmu_komputer comp_keamanan_siber comp_teknologi_informasi', ['INF']],
  /* 45 Informasi */ [['MTL'], 'comp_sistem_informasi', ['INF']],
  /* 45 Informasi */ [['MTL'], 'comm_ilmu_perpustakaan comm_kearsipan_digital vokasi_manajemen_informasi'],
  /* 19 Matematika */ [['MTL'], 'mipa_matematika mipa_statistika mipa_aktuaria vokasi_asuransi_aktuaria'],
  /* 57 Sains Data */ [['MTL'], 'mipa_sains_data', ['INF']],
  /* 20 Pertanian */ [['BIO'], 'agr_agronomi agr_agriekoteknologi'],
  /* 20 Pertanian */ [['BIO'], 'agr_agribisnis', ['EKO']],
  /* 21 Peternakan */ [['BIO'], 'agr_peternakan'],
  /* 22 Perikanan */ [['BIO'], 'agr_perikanan agr_akuakultur'],
  /* 22 Perikanan */ [['BIO'], 'agr_agrobisnis_perikanan', ['EKO']],
  /* 23 Arsitektur */ [['MAT', 'FIS'], 'arch_arsitektur arch_arsitektur_interior'],
  /* 24 Perencanaan Wilayah */ [['EKO', 'MAT'], 'arch_pwk'],
  /* 25 Desain */ [['SEN', 'MAT'], 'art_dkv art_desain_interior art_desain_produk vokasi_desain_grafis art_tata_busana vokasi_batik_fashion'],
  /* 26 Akuntansi */ [['EKO'], 'econ_akuntansi vokasi_akuntansi vokasi_administrasi_perpajakan soshum_administrasi_fiskal'],
  /* 27 Manajemen, 28 Logistik, 29 Administrasi Bisnis, 30 Bisnis */ [['EKO'], 'econ_manajemen econ_manajemen_bisnis econ_kewirausahaan econ_bisnis_digital econ_logistik soshum_administrasi_bisnis vokasi_administrasi_bisnis vokasi_pemasaran_digital vokasi_sekretaris_administrasi'],
  /* 30 Bisnis */ [['EKO'], 'econ_bisnis_internasional vokasi_bisnis_internasional', ['ING']],
  /* 31 Komunikasi */ [['SOS', 'ANT'], 'comm_ilmu_komunikasi comm_humas comm_jurnalistik comm_manajemen_komunikasi vokasi_humas vokasi_penyiaran_multimedia vokasi_periklanan_kreatif'],
  /* 32 Pendidikan: at most one subject that matches the programme */
  [['BIO'], 'edu_pend_biologi'], [['FIS'], 'edu_pend_fisika edu_pend_teknik_otomotif'], [['MTL'], 'edu_pend_matematika'], [['MTL'], 'edu_pend_ilmu_komputer', ['INF']],
  [['BIO'], 'edu_pend_ipa', ['FIS', 'KIM']], [['KIM'], 'edu_pend_kimia'], [['AGM'], 'edu_pend_agama_islam'], [['ASG'], 'edu_pend_bhs_asing'], [['BIN'], 'edu_pend_bhs_indonesia edu_pgsd'],
  [['GEO'], 'edu_pend_geografi'], [['SEJ'], 'edu_pend_sejarah'], [['SOS'], 'edu_pend_sosiologi_ips edu_bk edu_pendidikan_khusus edu_pendidikan_masyarakat edu_paud edu_administrasi_pendidikan'],
  [['PPK'], 'edu_ppkn'], [['EKO'], 'edu_manajemen_pemasaran_pariwisata'], [['SEN'], 'edu_pend_seni_musik_tari edu_pend_seni_rupa'], [['PJK'], 'edu_pjok'], [['INF'], 'edu_teknologi_pendidikan'],
  /* 33 Teknik: Fisika/Kimia and/or Matematika Tingkat Lanjut */
  [['FIS', 'MTL'], 'arch_teknik_pengairan eng_teknik_bangunan eng_teknik_geodesi eng_teknik_sipil eng_teknik_dirgantara eng_teknik_elektro eng_teknik_industri eng_teknik_listrik eng_teknik_mesin eng_teknik_otomotif eng_teknik_perkapalan eng_teknik_geologi eng_teknik_nuklir eng_teknik_perminyakan eng_teknik_pertambangan agr_teknik_pertanian'],
  [['FIS', 'MTL'], 'comp_teknik_komputer', ['INF']], [['FIS', 'MTL'], 'eng_teknik_biomedis', ['BIO']],
  [['KIM', 'MTL'], 'eng_teknik_kimia eng_teknik_lingkungan eng_keselamatan_kebakaran'], [['KIM', 'MTL'], 'eng_teknologi_bioproses', ['BIO']], [['KIM', 'MTL'], 'eng_teknik_material', ['FIS']],
  /* 17 Komputer (the course is computing, whatever its name) */ [['MTL'], 'eng_teknik_informatika', ['INF']],
  /* 35 Kehutanan */ [['BIO'], 'agr_kehutanan'],
  /* 36 Kedokteran, 37 Kedokteran Gigi, 38 Veteriner, 39 Farmasi, 40 Gizi */ [['BIO', 'KIM'], 'med_pendidikan_dokter med_kedokteran_gigi med_kedokteran_hewan med_farmasi med_ilmu_gizi'],
  /* 41 Kesehatan Masyarakat, 42 Kebidanan, 43 Keperawatan */ [['BIO'], 'med_kesehatan_masyarakat med_kebidanan med_keperawatan'],
  /* 44 Kesehatan */ [['BIO'], 'med_k3 vokasi_fisioterapi vokasi_okupasi_terapi vokasi_administrasi_rs'],
  [['BIO'], 'med_kesehatan_lingkungan voc_teknologi_lab_medis', ['KIM']], [['BIO'], 'voc_radiologi', ['FIS']],
  /* 46 Hukum */ [['SOS', 'PPK'], 'soshum_hukum'], [['SOS', 'PPK'], 'soshum_peradilan_agama', ['AGM']],
  /* 48 Urusan Publik */ [['SOS'], 'soshum_administrasi_publik soshum_administrasi_pemerintahan soshum_ilmu_pemerintahan'], [['SOS'], 'soshum_administrasi_keuangan_publik', ['EKO']],
  /* 49 Keolahragaan */ [['PJK', 'BIO'], 'saintek_olahraga'],
  /* 50 Pariwisata */ [['EKO', 'ING'], 'soshum_pariwisata soshum_perhotelan vokasi_pariwisata art_tata_boga'],
  /* 52 Bioteknologi */ [['BIO', 'MAT'], 'agr_bioteknologi'],
  /* 53 Geografi */ [['GEO', 'MAT'], 'soshum_geografi'],
  /* 56 Teknologi Pangan, Teknologi Hasil Pertanian */ [['KIM', 'BIO'], 'agr_teknologi_pangan agr_industri_pertanian eng_teknologi_agroindustri'],
];

export const MAJOR_SUBJECTS: Record<string, { official: SubjectId[]; extra: SubjectId[] }> = {};
ROWS.forEach(([official, ids, extra]) => ids.split(' ').forEach((id) => { MAJOR_SUBJECTS[id] = { official, extra: extra || [] }; }));

export const SUBJECT_SOURCE = 'Mapel pendukung mengikuti daftar resmi pemerintah untuk SNBP (Kepmendikdasmen Nomor 102/M/2025). Cek juga syarat di laman kampus tujuanmu.';
export const SUBJECT_SOURCE_EN = 'Supporting subjects follow the government list used for SNBP admission (Kepmendikdasmen No. 102/M/2025). Check the requirements of your chosen campus too.';

export interface SubjectAdvice { subject: string; subject_en: string; reason: string; reason_en: string; }
export interface MajorRef { id?: string; name: string; name_en?: string; }

const joinId = (a: string[], and: string) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')}${a.length > 2 ? ',' : ''} ${and} ${a[a.length - 1]}`);

/* the subjects of recommendation 1 first (all of them), then those that recommendations 2 and 3 add; four at most */
export function subjectsForMajors(majors: MajorRef[]): SubjectAdvice[] {
  const rows = majors.map((m) => ({ m, s: MAJOR_SUBJECTS[m.id || ''] })).filter((x) => x.s);
  const needsAdvanced = rows.some((x) => x.s.official.includes('MTL'));
  const norm = (k: SubjectId): SubjectId => (k === 'MAT' && needsAdvanced ? 'MTL' : k);
  const order: SubjectId[] = [];
  const add = (k: SubjectId) => { const n = norm(k); if (!order.includes(n)) order.push(n); };
  if (rows[0]) { rows[0].s.official.forEach(add); rows[0].s.extra.forEach(add); }
  rows.slice(1).forEach((x) => x.s.official.forEach(add));
  return order.slice(0, 4).map((k) => {
    const by = rows.filter((x) => x.s.official.some((o) => norm(o) === k)).map((x) => x.m);
    const own = rows.filter((x) => !by.includes(x.m) && x.s.extra.includes(k)).map((x) => x.m);
    const nm = SUBJECT_NAMES[k];
    if (by.length) {
      return { subject: nm[0], subject_en: nm[1], reason: `Mendukung jurusan ${joinId(by.map((m) => m.name), 'dan')}.`, reason_en: `Supports ${joinId(by.map((m) => m.name_en || m.name), 'and')}.` };
    }
    return { subject: nm[0], subject_en: nm[1], reason: `Saran tambahan dari kami untuk ${joinId(own.map((m) => m.name), 'dan')}, di luar daftar resmi.`, reason_en: `Our own extra suggestion for ${joinId(own.map((m) => m.name_en || m.name), 'and')}, not on the official list.` };
  });
}
