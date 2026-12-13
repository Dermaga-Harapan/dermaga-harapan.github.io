import { UserProfile, UserResponse } from '../types';

export interface DemoArchetype {
  id: string;
  name: string;
  name_en?: string;
  avatarSeed: string;
  label: string;
  label_en?: string;
  tagline: string;
  tagline_en?: string;
  profile: UserProfile;
  presetResponses: UserResponse[];
  data_type?: string;
  is_production_user?: boolean;
  is_validation_sample?: boolean;
}

const generateResponses = (optionIndices: number[]): UserResponse[] => {
  return optionIndices.map((optIdx, i) => {
    const qId = i < 9 ? 'q0' + (i + 1) : 'q' + (i + 1);
    return {
      questionId: qId,
      selectedOptionIds: [qId + '_opt' + optIdx],
      timestamp: Date.now()
    };
  });
};

export const DEMO_ARCHETYPES: DemoArchetype[] = [
  {
    id: 'demo_founder_baseline',
    name: 'Profil Uji Pendiri (Baseline)',
    name_en: 'Founder Baseline Profile',
    avatarSeed: 'founder',
    label: 'Riset Sosial, Sosiologi & Advokasi',
    label_en: 'Social Research, Sociology & Advocacy',
    tagline: 'Pendidikan Inklusif & Kompas Diri',
    tagline_en: 'Inclusive Education & Inner Compass',
    data_type: 'founder_test_response',
    is_production_user: false,
    is_validation_sample: true,
    profile: {
      name: 'Pendiri Dermaga Harapan',
      schoolName: 'Pendidikan Sosial Indonesia',
      educationLevel: 'Lainnya',
      gradeLevel: 'Gap Year / Mahasiswa',
      language: 'id',
      notes: 'Data baseline uji internal pendiri'
    },
    presetResponses: generateResponses([
      3, 2, 3, 3, 3, // Chapter 1
      2, 2, 0, 2, 3, // Chapter 2 (Q10: Membaca & Sintesis Teks)
      2, 2, 2, 2, 2, // Chapter 3
      2, 2, 2, 2, 2, // Chapter 4
      2, 2, 2, 2, 2, // Chapter 5
      2, 2, 2, 2, 2  // Chapter 6
    ])
  },
  {
    id: 'demo_saintek_tinkerer',
    name: 'Rasyid',
    name_en: 'Rasyid',
    avatarSeed: 'rasyid',
    label: 'Logika Sistem & Rekayasa',
    label_en: 'Systems Logic & Engineering',
    tagline: 'Algoritma & Mekanika',
    tagline_en: 'Algorithms & Mechanics',
    profile: { name: 'Rasyid', gradeLevel: 'SMA-11', notes: 'Suka fisika terapan.' },
    presetResponses: generateResponses([
      1, 0, 0, 0, 0, 
      0, 0, 2, 1, 1, 
      0, 4, 0, 0, 1, 
      0, 2, 3, 1, 1, 
      1, 0, 1, 0, 0, 
      1, 1, 1, 4, 2
    ])
  },
  {
    id: 'demo_creative_spatial',
    name: 'Alya',
    name_en: 'Alya',
    avatarSeed: 'alya',
    label: 'Ruang, Visual & Imajinasi',
    label_en: 'Spatial, Visual & Imagination',
    tagline: '3D & Analisis Sistem',
    tagline_en: '3D & Systems Analysis',
    profile: { name: 'Alya', gradeLevel: 'SMA-12', notes: 'Suka arsitektur.' },
    presetResponses: generateResponses([
      2, 3, 3, 2, 2, 
      1, 3, 1, 1, 0, 
      1, 1, 1, 0, 4, 
      3, 1, 1, 0, 2, 
      0, 1, 0, 2, 0, 
      5, 3, 1, 1, 1
    ])
  },
  {
    id: 'demo_science_explorer',
    name: 'Bintang',
    name_en: 'Bintang',
    avatarSeed: 'bintang',
    label: 'Penelitian Alam & Kausalitas',
    label_en: 'Natural Science & Causality',
    tagline: 'Biologi & Observasi',
    tagline_en: 'Biology & Observation',
    profile: { name: 'Bintang', gradeLevel: 'SMA-10', notes: 'Suka alam.' },
    presetResponses: generateResponses([
      0, 1, 1, 1, 1, 
      1, 1, 0, 3, 1, 
      1, 0, 0, 0, 0, 
      1, 3, 3, 1, 0, 
      4, 2, 1, 1, 1, 
      0, 0, 0, 0, 0
    ])
  },
  {
    id: 'demo_soshum_advocate',
    name: 'Nadia',
    name_en: 'Nadia',
    avatarSeed: 'nadia',
    label: 'Artikulasi Komunikasi & Advokasi',
    label_en: 'Communication & Advocacy',
    tagline: 'Retorika & Narasi',
    tagline_en: 'Rhetoric & Narrative',
    profile: { name: 'Nadia', gradeLevel: 'SMA-11', notes: 'Suka debat.' },
    presetResponses: generateResponses([
      3, 2, 2, 3, 3, 
      3, 2, 0, 2, 3, 
      2, 2, 2, 1, 2, 
      2, 0, 0, 0, 0, 
      2, 2, 3, 3, 3, 
      4, 2, 3, 2, 3
    ])
  },
  {
    id: 'demo_smp_explorer',
    name: 'Dira (SMP Kelas 9)',
    name_en: 'Dira (Grade 9 SMP)',
    avatarSeed: 'dira',
    label: 'Desain Praktis & Eksplorasi SMA/SMK',
    label_en: 'Hands-On Design & SMA/SMK Choice',
    tagline: 'Visual & Praktik Langsung',
    tagline_en: 'Visual & Practical Builder',
    profile: {
      name: 'Dira',
      schoolName: 'SMP Negeri Harapan',
      educationLevel: 'SMP',
      gradeLevel: 'SMP',
      className: 'Kelas 9',
      notes: 'Bingung memilih SMA atau SMK DKV.'
    },
    presetResponses: generateResponses([
      2, 3, 1, 2, 2,
      1, 3, 1, 2, 0,
      1, 1, 1, 0, 4,
      3, 1, 1, 0, 2,
      0, 1, 0, 2, 0,
      5, 3, 1, 1, 1
    ])
  }
];
