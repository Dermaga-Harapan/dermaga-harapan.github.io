import { AssessmentResult, CompetencyId, CompetencyScore } from '../types';

export interface NavigationBadge {
  id:
    | 'captain'
    | 'navigator'
    | 'explorer'
    | 'starfinder'
    | 'helmsman'
    | 'cartographer'
    | 'harbor_master'
    | 'deep_diver'
    | 'pioneer';
  icon: string;
  title_id: string;
  title_en: string;
  role_id: string;
  role_en: string;
  subtitle_id: string;
  subtitle_en: string;
  criteria_id: string;
  criteria_en: string;
  description_id: string;
  description_en: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
  pillColor: string;
  isPrimary?: boolean;
}

export const ALL_NAVIGATION_BADGES: NavigationBadge[] = [
  {
    id: 'navigator',
    icon: '🧭',
    title_id: 'Mualim Arah',
    title_en: 'Strategic Navigator',
    role_id: 'Pakar Strategi & Arah Nalar',
    role_en: 'Strategic & Cognitive Guide',
    subtitle_id: 'Nalar Logis & Presisi Analitis',
    subtitle_en: 'Analytical Precision & Logic',
    criteria_id: 'Dominan pada penalaran analitis, logika terstruktur, dan pemecahan masalah sistematis.',
    criteria_en: 'Demonstrates outstanding analytical reasoning, structured logic, and systematic problem solving.',
    description_id:
      'Dianugerahkan secara eksklusif bagi penjelajah dengan nalar kritis yang tajam dalam membedah data rumit, membaca pola tersembunyi, dan merancang kompas tindakan yang akurat.',
    description_en:
      'Exclusively awarded to voyagers with sharp critical thinking who dissect complex information, recognize hidden patterns, and chart precise courses of action.',
    bgGradient: 'from-emerald-100 via-emerald-50 to-teal-100',
    borderColor: 'border-emerald-400',
    textColor: 'text-emerald-950',
    pillColor: 'bg-emerald-400 text-emerald-950',
  },
  {
    id: 'starfinder',
    icon: '✨',
    title_id: 'Pencari Bintang',
    title_en: 'Celestial Starfinder',
    role_id: 'Pengemban Visi Kreatif & Orisinalitas',
    role_en: 'Visionary & Creative Innovator',
    subtitle_id: 'Imajinasi Cipta & Kepekaan Rasa',
    subtitle_en: 'Creative Intuition & Artistic Expression',
    criteria_id: 'Dominan pada orisinalitas ide, daya cipta seni, dan kepekaan ekspresi manusiawi.',
    criteria_en: 'Exhibits high creative originality, aesthetic intuition, and humanistic expression.',
    description_id:
      'Dianugerahkan bagi penjelajah yang berani berimajinasi di luar batasan baku, melahirkan gagasan inovatif, dan menenun estetika serta empati dalam tiap karya.',
    description_en:
      'Awarded to voyagers who dare to imagine beyond conventional boundaries, birthing innovative concepts and infusing empathy into every endeavor.',
    bgGradient: 'from-purple-100 via-purple-50 to-fuchsia-100',
    borderColor: 'border-purple-400',
    textColor: 'text-purple-950',
    pillColor: 'bg-purple-400 text-purple-950',
  },
  {
    id: 'explorer',
    icon: '🔭',
    title_id: 'Penjelajah Samudra',
    title_en: 'Ocean Explorer',
    role_id: 'Pemberani Cakrawala Multidisiplin',
    role_en: 'Interdisciplinary Horizon Pioneer',
    subtitle_id: 'Rasa Ingin Tahu Luas & Adaptif',
    subtitle_en: 'Inquisitive & Boundary-Crossing',
    criteria_id: 'Dominan pada rasa ingin tahu yang luas, adaptabilitas tinggi, dan keterbukaan lintas bidang.',
    criteria_en: 'Demonstrates wide-ranging curiosity, high adaptability, and cross-disciplinary enthusiasm.',
    description_id:
      'Dianugerahkan bagi pribadi petualang yang haus ilmu, antusias menghubungkan berbagai disiplin ilmu yang berbeda, dan tidak ragu mencoba teritori baru.',
    description_en:
      'Awarded to adventurous learners eager to connect seemingly disparate fields, constantly exploring uncharted waters with boundless curiosity.',
    bgGradient: 'from-sky-100 via-sky-50 to-blue-100',
    borderColor: 'border-sky-400',
    textColor: 'text-sky-950',
    pillColor: 'bg-sky-400 text-sky-950',
  },
  {
    id: 'helmsman',
    icon: '⚓',
    title_id: 'Juru Mudi Tangguh',
    title_en: 'Resilient Helmsman',
    role_id: 'Penerjang Ombak & Eksekusi Nyata',
    role_en: 'Steadfast Operator & Executor',
    subtitle_id: 'Kegigihan, Daya Lenting & Fokus',
    subtitle_en: 'Tenacity, Resilience & Concrete Action',
    criteria_id: 'Dominan pada ketahanan menghadapi rintangan, pragmatisme eksekusi, dan konsistensi juang.',
    criteria_en: 'Exhibits robust perseverance under pressure, pragmatic problem-solving, and persistent drive.',
    description_id:
      'Dianugerahkan bagi sosok berkepribadian kokoh yang memegang teguh kemudi di tengah gelombang tantangan, mampu mengubah hambatan menjadi batu loncatan nyata.',
    description_en:
      'Awarded to steadfast individuals who steer firmly through turbulent swells, converting difficult obstacles into actionable stepping stones.',
    bgGradient: 'from-orange-100 via-orange-50 to-amber-100',
    borderColor: 'border-orange-400',
    textColor: 'text-orange-950',
    pillColor: 'bg-orange-400 text-orange-950',
  },
  {
    id: 'cartographer',
    icon: '🗺️',
    title_id: 'Pemeta Cakrawala',
    title_en: 'Master Cartographer',
    role_id: 'Arsitek Sistem & Perancang Rute',
    role_en: 'Systems Architect & Strategic Planner',
    subtitle_id: 'Struktur, Rencana & Visi Masa Depan',
    subtitle_en: 'Systemic Thinking & Strategic Foresight',
    criteria_id: 'Dominan pada pemikiran sistemik, perencanaan jangka panjang, dan pengorganisasian kompleks.',
    criteria_en: 'Dominant in systems architecture, long-range planning, and structured organization.',
    description_id:
      'Dianugerahkan bagi perancang masa depan yang piawai memetakan ekosistem kompleks, melihat gambaran makro, dan menyusun peta jalan strategis yang kokoh.',
    description_en:
      'Awarded to forward-thinking architects skilled at mapping complex ecosystems, visualizing the macro horizon, and blueprinting methodical roadmaps.',
    bgGradient: 'from-cyan-100 via-cyan-50 to-teal-100',
    borderColor: 'border-cyan-400',
    textColor: 'text-cyan-950',
    pillColor: 'bg-cyan-400 text-cyan-950',
  },
  {
    id: 'harbor_master',
    icon: '🏮',
    title_id: 'Syahbandar Pengayom',
    title_en: 'Harbor Master',
    role_id: 'Pemimpin Kolaborasi & Dampak Sosial',
    role_en: 'Community Leader & Collaborative Guardian',
    subtitle_id: 'Empati Sosial, Komunikasi & Pengayoman',
    subtitle_en: 'Social Empathy, Mentorship & Impact',
    criteria_id: 'Dominan pada kecerdasan sosial, empati mendalam, komunikasi persuasif, dan pemberdayaan sesama.',
    criteria_en: 'Demonstrates high social intelligence, communicative warmth, and dedication to community uplift.',
    description_id:
      'Dianugerahkan bagi pribadi yang berjiwa pengayom dan mampu menyatukan berbagai insan menjadi satu irama kerja sama yang harmonis dan bermakna.',
    description_en:
      'Awarded to community builders whose empathy and communicative warmth unite diverse teams into a thriving, purposeful crew.',
    bgGradient: 'from-rose-100 via-rose-50 to-pink-100',
    borderColor: 'border-rose-400',
    textColor: 'text-rose-950',
    pillColor: 'bg-rose-400 text-rose-950',
  },
  {
    id: 'deep_diver',
    icon: '🌊',
    title_id: 'Penyelam Palung Nalar',
    title_en: 'Deep Sea Inquirer',
    role_id: 'Pakar Riset & Eksplorasi Keilmuan',
    role_en: 'Deep Researcher & Specialized Scholar',
    subtitle_id: 'Konsentrasi Mendalam & Refleksi Kritis',
    subtitle_en: 'Deep Focus, Research & Reflective Mastery',
    criteria_id: 'Dominan pada kedalaman investigasi keilmuan, refleksi mendalam, dan fokus spesialisasi.',
    criteria_en: 'Shows profound investigative depth, scholarly focus, and contemplative mastery.',
    description_id:
      'Dianugerahkan bagi penjelajah yang tidak puas dengan permukaan, melainkan menyelam ke dasar kebenaran ilmu demi menemukan pemahaman yang sejati.',
    description_en:
      'Awarded to deep thinkers who look far beneath superficial currents, plunging into the depths of knowledge to uncover foundational truths.',
    bgGradient: 'from-indigo-100 via-indigo-50 to-blue-100',
    borderColor: 'border-indigo-400',
    textColor: 'text-indigo-950',
    pillColor: 'bg-indigo-400 text-indigo-950',
  },
  {
    id: 'pioneer',
    icon: '⚡',
    title_id: 'Perintis Jalur Baru',
    title_en: 'Trailblazing Pioneer',
    role_id: 'Inisiator Berani & Katalis Perubahan',
    role_en: 'Bold Initiator & Catalytic Trailblazer',
    subtitle_id: 'Inisiatif Tinggi, Keberanian & Aksi',
    subtitle_en: 'High Initiative, Enterprise & Novelty',
    criteria_id: 'Dominan pada inisiatif mandiri, jiwa kewirausahaan, dan dorongan berani membuka rute baru.',
    criteria_en: 'Shows autonomous initiative, enterprising bravery, and a proactive drive to carve novel paths.',
    description_id:
      'Dianugerahkan bagi pribadi perintis yang tidak menunggu orang lain membuka jalan, tetapi berani melangkah pertama kali dengan penuh inisiatif dan keyakinan.',
    description_en:
      'Awarded to daring initiators who do not wait for paths to be cleared, stepping forward boldly to blaze trail-ready routes for others.',
    bgGradient: 'from-yellow-100 via-amber-50 to-orange-100',
    borderColor: 'border-amber-400',
    textColor: 'text-amber-950',
    pillColor: 'bg-amber-400 text-amber-950',
  },
  {
    id: 'captain',
    icon: '🎖️',
    title_id: 'Nakhoda Harmoni',
    title_en: 'Holistic Captain',
    role_id: 'Nakhoda Integratif & Keseimbangan Holistik',
    role_en: 'Holistic Navigator & Balanced Commander',
    subtitle_id: 'Keseimbangan Menyeluruh Antar Dimensi',
    subtitle_en: 'Balanced Excellence Across Multiple Spheres',
    criteria_id: 'Menunjukkan profil seimbang dengan kompetensi merata di ranah nalar, cipta, sosial, dan aksi.',
    criteria_en: 'Demonstrates balanced multidisciplinary strength across analytical, creative, social, and executive dimensions.',
    description_id:
      'Dianugerahkan bagi penjelajah dengan profil holistik seimbang yang mampu memadukan strategi nalar, empati manusiawi, serta ketangguhan eksekusi secara selaras.',
    description_en:
      'Awarded to well-rounded explorers who seamlessly harmonize analytical rigor, empathetic leadership, and steadfast execution.',
    bgGradient: 'from-amber-100 via-yellow-50 to-yellow-100',
    borderColor: 'border-yellow-500',
    textColor: 'text-amber-950',
    pillColor: 'bg-yellow-400 text-amber-950',
  },
];

