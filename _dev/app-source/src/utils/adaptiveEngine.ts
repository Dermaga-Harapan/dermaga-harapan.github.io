import { CHAPTERS } from '../data/assessmentData';
import {
  Chapter,
  QuestionItem,
  UserResponse,
  CompetencyId,
  AdaptiveSufficiencyStatus
} from '../types';
import { COMPETENCIES } from '../data/competenciesMeta';

export interface FlattenedQuestion {
  chapter: Chapter;
  question: QuestionItem;
  indexInChap: number;
}

export const CORE_QUESTIONS_COUNT = 10;
export const MIN_ADAPTIVE_QUESTIONS = 24;
export const MAX_ADAPTIVE_QUESTIONS = 30;

// All 30 questions flattened in their canonical catalog order
export const ALL_CANONICAL_QUESTIONS: FlattenedQuestion[] = (() => {
  const list: FlattenedQuestion[] = [];
  CHAPTERS.forEach((chap) => {
    chap.questions.forEach((q, idx) => {
      list.push({ chapter: chap, question: q, indexInChap: idx });
    });
  });
  return list;
})();

export const CORE_QUESTIONS: FlattenedQuestion[] = ALL_CANONICAL_QUESTIONS.slice(0, CORE_QUESTIONS_COUNT);
export const ADAPTIVE_POOL: FlattenedQuestion[] = ALL_CANONICAL_QUESTIONS.slice(CORE_QUESTIONS_COUNT);

/**
 * Audit and accumulate competency & sub-domain interest signals from past responses
 */
export function analyzeAccumulatedSignals(responses: UserResponse[]): {
  competencySignals: Record<CompetencyId, number>;
  tagFrequencies: Record<string, number>;
  topCompetencies: CompetencyId[];
  topTags: string[];
  answeredQIds: Set<string>;
} {
  const competencySignals: Record<CompetencyId, number> = {} as any;
  const tagFrequencies: Record<string, number> = {};
  const answeredQIds = new Set<string>();

  // Initialize all competencies to 0
  (Object.keys(COMPETENCIES) as CompetencyId[]).forEach((cid) => {
    competencySignals[cid] = 0;
  });

  const questionMap = new Map<string, QuestionItem>();
  ALL_CANONICAL_QUESTIONS.forEach(({ question }) => {
    questionMap.set(question.id, question);
  });

  responses.forEach((resp) => {
    answeredQIds.add(resp.questionId);
    const q = questionMap.get(resp.questionId);
    if (!q) return;

    resp.selectedOptionIds.forEach((optId) => {
      const opt = q.options.find((o) => o.id === optId);
      if (!opt) return;

      // Accumulate weights
      Object.entries(opt.weights).forEach(([cid, w]) => {
        const compId = cid as CompetencyId;
        competencySignals[compId] = (competencySignals[compId] || 0) + (w || 0);
      });

      // Accumulate tags
      if (opt.tags) {
        opt.tags.forEach((t) => {
          tagFrequencies[t] = (tagFrequencies[t] || 0) + 1;
        });
      }
    });
  });

  const topCompetencies = (Object.keys(competencySignals) as CompetencyId[])
    .filter((cid) => competencySignals[cid] > 0)
    .sort((a, b) => competencySignals[b] - competencySignals[a]);

  const topTags = Object.keys(tagFrequencies).sort(
    (a, b) => tagFrequencies[b] - tagFrequencies[a]
  );

  return {
    competencySignals,
    tagFrequencies,
    topCompetencies,
    topTags,
    answeredQIds,
  };
}

/**
 * Hybrid Adaptive Question Selection Algorithm
 * Tahap A: 10 pertanyaan inti (q01..q10)
 * Tahap B: Pendalaman minat spesifik (subbidang)
 * Tahap C: Eksplorasi alternatif lintas disiplin
 */
