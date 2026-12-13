export type SupportedLanguage = 'id' | 'en';

export interface TranslationStrings {
  // Navigation & Header
  appName: string;
  taglineHeader: string;
  aboutUsNav: string;
  aiLabsNav: string;
  retakeTestNav: string;
  languageSelect: string;

  // Onboarding
  compassBadge: string;
  heroTitle1: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  badgeNoIpaIps: string;
  badgeRealEvidence: string;
  badgeErrorFree: string;
  sampleProfilesTitle: string;
  formTitle: string;
  formSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  schoolNameLabel: string;
  schoolNamePlaceholder: string;
  schoolNameRequiredAlert: string;
  educationLevelLabel: string;
  levelSMP: string;
  levelSMA: string;
  levelSMK: string;
  levelOther: string;
  gradeLabel: string;
  languagePrefLabel: string;
  additionalNotesLabel: string;
  additionalNotesPlaceholder: string;
  consentTitle: string;
  consentText: string;
  startBtn: string;

  // Assessment
  questionProgress: string;
  chapterBadge: string;
  typeLabel: string;
  soundToggleOn: string;
  soundToggleOff: string;
  saveAndPause: string;
  selectPromptReminder: string;
  backBtn: string;
  nextBtn: string;
  finishBtn: string;
  selectedBadge: string;
  selectThisOption: string;
  optionExplanationTitle: string;
  emailCaptureTitle: string;
  emailCaptureDesc: string;
  emailPlaceholder: string;
  viewResultBtn: string;
  skipEmailBtn: string;

  // Probing & Reflection
  probingTitle: string;
  probingInstruction: string;
  probingOptFrequent: string;
  probingOptFrequentDesc: string;
  probingOptOccasional: string;
  probingOptOccasionalDesc: string;
  probingOptRare: string;
  probingOptRareDesc: string;
  probingOptUninterested: string;
  probingOptUninterestedDesc: string;
  probingOptCurious: string;
  probingOptCuriousDesc: string;

  // Adaptive Assessment
  adaptiveCoreBadge: string;
  adaptiveBranchBadge: string;
  adaptiveEarlyFinishNotice: string;
  adaptiveFinishEarlyBtn: string;
  adaptiveContinueExploringBtn: string;

