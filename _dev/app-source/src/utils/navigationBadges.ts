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
    title_id: 'Navigator Ulung',
    title_en: 'Strategic Navigator',
    role_id: 'Si Ahli Strategi & Pemecah Masalah',
    role_en: 'Strategic & Cognitive Guide',
    subtitle_id: 'Berpikir Logis & Teliti',
    subtitle_en: 'Analytical Precision & Logic',
    criteria_id: 'Paling menonjol di berpikir logis, menganalisis, dan memecahkan masalah langkah demi langkah.',
    criteria_en: 'Demonstrates outstanding analytical reasoning, structured logic, and systematic problem solving.',
    description_id:
      'Untuk kamu yang suka mengurai soal rumit, cepat melihat pola, lalu menyusun langkah yang tepat untuk menyelesaikannya.',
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
    role_id: 'Si Penuh Ide Baru & Punya Visi Kreatif',
    role_en: 'Visionary & Creative Innovator',
    subtitle_id: 'Kreatif & Peka Rasa',
    subtitle_en: 'Creative Intuition & Artistic Expression',
    criteria_id: 'Paling menonjol di ide-ide orisinal, berkarya seni, dan peka terhadap perasaan orang.',
    criteria_en: 'Exhibits high creative originality, aesthetic intuition, and humanistic expression.',
    description_id:
      'Untuk kamu yang berani berimajinasi di luar kebiasaan, punya banyak ide baru, dan membuat karya yang indah sekaligus menyentuh.',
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
    role_id: 'Si Serba Bisa & Penasaran Banyak Bidang',
    role_en: 'Interdisciplinary Horizon Pioneer',
    subtitle_id: 'Serba Ingin Tahu & Mudah Beradaptasi',
    subtitle_en: 'Inquisitive & Boundary-Crossing',
    criteria_id: 'Paling menonjol di rasa ingin tahu, cepat menyesuaikan diri, dan terbuka pada banyak bidang.',
    criteria_en: 'Demonstrates wide-ranging curiosity, high adaptability, and cross-disciplinary enthusiasm.',
    description_id:
      'Untuk kamu yang senang belajar banyak hal, suka menghubungkan ilmu yang berbeda-beda, dan tidak ragu mencoba hal baru.',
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
    title_id: 'Penggerak Lapangan',
    title_en: 'Resilient Helmsman',
    role_id: 'Si Sat-set, Praktis & Eksekutor Andal',
    role_en: 'Steadfast Operator & Executor',
    subtitle_id: 'Gigih, Tahan Banting & Fokus',
    subtitle_en: 'Tenacity, Resilience & Concrete Action',
    criteria_id: 'Paling menonjol di pantang menyerah, cekatan bertindak, dan konsisten sampai selesai.',
    criteria_en: 'Exhibits robust perseverance under pressure, pragmatic problem-solving, and persistent drive.',
    description_id:
      'Untuk kamu yang tetap tenang saat ada masalah, langsung bergerak, dan bisa mengubah hambatan menjadi kesempatan.',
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
    title_id: 'Perancang Rute',
    title_en: 'Master Cartographer',
    role_id: 'Si Terstruktur & Suka Merancang Sistem',
    role_en: 'Systems Architect & Strategic Planner',
    subtitle_id: 'Rapi, Terencana & Berpikir Jauh ke Depan',
    subtitle_en: 'Systemic Thinking & Strategic Foresight',
    criteria_id: 'Paling menonjol di melihat gambaran besar, membuat rencana jangka panjang, dan mengatur banyak hal sekaligus.',
    criteria_en: 'Dominant in systems architecture, long-range planning, and structured organization.',
    description_id:
      'Untuk kamu yang pandai melihat bagaimana semua bagian saling terhubung, lalu menyusun rencana langkah demi langkah yang matang.',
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
    title_id: 'Penjaga Dermaga',
    title_en: 'Harbor Master',
    role_id: 'Si Paling Ngemong & Jago Kerja Bareng',
    role_en: 'Community Leader & Collaborative Guardian',
    subtitle_id: 'Peduli, Pandai Bergaul & Suka Membantu',
    subtitle_en: 'Social Empathy, Mentorship & Impact',
    criteria_id: 'Paling menonjol di memahami perasaan orang, pandai berkomunikasi, dan senang membantu sesama.',
    criteria_en: 'Demonstrates high social intelligence, communicative warmth, and dedication to community uplift.',
    description_id:
      'Untuk kamu yang suka merangkul orang lain dan bisa menyatukan teman-teman yang berbeda menjadi satu tim yang kompak.',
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
    title_id: 'Penyelam Fakta',
    title_en: 'Deep Sea Inquirer',
    role_id: 'Si Kritis, Teliti & Suka Riset Mendalam',
    role_en: 'Deep Researcher & Specialized Scholar',
    subtitle_id: 'Fokus Mendalam & Suka Merenung',
    subtitle_en: 'Deep Focus, Research & Reflective Mastery',
    criteria_id: 'Paling menonjol di menyelidiki sesuatu sampai tuntas, merenungkannya, dan menekuni satu bidang.',
    criteria_en: 'Shows profound investigative depth, scholarly focus, and contemplative mastery.',
    description_id:
      'Untuk kamu yang tidak puas dengan jawaban di permukaan dan terus menggali sampai benar-benar paham.',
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
    role_id: 'Si Berani Beda & Pembawa Perubahan',
    role_en: 'Bold Initiator & Catalytic Trailblazer',
    subtitle_id: 'Banyak Inisiatif, Berani & Gesit',
    subtitle_en: 'High Initiative, Enterprise & Novelty',
    criteria_id: 'Paling menonjol di memulai sesuatu sendiri, jiwa wirausaha, dan berani mencoba cara baru.',
    criteria_en: 'Shows autonomous initiative, enterprising bravery, and a proactive drive to carve novel paths.',
    description_id:
      'Untuk kamu yang tidak menunggu disuruh, berani melangkah duluan, dan yakin dengan ide sendiri.',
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
    title_id: 'Nakhoda Penyeimbang',
    title_en: 'Holistic Captain',
    role_id: 'Si Tenang, Adil & Penjaga Harmoni Tim',
    role_en: 'Holistic Navigator & Balanced Commander',
    subtitle_id: 'Seimbang di Banyak Hal',
    subtitle_en: 'Balanced Excellence Across Multiple Spheres',
    criteria_id: 'Kemampuanmu merata: berpikir, berkarya, bergaul, dan bertindak sama kuatnya.',
    criteria_en: 'Demonstrates balanced multidisciplinary strength across analytical, creative, social, and executive dimensions.',
    description_id:
      'Untuk kamu yang bisa memadukan berpikir jernih, peduli pada orang lain, dan tekun bekerja, sehingga sering jadi penengah di tim.',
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