export function selectNextAdaptiveQuestion(
  responses: UserResponse[],
  orderedPathSoFar: FlattenedQuestion[] = []
): FlattenedQuestion | null {
  const answeredIds = new Set(responses.map((r) => r.questionId));

  // 1. Stage A: Serve core questions in order if any core question remains unanswered
  for (let i = 0; i < CORE_QUESTIONS_COUNT; i++) {
    const coreQ = CORE_QUESTIONS[i];
    if (!answeredIds.has(coreQ.question.id)) {
      return coreQ;
    }
  }

  // If maximum reached, no more questions
  if (answeredIds.size >= MAX_ADAPTIVE_QUESTIONS) {
    return null;
  }

  // 2. Stage B & C: Adaptive selection from pool
  const candidatePool = ADAPTIVE_POOL.filter((item) => !answeredIds.has(item.question.id));
  if (candidatePool.length === 0) {
    return null;
  }

  const { competencySignals, tagFrequencies, topCompetencies } =
    analyzeAccumulatedSignals(responses);

  const answeredCount = answeredIds.size;
  // Alternate every 3rd adaptive question to prioritize Cross-Disciplinary / Alternative Exploration (Tahap C)
  const isAlternativeExplorationTurn = (answeredCount - CORE_QUESTIONS_COUNT) % 3 === 2;

  // Identify unexplored or under-probed competency categories
  const categoriesPresent: Record<string, number> = {
    saintek: 0,
    soshum: 0,
    creative: 0,
    meta: 0,
  };
  Object.entries(competencySignals).forEach(([cid, score]) => {
    const meta = COMPETENCIES[cid as CompetencyId];
    if (meta && score > 0) {
      categoriesPresent[meta.category] += score;
    }
  });

  const leastExploredCategory = Object.entries(categoriesPresent).sort(
    (a, b) => a[1] - b[1]
  )[0][0];

  // Score each candidate question
  const scoredCandidates = candidatePool.map((candidate) => {
    let score = 0;
    const q = candidate.question;

    // Collect all competencies and tags touched by options in this candidate question
    const qCompetencies = new Set<CompetencyId>();
    const qTags = new Set<string>();

    q.options.forEach((opt) => {
      Object.keys(opt.weights).forEach((cid) => qCompetencies.add(cid as CompetencyId));
      (opt.tags || []).forEach((t) => qTags.add(t));
    });

    if (isAlternativeExplorationTurn) {
      // Tahap C: Exploration mode - reward candidate if it touches under-explored categories or cross-disciplinary bridges
      qCompetencies.forEach((cid) => {
        const meta = COMPETENCIES[cid];
        if (meta && meta.category === leastExploredCategory) {
          score += 25; // boost under-explored category
        }
        // Secondary strengths boost (positions 2, 3, 4)
        const compIndex = topCompetencies.indexOf(cid);
        if (compIndex >= 1 && compIndex <= 4) {
          score += 15;
        }
      });
    } else {
      // Tahap B: Sub-domain deep-dive mode - reward candidate if it refines top competencies & sub-track tags
      qCompetencies.forEach((cid) => {
        const compIndex = topCompetencies.indexOf(cid);
        if (compIndex === 0) {
          score += 35; // Primary fit depth
        } else if (compIndex === 1 || compIndex === 2) {
          score += 20; // Secondary fit depth
        }
      });

      // Reward matching tags (sub-domain exploration)
      qTags.forEach((t) => {
        if (tagFrequencies[t]) {
          score += 10;
        }
      });
    }

    // Add bonus for variety: prefer questions from chapters less frequently answered in adaptive stage
    const chapterMatchCount = orderedPathSoFar.filter(
      (item) => item.chapter.id === candidate.chapter.id
    ).length;
    score -= chapterMatchCount * 3;

    return {
      candidate,
      score,
    };
  });

  // Sort candidates by score descending, with deterministic tie-break by question id
  scoredCandidates.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.candidate.question.id.localeCompare(b.candidate.question.id);
  });

  return scoredCandidates[0]?.candidate || candidatePool[0];
}

/**
 * Quality-Controlled Stopping Boundary Evaluation
 * Checks all 5 information sufficiency criteria:
 * 1. Dimension coverage
 * 2. Evidence sufficiency
 * 3. Recommendation discriminability
 * 4. No over-concentration in a single dimension
 * 5. Key uncertainties resolved
 */
