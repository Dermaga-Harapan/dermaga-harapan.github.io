export interface ShortOptionLabel {
  id: string;
  en: string;
}

export const SHORT_OPTION_LABELS: Record<string, ShortOptionLabel> = {
  // Q01
  q01_opt0: { id: 'Bikin lem dari susu dan cuka', en: 'Make glue from milk and vinegar' },
  q01_opt1: { id: 'Bongkar jam dinding kelas yang mati', en: 'Open up the dead classroom clock' },
  q01_opt2: { id: 'Main teater bayangan dari kertas', en: 'Put on a paper shadow play' },
  q01_opt3: { id: 'Cari tujuan jalan-jalan yang semua setuju', en: 'Find a class trip everyone likes' },
  q01_opt4: { id: 'Ngulik fitur komputer yang belum pernah dipakai', en: 'Explore computer features no one uses' },
  q01_opt5: { id: 'Cari hewan kecil di kebun sekolah', en: 'Look for tiny animals in the garden' },
  q01_opt6: { id: 'Buka buku tahunan yang paling tua', en: 'Open the oldest yearbook' },
  q01_opt7: { id: 'Rencanakan bazar buku bekas', en: 'Plan a second-hand book fair' },

  // Q02
  q02_opt0: { id: 'Menekan tombolnya sambil melihat isinya bergerak', en: 'Press a key and watch the insides move' },
  q02_opt1: { id: 'Mencari tahu kenapa cuma sebagian yang berkarat', en: 'Find out why only some of it rusted' },
  q02_opt2: { id: 'Menebak surat apa yang pernah diketik di situ', en: 'Guess what letters were typed on it' },
  q02_opt3: { id: 'Membayangkan bentuknya kalau dibuat sekarang', en: 'Imagine how it would look if made today' },
  q02_opt4: { id: 'Mencari umur dan harganya sekarang', en: 'Look up its age and current price' },
  q02_opt5: { id: 'Bertanya apa yang berubah sejak alat ini ada', en: 'Ask what changed once it arrived' },
  q02_opt6: { id: 'Mencari tahu siapa yang dulu boleh memakainya', en: 'Find out who was allowed to use it' },
  q02_opt7: { id: 'Mengadu kecepatannya dengan mengetik di HP', en: 'Race it against typing on a phone' },

  // Q03
  q03_opt0: { id: '“Benarkah HP bikin susah tidur? Kami coba 7 malam”', en: '“Do phones ruin sleep? We tried 7 nights”' },
  q03_opt1: { id: '“Perahu dari galon bekas: jalan atau tenggelam?”', en: '“A boat of old jugs: float or sink?”' },
  q03_opt2: { id: '“10 detik adegan ini digambar ratusan kali”', en: '“10 seconds, drawn hundreds of times”' },
  q03_opt3: { id: '“Sekolah tanpa PR: dua orang, dua pendapat”', en: '“School without homework: two views”' },
  q03_opt4: { id: '“Dari mana tren ini mulai? Lihat petanya”', en: '“Where did this trend start? See the map”' },
  q03_opt5: { id: '“Satu gang gantian memperbaiki rumah tetangga”', en: '“One lane fixes a neighbour\'s house”' },
  q03_opt6: { id: '“Dulu jualan koran, sekarang lari buat negaranya”', en: '“From selling papers to running for Indonesia”' },
  q03_opt7: { id: '“Belajar melempar tiga bola dari nol”', en: '“Learn to juggle three balls from zero”' },

  // Q04
  q04_opt0: { id: 'Loncat dari satu bacaan ke bacaan lain', en: 'Hopping from one read to the next' },
  q04_opt1: { id: 'Menggambar atau mengarang cerita', en: 'Drawing or making up stories' },
  q04_opt2: { id: 'Bikin sesuatu dengan tangan', en: 'Making something by hand' },
  q04_opt3: { id: 'Ngobrol panjang dengan satu teman', en: 'A long talk with one friend' },
  q04_opt4: { id: 'Main teka-teki atau game strategi', en: 'Puzzles or strategy games' },
  q04_opt5: { id: 'Merencanakan sesuatu sampai rinci', en: 'Planning something in detail' },
  q04_opt6: { id: 'Merapikan foto, koleksi, atau catatan', en: 'Sorting photos, collections or notes' },
  q04_opt7: { id: 'Menjelaskan sesuatu sampai temanmu paham', en: 'Explaining until a friend gets it' },

  // Q05
  q05_opt0: { id: 'Foto satu tanaman selama 30 hari', en: 'Photos of one plant over 30 days' },
  q05_opt1: { id: 'Film pendek yang dimainkan orang rumah', en: 'A short film starring your household' },
  q05_opt2: { id: 'Alat yang bikin kerjaan rumah lebih gampang', en: 'A gadget that makes chores easier' },
  q05_opt3: { id: 'Rak buku keliling buat anak-anak', en: 'A travelling bookshelf for kids' },
  q05_opt4: { id: 'Grafik ke mana waktumu habis', en: 'A chart of where your time went' },
  q05_opt5: { id: 'Turnamen kecil yang jalan sampai final', en: 'A small tournament played to the final' },
  q05_opt6: { id: 'Kumpulan tulisan tentang isi kepalamu', en: 'Writings about what\'s on your mind' },
  q05_opt7: { id: 'Gang yang bersih sebulan penuh', en: 'A lane kept clean for a month' },

  // Q06
  q06_opt0: { id: '30 (selisihnya +4, +6, +8, +10)', en: '30 (gaps grow by +2)' },
  q06_opt1: { id: '30 (pola kali 1×2, 2×3, ...)', en: '30 (1×2, 2×3, ... 5×6)' },
  q06_opt2: { id: '30 (lewat coretan coba-coba)', en: '30 (quick scratch-paper trials)' },
  q06_opt3: { id: 'Bayangkan grafik kurva naik', en: 'Picture a rising curve' },
  q06_opt4: { id: 'Cek tabel selisih bertingkat', en: 'Build a difference check table' },
  q06_opt5: { id: 'Cari rumus umum n(n+1)', en: 'Find general rule n(n+1)' },
  q06_opt6: { id: '30 (laju tambah naik +2)', en: '30 (step jumps +2 steadily)' },
  q06_opt7: { id: '30 (bayangkan kotak 5×6)', en: '30 (picture growing 5×6 dots)' },

  // Q07
  q07_opt0: { id: 'Cek bagian fisik yang lepas', en: 'Inspect physical parts directly' },
  q07_opt1: { id: 'Cari buku petunjuk resmi', en: 'Check the official manual' },
  q07_opt2: { id: 'Telusuri kronologi sebelum mati', en: 'Trace what happened right before' },
  q07_opt3: { id: 'Cari cara pengganti darurat', en: 'Improvise a clever workaround' },
  q07_opt4: { id: 'Uji kabel & daya satu-satu', en: 'Test power & wires one-by-one' },
  q07_opt5: { id: 'Tanya teman yang berpengalaman', en: 'Ask peers who fixed it' },
  q07_opt6: { id: 'Baca panduan resmi online', en: 'Read verified online support' },
  q07_opt7: { id: 'Panggil ahli & ikut belajar', en: 'Call expert & watch closely' },

  // Q08
  q08_opt0: { id: 'Cari masalah paling mendesak', en: 'Spot the most urgent need' },
  q08_opt1: { id: 'Kumpul data & fakta penyebab', en: 'Gather facts & root causes' },
  q08_opt2: { id: 'Tampung ide kreatif bebas', en: 'Brainstorm wild fresh ideas' },
  q08_opt3: { id: 'Bikin contoh awal cepat', en: 'Build a quick testable prototype' },
  q08_opt4: { id: 'Ngobrol dengan calon pengguna', en: 'Listen to people needing help' },
  q08_opt5: { id: 'Susun alur kerja dari nol', en: 'Map out the full workflow' },
  q08_opt6: { id: 'Hitung biaya & bagi tugas', en: 'Plan realistic budget & roles' },
  q08_opt7: { id: 'Ajak warga rancang bareng', en: 'Co-design together with locals' },

  // Q09
  q09_opt0: { id: 'Cek kredibilitas sumber & pakar', en: 'Check source & expert credibility' },
  q09_opt1: { id: 'Periksa bukti data & sampel', en: 'Inspect study sample & data' },
  q09_opt2: { id: 'Langsung uji coba sendiri', en: 'Test the method myself' },
  q09_opt3: { id: 'Pikirkan cara adaptasi barunya', en: 'Adapt it for new situations' },
  q09_opt4: { id: 'Bandingkan dengan pendapat lawan', en: 'Compare with opposing views' },
  q09_opt5: { id: 'Diskusikan bareng teman & guru', en: 'Discuss with peers & teachers' },
  q09_opt6: { id: 'Cek apakah adil untuk semua', en: 'Check fairness for everyone' },
  q09_opt7: { id: 'Hitung biaya & tenaga skalanya', en: 'Check real cost & effort' },

  // Q10
  q10_opt0: { id: 'Nonton videonya dulu', en: 'Watch a video first' },
  q10_opt1: { id: 'Minta diceritakan orang yang sudah bisa', en: 'Have someone who can talk you through it' },
  q10_opt2: { id: 'Langsung masak, bertanya kalau bingung', en: 'Just start, ask when stuck' },
  q10_opt3: { id: 'Baca resep, lalu catat ulang', en: 'Read a recipe, then rewrite it' },
  q10_opt4: { id: 'Bahas dengan teman, lalu jelaskan balik', en: 'Talk it over, then explain it back' },
  q10_opt5: { id: 'Bandingkan beberapa resep sampai ketemu polanya', en: 'Compare recipes until a pattern shows' },
  q10_opt6: { id: 'Cari tahu kenapa rendang dimasak lama', en: 'Find out why it cooks so long' },
  q10_opt7: { id: 'Pikirkan dulu rendangnya buat apa', en: 'Think first what it\'s for' },

  // Q11
  q11_opt0: { id: 'Rehat sebentar, baca ulang tenang', en: 'Pause, breathe, & reread' },
  q11_opt1: { id: 'Lacak langkah demi langkah', en: 'Trace every step from start' },
  q11_opt2: { id: 'Ganti cara baru sama sekali', en: 'Switch to a fresh approach' },
  q11_opt3: { id: 'Tanya cara teman atau mentor', en: 'Ask a peer or mentor' },
  q11_opt4: { id: 'Terus coba sampai ketemu', en: 'Push through until it clicks' },
  q11_opt5: { id: 'Susun ulang rencana lebih rapi', en: 'Draft a cleaner action plan' },
  q11_opt6: { id: 'Jeda sejenak cari sudut segar', en: 'Take a break for fresh eyes' },
  q11_opt7: { id: 'Pecah jadi bagian lebih kecil', en: 'Slice into tiny easy steps' },

  // Q12
  q12_opt0: { id: 'Pilah fakta dari opini kritik', en: 'Sort facts from personal tone' },
  q12_opt1: { id: 'Langsung cari perbaikan konkret', en: 'Fix weak spots right away' },
  q12_opt2: { id: 'Tanya standar yang diharapkan', en: 'Ask what standard is expected' },
  q12_opt3: { id: 'Ajak tim bagi revisi adil', en: 'Rally team & split fixes fairly' },
  q12_opt4: { id: 'Jadikan bahan naik level karya', en: 'Use feedback to level up' },
  q12_opt5: { id: 'Buat daftar prioritas revisi', en: 'Build a prioritized fix list' },
  q12_opt6: { id: 'Pisahkan karya dari harga diri', en: 'Separate craft from self-worth' },
  q12_opt7: { id: 'Minta contoh acuan yang jelas', en: 'Ask for a clear benchmark' },

  // Q13
  q13_opt0: { id: 'Bongkar & cari penyebab ilmiah', en: 'Investigate why it broke' },
  q13_opt1: { id: 'Buat versi baru lebih berani', en: 'Build a bold new version' },
  q13_opt2: { id: 'Tanya pengalaman teman mencobanya', en: 'Ask friends how it felt' },
  q13_opt3: { id: 'Terima tenang lalu bangkit lagi', en: 'Accept calmly & rise again' },
  q13_opt4: { id: 'Periksa ulang prosedur & ukuran', en: 'Audit specs & build steps' },
  q13_opt5: { id: 'Catat pelajaran biar tak terulang', en: 'Log lessons for next time' },
  q13_opt6: { id: 'Anggap petunjuk bagian mana diubah', en: 'Use failure as honest feedback' },
  q13_opt7: { id: 'Berani bangkit & coba lagi', en: 'Have courage to rise again' },

  // Q14
  q14_opt0: { id: 'Dengar dua pihak & urai inti', en: 'Listen & untangle core clash' },
  q14_opt1: { id: 'Gabungkan kelebihan dua ide', en: 'Blend best of both ideas' },
  q14_opt2: { id: 'Ingatkan target utama bersama', en: 'Refocus on shared team goal' },
  q14_opt3: { id: 'Catat argumen biar tenang', en: 'Map pros & cons calmly' },
  q14_opt4: { id: 'Sepakati kriteria nilai yang adil', en: 'Set fair scoring criteria' },
  q14_opt5: { id: 'Rehat sebentar cairkan suasana', en: 'Call a break & cool down' },
  q14_opt6: { id: 'Ingatkan nilai saling menghargai', en: 'Protect shared values & respect' },
  q14_opt7: { id: 'Uji kedua ide skala mini', en: 'Mini-test both ideas side-by-side' },

  // Q15
  q15_opt0: { id: 'Cari contoh karya sejenis dulu', en: 'Study similar examples first' },
  q15_opt1: { id: 'Pecah jadi langkah kecil cepat', en: 'Break into quick small steps' },
  q15_opt2: { id: 'Minta arahan guru atau senior', en: 'Ask an experienced guide' },
  q15_opt3: { id: 'Mulai bagian yang sudah paham', en: 'Start what I grasp best' },
  q15_opt4: { id: 'Pahami dulu tujuan utamanya', en: 'Uncover the core purpose first' },
  q15_opt5: { id: 'Tukar pikiran bareng satu tim', en: 'Brainstorm path with teammates' },
  q15_opt6: { id: 'Tanya batasan ke pemberi tugas', en: 'Clarify rules with the assignor' },
  q15_opt7: { id: 'Jadikan kanvas bebas bereksperimen', en: 'Treat freedom as open canvas' },

  // Q16
  q16_opt0: { id: 'Cetuskan ide & konsep awal', en: 'Pitch fresh big concepts' },
  q16_opt1: { id: 'Riset data & cek fakta akurat', en: 'Research & fact-check content' },
  q16_opt2: { id: 'Atur jadwal & bagi tugas tim', en: 'Assign roles & track deadlines' },
  q16_opt3: { id: 'Bikin slide & tampil presentasi', en: 'Design slides & present live' },
  q16_opt4: { id: 'Eksekusi prototipe atau teknis', en: 'Build prototype & technical work' },
  q16_opt5: { id: 'Hubungkan karya ke kebutuhan luar', en: 'Connect work to real users' },
  q16_opt6: { id: 'Cek akurasi & detail akhir', en: 'Review final accuracy & polish' },
  q16_opt7: { id: 'Jaga tim akrab & saling hargai', en: 'Nurture warm team camaraderie' },

  // Q17
  q17_opt0: { id: 'Ajak ngobrol santai berdua', en: 'Chat casually one-on-one' },
  q17_opt1: { id: 'Beri pancingan ramah di rapat', en: 'Pass a warm prompt in meeting' },
  q17_opt2: { id: 'Bantu suarakan idenya seizinnya', en: 'Help voice their notes fairly' },
  q17_opt3: { id: 'Buat suasana forum makin ramah', en: 'Encourage warm welcoming culture' },
  q17_opt4: { id: 'Usulkan aturan giliran bicara', en: 'Set fair turn-taking rule' },
  q17_opt5: { id: 'Sediakan jalur ide lewat tulisan', en: 'Open a written idea board' },
  q17_opt6: { id: 'Latihan berdua sebelum ke forum', en: 'Co-shape their idea beforehand' },
  q17_opt7: { id: 'Curah ide tertulis sticky notes', en: 'Use silent sticky-note voting' },

  // Q18
  q18_opt0: { id: 'Pakai analogi kejadian harian', en: 'Use fun everyday analogies' },
  q18_opt1: { id: 'Gambar sketsa & diagram warna', en: 'Draw colorful visual sketches' },
  q18_opt2: { id: 'Main peran atau simulasi seru', en: 'Run playful live role-play' },
  q18_opt3: { id: 'Urai jadi 3–4 langkah runtut', en: 'Break into 3–4 clear steps' },
  q18_opt4: { id: 'Pancing lewat tanya-jawab seru', en: 'Guide discovery via Q&A' },
  q18_opt5: { id: 'Kemas jadi cerita petualangan', en: 'Wrap inside an adventure story' },
  q18_opt6: { id: 'Bikin kuis atau game berpoin', en: 'Make an interactive mini-game' },
  q18_opt7: { id: 'Ajak amati fenomena di sekolah', en: 'Spot live examples at school' },

  // Q19
  q19_opt0: { id: 'Penasaran pengalaman hidupnya', en: '"What experience shaped that?"' },
  q19_opt1: { id: 'Cek fakta & bukti pendapatnya', en: '"What evidence backs that up?"' },
  q19_opt2: { id: 'Cari tujuan sama di baliknya', en: '"Do we share a core goal?"' },
  q19_opt3: { id: 'Susun balasan jelas & sopan', en: '"How to reply respectfully?"' },
  q19_opt4: { id: 'Cek celah pemikiranku sendiri', en: '"Did I miss a blind spot?"' },
  q19_opt5: { id: 'Pahami pengaruh budaya sekitarnya', en: '"How did culture shape that?"' },
  q19_opt6: { id: 'Samakan dulu arti kata dasarnya', en: 'Check differing word definitions' },
  q19_opt7: { id: 'Cari titik tengah yang melengkapi', en: 'Blend strengths of both sides' },

  // Q20
  q20_opt0: { id: 'Ajak jeda ngobrol tanpa tugas', en: 'Take a friendly work-free chat' },
  q20_opt1: { id: 'Pecah target jadi cepat beres', en: 'Slice tasks into quick wins' },
  q20_opt2: { id: 'Ingatkan visi besar & dampaknya', en: 'Remind everyone of the vision' },
  q20_opt3: { id: 'Apresiasi kemajuan yang ada', en: 'Celebrate progress achieved so far' },
  q20_opt4: { id: 'Ambil alih bagian yang tersulit', en: 'Shoulder the toughest task' },
  q20_opt5: { id: 'Ubah cara kerja biar lebih seru', en: 'Add a fresh playful twist' },
  q20_opt6: { id: 'Ingatkan manfaatnya bagi orang', en: 'Remember who it helps outside' },
  q20_opt7: { id: 'Putar musik, camilan, & tawa', en: 'Share music, snacks, & laughs' },

  // Q21
  q21_opt0: { id: 'Ngobrol petakan keluhan warga', en: 'Talk with locals about hurdles' },
  q21_opt1: { id: 'Rapikan & percantik ruang publik', en: 'Repair & brighten shared space' },
  q21_opt2: { id: 'Bikin kegiatan anak atau lansia', en: 'Host warm kid/senior activities' },
  q21_opt3: { id: 'Buat acara seni & kumpul warga', en: 'Organize local art gatherings' },
  q21_opt4: { id: 'Tata jadwal bersih & pilah sampah', en: 'Organize waste-sorting routines' },
  q21_opt5: { id: 'Ajak sebaya gotong-royong rawat', en: 'Rally youth clean-up crew' },
  q21_opt6: { id: 'Pajang karya kreatif warga sekitar', en: 'Showcase neighbors’ local crafts' },
  q21_opt7: { id: 'Olah sisa organik jadi bermanfaat', en: 'Turn scraps into useful compost' },

  // Q22
  q22_opt0: { id: 'Bagi zonasi & alur gerak ruang', en: 'Map smart room zones & flow' },
  q22_opt1: { id: 'Pilih tema warna & suasana seni', en: 'Pick bold colors & visual mood' },
  q22_opt2: { id: 'Pastikan nyaman untuk berkumpul', en: 'Make people feel cozy & social' },
  q22_opt3: { id: 'Pakai perabot fleksibel serbaguna', en: 'Use modular flexible furniture' },
  q22_opt4: { id: 'Atur cahaya alami & aliran angin', en: 'Optimize daylight & airflow' },
  q22_opt5: { id: 'Hitung anggaran isi ruang optimal', en: 'Plan smart quality-to-cost budget' },
  q22_opt6: { id: 'Sudut hening nyaman & kedap suara', en: 'Quiet sound-cozy focus nook' },
  q22_opt7: { id: 'Sudut hijau penuh tanaman segar', en: 'Lush indoor greenery corner' },

  // Q23
  q23_opt0: { id: 'Saat percikan ide awal muncul', en: 'That first big idea spark' },
  q23_opt1: { id: 'Saat uji coba & perbaiki celah', en: 'Testing & refining rough versions' },
  q23_opt2: { id: 'Saat memoles detail akhir presisi', en: 'Polishing crisp final details' },
  q23_opt3: { id: 'Saat karya dipakai & membantu', en: 'Seeing people find it useful' },
  q23_opt4: { id: 'Saat bagian terpisah kerja selaras', en: 'Syncing parts into one system' },
  q23_opt5: { id: 'Saat tuntas melewati bagian rumit', en: 'Finishing strong past hurdles' },
  q23_opt6: { id: 'Melihat senyum haru penikmatnya', en: 'Watching eyes light up first' },
  q23_opt7: { id: 'Catat proses biar bisa ditiru', en: 'Document build so others learn' },

  // Q24
  q24_opt0: { id: 'Buka bodi lihat kerusakan fisik', en: 'Open casing & inspect parts' },
  q24_opt1: { id: 'Tonton video tutorial servis dulu', en: 'Watch repair guide before opening' },
  q24_opt2: { id: 'Olah komponen jadi barang baru', en: 'Repurpose parts into new DIY' },
  q24_opt3: { id: 'Perbaiki bareng ahli sambil belajar', en: 'Learn alongside a handy expert' },
  q24_opt4: { id: 'Uji jalur listrik pakai alat tes', en: 'Test circuits with meter tools' },
  q24_opt5: { id: 'Cari solusi darurat biar tetap jalan', en: 'Improvise a safe quick fix' },
  q24_opt6: { id: 'Riset suku cadang & banding harga', en: 'Compare spare parts & pricing' },
  q24_opt7: { id: 'Daur ulang bagian yang masih bagus', en: 'Upcycle durable parts at home' },

  // Q25
  q25_opt0: { id: 'Sketsa tampilan & alur pakainya', en: 'Sketch look & smooth user flow' },
  q25_opt1: { id: 'Ngobrol pahami keluhan penggunanya', en: 'Listen to people facing it' },
  q25_opt2: { id: 'Bedah aturan main & sebab-akibat', en: 'Dissect rules & logic flow' },
  q25_opt3: { id: 'Bandingkan contoh solusi yang ada', en: 'Compare existing solutions first' },
  q25_opt4: { id: 'Buat percobaan mini langsung tes', en: 'Build a tiny working sample' },
  q25_opt5: { id: 'Kumpul tim bagi peran yang jelas', en: 'Align teammates & split roles' },
  q25_opt6: { id: 'Tulis cerita keseharian pengguna', en: 'Write an everyday user story' },
  q25_opt7: { id: 'Cek risiko & keamanan sejak awal', en: 'Spot privacy & safety risks early' },

  // Q26
  q26_opt0: { id: 'Cara tubuh pulih & jaga sehat', en: 'How bodies heal & stay strong' },
  q26_opt1: { id: 'Cara struktur & mesin berdiri kokoh', en: 'How structures & tools hold firm' },
  q26_opt2: { id: 'Cara algoritma & data atasi rumit', en: 'How code & data crack puzzles' },
  q26_opt3: { id: 'Keseimbangan alam & ekosistem bumi', en: 'How nature balances Earth alive' },
  q26_opt4: { id: 'Cara cerita & visual gerakkan hati', en: 'How stories move human hearts' },
  q26_opt5: { id: 'Cara perdagangan majukan daerah', en: 'How trade helps communities thrive' },
  q26_opt6: { id: 'Alasan psikologis di balik pilihan', en: 'What drives human behavior' },
  q26_opt7: { id: 'Cara hukum & musyawarah adil', en: 'How fair laws settle disputes' },

  // Q27
  q27_opt0: { id: 'Pulihkan sungai & ekosistem rusak', en: 'Restore polluted rivers & nature' },
  q27_opt1: { id: 'Ciptakan energi bersih & murah', en: 'Build clean affordable energy' },
  q27_opt2: { id: 'Bantu kesehatan mental anak muda', en: 'Heal youth loneliness & stress' },
  q27_opt3: { id: 'Media kreatif penggugah empati', en: 'Media sparking public empathy' },
  q27_opt4: { id: 'Teknologi cerdas deteksi bencana', en: 'Smart tech for disaster alerts' },
  q27_opt5: { id: 'Tata ruang kota ramah semua', en: 'Design inclusive safe cities' },
  q27_opt6: { id: 'Meratakan akses belajar ke pelosok', en: 'Equal learning access everywhere' },
  q27_opt7: { id: 'Jaga teknologi tetap aman & etis', en: 'Keep new tech safe & ethical' },

  // Q28
  q28_opt0: { id: 'Cara sel menyembuhkan penyakit', en: 'How cells heal body illness' },
  q28_opt1: { id: 'Cara struktur bergerak tahan beban', en: 'How moving structures bear loads' },
  q28_opt2: { id: 'Cara data & AI kenali kebiasaan', en: 'How data learns human habits' },
  q28_opt3: { id: 'Mengapa budaya komunitas bergeser', en: 'Why community customs evolve' },
  q28_opt4: { id: 'Cara arus berita bentuk keyakinan', en: 'How daily news shapes belief' },
  q28_opt5: { id: 'Cara perdagangan hidupkan kota', en: 'How trade revives local towns' },
  q28_opt6: { id: 'Hikmah sejarah peradaban bertahan', en: 'How past civilizations endured' },
  q28_opt7: { id: 'Psikologi kepercayaan gerakkan pasar', en: 'How trust moves money markets' },

  // Q29
  q29_opt0: { id: 'Menguji dugaan lewat eksperimen', en: 'Run careful discovery experiments' },
  q29_opt1: { id: 'Merangkai karya fisik yang nyata', en: 'Design & build tangible objects' },
  q29_opt2: { id: 'Dengar kisah & dampingi sesama', en: 'Listen & nurture people’s growth' },
  q29_opt3: { id: 'Berkarya lewat visual, tulis, nada', en: 'Express ideas via art & stories' },
  q29_opt4: { id: 'Temukan pola di balik data angka', en: 'Spot patterns inside data logs' },
  q29_opt5: { id: 'Atur rencana & jaga target tim', en: 'Organize plans & team goals' },
  q29_opt6: { id: 'Kerja mandiri sambil menjelajah', en: 'Work flexibly & explore freely' },
  q29_opt7: { id: 'Bela hak kelompok yang membutuhkan', en: 'Stand up for fair opportunities' },

  // Q30
  q30_opt0: { id: 'Cari rahasia alam semesta raya', en: 'Uncover nature’s hidden laws' },
  q30_opt1: { id: 'Cipta karya murni dari nol', en: 'Create original works from zero' },
  q30_opt2: { id: 'Taklukkan masalah dianggap mustahil', en: 'Crack "impossible" complex puzzles' },
  q30_opt3: { id: 'Mengabdi bantu orang & alam', en: 'Serve people & heal nature' },
  q30_opt4: { id: 'Tinggalkan karya dikenang lintas zaman', en: 'Leave timeless inspiring works' },
  q30_opt5: { id: 'Pahami keterhubungan sistem dunia', en: 'Map giant interlocking systems' },
  q30_opt6: { id: 'Bangkitkan percaya diri orang lain', en: 'Spark confidence in others' },
  q30_opt7: { id: 'Rintis jalan baru belum tersentuh', en: 'Blaze brand-new untraveled trails' }
};