  // Results
  resultsBadge: string;
  resultsTitle: string;
  resultsSubtitle: string;
  flowTitle: string;
  flowDesc: string;
  step1: string;
  step2: string;
  step3: string;
  step4: string;
  step5: string;
  dnaTitle: string;
  dnaSubtitle: string;
  pillarBadge: string;
  learningStyleTitle: string;
  supportingInfoBadge: string;
  learningStyleSubtitle: string;
  primaryModeLabel: string;
  effectiveStudyTips: string;
  workActivityAlignmentLabel: string;
  reflectiveNoteTitle: string;
  careersTitle: string;
  careersSubtitle: string;
  explorationRelevance: string;
  whyRelevant: string;
  workStyleEnv: string;
  coreCompetenciesNeeded: string;
  multiPathwayTitle: string;
  multiPathwaySubtitle: string;
  uniqueStrengths: string;
  uniqueFocusLabel: string;
  typicalWorkActivities: string;
  additionalCompetenciesToDevelop: string;
  multiPathwayPrinciple: string;
  alternativePathwaysLabel: string;
  specificMajorsTitle: string;
  specificMajorsSubtitle: string;
  saintekTitle: string;
  saintekTag: string;
  saintekDesc: string;
  soshumTitle: string;
  soshumTag: string;
  soshumDesc: string;
  interdisciplinaryTitle: string;
  interdisciplinaryTag: string;
  interdisciplinaryDesc: string;
  whatWeNoticeTitle: string;
  uniqueThinkingPatternTitle: string;
  uniqueThinkingFooter: string;
  spiderWebTitle: string;
  spiderWebSubtitle: string;
  growthEdgeTitle: string;
  topicsToExploreTitle: string;
  topicsToExploreSubtitle: string;
  swotTitle: string;
  swotSubtitle: string;
  strengthsTitle: string;
  weaknessesTitle: string;
  opportunitiesTitle: string;
  threatsTitle: string;
  evidenceBasis: string;
  developmentAction: string;
  mitigationStrategy: string;
  printPdfBtn: string;
  retakeAdventureBtn: string;
  ethicalDisclaimerTitle: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationStrings> = {
  id: {
    appName: 'Dermaga Harapan',
    taglineHeader: 'Platform Eksplorasi Potensi Pelajar',
    aboutUsNav: 'Tentang Kami',
    aiLabsNav: '✨ AI Labs',
    retakeTestNav: 'Ulangi Tes',
    languageSelect: 'Bahasa',

    compassBadge: '⚓ KOMPAS PEMAHAMAN DIRI',
    heroTitle1: 'Sebelum Pilih Arah,',
    heroTitleHighlight: 'Kenali Kompasmu.',
    heroSubtitle: 'Bukan tes kaku atau vonis jurusan. Ruang eksplorasi 7 bab interaktif untuk melihat potensi, pola pikir, dan cara belajarmu secara transparan.',
    badgeNoIpaIps: '✓ Bebas Dikotomi Jurusan',
    badgeRealEvidence: '✓ Berbasis Bukti Pilihan',
    badgeErrorFree: '✓ Tanpa Jawaban Salah',
    sampleProfilesTitle: 'Contoh Peta Potensi Siswa',
    formTitle: 'Ayo Mulai Eksplorasi!',
    formSubtitle: 'Isi identitas singkatmu sebelum memulai asesmen.',
    nameLabel: 'Siapa Namamu?',
    namePlaceholder: 'Nama atau panggilanmu...',
    schoolNameLabel: 'Asal Sekolah',
    schoolNamePlaceholder: 'Contoh: SMAN 1 Jakarta / SMPN 2 Bandung',
    schoolNameRequiredAlert: 'Mohon isi nama asal sekolahmu terlebih dahulu.',
    educationLevelLabel: 'Jenjang Pendidikan',
    levelSMP: 'SMP / Sederajat',
    levelSMA: 'SMA',
    levelSMK: 'SMK Kejuruan',
    levelOther: 'Lainnya / Gap Year / Mahasiswa',
    gradeLabel: 'Tingkat Kelas',
    languagePrefLabel: 'Bahasa Asesmen',
    additionalNotesLabel: 'Catatan atau Aspirasimu (Opsional)',
    additionalNotesPlaceholder: 'Hal yang membuatmu penasaran atau sedang dibingungkan...',
    consentTitle: 'Persetujuan Etika Penggunaan Data',
    consentText: 'Dengan melanjutkan, kamu memahami bahwa jawabanmu digunakan untuk menghasilkan refleksi awal mengenai minat, kecenderungan, dan area eksplorasi. Hasil ini bukan diagnosis psikologis atau keputusan final mengenai masa depanmu.',
    startBtn: 'Mulai Eksplorasi Sekarang →',

    questionProgress: 'Pertanyaan',
    chapterBadge: 'BAB',
    typeLabel: 'Tipe',
    soundToggleOn: 'Ambien On',
    soundToggleOff: 'Suara Off',
    saveAndPause: 'Simpan & Jeda',
    selectPromptReminder: 'Pilih pendekatan yang paling alami bagi dirimu saat menghadapi situasi ini. Tidak ada jawaban salah.',
    backBtn: '← Kembali',
    nextBtn: 'Lanjutkan →',
    finishBtn: 'Selesaikan & Terbitkan Peta Potensi ✨',
    selectedBadge: '✓ Terpilih',
    selectThisOption: 'Pilih opsi ini',
    optionExplanationTitle: 'Penjelasan Pendekatan:',
    emailCaptureTitle: 'Simpan Salinan Hasil Eksplorasi',
    emailCaptureDesc: 'Masukkan email untuk menerima salinan digital Peta Potensi Anda. Hasil juga langsung tampil di layar.',
    emailPlaceholder: 'alamat.email@contoh.com',
    viewResultBtn: 'Lihat Peta Potensi Saya →',
    skipEmailBtn: 'Lewati, langsung lihat hasil di layar',

    probingTitle: 'Seberapa dekat pengalamanmu dengan kegiatan ini?',
    probingInstruction: 'Pilih jawaban yang paling sesuai dengan pengalamanmu. Kamu tidak harus sudah ahli atau pernah melakukannya untuk menjawab.',
    probingOptFrequent: 'Sering saya lakukan',
    probingOptFrequentDesc: 'Saya cukup sering melakukan kegiatan ini.',
    probingOptOccasional: 'Pernah saya coba, tetapi tidak rutin',
    probingOptOccasionalDesc: 'Saya sudah pernah melakukannya, tetapi tidak sering.',
    probingOptRare: 'Jarang saya lakukan',
    probingOptRareDesc: 'Saya hanya melakukannya sesekali.',
    probingOptUninterested: 'Belum pernah dan belum ingin mencoba',
    probingOptUninterestedDesc: 'Saya belum pernah melakukannya dan saat ini belum tertarik untuk mencoba.',
    probingOptCurious: 'Belum pernah, tetapi tertarik mencoba',
    probingOptCuriousDesc: 'Saya belum pernah melakukannya, tetapi ingin mengetahui atau mencobanya.',

    adaptiveCoreBadge: 'Tahap Inti (1–10)',
    adaptiveBranchBadge: 'Eksplorasi Adaptif Terarah',
    adaptiveEarlyFinishNotice: 'Kecukupan informasi telah tercapai. Bukti eksplorasi sudah memadai untuk menyusun Peta Potensi yang akurat.',
    adaptiveFinishEarlyBtn: 'Lihat Hasil Sekarang (Informasi Cukup)',
    adaptiveContinueExploringBtn: 'Lanjut Eksplorasi (Maks 30 Pertanyaan)',

    resultsBadge: '🧭 PETA EKSPLORASI POTENSI & KARIER',
    resultsTitle: 'Cakrawala Masa Depanmu,',
    resultsSubtitle: 'Ini adalah potret kecenderungan berpikir, gaya belajar, dan minat alamimu. Dirancang sebagai panduan eksplorasi yang memberdayakan, bukan vonis kaku.',
    flowTitle: 'Alur Analisis Berbasis Pekerjaan',
    flowDesc: 'Bagaimana kami menghubungkan caramu menjawab dengan berbagai pilihan masa depan:',
    step1: 'Respon & Pilihanmu',
    step2: 'DNA & Gaya Belajar',
    step3: 'Bidang Pekerjaan Relevan',
    step4: 'Kompetensi Inti',
    step5: 'Multijalur Jurusan',
    dnaTitle: 'Your Educational DNA',
    dnaSubtitle: 'Empat kekuatan alami yang paling konsisten tercermin dalam caramu mengambil keputusan:',
    pillarBadge: 'Pilar',
    learningStyleTitle: 'Gaya & Preferensi Belajar',
    supportingInfoBadge: 'Informasi Pendukung',
    learningStyleSubtitle: 'Preferensi cara menyerap materi baru yang paling nyaman bagi dirimu:',
    primaryModeLabel: 'Mode Pembelajaran Utama',
    effectiveStudyTips: 'Strategi Belajar Efektif di Perkuliahan:',
    workActivityAlignmentLabel: 'Kesesuaian dengan Aktivitas Kerja:',
    reflectiveNoteTitle: 'Catatan Reflektif & Edukatif:',
    careersTitle: 'Bidang Pekerjaan yang Relevan untuk Dieksplorasi',
    careersSubtitle: 'Berdasarkan kecenderungan cara berpikir, preferensi lingkungan kerja, dan minatmu. Satu pekerjaan dapat diakses dari beberapa jurusan yang berbeda!',
    explorationRelevance: 'Relevansi Eksplorasi',
    whyRelevant: 'Mengapa bidang ini relevan untuk kamu eksplorasi:',
    workStyleEnv: 'Karakteristik Lingkungan & Gaya Kerja:',
    coreCompetenciesNeeded: 'Kompetensi Kunci yang Dibutuhkan:',
    multiPathwayTitle: 'Multijalur: Satu Pekerjaan dari Berbagai Pilihan Jurusan',
    multiPathwaySubtitle: 'Kamu tidak harus mengambil satu jurusan saja. Setiap latar belakang jurusan membekali kekuatan unik yang berbeda:',
    uniqueStrengths: 'Sudut Pandang & Kekuatan Khas:',
    uniqueFocusLabel: 'Fokus Unik Jurusan:',
    typicalWorkActivities: 'Jenis Aktivitas Kerja yang Dekat:',
    additionalCompetenciesToDevelop: 'Kompetensi Tambahan yang Disarankan:',
    multiPathwayPrinciple: 'Prinsip Multijalur: Tidak ada jurusan yang mutlak lebih baik. Pilihlah jalur yang paling membuatmu bersemangat menjalani proses belajarnya!',
    alternativePathwaysLabel: 'Jalur Alternatif:',
    specificMajorsTitle: 'Rekomendasi Jurusan Spesifik di Indonesia',
    specificMajorsSubtitle: 'Berikut adalah rekomendasi jurusan tunggal berdasar kekuatan kompetensimu, dikelompokkan ke dalam tiga rumpun keilmuan:',
    saintekTitle: 'Saintek',
    saintekTag: 'Sains & Rekayasa',
    saintekDesc: 'Cocok bagi kamu yang menyukai investigasi empiris, matematika, dan rekayasa fisik.',
    soshumTitle: 'Soshum',
    soshumTag: 'Sosial & Humaniora',
    soshumDesc: 'Cocok bagi kamu yang tertarik pada dinamika masyarakat, psikologi manusia, komunikasi, dan hukum.',
    interdisciplinaryTitle: 'Interdisipliner',
    interdisciplinaryTag: 'Lintas Disiplin',
    interdisciplinaryDesc: 'Cocok bagi kamu yang menyukai jembatan antara teknologi, kreativitas desain, manajemen, dan kebijakan.',
    whatWeNoticeTitle: 'What We Notice',
    uniqueThinkingPatternTitle: 'Pola Unik Berpikirmu',
    uniqueThinkingFooter: 'Kombinasi pola berpikir seperti ini menjadi modalitas berharga saat kamu berkolaborasi dalam tim interdisipliner.',
    spiderWebTitle: 'Spider Web Potensi',
    spiderWebSubtitle: 'Peta spektrum kompetensi dan intensitas sinyal nalar dari seluruh jawabanmu',
    growthEdgeTitle: 'Your Growth Edge',
    topicsToExploreTitle: 'Topik Eksplorasi Lanjutan',
    topicsToExploreSubtitle: 'Beberapa area tematik yang dapat kamu intip melalui artikel, podcast, atau video dokumenter:',
    swotTitle: 'Analisis SWOT Individual',
    swotSubtitle: 'Pemetaan Kekuatan, Area Pengembangan, Peluang Eksplorasi, dan Faktor Eksternal yang Perlu Diperhatikan:',
    strengthsTitle: 'Kekuatan Teridentifikasi (Strengths)',
    weaknessesTitle: 'Area Pengembangan (Areas to Grow)',
    opportunitiesTitle: 'Peluang Eksplorasi (Opportunities)',
    threatsTitle: 'Faktor Eksternal & Mitigasi (External Factors)',
    evidenceBasis: 'Dasar Analisis / Bukti Jawaban:',
    developmentAction: 'Saran Pengembangan / Langkah Eksplorasi:',
    mitigationStrategy: 'Strategi Mitigasi / Sikap Bijak:',
    printPdfBtn: 'Cetak / Simpan PDF Peta',
    retakeAdventureBtn: 'Mulai Petualangan Baru',
    ethicalDisclaimerTitle: 'Disclaimer Etika & Integritas:',
  },
  en: {
    appName: 'Dermaga Harapan',
    taglineHeader: 'Student Potential Exploration Platform',
    aboutUsNav: 'About Us',
    aiLabsNav: '✨ AI Labs',
    retakeTestNav: 'Retake Test',
    languageSelect: 'Language',

    compassBadge: '⚓ COMPASS OF SELF-UNDERSTANDING',
    heroTitle1: 'Before Choosing Your Direction,',
    heroTitleHighlight: 'Know Your Compass.',
    heroSubtitle: 'Not a rigid exam or a major verdict. An interactive 7-chapter simulator to uncover your thought patterns, learning styles, and natural potential transparently.',
    badgeNoIpaIps: '✓ Free from Major Dichotomy',
    badgeRealEvidence: '✓ Based on Choice Evidence',
    badgeErrorFree: '✓ No Wrong Answers',
    sampleProfilesTitle: 'Sample Student Potential Maps',
    formTitle: 'Start Exploring Now!',
    formSubtitle: 'Enter your brief information before beginning the assessment.',
    nameLabel: 'What is your name?',
    namePlaceholder: 'Your name or nickname...',
    schoolNameLabel: 'School Name',
    schoolNamePlaceholder: 'E.g., Jakarta High School / SMPN 2 Bandung',
    schoolNameRequiredAlert: 'Please provide your school name to proceed.',
    educationLevelLabel: 'Education Level',
    levelSMP: 'Junior High (SMP) / Equivalent',
    levelSMA: 'Senior High (SMA)',
    levelSMK: 'Vocational High (SMK)',
    levelOther: 'Other / Gap Year / College Student',
    gradeLabel: 'Grade / Class Level',
    languagePrefLabel: 'Assessment Language',
    additionalNotesLabel: 'Additional Notes or Questions (Optional)',
    additionalNotesPlaceholder: 'Curiosities, aspirations, or dilemmas you are exploring...',
    consentTitle: 'Data Protection & Ethics Consent',
    consentText: 'By continuing, you understand that your responses are used solely to provide an initial reflection on your interests, tendencies, and exploration avenues. This is not a psychological diagnosis or a definitive career decree.',
    startBtn: 'Start Exploration Now →',

    questionProgress: 'Question',
    chapterBadge: 'CHAPTER',
    typeLabel: 'Type',
    soundToggleOn: 'Ambient Sound On',
    soundToggleOff: 'Sound Muted',
    saveAndPause: 'Save & Pause',
    selectPromptReminder: 'Select the approach that feels most natural to you in this scenario. There are no right or wrong answers.',
    backBtn: '← Back',
    nextBtn: 'Continue →',
    finishBtn: 'Complete & Publish Exploration Map ✨',
    selectedBadge: '✓ Selected',
    selectThisOption: 'Select this option',
    optionExplanationTitle: 'Approach Explanation:',
    emailCaptureTitle: 'Save a Copy of Your Map',
    emailCaptureDesc: 'Enter your email to receive a digital copy of your Potential Map. Results will also appear on your screen immediately.',
    emailPlaceholder: 'your.email@example.com',
    viewResultBtn: 'View My Potential Map →',
    skipEmailBtn: 'Skip, view results directly on screen',

    probingTitle: 'How close is your experience with this activity?',
    probingInstruction: 'Choose the option that best matches your experience. You do not need to be an expert or have done it before to answer.',
    probingOptFrequent: 'I do this often',
    probingOptFrequentDesc: 'I engage in this activity quite regularly.',
    probingOptOccasional: "I've tried it, but not regularly",
    probingOptOccasionalDesc: 'I have done it before, but not frequently.',
    probingOptRare: 'I rarely do this',
    probingOptRareDesc: 'I only do this occasionally.',
    probingOptUninterested: 'Never tried and not currently interested',
    probingOptUninterestedDesc: 'I haven not done it and am not interested in trying right now.',
    probingOptCurious: 'Never tried, but eager to try',
    probingOptCuriousDesc: 'I haven not done it yet, but want to learn or try it out.',

    adaptiveCoreBadge: 'Core Stage (1–10)',
    adaptiveBranchBadge: 'Targeted Adaptive Exploration',
    adaptiveEarlyFinishNotice: 'Sufficient information has been gathered. Your exploration evidence is robust enough to generate an accurate Potential Map.',
    adaptiveFinishEarlyBtn: 'View Results Now (Sufficient Info)',
    adaptiveContinueExploringBtn: 'Continue Exploring (Up to 30 Questions)',

    resultsBadge: '🧭 POTENTIAL & CAREER EXPLORATION MAP',
    resultsTitle: 'Your Future Horizon,',
    resultsSubtitle: 'This is a portrait of your natural thought patterns, learning styles, and exploratory interests. Designed as an empowering compass, not a fixed verdict.',
    flowTitle: 'Job-Based Analysis Flow',
    flowDesc: 'How your responses connect to diverse future possibilities:',
    step1: 'Your Responses',
    step2: 'DNA & Learning Style',
    step3: 'Relevant Job Fields',
    step4: 'Core Competencies',
    step5: 'Multi-Major Pathways',
    dnaTitle: 'Your Educational DNA',
    dnaSubtitle: 'Four natural strengths consistently reflected in how you make decisions:',
    pillarBadge: 'Pillar',
    learningStyleTitle: 'Learning Style & Preferences',
    supportingInfoBadge: 'Supporting Information',
    learningStyleSubtitle: 'Your preferred mode for absorbing new concepts comfortably:',
    primaryModeLabel: 'Primary Learning Mode',
    effectiveStudyTips: 'Effective College Study Strategies:',
    workActivityAlignmentLabel: 'Alignment with Work Activities:',
    reflectiveNoteTitle: 'Reflective & Educational Note:',
    careersTitle: 'Relevant Job Fields to Explore',
    careersSubtitle: 'Based on your thinking tendencies, work environment preferences, and interests. One profession can be reached through multiple distinct majors!',
    explorationRelevance: 'Exploration Relevance',
    whyRelevant: 'Why this field is relevant for you to explore:',
    workStyleEnv: 'Work Style & Environment Characteristics:',
    coreCompetenciesNeeded: 'Core Competencies Needed:',
    multiPathwayTitle: 'Multi-Pathway: One Career from Multiple Majors',
    multiPathwaySubtitle: 'You do not have to pursue only one specific major. Each academic background provides distinct and complementary superpowers:',
    uniqueStrengths: 'Distinctive Strengths & Perspective:',
    uniqueFocusLabel: 'Unique Major Focus:',
    typicalWorkActivities: 'Closest Typical Work Activities:',
    additionalCompetenciesToDevelop: 'Recommended Supplementary Competencies:',
    multiPathwayPrinciple: 'Multi-Pathway Principle: No single major is universally superior. Choose the path whose learning process excites you the most!',
    alternativePathwaysLabel: 'Alternative Pathways:',
    specificMajorsTitle: 'Specific Major Recommendations in Indonesia',
    specificMajorsSubtitle: 'Here are distinct major recommendations based on your competency profile, organized into three academic clusters:',
    saintekTitle: 'STEM (Saintek)',
    saintekTag: 'Science & Engineering',
    saintekDesc: 'Suited for those who enjoy empirical investigation, mathematics, and physical engineering.',
    soshumTitle: 'Humanities & Social Sciences (Soshum)',
    soshumTag: 'Social & Humanities',
    soshumDesc: 'Suited for those interested in societal dynamics, human psychology, communication, and law.',
    interdisciplinaryTitle: 'Interdisciplinary',
    interdisciplinaryTag: 'Cross-Disciplinary',
    interdisciplinaryDesc: 'Suited for those who bridge technology, design creativity, management, and public policy.',
    whatWeNoticeTitle: 'What We Notice',
    uniqueThinkingPatternTitle: 'Your Unique Thinking Blend',
    uniqueThinkingFooter: 'This thinking combination serves as an invaluable asset when collaborating in multidisciplinary teams.',
    spiderWebTitle: 'Spider Web Potential Radar',
    spiderWebSubtitle: 'A spectrum mapping your competencies and reasoning signal intensity across all answers',
    growthEdgeTitle: 'Your Growth Edge',
    topicsToExploreTitle: 'Topics for Further Exploration',
    topicsToExploreSubtitle: 'Thematic domains you can look into through articles, podcasts, or documentary videos:',
    swotTitle: 'Individual SWOT Analysis',
    swotSubtitle: 'Mapping your Strengths, Areas to Grow, Exploration Opportunities, and External Factors to Navigate:',
    strengthsTitle: 'Identified Strengths',
    weaknessesTitle: 'Areas to Grow (Development Areas)',
    opportunitiesTitle: 'Exploration Opportunities',
    threatsTitle: 'External Factors & Mitigation',
    evidenceBasis: 'Analytical Basis / Choice Evidence:',
    developmentAction: 'Development Advice / Exploration Steps:',
    mitigationStrategy: 'Mitigation Strategy / Wise Mindset:',
    printPdfBtn: 'Print / Save Map as PDF',
    retakeAdventureBtn: 'Start a New Journey',
    ethicalDisclaimerTitle: 'Ethics & Integrity Disclaimer:',
  }
};
