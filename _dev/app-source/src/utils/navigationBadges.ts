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
    criteria_id: 'Paling menonjol di berpikir logis, menganalisis, dan bernalar dengan angka.',
    criteria_en: 'Strongest at logical thinking, analysis, and reasoning with numbers.',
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
    criteria_id: 'Paling menonjol di ide-ide orisinal, berkarya, dan menyampaikan gagasan dengan cara yang menarik.',
    criteria_en: 'Strongest at original ideas, making things, and putting ideas across in an engaging way.',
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
    criteria_id: 'Paling menonjol di pantang menyerah, cekatan mencari jalan keluar, dan konsisten sampai selesai.',
    criteria_en: 'Strongest at persistence, finding practical ways out, and following through.',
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
    criteria_id: 'Paling menonjol di membayangkan bentuk dan susunan, merancang sistem, dan menyusun rencana langkah demi langkah.',
    criteria_en: 'Strongest at picturing shapes and layouts, designing systems, and planning step by step.',
    description_id:
      'Untuk kamu yang pandai membayangkan bagaimana bagian-bagian tersusun dan saling terhubung, lalu merancang langkah demi langkah untuk mewujudkannya.',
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

  // The badge follows the student's strongest competency, so it always names what the report puts first.
  const BADGE_OF: Record<CompetencyId, NavigationBadge['id']> = {
    analytical: 'navigator', quantitative: 'navigator',
    creative: 'starfinder', communication: 'starfinder',
    curiosity: 'explorer', adaptability: 'explorer',
    persistence: 'helmsman', problem_solving: 'helmsman',
    systems: 'cartographer', structured: 'cartographer', spatial: 'cartographer',
    social: 'harbor_master', collaboration: 'harbor_master',
    reflective: 'deep_diver', scientific: 'deep_diver',
    initiative: 'pioneer', leadership: 'pioneer',
  };
  const ranked = (Object.keys(scores) as CompetencyId[])
    .filter((k) => BADGE_OF[k])
    .sort((a, b) => getScore(b) - getScore(a));
  let topBadgeId: NavigationBadge['id'] = BADGE_OF[(topDnaIds[0] as CompetencyId)] || BADGE_OF[ranked[0]] || 'navigator';

  // Captain: a truly even profile, where the five strongest sit close together and point to four or more different badges.
  const top5 = ranked.slice(0, 5);
  if (top5.length === 5 && getScore(top5[0]) - getScore(top5[4]) <= 8 && new Set(top5.map((k) => BADGE_OF[k])).size >= 4) {
    topBadgeId = 'captain';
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
