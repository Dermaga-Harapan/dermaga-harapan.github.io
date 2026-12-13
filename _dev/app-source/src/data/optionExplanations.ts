import { ChoiceOption } from '../types';
import { CH1_2_EXPLANATIONS } from './explanations/ch1And2';
import { CH3_4_EXPLANATIONS } from './explanations/ch3And4';
import { CH5_6_EXPLANATIONS } from './explanations/ch5And6';
import { SHORT_OPTION_LABELS } from './explanations/shortLabels';

export interface OptionExplanationDetail {
  label_en: string;
  shortLabel?: string;
  shortLabel_en?: string;
  meaning: string;
  meaning_en: string;
  dailyExample: string;
  dailyExample_en: string;
  clarification: string;
  clarification_en: string;
  reassurance: string;
  reassurance_en: string;
}

export const CURATED_OPTION_EXPLANATIONS: Record<string, OptionExplanationDetail> = {
  ...CH1_2_EXPLANATIONS,
  ...CH3_4_EXPLANATIONS,
  ...CH5_6_EXPLANATIONS
};

// Fallback domain explanations covering all competency & indicator dimensions
const DOMAIN_FALLBACKS: Record<string, {
  meaningPrefix: string;
  meaningPrefix_en: string;
  dailySample: string;
  dailySample_en: string;
  clarificationText: string;
  clarificationText_en: string;
}> = {
  scientific: {
    meaningPrefix: 'Pilihan ini mencerminkan rasa ingin tahu ilmiah untuk menyelidiki cara kerja alam, makhluk hidup, atau pembuktian eksperimen.',
    meaningPrefix_en: 'This choice reflects scientific curiosity about how nature, living systems, or experiments work.',
    dailySample: 'Misalnya kamu suka menguji dugaan lewat percobaan sederhana atau mencari bukti penyebab suatu fenomena.',
    dailySample_en: 'For example, testing simple predictions hands-on or hunting down why a natural phenomenon occurs.',
    clarificationText: 'Kamu tidak perlu sudah hafal banyak rumus untuk menyukai penyelidikan seperti ini.',
    clarificationText_en: 'You do not need to memorize formulas beforehand to enjoy scientific exploration.'
  },
  spatial: {
    meaningPrefix: 'Pilihan ini mencerminkan kepekaan terhadap bentuk ruang tiga dimensi, konstruksi fisik, dan tata letak nyata.',
    meaningPrefix_en: 'This choice highlights sensitivity to 3D space, physical assembly, and structural layout.',
    dailySample: 'Misalnya kamu mudah membayangkan denah ruang, senang merakit benda, atau menata tata letak secara visual.',
    dailySample_en: 'For example, visualizing room layouts easily, assembling physical parts, or arranging space cleanly.',
    clarificationText: 'Kamu tidak harus sudah mahir menggambar teknik secara profesional saat ini.',
    clarificationText_en: 'You do not need professional drafting skills right now.'
  },
  systems: {
    meaningPrefix: 'Pilihan ini berfokus pada keterhubungan antarbagian, alur kerja yang efisien, dan cara kerja sebuah sistem secara utuh.',
    meaningPrefix_en: 'This choice focuses on interconnected parts, streamlined workflows, and how whole systems fit together.',
    dailySample: 'Misalnya kamu suka merapikan alur antrean, menyambungkan langkah kerja, atau melacak letak macetnya proses.',
    dailySample_en: 'For example, untangling messy routines, connecting multi-step processes, or spotting system bottlenecks.',
    clarificationText: 'Menyukai alur sistem tidak berarti kaku; ini soal menikmati keteraturan yang berjalan mulus.',
    clarificationText_en: 'Liking systems does not mean being rigid; it reflects enjoying smooth, harmonious order.'
  },
  social: {
    meaningPrefix: 'Pilihan ini menonjolkan empati, kepedulian terhadap perasaan sesama, dan keinginan menghadirkan manfaat nyata bagi orang lain.',
    meaningPrefix_en: 'This choice highlights human empathy, emotional attunement, and helping people around you thrive.',
    dailySample: 'Misalnya kamu peka saat teman sedang kesusahan, senang mendengarkan cerita orang, atau tergerak membantu sekitar.',
    dailySample_en: 'For example, noticing when a classmate feels left out, listening warmly, or organizing mutual help.',
    clarificationText: 'Peduli secara sosial tidak menuntut kamu menjadi orang yang paling ramai berbicara.',
    clarificationText_en: 'Strong social care does not require being the loudest person in the room.'
  },
  creative: {
    meaningPrefix: 'Pilihan ini digerakkan oleh imajinasi orisinal, ekspresi estetika, atau keberanian mencoba cara baru yang segar.',
    meaningPrefix_en: 'This choice is driven by original imagination, aesthetic sensitivity, or fresh unconventional thinking.',
    dailySample: 'Misalnya kamu menikmati menggambar, menulis cerita, meracik ide visual, atau memodifikasi sesuatu jadi unik.',
    dailySample_en: 'For example, sketching, crafting stories, arranging visuals, or remixing everyday objects creatively.',
    clarificationText: 'Kreativitas mencakup ide solusi unik sehari-hari, bukan hanya seni lukis atau musik.',
    clarificationText_en: 'Creativity includes inventive everyday problem-solving, not just fine art.'
  },
  quantitative: {
    meaningPrefix: 'Pilihan ini mencerminkan kenyamanan membaca data terukur, angka, perbandingan objektif, dan pola logika.',
    meaningPrefix_en: 'This choice reflects comfort working with measurable data, numbers, fair comparisons, and logical patterns.',
    dailySample: 'Misalnya kamu suka membandingkan statistik, menyusun anggaran rapi, atau membaca tren di balik angka.',
    dailySample_en: 'For example, comparing game stats, tracking budgets accurately, or reading trends behind numbers.',
    clarificationText: 'Kamu tidak perlu menjadi juara lomba hitung cepat untuk memiliki nalar kuantitatif.',
    clarificationText_en: 'You do not need to be a speed-math champion to appreciate quantitative clarity.'
  },
  communication: {
    meaningPrefix: 'Pilihan ini mengutamakan kejernihan menyampaikan gagasan, kepekaan berbahasa, dan membangun saling pengertian.',
    meaningPrefix_en: 'This choice prioritizes articulating ideas clearly, thoughtful language, and building shared understanding.',
    dailySample: 'Misalnya kamu senang menyederhanakan materi sulit agar teman paham atau merangkai pesan secara runtut.',
    dailySample_en: 'For example, translating tough ideas into plain language or structuring messages thoughtfully.',
    clarificationText: 'Komunikasi yang kuat mencakup kemampuan mendengarkan tajam dan menulis jernih, bukan hanya pidato.',
    clarificationText_en: 'Strong communication includes sharp listening and clear writing, not just public speaking.'
  },
  leadership: {
    meaningPrefix: 'Pilihan ini menunjukkan kesiapan mengambil inisiatif, menyatukan arah tim, dan menggerakkan aksi bersama.',
    meaningPrefix_en: 'This choice signals readiness to step up, align group direction, and mobilize shared action.',
    dailySample: 'Misalnya kamu berinisiatif membagi peran saat tim bingung atau menjaga semangat teman tetap utuh.',
    dailySample_en: 'For example, stepping up to organize roles when a group stalls or rallying morale under pressure.',
    clarificationText: 'Kepemimpinan sejati bukan soal memerintah, melainkan melayani dan menjaga arah bersama.',
    clarificationText_en: 'True leadership is about serving the team and keeping purpose steady, not bossing people.'
  },
  reflective: {
    meaningPrefix: 'Pilihan ini menunjukkan kedalaman perenungan nilai, kepekaan makna hidup, dan kebiasaan menimbang hikmah di balik pengalaman.',
    meaningPrefix_en: 'This choice shows thoughtful reflection on values, deeper purpose, and lessons behind everyday experiences.',
    dailySample: 'Misalnya kamu suka membaca kisah bermakna, menulis catatan refleksi, atau mempertimbangkan sisi etis suatu hal.',
    dailySample_en: 'For example, reflecting on historical lessons, journaling personal insights, or weighing ethical fairness.',
    clarificationText: 'Sisi reflektif adalah kekuatan berpikir mendalam, bukan berarti pasif atau ragu-ragu.',
    clarificationText_en: 'Reflective depth is a thoughtful strength, never mere hesitation.'
  },
  analytical: {
    meaningPrefix: 'Pilihan ini menonjolkan ketajaman membedah persoalan, mengecek bukti secara objektif, dan menelusuri sebab-akibat.',
    meaningPrefix_en: 'This choice highlights dissecting problems carefully, checking real evidence, and tracing cause and effect.',
    dailySample: 'Misalnya kamu teliti memeriksa sumber fakta atau melacak titik mula kesalahan sebelum mengambil kesimpulan.',
    dailySample_en: 'For example, verifying claims against evidence or tracing step by step where an error began.',
    clarificationText: 'Berpikir analitis membantumu membuat keputusan jernih tanpa mudah terbawa prasangka.',
    clarificationText_en: 'Analytical thinking keeps decisions clear without rushing into assumptions.'
  },
  structured: {
    meaningPrefix: 'Pilihan ini mencerminkan kegemaran pada langkah kerja yang rapi, terencana, dan dapat diandalkan dari awal hingga akhir.',
    meaningPrefix_en: 'This choice reflects appreciation for tidy, dependable workflows and clear step-by-step planning.',
    dailySample: 'Misalnya kamu nyaman menyusun checklist tugas, membuat jadwal realistis, atau merapikan catatan per kategori.',
    dailySample_en: 'For example, writing clear task checklists, realistic timelines, or neatly categorized notes.',
    clarificationText: 'Keteraturan membantumu bekerja lebih tenang dan mencegah hal penting terlewat.',
    clarificationText_en: 'Healthy structure helps you work calmly without dropping critical details.'
  },
  persistence: {
    meaningPrefix: 'Pilihan ini menunjukkan ketahanan batin (grit) dan keteguhan untuk terus melangkah meski menghadapi rintangan.',
    meaningPrefix_en: 'This choice demonstrates grit and quiet resilience to keep advancing despite setbacks.',
    dailySample: 'Misalnya kamu mau bangkit memperbaiki karya yang gagal dan menuntaskan proyek hingga selesai.',
    dailySample_en: 'For example, standing back up after a rough draft and seeing tough projects all the way through.',
    clarificationText: 'Ketekunan adalah daya tahan menjaga komitmen, bahkan saat prosesnya terasa menantang.',
    clarificationText_en: 'Persistence is steady commitment when the middle stretch gets demanding.'
  },
  initiative: {
    meaningPrefix: 'Pilihan ini menunjukkan keberanian memulai lebih dulu dan mewujudkan gagasan menjadi langkah nyata.',
    meaningPrefix_en: 'This choice shows proactive courage to take the first step and turn ideas into real action.',
    dailySample: 'Misalnya kamu langsung mencoba membuat contoh awal atau mengajak teman mulai bergerak tanpa menunggu disuruh.',
    dailySample_en: 'For example, mocking up an early test or kicking off a project without waiting to be told.',
    clarificationText: 'Berinisiatif tidak harus selalu besar; langkah kecil yang langsung dijalankan sudah sangat berarti.',
    clarificationText_en: 'Initiative starts with small decisive steps taken right away.'
  },
  curiosity: {
    meaningPrefix: 'Pilihan ini mencerminkan dorongan kuat untuk menggali lebih dalam, mempertanyakan hal baru, dan terus belajar.',
    meaningPrefix_en: 'This choice reflects vivid curiosity to dig deeper, ask fresh questions, and keep learning.',
    dailySample: 'Misalnya kamu betah menelusuri topik menarik berjam-jam atau bertanya "mengapa" di balik kejadian harian.',
    dailySample_en: 'For example, diving down fascinating rabbit holes or asking why everyday phenomena behave that way.',
    clarificationText: 'Rasa ingin tahu yang hidup adalah bahan bakar utama pertumbuhan ilmu dan kreativitas.',
    clarificationText_en: 'Active curiosity fuels lifelong discovery and creativity.'
  },
  collaboration: {
    meaningPrefix: 'Pilihan ini mengutamakan kerja sama yang setara, saling mendengar, dan menyatukan kekuatan tiap anggota tim.',
    meaningPrefix_en: 'This choice prioritizes equal teamwork, mutual listening, and weaving everyone’s strengths together.',
    dailySample: 'Misalnya kamu suka mengajak tukar pikiran bareng atau memastikan anggota yang pendiam ikut didengar.',
    dailySample_en: 'For example, running inclusive brainstorms or ensuring quieter peers get a comfortable voice.',
    clarificationText: 'Kolaborasi sehat membuat hasil kerja tim jauh lebih kaya daripada kerja sendirian.',
    clarificationText_en: 'Healthy collaboration yields richer outcomes than working in isolation.'
  },
  adaptability: {
    meaningPrefix: 'Pilihan ini mencerminkan kelenturan menghadapi perubahan, kenyamanan mencoba cara baru, dan ketenangan saat situasi tak terduga.',
    meaningPrefix_en: 'This choice reflects flexibility under change, comfort trying fresh methods, and calm in unexpected shifts.',
    dailySample: 'Misalnya kamu sigap mencari alternatif ketika alat mendadak rusak atau nyaman saat petunjuk tugas masih terbuka.',
    dailySample_en: 'For example, improvising a smart workaround when tools break or thriving in open-ended tasks.',
    clarificationText: 'Adaptif berarti luwes mencari jalan terbaik saat kondisi di lapangan berubah.',
    clarificationText_en: 'Adaptability means pivoting smoothly when real conditions shift.'
  },
  problem_solving: {
    meaningPrefix: 'Pilihan ini menonjolkan orientasi memecahkan kebuntuan dengan langkah praktis dan terarah.',
    meaningPrefix_en: 'This choice highlights a practical, focused drive to untangle deadlocks and solve real challenges.',
    dailySample: 'Misalnya kamu senang mengurai masalah besar menjadi bagian kecil atau menguji langsung cara mengatasi kendala.',
    dailySample_en: 'For example, slicing daunting problems into small chunks or testing practical fixes right away.',
    clarificationText: 'Pemecahan masalah terbaik memadukan kejernihan berpikir dengan keberanian menguji solusi.',
    clarificationText_en: 'Great problem solving pairs clear analysis with willingness to test solutions.'
  }
};

