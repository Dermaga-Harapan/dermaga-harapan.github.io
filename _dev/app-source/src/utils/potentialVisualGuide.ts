import { CompetencyId } from '../types';

export interface PotentialCategoryInfo {
  id: 'analytical' | 'creative' | 'social' | 'leadership' | 'systematic' | 'reflective';
  name: string;
  name_en: string;
  icon: string;
  bgLight: string;
  borderColor: string;
  textColor: string;
  badgeBg: string;
  parentFriendlySummary: string;
  parentFriendlySummary_en: string;
}

export const POTENTIAL_CATEGORIES: Record<string, PotentialCategoryInfo> = {
  analytical: {
    id: 'analytical',
    name: 'Nalar Logika & Sains',
    name_en: 'Logic & Scientific Reasoning',
    icon: '🔬',
    bgLight: '#EFF8F5',
    borderColor: '#B8E2D7',
    textColor: '#1D5A50',
    badgeBg: '#2E8B75',
    parentFriendlySummary: 'Kekuatan dalam menganalisis data, memecahkan teka-teki logika, dan berpikir sebab-akibat.',
    parentFriendlySummary_en: 'Strength in analyzing data, solving logical puzzles, and structured causal reasoning.',
  },
  creative: {
    id: 'creative',
    name: 'Ideasi Kreatif & Eksplorasi',
    name_en: 'Creative Ideation & Exploration',
    icon: '🎨',
    bgLight: '#FFF7ED',
    borderColor: '#FDBA74',
    textColor: '#9A3412',
    badgeBg: '#EA580C',
    parentFriendlySummary: 'Daya imajinasi orisinal, kaya gagasan unik, dan senang menemukan solusi di luar kebiasaan.',
    parentFriendlySummary_en: 'Original imagination, abundant ideas, and eagerness to discover unconventional solutions.',
  },
  social: {
    id: 'social',
    name: 'Relasi Sosial & Komunikasi',
    name_en: 'Social Intelligence & Empathy',
    icon: '🤝',
    bgLight: '#F0F9FF',
    borderColor: '#BAE6FD',
    textColor: '#075985',
    badgeBg: '#0284C7',
    parentFriendlySummary: 'Peka terhadap kebutuhan orang lain, komunikatif, dan sangat berenergi saat bekerja sama.',
    parentFriendlySummary_en: 'Attuned to others feelings, communicative, and thrives in collaborative team environments.',
  },
  leadership: {
    id: 'leadership',
    name: 'Visi & Pengambilan Keputusan',
    name_en: 'Leadership & Strategic Vision',
    icon: '🧭',
    bgLight: '#FAF5FF',
    borderColor: '#E9D5FF',
    textColor: '#6B21A8',
    badgeBg: '#9333EA',
    parentFriendlySummary: 'Mampu menentukan arah, mengambil inisiatif saat ragu, dan menggerakkan orang lain.',
    parentFriendlySummary_en: 'Ability to set direction, take bold initiatives, and rally peers towards meaningful goals.',
  },
  systematic: {
    id: 'systematic',
    name: 'Sistematika & Eksekusi Teliti',
    name_en: 'Systematic Execution & Focus',
    icon: '⚙️',
    bgLight: '#F8FAFC',
    borderColor: '#CBD5E1',
    textColor: '#334155',
    badgeBg: '#475569',
    parentFriendlySummary: 'Rapi, teratur, memperhatikan detail langkah demi langkah, dan tuntas dalam penyelesaian tugas.',
    parentFriendlySummary_en: 'Organized, detail-oriented, diligent step-by-step executor who sees tasks through.',
  },
  reflective: {
    id: 'reflective',
    name: 'Refleksi Diri & Nilai Etis',
    name_en: 'Self-Reflection & Core Values',
    icon: '🌱',
    bgLight: '#F0FDF4',
    borderColor: '#BBF7D0',
    textColor: '#166534',
    badgeBg: '#16A34A',
    parentFriendlySummary: 'Mendalam dalam menimbang nilai hidup, memiliki kesadaran diri tinggi, dan berpijak pada prinsip etis.',
    parentFriendlySummary_en: 'Deeply reflective, self-aware, and makes decisions rooted in ethical principles.',
  },
};

/**
 * Maps any competency ID or pillar name to an intuitive visual icon and category info
 */