export function evaluateAdaptiveSufficiency(
  responses: UserResponse[]
): AdaptiveSufficiencyStatus {
  const answeredCount = responses.length;

  if (answeredCount < MIN_ADAPTIVE_QUESTIONS) {
    return {
      isSufficient: false,
      canStopEarly: false,
      dimensionCoverage: false,
      evidenceSufficiency: false,
      discriminability: false,
      notOverConcentrated: false,
      keyUncertaintiesResolved: false,
      answeredCount,
      summary: `Asesmen masih berada pada tahap pengumpulan data dasar (${answeredCount}/${MIN_ADAPTIVE_QUESTIONS} pertanyaan). Minimal 24 pertanyaan diperlukan untuk menjamin validitas profil.`,
    };
  }

  const { competencySignals, topCompetencies } = analyzeAccumulatedSignals(responses);

  // 1. Dimension Coverage: Check coverage across the 4 main clusters (saintek, soshum, creative, meta)
  const categoryCounts: Record<string, number> = {
    saintek: 0,
    soshum: 0,
    creative: 0,
    meta: 0,
  };
  Object.entries(competencySignals).forEach(([cid, val]) => {
    const cat = COMPETENCIES[cid as CompetencyId]?.category;
    if (cat && val > 0) {
      categoryCounts[cat] += val;
    }
  });

  // Coverage is met if all 4 categories have at least some signal (> 0) and at least 3 categories have robust signal (>= 4)
  const nonZeroCategories = Object.values(categoryCounts).filter((c) => c > 0).length;
  const robustCategories = Object.values(categoryCounts).filter((c) => c >= 4).length;
  const dimensionCoverage = nonZeroCategories >= 4 && robustCategories >= 3;

  // 2. Evidence Sufficiency: Total answered responses >= 24 with valid options selected
  const evidenceSufficiency = answeredCount >= MIN_ADAPTIVE_QUESTIONS;

  // 3. Recommendation Discriminability: Difference between rank 1 and rank 3 competency >= 4 points
  const topScore1 = topCompetencies[0] ? competencySignals[topCompetencies[0]] : 0;
  const topScore3 = topCompetencies[2] ? competencySignals[topCompetencies[2]] : 0;
  const discriminability = (topScore1 - topScore3) >= 4;

  // 4. Not Over-Concentrated: Top 1 competency does not hog more than 40% of the entire accumulated score
  const totalScoreSum = Object.values(competencySignals).reduce((a, b) => a + b, 0);
  const top1Ratio = totalScoreSum > 0 ? topScore1 / totalScoreSum : 0;
  const notOverConcentrated = top1Ratio <= 0.40;

  // 5. Key Uncertainties Resolved: Top 2 competencies are established with at least 8 points each
  const topScore2 = topCompetencies[1] ? competencySignals[topCompetencies[1]] : 0;
  const keyUncertaintiesResolved = topScore1 >= 10 && topScore2 >= 8;

  const isSufficient =
    dimensionCoverage &&
    evidenceSufficiency &&
    discriminability &&
    notOverConcentrated &&
    keyUncertaintiesResolved;

  const canStopEarly = isSufficient || answeredCount >= MAX_ADAPTIVE_QUESTIONS;

  let summary = '';
  if (isSufficient) {
    summary = `Kecukupan informasi terpenuhi (${answeredCount} pertanyaan). Profil minat, pola berpikir, dan kompetensimu sudah memiliki bukti yang konsisten dan terdistribusi seimbang.`;
  } else if (answeredCount >= MAX_ADAPTIVE_QUESTIONS) {
    summary = `Batas maksimum asesmen tercapai (30 pertanyaan). Seluruh data telah terkumpul untuk analisis komprehensif.`;
  } else {
    const missing: string[] = [];
    if (!dimensionCoverage) missing.push('cakupan lintas bidang masih perlu diperluas');
    if (!discriminability) missing.push('pembedaan antara minat dominan masih perlu diperjelas');
    if (!notOverConcentrated) missing.push('profil terlalu terkonsentrasi pada satu aspek saja');
    if (!keyUncertaintiesResolved) missing.push('bukti pendukung kompetensi utama masih perlu diperkuat');
    summary = `Eksplorasi berlanjut (${answeredCount}/30 pertanyaan): ${missing.join(', ')}.`;
  }

  return {
    isSufficient,
    canStopEarly,
    dimensionCoverage,
    evidenceSufficiency,
    discriminability,
    notOverConcentrated,
    keyUncertaintiesResolved,
    answeredCount,
    summary,
  };
}