function buildFallbackShortLabel(text: string): string {
  const cleaned = text.replace(/["'()]/g, '').trim();
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length <= 5) return cleaned;
  return words.slice(0, 5).join(' ');
}

export function getOptionExplanation(
  opt: ChoiceOption,
  questionPrompt?: string,
  questionPromptEn?: string
): OptionExplanationDetail {
  const shortEntry = SHORT_OPTION_LABELS[opt.id];
  const curated = CURATED_OPTION_EXPLANATIONS[opt.id];
  if (curated) {
    return {
      ...curated,
      shortLabel: shortEntry?.id || buildFallbackShortLabel(opt.label),
      shortLabel_en: shortEntry?.en || buildFallbackShortLabel(curated.label_en || opt.label_en || opt.label),
    };
  }

  // Fallback for any non-catalog or dynamically created option
  const weightsEntries = Object.entries(opt.weights || {});
  weightsEntries.sort((a, b) => (b[1] as number) - (a[1] as number));
  const topKey = weightsEntries.length > 0 ? weightsEntries[0][0] : 'scientific';
  const domainInfo = DOMAIN_FALLBACKS[topKey] || DOMAIN_FALLBACKS.scientific;

  const hasGenuineEnLabel = Boolean(opt.label_en && opt.label_en.trim() !== '' && opt.label_en !== opt.label);
  const genuineLabelEn = hasGenuineEnLabel ? opt.label_en! : opt.label;

  const optDesc = opt.description || opt.evidenceNote || '';
  const optDescEn = opt.description_en || '';
  const promptContext = questionPrompt ? ` Dalam konteks pertanyaan ini,` : '';
  const promptContextEn = questionPromptEn ? ` Within this scenario,` : '';

  const meaning = optDesc
    ? `${domainInfo.meaningPrefix}${promptContext} pilihan "${opt.label}" berarti: ${optDesc}`
    : `${domainInfo.meaningPrefix}${promptContext} memilih "${opt.label}" menunjukkan ketertarikanmu pada pendekatan tersebut.`;

  const meaning_en = optDescEn
    ? `${domainInfo.meaningPrefix_en}${promptContextEn} choosing "${genuineLabelEn}" means: ${optDescEn}`
    : `${domainInfo.meaningPrefix_en}${promptContextEn} selecting "${genuineLabelEn}" signals your affinity for that approach.`;

  return {
    label_en: genuineLabelEn,
    shortLabel: shortEntry?.id || buildFallbackShortLabel(opt.label),
    shortLabel_en: shortEntry?.en || buildFallbackShortLabel(genuineLabelEn),
    meaning,
    meaning_en,
    dailyExample: domainInfo.dailySample,
    dailyExample_en: domainInfo.dailySample_en,
    clarification: domainInfo.clarificationText,
    clarification_en: domainInfo.clarificationText_en,
    reassurance: domainInfo.clarificationText,
    reassurance_en: domainInfo.clarificationText_en
  };
}
