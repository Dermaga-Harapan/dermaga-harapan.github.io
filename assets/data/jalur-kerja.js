/* Realistis dan idealis: how each major was placed (report.js, card 4).
   Four criteria, 0 to 2 each: [breadth of employers, early pay against its own campus, how clear the way in is, cost and years before working].
   5 or more = realistic, 3 or less = idealistic, 4 = in between. null = not rated yet, because no usable data was found.
   This is the team's own judgement of 30 December 2026 and has not been reviewed by a guru BK or a labour-market expert.
   Early pay: tracer studies 2025 of UI, ITB, UGM and UNY; where a field has no figure, 1 (neutral) is used.
   The share of unemployed graduates per field (LPEM FEB UI, July 2026) is not used, because it is not an unemployment rate. */
window.DH_JALUR = {
  date: { id: '30 Desember 2026', en: '30 December 2026' },
  groups: {
    it: { s: [2, 2, 2, 1], m: 'eng_teknik_informatika comp_ilmu_komputer comp_teknologi_informasi comp_sistem_informasi comp_teknik_komputer comp_keamanan_siber',
      awal: ['Banyak yang mulai sebagai pengembang atau staf TI, dan lowongannya ada di hampir semua jenis usaha.', 'Many start as developers or IT staff, and almost every kind of business hires them.'],
      siap: ['Buat satu aplikasi kecil yang benar-benar dipakai orang di sekitarmu.', 'Build one small app that people around you really use.'] },
    teknik: { s: [2, 2, 2, 1], m: 'eng_teknik_elektro eng_teknik_sipil eng_teknik_listrik eng_teknik_bangunan eng_teknik_geodesi eng_teknik_geologi eng_teknik_kimia eng_teknik_lingkungan eng_teknik_mesin eng_teknik_perkapalan eng_teknik_industri eng_teknik_pertambangan eng_teknik_perminyakan eng_teknik_material eng_teknik_otomotif arch_teknik_pengairan',
      awal: ['Pekerjaan pertamanya biasanya di pabrik, proyek, atau kantor konsultan, dan kadang jauh dari rumah.', 'The first job is usually at a plant, a project or a consultancy, sometimes far from home.'],
      siap: ['Kuatkan matematika dan fisika, lalu tanyakan ke satu insinyur seperti apa hari kerjanya.', 'Strengthen maths and physics, then ask an engineer what a working day is like.'] },
    hitung: { s: [2, 2, 1, 1], m: 'mipa_matematika mipa_statistika mipa_aktuaria mipa_sains_data vokasi_asuransi_aktuaria',
      awal: ['Bank, asuransi, dan perusahaan teknologi mencari orang yang bisa membaca data, tetapi nama jabatannya bermacam-macam.', 'Banks, insurers and tech firms look for people who can read data, though the job titles vary.'],
      siap: ['Belajar mengolah data dengan spreadsheet dulu, lalu coba satu bahasa pemrograman.', 'Learn to handle data in a spreadsheet first, then try one programming language.'] },
    dokter: { s: [2, 1, 2, 0], m: 'med_pendidikan_dokter med_kedokteran_gigi',
      awal: ['Jalurnya jelas sampai punya izin praktik, tetapi kuliahnya panjang, biayanya besar, dan masih ada masa internsip.', 'The route to a licence is clear, but the studies are long and costly, and an internship follows.'],
      siap: ['Hitung biaya bersama keluarga sejak awal dan cari info beasiswa kedokteran.', 'Work out the cost with your family early and look for medical scholarships.'] },
    keuangan: { s: [2, 1, 2, 1], m: 'econ_akuntansi econ_keuangan_perbankan vokasi_keuangan_perbankan vokasi_administrasi_perpajakan vokasi_akuntansi soshum_administrasi_fiskal soshum_administrasi_keuangan_publik',
      awal: ['Hampir semua lembaga butuh orang yang mengurus uang dan laporannya. Gaji awal bisa berbeda jauh antarkota dan antarkampus.', 'Almost every institution needs someone to look after money and reports. Starting pay varies widely by city and campus.'],
      siap: ['Coba jadi bendahara kelas atau bantu mencatat keuangan satu warung.', 'Try being class treasurer or help a small shop keep its books.'] },
    bisnis: { s: [2, 2, 1, 1], m: 'econ_manajemen econ_manajemen_bisnis econ_bisnis_digital econ_bisnis_internasional econ_ekonomi_islam econ_logistik soshum_administrasi_bisnis vokasi_administrasi_bisnis vokasi_bisnis_internasional vokasi_pemasaran_digital vokasi_sekretaris_administrasi',
      awal: ['Pilihan kerjanya luas dan pesaingnya juga banyak, sehingga pengalaman magang sangat membantu.', 'The choice of work is wide and so is the competition, so internships help a lot.'],
      siap: ['Pilih satu keahlian yang bisa ditunjukkan, misalnya berjualan daring atau mengolah data penjualan.', 'Pick one skill you can show, such as selling online or working with sales data.'] },
    ekonomi: { s: [2, 2, 1, 1], m: 'econ_ilmu_ekonomi econ_ekonomi_pembangunan',
      awal: ['Lulusannya bekerja di bank, lembaga riset, pemerintah, dan perusahaan, jadi arahnya perlu kamu pilih sendiri.', 'Graduates work in banks, research bodies, government and companies, so you choose the direction yourself.'],
      siap: ['Biasakan membaca satu berita ekonomi, lalu cari angka di baliknya.', 'Get used to reading one economic story and finding the figures behind it.'] },
    hukum: { s: [2, 2, 1, 1], m: 'soshum_hukum',
      awal: ['Lulusannya dibutuhkan di perusahaan, kantor hukum, dan instansi. Untuk menjadi advokat atau notaris ada tahap tambahan setelah kuliah.', 'Companies, law firms and public offices need them. Becoming an advocate or notary takes further steps after university.'],
      siap: ['Ikut lomba debat atau latihan menulis pendapat dengan alasan yang runtut.', 'Join a debate contest or practise writing an opinion with ordered reasons.'] },
    admin: { s: [2, 1, 1, 1], m: 'soshum_administrasi_publik soshum_administrasi_pemerintahan',
      awal: ['Banyak yang mengincar kerja di pemerintahan lewat seleksi ASN yang ketat. Swasta dan lembaga sosial juga membuka tempat.', 'Many aim for government work through a tough civil-service selection. Companies and social organisations hire too.'],
      siap: ['Amati satu layanan di kelurahanmu, lalu catat apa yang bisa dibuat lebih mudah.', 'Watch one service at your local office and note what could be made easier.'] },
    komunikasi: { s: [2, 1, 1, 1], m: 'comm_ilmu_komunikasi comm_humas comm_manajemen_komunikasi vokasi_humas vokasi_periklanan_kreatif',
      awal: ['Perusahaan, lembaga, dan agensi butuh orang yang bisa menyampaikan pesan. Contoh karya sering ikut dinilai.', 'Companies, institutions and agencies need people who can get a message across. Samples of work often count.'],
      siap: ['Kumpulkan contoh tulisan, video, atau poster buatanmu mulai sekarang.', 'Start collecting samples of your writing, videos or posters now.'] },
    wisata: { s: [2, 0, 2, 1], m: 'soshum_pariwisata soshum_perhotelan vokasi_pariwisata art_tata_boga',
      awal: ['Pintu masuknya jelas lewat praktik kerja di hotel, dapur, atau biro perjalanan. Gaji awalnya cenderung sederhana dan naik lewat pengalaman.', 'The way in is clear, through practice in hotels, kitchens or travel agencies. Starting pay tends to be modest and grows with experience.'],
      siap: ['Latih bahasa Inggris dan coba bekerja saat liburan di tempat yang melayani tamu.', 'Practise English and try holiday work somewhere that serves guests.'] },
    kota: { s: [1, 1, 2, 1], m: 'arch_pwk',
      awal: ['Lulusannya bekerja di pemerintah daerah, konsultan, dan pengembang, biasanya dimulai dari satu proyek perencanaan.', 'Graduates work for local government, consultants and developers, usually starting on a planning project.'],
      siap: ['Buat peta kecil tentang masalah jalan atau taman di sekitar rumahmu.', 'Make a small map of road or park problems near your home.'] },

    angkasa: { s: [0, 1, 1, 1], m: 'mipa_astronomi',
      awal: ['Tempat kerja khusus astronomi di Indonesia sedikit, jadi banyak lulusannya memakai kemampuan hitung dan data di bidang lain.', 'Few places in Indonesia hire astronomers, so many graduates use their maths and data skills elsewhere.'],
      siap: ['Ikut klub astronomi atau olimpiade, sambil menguatkan matematika dan fisika.', 'Join an astronomy club or olympiad while strengthening maths and physics.'],
      jembatan: ['Pelajari pengolahan data sejak kuliah, supaya pintu ke perusahaan teknologi dan lembaga riset tetap terbuka.', 'Learn data work during your studies so that tech firms and research bodies stay open to you.'] },
    nuklir: { s: [0, 1, 1, 1], m: 'eng_teknik_nuklir',
      awal: ['Bidang khususnya masih sempit di Indonesia, misalnya riset, proteksi radiasi, dan alat medis.', 'The field itself is still narrow in Indonesia, for example research, radiation protection and medical devices.'],
      siap: ['Kuatkan fisika dan cari tahu cara rumah sakit memakai radiasi.', 'Strengthen physics and find out how hospitals use radiation.'],
      jembatan: ['Ambil sertifikat proteksi radiasi atau keahlian instrumentasi, karena rumah sakit dan industri juga memakainya.', 'Add a radiation-protection certificate or instrumentation skills, which hospitals and industry also use.'] },
    sastra: { s: [1, 0, 1, 1], m: 'hum_sastra hum_sastra_indonesia hum_sastra_daerah',
      awal: ['Jarang ada lowongan yang menyebut nama jurusannya. Lulusannya banyak masuk ke penerbitan, media, penerjemahan, dan kantor umum.', 'Few vacancies name the major. Graduates often go into publishing, media, translation and general office work.'],
      siap: ['Menulis rutin dan simpan karyamu di satu tempat yang bisa dibaca orang.', 'Write regularly and keep your work somewhere people can read it.'],
      jembatan: ['Tambahkan satu keahlian yang dicari, misalnya menyunting, menerjemahkan, atau menulis untuk produk digital.', 'Add one skill employers look for, such as editing, translating or writing for digital products.'] },
    budaya: { s: [1, 0, 1, 1], m: 'soshum_ilmu_sejarah soshum_antropologi soshum_arkeologi hum_sejarah_islam',
      awal: ['Pekerjaan yang sejalur ada di museum, balai pelestarian, dan lembaga riset, dengan jumlah tempat yang terbatas.', 'Work in the field is found in museums, heritage offices and research bodies, with limited places.'],
      siap: ['Rekam cerita satu orang tua di kampungmu, lalu tuliskan dengan rapi.', 'Record the story of one elder in your neighbourhood and write it up carefully.'],
      jembatan: ['Latih riset lapangan dan menulis laporan, karena keduanya juga dipakai di lembaga sosial, media, dan riset pengguna.', 'Practise field research and report writing, which social organisations, media and user research also need.'] },
    agama: { s: [1, 0, 1, 1], m: 'soshum_studi_agama',
      awal: ['Lulusannya mengajar, mendampingi umat, atau bekerja di lembaga keagamaan. Penghasilan awalnya sering sederhana.', 'Graduates teach, serve their community or work in religious institutions. Early income is often modest.'],
      siap: ['Ikut mengurus kegiatan di tempat ibadahmu dan belajar berbicara di depan orang.', 'Help run activities at your place of worship and learn to speak in front of people.'],
      jembatan: ['Tambahkan keahlian mengajar, konseling, atau mengelola lembaga sosial.', 'Add skills in teaching, counselling or running a social organisation.'] },
    filsafat: { s: [1, 0, 0, 1], m: 'hum_filsafat',
      awal: ['Tidak ada satu jabatan yang langsung menunggu lulusannya. Mereka tersebar di pendidikan, media, dan lembaga kebijakan.', 'No single job is waiting for graduates. They are spread across education, media and policy bodies.'],
      siap: ['Baca satu buku pengantar filsafat dan tulis pendapatmu tentang isinya.', 'Read one introduction to philosophy and write down what you think of it.'],
      jembatan: ['Pasangkan dengan keahlian menulis, riset kebijakan, atau etika teknologi.', 'Pair it with writing, policy research or technology ethics.'] },
    rupa: { s: [1, 0, 0, 1], m: 'art_seni_rupa_murni art_seni_kriya art_tata_kelola_seni',
      awal: ['Banyak lulusannya bekerja mandiri, sehingga penghasilan di tahun-tahun awal bisa naik turun.', 'Many graduates work for themselves, so income in the first years can go up and down.'],
      siap: ['Buat kumpulan karya dan coba ikut satu pameran atau pasar seni.', 'Build a body of work and try joining one exhibition or art market.'],
      jembatan: ['Pelajari cara menentukan harga dan menjual karya, atau tambah keahlian desain digital.', 'Learn to price and sell your work, or add digital design skills.'] },
    panggung: { s: [1, 0, 0, 1], m: 'art_seni_tari art_seni_musik art_musik art_seni_teater',
      awal: ['Penghasilannya sering datang per pertunjukan atau dari mengajar, jadi jumlahnya bisa berbeda tiap bulan.', 'Income often comes per performance or from teaching, so it can differ from month to month.'],
      siap: ['Rutin tampil, rekam latihanmu, dan kenali orang-orang di komunitas seni terdekat.', 'Perform regularly, record your practice and get to know your nearest arts community.'],
      jembatan: ['Siapkan jalur mengajar, produksi acara, atau produksi audio sebagai penghasilan yang lebih tetap.', 'Prepare a second line in teaching, event production or audio production for steadier income.'] },
    film: { s: [1, 0, 0, 1], m: 'art_film_animasi comm_tv_film',
      awal: ['Banyak pekerjaan berjalan per proyek, dan orang sering masuk lewat kenalan serta contoh karya.', 'Much of the work runs project by project, and people often get in through contacts and samples of work.'],
      siap: ['Selesaikan satu film pendek atau animasi satu menit bersama teman.', 'Finish one short film or a one-minute animation with friends.'],
      jembatan: ['Kuasai satu keahlian teknis seperti menyunting video atau gambar gerak, yang juga dibutuhkan perusahaan biasa.', 'Master one technical skill such as video editing or motion graphics, which ordinary companies need too.'] },
    produk: { s: [1, 0, 1, 1], m: 'art_desain_interior art_desain_produk arch_arsitektur_interior',
      awal: ['Lulusannya biasanya mulai di studio atau perusahaan mebel, dengan bayaran awal yang cenderung sederhana.', 'Graduates usually start in a studio or a furniture company, with modest early pay.'],
      siap: ['Rancang ulang satu sudut kamar atau satu benda di rumah, lalu dokumentasikan prosesnya.', 'Redesign one corner of a room or one object at home and document how you did it.'],
      jembatan: ['Pelajari perangkat lunak 3D dan cara menghitung biaya produksi, supaya pilihan kerjanya lebih luas.', 'Learn 3D software and how to cost production, so that more jobs open up.'] },
    mode: { s: [1, 1, 0, 1], m: 'art_tata_rias art_tata_busana vokasi_batik_fashion',
      awal: ['Banyak yang memulai dari pesanan kecil atau ikut perias dan penjahit yang sudah punya nama.', 'Many start with small orders or by assisting an established make-up artist or tailor.'],
      siap: ['Terima satu pesanan kecil dan catat biaya, waktu, serta hasilnya.', 'Take one small order and note the cost, the time and the result.'],
      jembatan: ['Belajar mengelola usaha dan menjual daring sejak awal.', 'Learn to run a business and sell online from the start.'] },

    /* in between: named in a note when they are among the first three recommendations */
    sains: { s: [1, 1, 1, 1], m: 'mipa_fisika mipa_kimia mipa_biologi mipa_meteorologi mipa_geofisika mipa_geologi agr_bioteknologi' },
    teknikkhusus: { s: [1, 1, 1, 1], m: 'eng_teknik_dirgantara eng_teknik_biomedis eng_keselamatan_kebakaran' },
    arsitek: { s: [1, 0, 2, 1], m: 'arch_arsitektur' },
    hewan: { s: [1, 1, 2, 0], m: 'med_kedokteran_hewan med_farmasi' },
    rawat: { s: [2, 0, 2, 0], m: 'med_keperawatan med_kebidanan vokasi_fisioterapi vokasi_okupasi_terapi voc_radiologi voc_teknologi_lab_medis' },
    kesmas: { s: [2, 0, 1, 1], m: 'med_ilmu_gizi med_kesehatan_lingkungan med_k3 med_kesehatan_masyarakat vokasi_administrasi_rs' },
    usaha: { s: [2, 1, 0, 1], m: 'econ_kewirausahaan' },
    sosial: { s: [1, 1, 1, 1], m: 'soshum_hi soshum_ilmu_politik soshum_ilmu_pemerintahan soshum_kriminologi soshum_sosiologi soshum_kesejahteraan_sosial soshum_geografi soshum_peradilan_agama' },
    media: { s: [1, 1, 1, 1], m: 'comm_jurnalistik vokasi_penyiaran_multimedia' },
    arsip: { s: [1, 0, 2, 1], m: 'comm_ilmu_perpustakaan comm_kearsipan_digital vokasi_manajemen_informasi' },
    psikologi: { s: [2, 0, 1, 1], m: 'soshum_psikologi' },
    grafis: { s: [2, 0, 1, 1], m: 'art_dkv vokasi_desain_grafis' },
    guru: { s: [2, 0, 1, 1], m: 'edu_teknologi_pendidikan edu_administrasi_pendidikan edu_bk edu_pendidikan_masyarakat edu_pendidikan_khusus edu_pgsd edu_paud edu_pend_bhs_indonesia edu_pend_bhs_asing edu_ppkn edu_pend_sejarah edu_pend_geografi edu_pend_sosiologi_ips edu_pend_agama_islam edu_manajemen_pemasaran_pariwisata edu_pend_matematika edu_pend_fisika edu_pend_biologi edu_pend_kimia edu_pend_ipa edu_pend_ilmu_komputer edu_pend_seni_rupa edu_pend_seni_musik_tari edu_pjok edu_pend_teknik_otomotif' },
    tani: { s: null, m: 'agr_kehutanan agr_agronomi agr_akuakultur agr_teknik_pertanian agr_teknologi_pangan agr_industri_pertanian agr_agribisnis agr_peternakan agr_ilmu_kelautan agr_perikanan agr_agrobisnis_perikanan agr_agriekoteknologi eng_teknologi_agroindustri eng_teknologi_bioproses' },
    raga: { s: null, m: 'saintek_olahraga' }
  }
};
(() => {
  const G = DH_JALUR.groups, of = {};
  for (const k in G) { const g = G[k], n = g.s ? g.s.reduce((a, b) => a + b, 0) : null; g.k = k; g.kind = n === null ? 'belum' : n >= 5 ? 'realistis' : n <= 3 ? 'idealis' : 'tengah'; g.m.split(' ').forEach(id => { of[id] = g; }); }
  DH_JALUR.of = of;
  /* interest first: walk down the student's own ranking; always three a side, at most two per group; one far below the first match is marked (jauh) */
  DH_JALUR.pick = matches => {
    const list = (matches || []).slice().sort((a, b) => (b.matchScoreExact - a.matchScoreExact) || (b.matchScore - a.matchScore));
    const floor = list.length ? Math.max(45, list[0].matchScoreExact * .55) : 0;
    const take = kind => { const n = {}, out = []; for (const m of list) { const g = of[m.majorId]; if (!g || g.kind !== kind) continue; if ((n[g.k] = (n[g.k] || 0) + 1) > 2) continue; out.push(Object.assign({}, m, { jauh: m.matchScoreExact < floor })); if (out.length === 3) break; } return out; };
    return { realistis: take('realistis'), idealis: take('idealis') };
  };
})();
