import { CHAPTERS } from '../data/assessmentData';
/* Text helpers: put a sentence inside another sentence without its capital or full stop. */
const noDot = (s: string) => (s || '').replace(/[.\s]+$/, '');
const lc1 = (s: string) => { const t = noDot(s); return t.charAt(0).toLowerCase() + t.slice(1); };
import { COMPETENCIES } from '../data/competenciesMeta';
import {
  AssessmentResult,
  CompetencyId,
  CompetencyScore,
  EvidencePoint,
  SignalLevel,
  UserProfile,
  UserResponse,
  CareerRecommendation,
  LearningPreferenceResult,
  CuratedPathwayItem,
  CuratedPathwayRecommendations
} from '../types';
import { SPECIFIC_MAJORS } from '../data/recommendationsData';
import { LEARNING_STYLES } from '../data/learningPreferencesData';
import { CAREER_PATHWAYS } from '../data/careerPathwaysData';
import { INDONESIAN_MAJORS_CATALOG, MajorCatalogItem } from '../data/indonesianMajorsCatalog';
import {
  buildHybridInsight,
  buildParentSummary,
  buildStageGuidance,
  EVERYDAY_COMPETENCY_TRANSLATIONS,
} from '../data/indonesianEducationGuidance';

/* Bank v2 (the funnel, rumpun → bidang → jurusan). The site registers its questions as one extra
   chapter; they count only in a result whose answers use them, so v1 results stay exactly as before.
   A funnel result also passes a score per major (0-100) and the bidang/rumpun of every major. */
let FUNNEL_CHAPTER: any = null;
export function setFunnelBank(chapter: any) { FUNNEL_CHAPTER = chapter; }
export interface FunnelInput { majors: Record<string, number>; later?: Record<string, number>; bidang: Record<string, string>; rumpun2?: string | null; }