export function getCompetencyVisualGuide(competencyOrPillarName?: string): {
  icon: string;
  category: PotentialCategoryInfo;
  tag: string;
  tag_en: string;
} {
  const normalized = (competencyOrPillarName || '').toLowerCase();

  if (
    normalized.includes('analyt') ||
    normalized.includes('kuantitatif') ||
    normalized.includes('sains') ||
    normalized.includes('saintifik') ||
    normalized.includes('data') ||
    normalized.includes('logika') ||
    normalized.includes('problem_solving')
  ) {
    return {
      icon: '🔬',
      category: POTENTIAL_CATEGORIES.analytical,
      tag: 'Nalar Sains & Data',
      tag_en: 'Science & Logic',
    };
  }

  if (
    normalized.includes('kreatif') ||
    normalized.includes('creative') ||
    normalized.includes('seni') ||
    normalized.includes('curiosity') ||
    normalized.includes('imajinasi') ||
    normalized.includes('inovasi')
  ) {
    return {
      icon: '🎨',
      category: POTENTIAL_CATEGORIES.creative,
      tag: 'Kreativitas & Ideasi',
      tag_en: 'Creativity & Ideas',
    };
  }

  if (
    normalized.includes('sosial') ||
    normalized.includes('social') ||
    normalized.includes('komunikasi') ||
    normalized.includes('empati') ||
    normalized.includes('kolaborasi') ||
    normalized.includes('collaboration') ||
    normalized.includes('pengayom')
  ) {
    return {
      icon: '🤝',
      category: POTENTIAL_CATEGORIES.social,
      tag: 'Sosial & Kolaborasi',
      tag_en: 'Social & Empathy',
    };
  }

  if (
    normalized.includes('leader') ||
    normalized.includes('kepemimpinan') ||
    normalized.includes('visi') ||
    normalized.includes('inisiatif') ||
    normalized.includes('nakhoda') ||
    normalized.includes('syahbandar')
  ) {
    return {
      icon: '🧭',
      category: POTENTIAL_CATEGORIES.leadership,
      tag: 'Visi & Kepemimpinan',
      tag_en: 'Vision & Leadership',
    };
  }

  if (
    normalized.includes('terstruktur') ||
    normalized.includes('structured') ||
    normalized.includes('sistem') ||
    normalized.includes('systems') ||
    normalized.includes('presisi') ||
    normalized.includes('persistence') ||
    normalized.includes('ketekunan')
  ) {
    return {
      icon: '⚙️',
      category: POTENTIAL_CATEGORIES.systematic,
      tag: 'Sistem & Ketelitian',
      tag_en: 'Systems & Precision',
    };
  }

  // Default fallback: Reflective
  return {
    icon: '🌱',
    category: POTENTIAL_CATEGORIES.reflective,
    tag: 'Refleksi Diri & Nilai',
    tag_en: 'Reflection & Values',
  };
}

/**
 * Returns learning style visual guide
 */
export function getLearningStyleVisualGuide(styleName?: string): {
  icon: string;
  badge: string;
  tip: string;
  tip_en: string;
} {
  const s = (styleName || '').toLowerCase();
  if (s.includes('visual')) {
    return {
      icon: '👁️',
      badge: 'Visual & Spasial',
      tip: 'Belajar paling cepat melalui diagram, peta konsep, infografis, dan demonstrasi visual.',
      tip_en: 'Learns fastest through diagrams, mind maps, infographics, and visual demonstrations.',
    };
  }
  if (s.includes('auditor') || s.includes('dengar')) {
    return {
      icon: '🎧',
      badge: 'Auditori & Diskusi',
      tip: 'Belajar paling efektif lewat mendengarkan penjelasan langsung, diskusi dua arah, dan tanya-jawab.',
      tip_en: 'Learns most effectively through lectures, lively discussions, and verbal Q&A.',
    };
  }
  if (s.includes('kinestetik') || s.includes('praktek') || s.includes('praktik')) {
    return {
      icon: '🏃',
      badge: 'Kinestetik & Aksi Langsung',
      tip: 'Belajar terbaik saat langsung mencoba praktik, simulasi langsung, dan eksperimen fisik.',
      tip_en: 'Learns best through direct hands-on practice, physical simulations, and real experiments.',
    };
  }
  return {
    icon: '📖',
    badge: 'Kombinasi Adaptif',
    tip: 'Luwes menyerap ilmu dari perpaduan membaca teks, visualisasi, dan diskusi terarah.',
    tip_en: 'Versatile learner who thrives blending reading, visualizations, and guided discussion.',
  };
}