/**
 * Calculates and awards STRICTLY 1 digital navigation milestone badge based on the user's assessment result.
 * No student gets a forced default badge; the badge is strictly driven by competency scores, DNA pillars, and exploration patterns.
 */
export function getEarnedNavigationBadges(result: AssessmentResult): NavigationBadge[] {
  const scores: Partial<Record<CompetencyId, CompetencyScore>> = result.scores || {};
  const topDnaIds = (result.dna || []).map((d) => String(d.id || '').toLowerCase());

  const getScore = (key: CompetencyId): number => scores[key]?.normalizedScore || 50;

  // Compute profile affinity scores for each milestone archetype
  const weights: Record<NavigationBadge['id'], number> = {
    navigator: 0,
    starfinder: 0,
    explorer: 0,
    helmsman: 0,
    cartographer: 0,
    harbor_master: 0,
    deep_diver: 0,
    pioneer: 0,
    captain: 0,
  };

  // 1. Navigator: Analytical, Quantitative, Scientific, Problem Solving
  weights.navigator =
    getScore('analytical') * 1.5 +
    getScore('quantitative') * 1.3 +
    getScore('scientific') * 1.1 +
    getScore('problem_solving') * 0.9 +
    (topDnaIds.includes('analytical') ? 35 : 0) +
    (topDnaIds.includes('quantitative') ? 25 : 0);

  // 2. Starfinder: Creative, Spatial, Communication
  weights.starfinder =
    getScore('creative') * 1.6 +
    getScore('spatial') * 1.2 +
    getScore('communication') * 1.0 +
    (topDnaIds.includes('creative') ? 35 : 0) +
    (topDnaIds.includes('spatial') ? 25 : 0);

  // 3. Explorer: Curiosity, Adaptability, Interdisciplinary Breadth
  weights.explorer =
    getScore('curiosity') * 1.6 +
    getScore('adaptability') * 1.2 +
    (result.interdisciplinaryDiscoveries && result.interdisciplinaryDiscoveries.length > 0 ? 25 : 0) +
    (topDnaIds.includes('curiosity') ? 35 : 0) +
    (topDnaIds.includes('adaptability') ? 25 : 0);

  // 4. Helmsman: Persistence, Problem-solving under pressure, Grit
  weights.helmsman =
    getScore('persistence') * 1.6 +
    getScore('problem_solving') * 1.2 +
    (topDnaIds.includes('persistence') ? 35 : 0) +
    (topDnaIds.includes('problem_solving') ? 25 : 0);

  // 5. Cartographer: Systems thinking, Structured, Analytical planning
  weights.cartographer =
    getScore('systems') * 1.6 +
    getScore('structured') * 1.3 +
    getScore('analytical') * 1.0 +
    (topDnaIds.includes('systems') ? 35 : 0) +
    (topDnaIds.includes('structured') ? 25 : 0);

  // 6. Harbor Master: Social empathy, Collaboration, Leadership, Communication
  weights.harbor_master =
    getScore('social') * 1.5 +
    getScore('collaboration') * 1.4 +
    getScore('leadership') * 1.1 +
    getScore('communication') * 1.0 +
    (topDnaIds.includes('social') ? 35 : 0) +
    (topDnaIds.includes('collaboration') ? 25 : 0);

  // 7. Deep Diver: Reflective, Scientific, Analytical depth
  weights.deep_diver =
    getScore('reflective') * 1.6 +
    getScore('scientific') * 1.2 +
    getScore('analytical') * 1.0 +
    (topDnaIds.includes('reflective') ? 35 : 0) +
    (topDnaIds.includes('scientific') ? 25 : 0);

  // 8. Pioneer: Initiative, Leadership, Adaptability
  weights.pioneer =
    getScore('initiative') * 1.7 +
    getScore('leadership') * 1.2 +
    getScore('adaptability') * 1.0 +
    (topDnaIds.includes('initiative') ? 35 : 0) +
    (topDnaIds.includes('leadership') ? 25 : 0);

  // 9. Captain: Holistic balance across domains (calculated by standard deviation of major scores)
  const allCoreScores = [
    getScore('analytical'),
    getScore('creative'),
    getScore('social'),
    getScore('persistence'),
    getScore('curiosity'),
  ];
  const meanScore = allCoreScores.reduce((a, b) => a + b, 0) / allCoreScores.length;
  const variance = allCoreScores.reduce((acc, s) => acc + Math.pow(s - meanScore, 2), 0) / allCoreScores.length;
  const standardDev = Math.sqrt(variance);

  // High captain weight only when student has high overall scores AND low variance (truly balanced holistic profile)
  weights.captain = meanScore * 1.2 - standardDev * 1.5 + (meanScore >= 75 ? 20 : -30);

  // Find the single highest scoring badge
  let topBadgeId: NavigationBadge['id'] = 'navigator';
  let highestWeight = -Infinity;

  const badgeIds = Object.keys(weights) as Array<NavigationBadge['id']>;
  for (const bId of badgeIds) {
    if (weights[bId] > highestWeight) {
      highestWeight = weights[bId];
      topBadgeId = bId;
    }
  }

  const selected = ALL_NAVIGATION_BADGES.find((b) => b.id === topBadgeId) || ALL_NAVIGATION_BADGES[0];

  // Return strictly 1 badge
  return [
    {
      ...selected,
      isPrimary: true,
    },
  ];
}