export function calculateAssessmentResult(
  profile: UserProfile,
  responses: UserResponse[],
  funnel?: FunnelInput | null
): AssessmentResult {
  const funnelIds = new Set<string>((FUNNEL_CHAPTER?.questions || []).map((q: any) => q.id));
  const usesFunnel = responses.some((r) => funnelIds.has(r.questionId));
  const CHAPS: any[] = usesFunnel ? [...CHAPTERS, FUNNEL_CHAPTER] : CHAPTERS;
  const competencyIds = Object.keys(COMPETENCIES) as CompetencyId[];

  const rawScores: Record<CompetencyId, number> = {} as any;
  const maxPossibleScores: Record<CompetencyId, number> = {} as any;
  const maxAchievableScores: Record<CompetencyId, number> = {} as any;
  const evidenceMap: Record<CompetencyId, EvidencePoint[]> = {} as any;

  competencyIds.forEach((id) => {
    rawScores[id] = 0;
    maxPossibleScores[id] = 0;
    maxAchievableScores[id] = 0;
    evidenceMap[id] = [];
  });

  CHAPS.forEach((chap: any) => {
    chap.questions.forEach((q) => {
      const questionMax: Partial<Record<CompetencyId, number>> = {};
      q.options.forEach((opt) => {
        Object.entries(opt.weights).forEach(([cid, w]) => {
          const compId = cid as CompetencyId;
          const currentMax = questionMax[compId] || 0;
          if ((w as number) > currentMax) {
            questionMax[compId] = w as number;
          }
        });
      });
      Object.entries(questionMax).forEach(([cid, w]) => {
        const compId = cid as CompetencyId;
        maxPossibleScores[compId] = (maxPossibleScores[compId] || 0) + (w as number);
      });
    });
  });

  const questionMap = new Map<string, { q: any; chap: any }>();
  CHAPS.forEach((chap: any) => {
    chap.questions.forEach((q) => {
      questionMap.set(q.id, { q, chap });
    });
  });

  // Calculate max achievable score ONLY for the questions actually answered by the student
  // This ensures unasked/unanswered questions are never penalized as zero or negative
  competencyIds.forEach((cid) => {
    let best = 0;
    responses.forEach((resp) => {
      const qData = questionMap.get(resp.questionId);
      if (!qData) return;
      let qBest = 0;
      qData.q.options.forEach((opt: any) => {
        if (opt.weights[cid] && (opt.weights[cid] as number) > qBest) {
          qBest = opt.weights[cid] as number;
        }
      });
      best += qBest;
    });
    maxAchievableScores[cid] = Math.max(best, 1);
  });

  // Probing metrics accumulator
  const probingDimensionTotals: Record<string, number> = {
    interest: 0,
    ability: 0,
    experience: 0,
    thinking_style: 0,
    learning_preference: 0,
    curiosity: 0,
    collaboration: 0,
    adaptability: 0,
    persistence: 0,
    initiative: 0,
    problem_solving: 0
  };

  let frequentContextCount = 0;
  let occasionalContextCount = 0;
  let rareContextCount = 0;
  let uninterestedContextCount = 0;
  let curiousContextCount = 0;

  responses.forEach((resp) => {
    const qData = questionMap.get(resp.questionId);
    if (!qData) return;
    const { q, chap } = qData;

    // Track user-chosen probing reflection
    // Decoupling: experience frequency vs exploratory curiosity vs tested ability
    if (resp.probingContext === 'frequent' || resp.probingContext === 'proven') {
      frequentContextCount++;
      probingDimensionTotals.experience += 2;
    } else if (resp.probingContext === 'occasional' || resp.probingContext === 'experience') {
      occasionalContextCount++;
      probingDimensionTotals.experience += 1;
    } else if (resp.probingContext === 'rare') {
      rareContextCount++;
      probingDimensionTotals.experience += 0.5;
    } else if (resp.probingContext === 'uninterested') {
      uninterestedContextCount++;
    } else if (resp.probingContext === 'curious' || resp.probingContext === 'curiosity') {
      curiousContextCount++;
      probingDimensionTotals.curiosity += 2;
      probingDimensionTotals.interest += 1;
    } else if (resp.probingContext === 'inspired') {
      curiousContextCount++;
      probingDimensionTotals.curiosity += 1;
      probingDimensionTotals.collaboration += 1;
    }

    resp.selectedOptionIds.forEach((optId) => {
      const opt = q.options.find((o: any) => o.id === optId);
      if (!opt) return;

      // Accumulate probing indicators from option
      if (opt.indicators) {
        Object.entries(opt.indicators).forEach(([indKey, indVal]) => {
          if (probingDimensionTotals[indKey] !== undefined) {
            probingDimensionTotals[indKey] += (indVal as number) || 0;
          }
        });
      }

      // Base weight represents chosen competency without distortion
      Object.entries(opt.weights).forEach(([cid, w]) => {
        const compId = cid as CompetencyId;
        const weightNum = w as number;
        rawScores[compId] = (rawScores[compId] || 0) + weightNum;

        if ((w as number) >= 2) {
          const promptText = q.contextPrompt || q.title || '';
          evidenceMap[compId].push({
            questionId: q.id,
            chapterNumber: chap.id,
            chapterTitle: chap.title,
            scenarioTitle: q.title || '',
            scenarioSnippet: promptText.length > 75 ? promptText.slice(0, 75) + '...' : promptText,
            chosenLabel: opt.label || '',
            signalImpact: `+${Math.round(weightNum)}`,
            signalWeight: Math.round(weightNum),
            competencyId: compId,
          });
        }
      });
    });
  });

  let maxUserRatio = 0;
  competencyIds.forEach((id) => {
    const raw = rawScores[id] || 0;
    const achievable = maxAchievableScores[id] || 1;
    const r = raw / achievable;
    if (r > maxUserRatio) maxUserRatio = r;
  });

  const scores: Record<CompetencyId, CompetencyScore> = {} as any;
  competencyIds.forEach((id) => {
    const raw = rawScores[id] || 0;
    const max = maxPossibleScores[id] || 1;
    const achievable = maxAchievableScores[id] || 1;
    const r = raw / achievable;

    let normalized = 0;
    if (maxUserRatio > 0 && r > 0) {
      const scaled = (r / maxUserRatio) * 92;
      normalized = Math.min(98, Math.max(10, Math.round(scaled + (r > 0.08 ? 3 : 0))));
    }

    let level: SignalLevel = 'untested';
    const evidenceCount = (evidenceMap[id] || []).length;
    if (evidenceCount === 0 || raw === 0) {
      level = 'untested';
    } else if (normalized >= 75) {
      level = 'strong';
    } else if (normalized >= 50) {
      level = 'emerging';
    } else if (normalized >= 25) {
      level = 'exploring';
    } else {
      level = 'untested';
    }

    scores[id] = {
      id,
      competencyId: id,
      rawScore: raw,
      maxPossibleScore: max,
      normalizedScore: normalized,
      signalLevel: level,
      level,
      evidencePoints: evidenceMap[id] || [],
    };
  });

  const sortedCompetencies = [...competencyIds]
    .filter((id) => scores[id].rawScore > 0)
    .sort((a, b) => scores[b].normalizedScore - scores[a].normalizedScore);

  const topN = sortedCompetencies.slice(0, Math.min(4, sortedCompetencies.length));
  
  const dna = topN.map(id => {
    const everyday = EVERYDAY_COMPETENCY_TRANSLATIONS[id];
    return {
      id,
      name: everyday ? everyday.everydayName : COMPETENCIES[id].name,
      name_en: everyday ? everyday.everydayName_en : (COMPETENCIES[id].name_en || COMPETENCIES[id].name),
      description: everyday
        ? everyday.dailyHabit
        : "Jawabanmu sering menunjukkan kebiasaan ini: " + lc1(COMPETENCIES[id].shortDesc) + ".",
      description_en: everyday
        ? everyday.dailyHabit_en
        : "Your answers often show this habit: " + lc1(COMPETENCIES[id].shortDesc_en || COMPETENCIES[id].shortDesc) + "."
    };
  });

  /* one sentence per habit, so what is noticed matches what the student chose (v146) */
  const NOTICE: Record<string, string> = {
    "social": "Kamu peka pada perasaan orang lain dan memikirkannya sebelum bertindak.",
    "collaboration": "Kamu nyaman mengerjakan sesuatu bersama orang lain, berbagi tugas, dan mencari jalan keluar berdua atau bertiga.",
    "communication": "Kamu senang menyampaikan ide, lewat obrolan, tulisan, atau cerita, sampai orang lain ikut paham.",
    "analytical": "Kamu suka menimbang alasan sebelum setuju. Kamu membandingkan beberapa kemungkinan dulu, baru menarik kesimpulan.",
    "scientific": "Kamu suka menguji dugaan. Kamu ingin melihat sendiri buktinya lewat percobaan atau pengamatan.",
    "curiosity": "Kamu selalu ingin tahu alasan di balik sesuatu. Setelah tahu 'apa', kamu lanjut bertanya 'kenapa' dan 'bagaimana'.",
    "systems": "Kamu bisa melihat gambaran besarnya, lalu menemukan bagaimana tiap bagian saling memengaruhi.",
    "structured": "Kamu nyaman bekerja dengan urutan yang jelas, catatan yang rapi, dan tugas yang selesai satu per satu.",
    "problem_solving": "Saat ada masalah, kamu cepat mencari cara yang bisa langsung dicoba, lalu memperbaikinya sambil jalan.",
    "initiative": "Kamu punya dorongan dari dalam diri dan berani mengambil langkah pertama tanpa menunggu disuruh.",
    "adaptability": "Kamu luwes. Saat rencana awal tidak jalan, kamu mencari cara lain yang lebih pas dengan keadaan.",
    "persistence": "Kamu bertahan saat menemui kesulitan dan terus mencoba sampai menemukan caranya."
  };
  const NOTICE_EN: Record<string, string> = {
    "social": "You are sensitive to how other people feel, and you think about it before you act.",
    "collaboration": "You are comfortable working on something with other people, sharing tasks and finding a way out together.",
    "communication": "You enjoy getting ideas across, in talk, writing or stories, until other people understand them too.",
    "analytical": "You like to weigh the reasons before you agree. You compare a few possibilities first, then draw a conclusion.",
    "scientific": "You like to test a guess. You want to see the evidence yourself, by trying it out or watching closely.",
    "curiosity": "You always want to know the reason behind things. Once you know 'what', you go on to ask 'why' and 'how'.",
    "systems": "You can see the whole picture, then find how each part affects the others.",
    "structured": "You are comfortable with a clear order, tidy notes and tasks finished one by one.",
    "problem_solving": "When there is a problem, you quickly look for something you can try right away, then improve it as you go.",
    "initiative": "You have your own inner drive, and you dare to take the first step without waiting to be told.",
    "adaptability": "You are flexible. When the first plan does not work, you look for another way that suits the situation.",
    "persistence": "You hold on when things get hard, and you keep trying until you find the way."
  };
  const whatWeNotice = topN.slice(0, 3).map(id => {
    if (NOTICE[id]) return NOTICE[id];
    if (id === 'social' || id === 'collaboration' || id === 'communication') {
      return "Kamu terlihat nyaman melibatkan orang lain saat menghadapi hal baru. Daripada bekerja sendiri, kamu lebih suka berdiskusi, bertukar ide, dan memahami perasaan orang lain untuk menemukan jalan keluar. Ini bekal yang baik untuk memimpin kelak.";
    }
    if (id === 'analytical' || id === 'scientific' || id === 'curiosity') {
      return "Kamu selalu ingin tahu alasan di balik sesuatu. Kamu tidak cepat puas dengan jawaban 'apa', tetapi terus bertanya 'kenapa' dan 'bagaimana' sampai menemukan akarnya.";
    }
    if (id === 'spatial') {
      return "Kamu cepat menangkap cara benda bekerja: bentuknya, bagian-bagiannya, dan bagaimana semuanya tersambung. Pilihan-pilihanmu sering mengarah ke membongkar, merakit, atau membayangkan susunan ruang sebelum mulai mengerjakan.";
    }
    if (id === 'creative') {
      return "Kamu paling bersinar saat diberi kebebasan membayangkan dan membuat sesuatu yang baru. Kamu suka mencari cara yang belum pernah dicoba orang lain.";
    }
    if (id === 'systems' || id === 'structured' || id === 'problem_solving') {
      return "Caramu mengambil keputusan cukup teratur. Kamu bisa melihat gambaran besarnya, lalu memecahnya menjadi langkah-langkah kecil yang jelas.";
    }
    if (id === 'quantitative') {
      return "Kamu nyaman dengan angka dan data. Kamu suka memakai hitungan untuk membuktikan dugaan dan merapikan masalah yang tampak berantakan.";
    }
    if (id === 'initiative' || id === 'adaptability' || id === 'persistence') {
      return "Kamu punya dorongan kuat dari dalam diri. Kamu berani mengambil langkah pertama, tetap luwes saat rencana awal gagal, dan tidak mudah menyerah.";
    }
    return "Kamu sering mengandalkan kekuatan ini: " + COMPETENCIES[id].name + ". Ini memberimu cara pandang yang tidak selalu dimiliki orang lain.";
  });

  const whatWeNotice_en = topN.slice(0, 3).map(id => {
    if (NOTICE_EN[id]) return NOTICE_EN[id];
    if (id === 'social' || id === 'collaboration' || id === 'communication') {
      return "You appear very natural when engaging others in new challenges. Rather than working in isolation, you view dialogue, perspective-sharing, and empathy as the core keys to unlocking superior outcomes. This is an exceptional foundation for future leadership.";
    }
    if (id === 'analytical' || id === 'scientific' || id === 'curiosity') {
      return "We observe a relentless drive to uncover the root mechanisms behind every phenomenon. You rarely settle for surface-level answers ('what'), consistently probing deeper to unpack underlying causal truths ('why' and 'how').";
    }
    if (id === 'spatial') {
      return "You quickly grasp how things work: their shape, their parts, and how they fit together. Your choices often lean toward taking things apart, assembling them, or picturing a layout before you start.";
    }
    if (id === 'creative') {
      return "You thrive when granted creative freedom to envision, conceptualize, and produce something novel. Your selections demonstrate an exploratory mindset that treats complex obstacles as open canvases for inventive iteration.";
    }
    if (id === 'systems' || id === 'structured' || id === 'problem_solving') {
      return "There is a deeply methodical architecture to how you approach decisions. You retain an overarching helicopter view of systemic connections while dissecting goals into sharp, structured, and tactical milestones.";
    }
    if (id === 'quantitative') {
      return "Numbers, empirical trends, and probabilities serve as your natural compass. You intuitively rely on measurable indicators to test assumptions, bringing rational clarity and order to ambiguous challenges.";
    }
    if (id === 'initiative' || id === 'adaptability' || id === 'persistence') {
      return "Your internal proactive drive is unmistakable. You step forward even in the presence of uncertainty, pivot fluidly when initial approaches stall, and demonstrate gritty perseverance through adversity.";
    }
    return "A distinctive pattern emerges in your consistent prioritization of " + (COMPETENCIES[id].name_en || COMPETENCIES[id].name).toLowerCase() + ". This equips you with a refined lens that sets you apart.";
  });
  
  const uniqueNotices = [...new Set(whatWeNotice)];
  const uniqueNotices_en = [...new Set(whatWeNotice_en)];

  /* only a combination we can actually name gets this paragraph; otherwise it stays empty and the report leaves it out */
  let insight = "";
  let insight_en = "";

  if (sortedCompetencies.indexOf('structured') < 4 && sortedCompetencies.indexOf('creative') < 4) {
    insight = "Kombinasi yang kami temukan: kamu punya banyak ide, dan kamu juga bisa menyusun langkah nyata untuk mewujudkannya. Ide-idemu bukan hanya angan-angan.";
    insight_en = "A rare synthesis: You are simultaneously an imaginative conceptor and a methodical planner. Your generative vision is grounded by the capacity to architect concrete execution phases. Your ideas are viable blueprints ready for impactful realization.";
  } else if (sortedCompetencies.indexOf('spatial') < 4 && (sortedCompetencies.indexOf('structured') < 4 || sortedCompetencies.indexOf('systems') < 4)) {
    insight = "Kombinasi yang kami temukan: kamu bisa membayangkan bentuk atau rakitan sesuatu di kepala, lalu menyusun langkah-langkah nyata untuk membuatnya. Perpaduan ini dipakai sehari-hari oleh perancang, insinyur, dan pembuat alat.";
    insight_en = "A combination we found: you can picture the shape or build of something in your head, then lay out the real steps to make it. Designers, engineers and prototype makers use this mix every day.";
  } else if (sortedCompetencies.indexOf('social') < 4 && sortedCompetencies.indexOf('analytical') < 4) {
    insight = "Kamu memadukan logika dan kepedulian. Kamu suka membedah masalah dengan fakta dan data, tetapi tidak lupa bahwa yang menjalani semuanya tetap manusia.";
    insight_en = "There is exceptional harmony between your analytical logic and human empathy. While you dissect problems using empirical facts and structured rigor, you never overlook the human factors at play. You recognize that great systems succeed only through and for people.";
  }

  const growthEdgeId = sortedCompetencies.length > 5 ? sortedCompetencies[5] : (sortedCompetencies[0] || 'reflective');
  const growthEdge = "Setiap orang punya ruang untuk tumbuh. Dari petamu, bagian yang menarik untuk kamu kembangkan adalah " + (COMPETENCIES[growthEdgeId]?.name || 'mengenal diri') + ". \n\nTujuannya menambah wawasan, bukan menambal kekurangan. Coba luangkan waktu sebentar untuk mengamati atau membaca hal yang berkaitan dengan bagian ini, di luar kebiasaanmu sehari-hari.";
  const growthEdge_en = "Every explorer has rich room for ongoing evolution. Based on your compass, an exciting growth area is " + (COMPETENCIES[growthEdgeId]?.name_en || COMPETENCIES[growthEdgeId]?.name || 'self-development') + ". \n\nThis is not about remediating a flaw, but expanding your cognitive horizon. Exploration Challenge: Dedicate moments to observe or read about topics in this area beyond your daily routines.";

  const areasToExplore: string[] = [];
  const areasToExplore_en: string[] = [];

  if (topN.includes('creative')) {
    areasToExplore.push('Desain & Industri Kreatif');
    areasToExplore_en.push('Design & Creative Industries');
  }
  if (topN.includes('spatial')) {
    areasToExplore.push('Teknik, Arsitektur & Desain Produk');
    areasToExplore_en.push('Engineering, Architecture & Product Design');
  }
  if (topN.includes('communication') || topN.includes('social')) {
    areasToExplore.push('Komunikasi, Riset Sosial & Kebijakan');
    areasToExplore_en.push('Communications, Social Research & Policy');
  }
  if (topN.includes('quantitative') || topN.includes('systems') || topN.includes('leadership')) {
    areasToExplore.push('Bisnis, Data & Tata Kelola');
    areasToExplore_en.push('Business Strategy, Data & Governance');
  }
  if (topN.includes('systems') || topN.includes('problem_solving') || topN.includes('analytical')) {
    areasToExplore.push('Teknologi Rekayasa & Komputasi');
    areasToExplore_en.push('Engineering & Computational Systems');
  }
  if (topN.includes('scientific') || topN.includes('curiosity')) {
    areasToExplore.push('Sains, Medis & Riset Hayati');
    areasToExplore_en.push('Natural Sciences, Medicine & Life Research');
  }
  if (areasToExplore.length === 0) {
    areasToExplore.push('Komunikasi & Relasi', 'Teknologi Informasi', 'Sains & Lingkungan');
    areasToExplore_en.push('Communications & Relations', 'Information Technology', 'Science & Environment');
  }

  // 1. Learning Preference calculation (Point 4)
  const q10Resp = responses.find(r => r.questionId === 'q10');
  let learningOptionIndex = 0;
  if (q10Resp && q10Resp.selectedOptionIds.length > 0) {
    const selectedOptId = q10Resp.selectedOptionIds[0];
    const match = selectedOptId.match(/opt(\d+)/);
    if (match) {
      learningOptionIndex = parseInt(match[1], 10);
    }
  }
  const learningStyleData = LEARNING_STYLES[learningOptionIndex] || LEARNING_STYLES[0];
  const learningPreference: LearningPreferenceResult = {
    optionId: `q10_opt${learningOptionIndex}`,
    label: learningStyleData.label,
    label_en: learningStyleData.label_en,
    title: learningStyleData.title,
    title_en: learningStyleData.title_en,
    primaryMode: learningStyleData.primaryMode,
    primaryMode_en: learningStyleData.primaryMode_en,
    shortDescription: learningStyleData.shortDescription,
    shortDescription_en: learningStyleData.shortDescription_en,
    studyTips: learningStyleData.studyTips,
    studyTips_en: learningStyleData.studyTips_en,
    reflectiveNote: learningStyleData.reflectiveNote,
    reflectiveNote_en: learningStyleData.reflectiveNote_en,
    workActivityAlignment: learningStyleData.workActivityAlignment,
    workActivityAlignment_en: learningStyleData.workActivityAlignment_en,
  };

  // 2. Comprehensive Indonesian Majors Scoring & Multi-Tier Explorative Recommendations
  const chosenTagsSet = new Set<string>();
  let teachingMentoringSignals = 0;
  let indonesianCultureLiteratureSignals = 0;
  let worldLiteratureGeneralSignals = 0;
  let computingSoftwareSignals = 0;
  let socialPolicySignals = 0;
  let environmentGeospatialSignals = 0;

  responses.forEach((resp) => {
    const qData = questionMap.get(resp.questionId);
    if (!qData) return;
    resp.selectedOptionIds.forEach((optId) => {
      const opt = qData.q.options.find((o: any) => o.id === optId);
      if (opt?.tags && Array.isArray(opt.tags)) {
        opt.tags.forEach((t: string) => chosenTagsSet.add(t));
      }

      // 1) Teaching, mentoring, guiding, explaining (Pedagogical focus):
      if (
        opt?.tags?.some((t: string) => ['educator', 'mentor', 'teaching', 'pedagogy'].includes(t)) ||
        (resp.questionId === 'q04' && opt?.id.endsWith('opt7')) ||
        (resp.questionId === 'q17' && (opt?.id.endsWith('opt0') || opt?.id.endsWith('opt2') || opt?.id.endsWith('opt6'))) ||
        (resp.questionId === 'q18' && opt?.id.endsWith('opt4')) ||
        (resp.questionId === 'q30' && opt?.id.endsWith('opt6'))
      ) {
        teachingMentoringSignals += 1.5;
      }

      // 2) Indonesian language, national literature, local writing, cultural narratives:
      if (
        opt?.tags?.some((t: string) => ['indonesian_literature', 'indonesian_literary_canon', 'cerita_budaya_id', 'reflective'].includes(t)) ||
        (resp.questionId === 'q01' && opt?.id.endsWith('opt6')) ||
        (resp.questionId === 'q05' && opt?.id.endsWith('opt6')) ||
        (resp.questionId === 'q21' && (opt?.id.endsWith('opt3') || opt?.id.endsWith('opt6')))
      ) {
        indonesianCultureLiteratureSignals += 1.5;
      }

      // 3) General world literature, cross-cultural comparative texts, creative storytelling:
      if (
        opt?.tags?.some((t: string) => ['world_literature', 'narrative_translation', 'cross_cultural_analysis', 'creative', 'curiosity'].includes(t)) ||
        (resp.questionId === 'q03' && (opt?.id.endsWith('opt2') || opt?.id.endsWith('opt6'))) ||
        (resp.questionId === 'q26' && opt?.id.endsWith('opt4')) ||
        (resp.questionId === 'q29' && opt?.id.endsWith('opt3'))
      ) {
        worldLiteratureGeneralSignals += 1.2;
      }

      // 4) Computing, software, algorithmic thinking, and digital systems:
      if (
        opt?.tags?.some((t: string) => ['software', 'algorithms', 'software_architecture', 'algorithmic_thinking', 'ai_engineering', 'decomposition', 'data_integrity', 'pure_computation', 'formal_logic'].includes(t)) ||
        (resp.questionId === 'q01' && opt?.id.endsWith('opt4')) ||
        (resp.questionId === 'q02' && (opt?.id.endsWith('opt0') || opt?.id.endsWith('opt4'))) ||
        (resp.questionId === 'q28' && opt?.id.endsWith('opt2'))
      ) {
        computingSoftwareSignals += 1.5;
      }

      // 5) Social structures, public policy, governance, diplomacy:
      if (
        opt?.tags?.some((t: string) => ['public_policy', 'governance', 'diplomacy', 'social_structures', 'sociology', 'legal_reasoning'].includes(t)) ||
        (resp.questionId === 'q01' && opt?.id.endsWith('opt3')) ||
        (resp.questionId === 'q03' && opt?.id.endsWith('opt3')) ||
        (resp.questionId === 'q05' && opt?.id.endsWith('opt3')) ||
        (resp.questionId === 'q19' && opt?.id.endsWith('opt0'))
      ) {
        socialPolicySignals += 1.5;
      }

      // 6) Environmental, geospatial, earth, and planetary systems:
      if (
        opt?.tags?.some((t: string) => ['environment', 'geography', 'sustainability', 'spatial_gis', 'ecology', 'nature', 'conservation'].includes(t)) ||
        (resp.questionId === 'q01' && opt?.id.endsWith('opt5')) ||
        (resp.questionId === 'q05' && opt?.id.endsWith('opt7')) ||
        (resp.questionId === 'q14' && opt?.id.endsWith('opt3'))
      ) {
        environmentGeospatialSignals += 1.5;
      }
    });
  });

  const allRankedMajors: CuratedPathwayItem[] = INDONESIAN_MAJORS_CATALOG.map((m) => {
    // 1) Primary Competency Alignment (focusing on student's leading strength in this major)
    const primaryScores = m.primaryCompetencies.map((cid) => scores[cid]?.normalizedScore || 0);
    const sortedPrim = [...primaryScores].sort((a, b) => b - a);
    const bestPrim = sortedPrim[0] || 0;
    const secondPrim = sortedPrim[1] || 0;
    const thirdPrim = sortedPrim[2] || 0;
    const primaryFitScore = (bestPrim * 0.55) + (secondPrim * 0.30) + (thirdPrim * 0.15);

    // 2) Secondary Competency Alignment
    const secondaryScores = (m.secondaryCompetencies || []).map((cid) => scores[cid]?.normalizedScore || 0);
    const secondaryFitScore = secondaryScores.length > 0
      ? secondaryScores.reduce((a, b) => a + b, 0) / secondaryScores.length
      : primaryFitScore * 0.75;

    // 3) Category & SubCluster Psychological Alignment (15% weight)
    let domainDimensionScore = 50;
    if (m.category === 'Saintek') {
      domainDimensionScore = (
        (scores.analytical?.normalizedScore || 0) * 0.3 +
        (scores.systems?.normalizedScore || 0) * 0.25 +
        (scores.scientific?.normalizedScore || 0) * 0.25 +
        (scores.quantitative?.normalizedScore || 0) * 0.2
      );
    } else if (m.category === 'Soshum') {
      domainDimensionScore = (
        (scores.social?.normalizedScore || 0) * 0.35 +
        (scores.communication?.normalizedScore || 0) * 0.25 +
        (scores.leadership?.normalizedScore || 0) * 0.2 +
        (scores.collaboration?.normalizedScore || 0) * 0.2
      );
    } else if (m.category === 'Kependidikan & Seni') {
      domainDimensionScore = (
        (scores.creative?.normalizedScore || 0) * 0.35 +
        (scores.communication?.normalizedScore || 0) * 0.25 +
        (scores.social?.normalizedScore || 0) * 0.2 +
        (scores.reflective?.normalizedScore || 0) * 0.2
      );
    } else if (m.category === 'Vokasi') {
      domainDimensionScore = (
        (scores.structured?.normalizedScore || 0) * 0.3 +
        (scores.problem_solving?.normalizedScore || 0) * 0.3 +
        (scores.adaptability?.normalizedScore || 0) * 0.2 +
        (scores.persistence?.normalizedScore || 0) * 0.2
      );
    } else if (m.category === 'Lintas Disiplin') {
      domainDimensionScore = (
        (scores.analytical?.normalizedScore || 0) * 0.25 +
        (scores.systems?.normalizedScore || 0) * 0.25 +
        (scores.reflective?.normalizedScore || 0) * 0.25 +
        (scores.adaptability?.normalizedScore || 0) * 0.25
      );
    }

    // 4) Probing Context Synergy (up to +6 points)
    let probingSynergy = 0;
    if (frequentContextCount >= 3 && primaryFitScore >= 50) {
      probingSynergy += 3;
    }
    if ((occasionalContextCount + frequentContextCount) >= 3 && (m.category === 'Vokasi' || m.subCluster.includes('Teknik') || m.subCluster.includes('Seni') || m.subCluster.includes('Kedokteran') || m.subCluster.includes('Pertanian'))) {
      probingSynergy += 3.5;
    }
    if (curiousContextCount >= 3 && (m.category === 'Kependidikan & Seni' || m.id.includes('biotek') || m.id.includes('pwk') || m.id.includes('lingkungan') || m.subCluster.includes('Kehutanan') || m.id.includes('digital'))) {
      probingSynergy += 3.5;
    }

    // 5) Direct Probing Tag Alignment (up to +5 points)
    let tagMatches = 0;
    m.probingTags.forEach((t) => {
      if (chosenTagsSet.has(t)) tagMatches++;
    });
    let tagSynergy = Math.min(5, tagMatches * 1.5);

    // 6) Nuanced Literature & Language Holistic Differentiation:
    let literatureSynergy = 0;
    if (m.id === 'edu_pend_bhs_asing') {
      if (teachingMentoringSignals > 0) {
        literatureSynergy += Math.min(5, teachingMentoringSignals * 1.5);
      }
    } else if (m.id === 'hum_sastra_indonesia') {
      if (indonesianCultureLiteratureSignals > 0) {
        literatureSynergy += Math.min(5, indonesianCultureLiteratureSignals * 1.5);
      }
    } else if (m.id === 'hum_sastra') {
      if (worldLiteratureGeneralSignals > 0) {
        literatureSynergy += Math.min(4, worldLiteratureGeneralSignals * 1.2);
      }
    }

    let clusterSignalSynergy = 0;
    if (m.disciplineCluster.includes('Komputer') || m.disciplineCluster.includes('Teknologi Informasi')) {
      if (computingSoftwareSignals > 0) {
        clusterSignalSynergy += Math.min(6, computingSoftwareSignals * 1.5);
      }
    } else if (m.disciplineCluster.includes('Sosial') || m.disciplineCluster.includes('Politik') || m.disciplineCluster.includes('Hukum')) {
      if (socialPolicySignals > 0) {
        clusterSignalSynergy += Math.min(5, socialPolicySignals * 1.2);
      }
    } else if (m.disciplineCluster.includes('Bahasa') || m.disciplineCluster.includes('Sastra') || m.disciplineCluster.includes('Linguistik')) {
      if (indonesianCultureLiteratureSignals > 0 || worldLiteratureGeneralSignals > 0) {
        clusterSignalSynergy += Math.min(5, (indonesianCultureLiteratureSignals + worldLiteratureGeneralSignals) * 1.2);
      }
    } else if (m.disciplineCluster.includes('Lingkungan') || m.disciplineCluster.includes('Geografi') || m.disciplineCluster.includes('Kebumian')) {
      if (environmentGeospatialSignals > 0) {
        clusterSignalSynergy += Math.min(6, environmentGeospatialSignals * 1.5);
      }
    }

    // Composite Weighted Fit Score (normalized smoothly to realistic 35-98% range)
    const baseWeightedFit = (primaryFitScore * 0.60) + (secondaryFitScore * 0.25) + (domainDimensionScore * 0.15);
    const profileMatch = baseWeightedFit + probingSynergy + tagSynergy + literatureSynergy + clusterSignalSynergy;
    /* v2: 60% from the funnel (what the student picked in the rumpun → bidang → jurusan tree), 40% from the profile */
    const rawMatch = funnel ? (funnel.majors[m.id] ?? funnel.later?.[m.id] ?? 0) * 0.6 + Math.min(98, Math.max(35, profileMatch)) * 0.4 : profileMatch;
    const calculatedMatchScore = Math.min(98, Math.max(35, Math.round(rawMatch)));

    // Generate contextual reason tied to user answers
    const topCompNamesId = m.primaryCompetencies
      .slice(0, 2)
      .map((c) => COMPETENCIES[c]?.name || c)
      .join(' dan ');
    const topCompNamesEn = m.primaryCompetencies
      .slice(0, 2)
      .map((c) => COMPETENCIES[c]?.name_en || COMPETENCIES[c]?.name || c)
      .join(' and ');

    /* only call a habit a strength when it really is among this student's five highest */
    const own = m.primaryCompetencies.filter((c) => sortedCompetencies.slice(0, 5).includes(c)).slice(0, 2);
    const ownId = own.map((c) => (COMPETENCIES[c]?.name || c).toLowerCase()).join(' dan ');
    const ownEn = own.map((c) => (COMPETENCIES[c]?.name_en || COMPETENCIES[c]?.name || c).toLowerCase()).join(' and ');
    let matchReason = own.length
      ? `Jurusan ${m.name} banyak memakai kebiasaan ${ownId}, yang termasuk kekuatan teratasmu.`
      : `Jurusan ${m.name} banyak memakai kebiasaan ${topCompNamesId.toLowerCase()}. Kebiasaan itu belum menonjol di jawabanmu, jadi coba dulu kegiatannya sebelum memutuskan.`;
    let matchReason_en = own.length
      ? `${m.name_en} relies a lot on ${ownEn}, which is among your top strengths.`
      : `${m.name_en} relies a lot on ${topCompNamesEn.toLowerCase()}. That does not stand out in your answers yet, so try the activities first before deciding.`;

    if (m.id === 'hum_sastra') {
      matchReason = `Jawabanmu menunjukkan kamu sangat menghargai sastra, cerita, makna di balik tulisan, dan budaya dari banyak negara, tanpa terpaku pada satu bahasa asing. Jurusan Sastra memberi ruang luas untuk menjelajahi keindahan bahasa dan budaya dunia.`;
      matchReason_en = `Your responses demonstrate a strong appreciation for world literature, narrative hermeneutics, and cross-cultural perspectives without restricting you to a single foreign language. The general Literature discipline provides a comprehensive platform for aesthetic and global civilizational inquiry.`;
    } else if (m.id === 'hum_sastra_indonesia') {
      matchReason = `Pola jawabanmu menunjukkan ketertarikan pada kekayaan bahasa, tradisi menulis cerita, dan karya sastra Indonesia. Jurusan Sastra Indonesia (Sasindo) tempat yang pas untuk mengasah kepekaanmu bercerita dan memahami budaya sendiri.`;
      matchReason_en = `Your responses reflect deep interest in Indonesian linguistics, storytelling, and national literature. Indonesian Literature (Sasindo) provides an authentic environment to nurture your narrative sensitivity and national cultural insight.`;
    } else if (m.id === 'edu_pend_bhs_asing') {
      matchReason = `Jawabanmu menunjukkan kamu pandai berbahasa dan senang menjelaskan serta menemani orang lain belajar. Jurusan Pendidikan Bahasa Asing adalah tempat yang pas untuk memadukan kemampuan berbahasa dengan mengajar.`;
      matchReason_en = `Your responses reflect a strong combination of language communication skills and a natural inclination to explain, mentor, and guide others. Foreign Language Education offers the ideal platform to unite linguistic proficiency with pedagogical leadership.`;
    }

    const supportingProfileDimensions = [
      COMPETENCIES[m.primaryCompetencies[0]]?.name || 'Penalaran Utama',
      m.primaryCompetencies[1] ? (COMPETENCIES[m.primaryCompetencies[1]]?.name || 'Analisis Pendukung') : 'Pola Berpikir Kritis',
      'Refleksi & Konfirmasi Probing Pilihan'
    ];

    const supportingProfileDimensions_en = [
      COMPETENCIES[m.primaryCompetencies[0]]?.name_en || 'Primary Strength',
      m.primaryCompetencies[1] ? (COMPETENCIES[m.primaryCompetencies[1]]?.name_en || 'Complementary Skill') : 'Critical Inquiry',
      'Probing Reflection Signals'
    ];

    const reflectiveDisclaimer = 'Rekomendasi ini adalah titik awal untuk menjelajah, berdasarkan pola jawabanmu saat ini, bukan keputusan akhir tentang masa depanmu. Tetap terbuka untuk belajar dan menemukan hal baru!';
    const reflectiveDisclaimer_en = 'This recommendation serves as an initial exploratory doorway based on your current response patterns, not a definitive decree on your life direction. Stay curious, adaptable, and open to continuous discovery!';

    return {
      majorId: m.id,
      tier: 'primary' as const,
      tierLabel: 'Rekomendasi 1 — Kesesuaian Utama (Primary Fit)',
      tierLabel_en: 'Recommendation 1 — Primary Fit',
      tierDescription: 'Jurusan yang paling dekat dengan kombinasi minat, pola berpikir, dan kemampuan yang kamu tunjukkan.',
      tierDescription_en: 'The academic major aligning closest with your dominant combination of interests, cognitive habits, and demonstrated abilities.',
      majorName: m.name,
      majorName_en: m.name_en,
      category: m.category,
      category_en: m.category_en,
      disciplineCluster: m.disciplineCluster,
      disciplineCluster_en: m.disciplineCluster_en,
      cluster: m.subCluster,
      cluster_en: m.subCluster_en,
      whatIsStudied: m.whatIsStudied,
      whatIsStudied_en: m.whatIsStudied_en,
      topInstitutions: m.topInstitutions,
      matchScore: calculatedMatchScore,
      matchScoreExact: Math.min(98, Math.max(35, rawMatch)),
      matchReason,
      matchReason_en,
      supportingProfileDimensions,
      supportingProfileDimensions_en,
      developedCompetencies: m.keyCompetenciesDeveloped,
      developedCompetencies_en: m.keyCompetenciesDeveloped_en,
      careerOpportunities: m.careerOpportunities,
      careerOpportunities_en: m.careerOpportunities_en,
      thingsToExplore: m.thingsToExplore,
      thingsToExplore_en: m.thingsToExplore_en,
      reflectiveDisclaimer,
      reflectiveDisclaimer_en
    };
  }).sort((a, b) => (b.matchScoreExact - a.matchScoreExact) || (b.matchScore - a.matchScore));
  /* majors added in v122 are recommended only when the run asked the questions that mention them, so earlier results stay as they were;
     otherwise they are only listed in the catalogue (laterMajorMatches) */
  const heldBack = new Set(INDONESIAN_MAJORS_CATALOG.filter((m) => m.addedLater && !(funnel && m.id in funnel.majors)).map((m) => m.id));
  const rankedIndonesianMajors = allRankedMajors.filter((m) => !heldBack.has(m.majorId || ''));
  const laterMajorMatches = allRankedMajors.filter((m) => heldBack.has(m.majorId || ''));

  // 1) Primary Fit: Highest score overall
  const primaryMajorRaw = rankedIndonesianMajors[0];
  const primaryFit: CuratedPathwayItem = {
    ...primaryMajorRaw,
    tier: 'primary',
    tierLabel: 'Rekomendasi 1 — Kesesuaian Utama',
    tierLabel_en: 'Recommendation 1 — Primary Fit',
    tierDescription: 'Jurusan yang paling dekat dengan kombinasi minat, pola berpikir, dan kemampuan yang kamu tunjukkan.',
    tierDescription_en: 'The major aligning closest with your dominant combination of interests, cognitive habits, and demonstrated abilities.'
  };

  // 2) Alternative Pathway: Cross-disciplinary candidate from a DIFFERENT category or distinct cluster
  const bidOf = (x: any) => (funnel ? funnel.bidang[x.majorId] || '' : '');
  const alternativeCandidate = funnel ? (rankedIndonesianMajors.find((m: any) => bidOf(m) !== bidOf(primaryFit) && m.majorName !== primaryFit.majorName) || rankedIndonesianMajors[1]) : rankedIndonesianMajors.find(
    (m) => m.category !== primaryFit.category && m.cluster !== primaryFit.cluster && m.majorName !== primaryFit.majorName
  ) || rankedIndonesianMajors.find(
    (m) => m.category !== primaryFit.category && m.majorName !== primaryFit.majorName
  ) || rankedIndonesianMajors.find(
    (m) => m.cluster !== primaryFit.cluster && m.majorName !== primaryFit.majorName
  ) || rankedIndonesianMajors[1];

  const altTopCompNamesId = (INDONESIAN_MAJORS_CATALOG.find(x => x.name === alternativeCandidate.majorName)?.primaryCompetencies || [])
    .slice(0, 2)
    .map((c) => COMPETENCIES[c]?.name || c)
    .join(' serta ');
  const altTopCompNamesEn = (INDONESIAN_MAJORS_CATALOG.find(x => x.name === alternativeCandidate.majorName)?.primaryCompetencies || [])
    .slice(0, 2)
    .map((c) => COMPETENCIES[c]?.name_en || COMPETENCIES[c]?.name || c)
    .join(' and ');

  /* say how recommendation 2 really relates to recommendation 1 */
  const bn1 = bidOf(primaryFit), bn2 = bidOf(alternativeCandidate);
  const sameField = funnel ? !!bn1 && !!bn2 && bn1[0] === bn2[0] : primaryFit.disciplineCluster === alternativeCandidate.disciplineCluster;
  const altRelation = sameField
    ? `Jurusan ini masih serumpun dengan ${primaryFit.majorName}, tetapi yang dipelajari berbeda.`
    : `Jurusan ini datang dari rumpun yang berbeda dengan ${primaryFit.majorName}.`;
  const altRelation_en = sameField
    ? `It is in the same family of studies as ${primaryFit.majorName_en || primaryFit.majorName}, but you study different things.`
    : `It comes from a different family of studies than ${primaryFit.majorName_en || primaryFit.majorName}.`;

  const alternativePathway: CuratedPathwayItem = {
    ...alternativeCandidate,
    tier: 'alternative',
    tierLabel: 'Rekomendasi 2: Jalur Alternatif',
    tierLabel_en: 'Recommendation 2 — Alternative Pathway',
    tierDescription: 'Pilihan kedua yang juga dekat dengan pola jawabanmu.',
    tierDescription_en: 'A second choice that is also close to your answer pattern.',
    matchReason: `${altRelation} Kemampuan yang banyak dipakai di jurusan ini: ${altTopCompNamesId.toLowerCase()}.`,
    matchReason_en: `${altRelation_en} The skills this major uses most: ${altTopCompNamesEn.toLowerCase()}.`
  };

  // 3) Exploratory Pathway: Emerging, interdisciplinary, or applied vocational pathway
  const usedB = [bidOf(primaryFit), bidOf(alternativePathway)];
  /* v2: the second rumpun's best major when it is still a real fit (≥ 75% of recommendation 2), else the best major of a third bidang */
  const freeB = (m: any) => !usedB.includes(bidOf(m)) && m.majorName !== primaryFit.majorName && m.majorName !== alternativePathway.majorName;
  const fromR2 = funnel && funnel.rumpun2 ? rankedIndonesianMajors.find((m: any) => bidOf(m)[0] === funnel.rumpun2 && freeB(m)) : undefined;
  const exploratoryCandidate = funnel ? (
    (fromR2 && fromR2.matchScoreExact >= alternativePathway.matchScoreExact * 0.75 ? fromR2 : undefined) ||
    rankedIndonesianMajors.find(freeB) || rankedIndonesianMajors[2]) : rankedIndonesianMajors.find(
    (m) =>
      m.majorName !== primaryFit.majorName &&
      m.majorName !== alternativePathway.majorName &&
      m.cluster !== primaryFit.cluster &&
      m.cluster !== alternativePathway.cluster &&
      (m.category === 'Vokasi' ||
       m.cluster.includes('Arsitektur') ||
       m.cluster.includes('Kehutanan') ||
       m.cluster.includes('Pertanian') ||
       m.cluster.includes('Pendidikan') ||
       m.cluster.includes('Seni') ||
       m.majorName.toLowerCase().includes('biotek') ||
       m.majorName.toLowerCase().includes('digital') ||
       m.majorName.toLowerCase().includes('lingkungan') ||
       m.majorName.toLowerCase().includes('kebakaran') ||
       m.majorName.toLowerCase().includes('pangan') ||
       m.majorName.toLowerCase().includes('agro'))
  ) || rankedIndonesianMajors.find(
    (m) =>
      m.majorName !== primaryFit.majorName &&
      m.majorName !== alternativePathway.majorName &&
      (m.category === 'Vokasi' || m.category !== primaryFit.category)
  ) || rankedIndonesianMajors.find(
    (m) => m.majorName !== primaryFit.majorName && m.majorName !== alternativePathway.majorName
  ) || rankedIndonesianMajors[2];

  const expTopCompNamesId = (INDONESIAN_MAJORS_CATALOG.find(x => x.name === exploratoryCandidate.majorName)?.primaryCompetencies || [])
    .slice(0, 2)
    .map((c) => COMPETENCIES[c]?.name || c)
    .join(' dan ');
  const expTopCompNamesEn = (INDONESIAN_MAJORS_CATALOG.find(x => x.name === exploratoryCandidate.majorName)?.primaryCompetencies || [])
    .slice(0, 2)
    .map((c) => COMPETENCIES[c]?.name_en || COMPETENCIES[c]?.name || c)
    .join(' and ');

  const exploratoryPathway: CuratedPathwayItem = {
    ...exploratoryCandidate,
    tier: 'exploratory',
    tierLabel: 'Rekomendasi 3 — Jalur Eksplorasi',
    tierLabel_en: 'Recommendation 3 — Exploratory Pathway',
    tierDescription: 'Jurusan yang mungkin belum terpikir olehmu, tetapi masih nyambung dengan pola jawabanmu.',
    tierDescription_en: 'A pathway you might not have previously considered, yet possesses profound synergy with your latent potentials and response patterns.',
    matchReason: `Jalur ini dipilih untuk memancing rasa ingin tahumu. Jurusan ${exploratoryCandidate.majorName} (rumpun ${exploratoryCandidate.disciplineCluster}) mengarah ke pekerjaan yang memadukan ${expTopCompNamesId}.`,
    matchReason_en: `This exploratory pathway is designed around your intellectual curiosity and cognitive flexibility. Majoring in ${exploratoryCandidate.majorName_en} (${exploratoryCandidate.disciplineCluster_en || exploratoryCandidate.disciplineCluster}) unlocks applied future-facing careers integrating ${expTopCompNamesEn}.`
  };

  const curatedPathways: CuratedPathwayRecommendations = {
    primaryFit,
    alternativePathway,
    exploratoryPathway
  };

  // 3. Career Pathways calculation with Primary Major Alignment & 3-Tier Multi-Pathway Prioritization
  const scoredCareers = CAREER_PATHWAYS.map((cp) => {
    let totalScore = 0;
    cp.relevantCompetencies.forEach((cid) => {
      totalScore += scores[cid]?.normalizedScore || 0;
    });
    const avgScore = totalScore / (cp.relevantCompetencies.length || 1);

    // Check synergy with top DNA competencies
    let synergyBonus = 0;
    topN.forEach((topId) => {
      if (cp.relevantCompetencies.includes(topId)) {
        synergyBonus += 4;
      }
    });

    // Check alignment with primary curated major fit
    let majorAlignmentBonus = 0;
    const primCluster = primaryFit?.disciplineCluster || '';
    const primMajorName = (primaryFit?.majorName || '').toLowerCase();

    // 1. Direct supporting major presence in this career
    const hasDirectMajor = cp.supportingMajors.some((sm) => {
      const sName = sm.majorName.toLowerCase();
      return primMajorName.includes(sName) || sName.includes(primMajorName);
    });
    if (hasDirectMajor) {
      majorAlignmentBonus += 15;
    }

    // 2. Discipline cluster alignment
    if (primCluster.includes('Bahasa') || primCluster.includes('Sastra') || primCluster.includes('Linguistik')) {
      if (cp.id === 'career_language_media') majorAlignmentBonus += 25;
      else if (cp.id === 'career_people_ops') majorAlignmentBonus -= 12; // Prevent HR from displacing language/media
    } else if (primCluster.includes('Komputer') || primCluster.includes('Teknologi Informasi')) {
      if (cp.id === 'career_data_ai') majorAlignmentBonus += 22;
      else if (cp.id === 'career_creative_experience') majorAlignmentBonus += 12;
    } else if (primCluster.includes('Lingkungan') || primCluster.includes('Geografi') || primCluster.includes('Kebumian')) {
      if (cp.id === 'career_urban_environment') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Ekonomi') || primCluster.includes('Bisnis') || primCluster.includes('Manajemen')) {
      if (cp.id === 'career_fintech_strategy') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Kesehatan') || primCluster.includes('Kedokteran') || primCluster.includes('Hayati') || primCluster.includes('Pertanian')) {
      if (cp.id === 'career_health_tech') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Seni') || primCluster.includes('Desain')) {
      if (cp.id === 'career_creative_experience') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Hukum') || primCluster.includes('Sosial') || primCluster.includes('Politik') || primCluster.includes('Tata Kelola')) {
      if (cp.id === 'career_public_policy') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Psikologi') || primCluster.includes('Perilaku')) {
      if (cp.id === 'career_people_ops') majorAlignmentBonus += 25;
    } else if (primCluster.includes('Teknik') || primCluster.includes('Rekayasa')) {
      if (cp.id === 'career_urban_environment' || cp.id === 'career_data_ai') majorAlignmentBonus += 16;
    } else if (primCluster.includes('Alam') || primCluster.includes('Matematika')) {
      if (cp.id === 'career_data_ai') majorAlignmentBonus += 20;
      else if (cp.id === 'career_health_tech') majorAlignmentBonus += 14;
    }

    const matchScore = Math.min(99, Math.max(30, Math.round(avgScore + synergyBonus + majorAlignmentBonus)));

    return {
      id: cp.id,
      title: cp.title,
      title_en: cp.title_en || cp.title,
      cluster: cp.cluster,
      cluster_en: cp.cluster_en || cp.cluster,
      icon: cp.icon,
      headline: cp.headline,
      headline_en: cp.headline_en || cp.headline,
      exploratoryReason: cp.exploratoryReason,
      exploratoryReason_en: cp.exploratoryReason_en || cp.exploratoryReason,
      coreCompetencies: cp.coreCompetencies,
      coreCompetencies_en: cp.coreCompetencies_en || cp.coreCompetencies,
      workStyleAndEnvironment: cp.workStyleAndEnvironment,
      workStyleAndEnvironment_en: cp.workStyleAndEnvironment_en || cp.workStyleAndEnvironment,
      supportingMajors: cp.supportingMajors,
      alternativePathways: cp.alternativePathways,
      alternativePathways_en: cp.alternativePathways_en || cp.alternativePathways,
      matchScore
    };
  });

  const sortedCareers: CareerRecommendation[] = scoredCareers.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);

  // Categorized specific majors for the multi-cluster catalog section
  const recommendedSaintek = rankedIndonesianMajors
    .filter((m) => m.category === 'Saintek')
    .slice(0, 3)
    .map((m) => ({ id: m.majorName, name: m.majorName, name_en: m.majorName_en, matchScore: m.matchScore }));

  const recommendedSoshum = rankedIndonesianMajors
    .filter((m) => m.category === 'Soshum')
    .slice(0, 3)
    .map((m) => ({ id: m.majorName, name: m.majorName, name_en: m.majorName_en, matchScore: m.matchScore }));

  const recommendedInterdisciplinary = rankedIndonesianMajors
    .filter((m) => m.category === 'Kependidikan & Seni' || m.category === 'Vokasi' || m.category === 'Lintas Disiplin')
    .slice(0, 3)
    .map((m) => ({ id: m.majorName, name: m.majorName, name_en: m.majorName_en, matchScore: m.matchScore }));

  // 4. Individual SWOT Analysis Generation (Section 9)
  const swotStrengths = topN.slice(0, 3).map((cid) => {
    const comp = COMPETENCIES[cid];
    const evPoints = evidenceMap[cid] || [];
    const evCount = new Set(evPoints.map((e) => e.questionId)).size;
    const evQids = [...new Set(evPoints.map((e) => e.questionId))].slice(0, 3);
    const chosenLabels = evPoints.slice(0, 2).map((e) => `"${e.chosenLabel}"`).join(', ');

    return {
      title: `${comp.name}`,
      title_en: `${comp.name_en || comp.name}`,
      explanation: `${lc1(comp.shortDesc).replace(/^./, (c) => c.toUpperCase())}. Kebiasaan ini terlihat jelas di ${evCount} dari ${responses.length} jawabanmu${evCount < 3 ? ', jadi anggap dugaan awal' : ''}.`,
      explanation_en: `${(comp.shortDesc_en || comp.shortDesc).replace(/\.$/, '')}. This habit was clearly seen in ${evCount} of your ${responses.length} answers${evCount < 3 ? ', so treat it as a first guess' : ''}.`,
      evidence: evQids.length > 0 ? evQids : ['q01', 'q07'],
      development_action: `Dasar analisis: Terpilih pada ${chosenLabels || 'sejumlah pertanyaan'}. Saran pengembangan: Manfaatkan kekuatan ini sebagai jangkar utama dalam proyek mandiri maupun peran tim.`,
      development_action_en: `Analytical basis: Observed across multiple scenario choices. Growth advice: Leverage this competency as your primary anchor in projects and team responsibilities.`
    };
  });

  // Weaknesses (Constructive Areas to Grow / Untested Aspects)
  const lowestCompetencies = [...competencyIds]
    .filter((id) => !topN.includes(id))
    .sort((a, b) => scores[a].normalizedScore - scores[b].normalizedScore);

  const growthCandidate1 = lowestCompetencies[0] || 'persistence';
  const growthCandidate2 = lowestCompetencies[1] || 'structured';

  const swotWeaknesses = [
    {
      title: `Bisa Dilatih: ${COMPETENCIES[growthCandidate1].name}`,
      title_en: `Exploration Growth Area: ${COMPETENCIES[growthCandidate1].name_en || COMPETENCIES[growthCandidate1].name}`,
      explanation: `Dari pilihanmu saat ini, kebiasaan "${COMPETENCIES[growthCandidate1].name}" belum banyak kamu pakai atau bukan cara pertamamu. Ini bukan tanda tidak mampu; bagian ini masih sangat terbuka untuk dilatih.`,
      explanation_en: `Based on your current selections, ${(COMPETENCIES[growthCandidate1].name_en || COMPETENCIES[growthCandidate1].name).toLowerCase()} has not yet been extensively explored or chosen as your primary instinct. This is not a deficiency, but an open horizon to cultivate.`,
      evidence: ['q11', 'q15'],
      development_action: `Coba sedikit demi sedikit, lewat proyek kecil, kegiatan yang melatih hal ini: ${lc1(COMPETENCIES[growthCandidate1].shortDesc)}.`,
      development_action_en: `Try, bit by bit and through small projects, activities that train this: ${lc1(COMPETENCIES[growthCandidate1].shortDesc_en || COMPETENCIES[growthCandidate1].shortDesc)}.`
    },
    {
      title: `Perlu Diseimbangkan: ${COMPETENCIES[growthCandidate2].name}`,
      title_en: `Pacing Balance: ${COMPETENCIES[growthCandidate2].name_en || COMPETENCIES[growthCandidate2].name}`,
      explanation: `Kamu mungkin perlu mengimbangi kebiasaan cepat mencoba ide baru dengan hal ini: ${lc1(COMPETENCIES[growthCandidate2].shortDesc)}. Ini terutama penting saat menjalani proses bertahap yang butuh ketekunan.`,
      explanation_en: `You may benefit from balancing quick exploration of ideas with this: ${lc1(COMPETENCIES[growthCandidate2].shortDesc_en || COMPETENCIES[growthCandidate2].shortDesc)}. This matters especially when navigating multi-phase tasks that demand sustained methodical patience.`,
      evidence: ['q07', 'q13'],
      development_action: `Buat daftar tahapan kecil atau gunakan bantuan pengingat visual agar tidak merasa terbebani di tengah jalan.`,
      development_action_en: `Break large goals into small milestone checklists or visual cues to prevent mid-journey friction.`
    }
  ];

  // Opportunities: Real-world practical arenas matching their profile
  const swotOpportunities = [
    {
      title: `Proyek Kecil & Karya Sendiri`,
      title_en: `Portfolio Projects & Independent Mini-Research`,
      explanation: `Cara berpikirmu cocok dicoba lewat proyek nyata di luar jam sekolah, misalnya mengumpulkan hasil karyamu, menulis ulasan, atau membuat percobaan kecil bersama teman.`,
      explanation_en: `Your thinking profile thrives when applied to tangible self-directed initiatives, such as crafting a personal portfolio, publishing critical essays, or piloting community micro-projects.`,
      related_fields: sortedCareers.map((c) => c.title),
      related_fields_en: sortedCareers.map((c) => c.title_en || c.title),
      suggested_experiments: [
        'Bertanya langsung ke mahasiswa atau orang yang bekerja di bidang yang kamu minati',
        'Ikut kursus daring singkat untuk mencicipi mata kuliah yang terkait',
        'Membuat satu alat atau karya sederhana, lalu menunjukkannya ke teman'
      ],
      suggested_experiments_en: [
        'Interview an undergraduate student or practitioner in your target domain',
        'Take a short introductory online course to experience sample coursework',
        'Build and showcase a simple prototype or small project to peers'
      ]
    },
    {
      title: `Organisasi & Kegiatan Bersama Teman`,
      title_en: `Student Organizations & Collaborative Youth Forums`,
      explanation: `Ekstrakurikuler, kepanitiaan sekolah, atau komunitas remaja adalah tempat yang pas untuk mencoba mewujudkan ide bersama tim.`,
      explanation_en: `Extracurricular clubs, student councils, and youth forums provide an optimal proving ground to synthesize conceptual ideas with real team dynamics.`,
      related_fields: ['Kepemimpinan Sosial', 'Komunikasi Publik', 'Manajemen Inisiatif'],
      related_fields_en: ['Social Leadership', 'Public Communications', 'Initiative Governance'],
      suggested_experiments: [
        'Bergabung dalam kepanitiaan acara sekolah di divisi yang belum pernah kamu coba',
        'Memulai kelompok diskusi kecil tentang buku atau berita yang sedang ramai'
      ],
      suggested_experiments_en: [
        'Join a school event committee in a role or division you have never tried before',
        'Initiate a casual peer book club or discussion circle around current issues'
      ]
    }
  ];

  // Threats: External factors, social pressures, FOMO, information gaps
  const swotThreats = [
    {
      title: `Ikut-ikutan Tren & Tekanan dari Sekitar`,
      title_en: `External Hype & Social Expectations (FOMO)`,
      explanation: `Hati-hati tergoda memilih jurusan atau pekerjaan hanya karena sedang ramai dibicarakan teman atau dianggap bergengsi, tanpa mencocokkannya dengan dirimu sendiri.`,
      explanation_en: `A critical external factor to navigate is the temptation to pursue paths solely driven by peer trends, social prestige, or hype, without anchoring them in your genuine compass.`,
      mitigation: `Cara menghadapinya: bicarakan hasil ini dengan orang tua dan guru BK. Bandingkan isi pelajaran jurusannya, bukan hanya gengsi namanya.`,
      mitigation_en: `Mitigation strategy: Use this exploration compass to facilitate transparent dialogues with parents and BK counselors. Investigate actual curricula rather than brand prestige alone.`
    },
    {
      title: `Kurang Informasi tentang Dunia Kerja`,
      title_en: `Information Bottlenecks & Rigid Career Stereotypes`,
      explanation: `Banyak siswa mengira satu jurusan hanya bisa mengarah ke satu pekerjaan. Kalau gambaran tentang dunia kerja masih sempit, pilihan jadi terasa sedikit.`,
      explanation_en: `Many students encounter rigid myths that a specific major leads exclusively to one narrow career. Limited exposure to dynamic modern professions can artificially constrain your perceived options.`,
      mitigation: `Cara menghadapinya: lihat daftar jurusan di setiap bidang kerja pada hasil ini. Satu pekerjaan bisa dicapai dari banyak jurusan.`,
      mitigation_en: `Mitigation strategy: Consult the multi-pathway career maps in these results. Remember that modern professions welcome complementary backgrounds.`
    }
  ];

  const swotAnalysis = {
    strengths: swotStrengths,
    weaknesses: swotWeaknesses,
    opportunities: swotOpportunities,
    threats: swotThreats,
    disclaimer: 'Hasil ini adalah cermin awal berdasarkan jawabanmu hari ini, bukan vonis mutlak. Minat dan kemampuan selalu bisa bertumbuh seiring pengalaman dan obrolan bersama orang-orang yang mendukungmu.',
    disclaimer_en: 'This result is a starting mirror based on your choices today—not a final verdict. Your interests and skills keep growing through real experience and supportive conversations.'
  };

  // 5. Hybrid Insight, Transparent Evidence Trail, Grade-Level Stage Guidance & 1-Min Parent Summary
  const hybridInsight = buildHybridInsight(scores, sortedCompetencies);

  const topChosenBehaviors = topN
    .flatMap((cid) => {
      const evList = evidenceMap[cid] || [];
      const picked = evList[0];
      if (!picked) return [];
      const trans = EVERYDAY_COMPETENCY_TRANSLATIONS[cid];
      return [
        {
          questionId: picked.questionId,
          chapterTitle: picked.chapterTitle,
          chosenLabel: picked.chosenLabel,
          everydayMeaning: trans?.dailyHabit || COMPETENCIES[cid].shortDesc,
          everydayMeaning_en: trans?.dailyHabit_en || COMPETENCIES[cid].shortDesc_en || COMPETENCIES[cid].shortDesc,
          competencyId: cid,
          competencyName: trans?.everydayName || COMPETENCIES[cid].name,
          competencyName_en: trans?.everydayName_en || COMPETENCIES[cid].name_en || COMPETENCIES[cid].name,
        },
      ];
    })
    .slice(0, 4);

  const avoidedOrLessChosen = lowestCompetencies.slice(0, 2).map((cid) => {
    const trans = EVERYDAY_COMPETENCY_TRANSLATIONS[cid];
    return {
      competencyId: cid,
      competencyName: trans?.everydayName || COMPETENCIES[cid].name,
      competencyName_en: trans?.everydayName_en || COMPETENCIES[cid].name_en || COMPETENCIES[cid].name,
      everydayNote: `Jarang jadi pilihan pertamamu: ${lc1(COMPETENCIES[cid].shortDesc)}. Bukan berarti tidak mampu; bagian ini hanya butuh latihan dan energi lebih.`,
      everydayNote_en: `Rarely your first choice: ${lc1(COMPETENCIES[cid].shortDesc_en || COMPETENCIES[cid].shortDesc)}. That is not a lack of ability; it just takes more practice and energy.`,
    };
  });

  /* name the two highest habits together with the number of answers behind each */
  const support = (cid?: string) => new Set((evidenceMap[cid as CompetencyId] || []).map((e) => e.questionId)).size;
  const nameOf = (cid: string | undefined, en: boolean) => { const t = EVERYDAY_COMPETENCY_TRANSLATIONS[(cid || 'curiosity') as CompetencyId]; return en ? t.everydayName_en : t.everydayName; };
  const lead = topN.slice(0, 2);
  const thin = lead.some((c) => support(c) < 3);
  const plainSummary = lead.length
    ? `Dari ${responses.length} situasi yang kamu jawab, dua kebiasaan dengan nilai tertinggi adalah ${lead.map((c) => `"${nameOf(c, false)}" (terlihat jelas di ${support(c)} jawaban)`).join(' dan ')}.${thin ? ' Buktinya masih sedikit, jadi anggap ini dugaan awal.' : ''}`
    : `Dari ${responses.length} situasi yang kamu jawab, belum ada kebiasaan yang menonjol.`;
  const plainSummary_en = lead.length
    ? `Across the ${responses.length} situations you answered, your two highest-scoring habits are ${lead.map((c) => `"${nameOf(c, true)}" (clearly seen in ${support(c)} answer${support(c) === 1 ? '' : 's'})`).join(' and ')}.${thin ? ' The evidence is still thin, so treat this as a first guess.' : ''}`
    : `Across the ${responses.length} situations you answered, no habit stands out yet.`;

  const evidenceTrail = {
    topChosenBehaviors,
    avoidedOrLessChosen,
plainSummary,
    plainSummary_en,
  };

  const stageGuidance = buildStageGuidance(
    profile,
    scores,
    sortedCompetencies,
    primaryFit.majorName,
    primaryFit.majorName_en,
    learningPreference.primaryMode,
    [primaryFit, alternativePathway, exploratoryPathway].map((m) => ({ id: m.majorId, name: m.majorName, name_en: m.majorName_en }))
  );

  const parentSummary = buildParentSummary(
    profile,
    sortedCompetencies,
    learningPreference.title,
    learningPreference.title_en || learningPreference.title,
    stageGuidance,
    primaryFit.majorName,
    primaryFit.majorName_en
  );

  return {
    completedAt: new Date().toISOString(),
    userProfile: profile,
    assessmentVersion: "v2_30_questions_8_options_bilingual",
    scores,
    dna,
    whatWeNotice: uniqueNotices,
    whatWeNotice_en: uniqueNotices_en,
    insight,
    insight_en,
    growthEdge,
    growthEdge_en,
    areasToExplore: [...new Set(areasToExplore)],
    areasToExplore_en: [...new Set(areasToExplore_en)],
    totalResponsesCount: responses.length,
    learningPreference,
    careerPathways: sortedCareers,
    curatedPathways,
    allIndonesianMajorMatches: rankedIndonesianMajors,
    laterMajorMatches,
    recommendedSaintek,
    recommendedSoshum,
    recommendedInterdisciplinary,
    swotAnalysis,
    fieldRecommendations: [],
    interdisciplinaryDiscoveries: [],
    hybridInsight,
    parentSummary,
    evidenceTrail,
    stageGuidance,
  };
}
