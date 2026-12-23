export type CompetencyId =
  | 'analytical'
  | 'quantitative'
  | 'spatial'
  | 'systems'
  | 'scientific'
  | 'creative'
  | 'social'
  | 'communication'
  | 'structured'
  | 'reflective'
  | 'initiative'
  | 'adaptability'
  | 'persistence'
  | 'curiosity'
  | 'problem_solving'
  | 'leadership'
  | 'collaboration';

export interface CompetencyMeta {
  id: CompetencyId;
  name: string;
  name_en?: string;
  category: 'saintek' | 'soshum' | 'creative' | 'meta';
  iconName: string;
  shortDesc: string;
  shortDesc_en?: string;
  fullDesc: string;
  fullDesc_en?: string;
  color: string;
}

export type SignalLevel = 'strong' | 'emerging' | 'exploring' | 'untested';

export interface EvidencePoint {
  questionId: string;
  chapterNumber?: number;
  chapterTitle?: string;
  scenarioTitle?: string;
  scenarioSnippet?: string;
  chosenLabel: string;
  signalImpact?: string;
  signalWeight?: number;
  competencyId?: CompetencyId;
}

export type InteractionType =
  | 'scene-first-notice'
  | 'scene-action'
  | 'pattern-challenge'
  | 'spatial-challenge'
  | 'data-anomaly-challenge'
  | 'system-logic-challenge'
  | 'problem-preference-deck'
  | 'visual-cards'
  | 'ranking'
  | 'slider-reflection'
  | 'opportunity-matrix';

export interface OptionIndicators {
  interest?: number;
  ability?: number;
  experience?: number;
  thinking_style?: number;
  learning_preference?: number;
  curiosity?: number;
  collaboration?: number;
  adaptability?: number;
  persistence?: number;
  initiative?: number;
  problem_solving?: number;
  [key: string]: number | undefined;
}

export interface ChoiceOption {
  id: string;
  label: string;
  label_en?: string;
  description?: string;
  description_en?: string;
  iconName?: string;
  weights: Partial<Record<CompetencyId, number>>;
  evidenceNote: string;
  evidenceNote_en?: string;
  indicators?: OptionIndicators;
  tags?: string[];
  accentBadge?: string;
  accentBadge_en?: string;
}

export interface QuestionItem {
  id: string;
  chapterId: number;
  type: InteractionType;
  title: string;
  title_en?: string;
  contextPrompt: string;
  contextPrompt_en?: string;
  sceneEnvironment?: 'laboratory' | 'creative-studio' | 'engineering-workshop' | 'data-command' | 'nature-field' | 'social-forum' | 'classroom';
  options: ChoiceOption[];
  minSelect?: number;
  maxSelect?: number;
  // Specific puzzle data if applicable
  puzzleData?: {
    sequence?: (number | string)[];
    missingIndex?: number;
    explanation?: string;
    anomalySeries?: { x: string; valueA: number; valueB: number }[];
    systemNodes?: { id: string; label: string; status: 'ok' | 'fault' | 'idle'; isRootCause?: boolean }[];
    spatialAngles?: { id: string; rotation: string; isCorrectProjection?: boolean; label: string }[];
  };
}

export interface Chapter {
  id: number;
  number: string;
  title: string;
  title_en?: string;
  tagline: string;
  tagline_en?: string;
  description: string;
  description_en?: string;
  environmentTheme: string;
  environmentTheme_en?: string;
  questions: QuestionItem[];
}

export type ProbingContextType =
  | 'frequent'       // 1. Sering saya lakukan (cukup sering melakukan kegiatan ini)
  | 'occasional'     // 2. Pernah saya coba, tetapi tidak rutin (sudah pernah, tetapi tidak sering)
  | 'rare'           // 3. Jarang saya lakukan (hanya melakukannya sesekali)
  | 'uninterested'   // 4. Belum pernah dan belum ingin mencoba (belum pernah dan saat ini belum tertarik)
  | 'curious'        // 5. Belum pernah, tetapi tertarik mencoba (belum pernah, tetapi ingin mengetahui atau mencobanya)
  | 'proven'         // Legacy alias
  | 'curiosity'      // Legacy alias
  | 'experience'     // Legacy alias
  | 'inspired';      // Legacy alias

export interface AdaptiveSufficiencyStatus {
  isSufficient: boolean;
  canStopEarly: boolean;
  dimensionCoverage: boolean;
  evidenceSufficiency: boolean;
  discriminability: boolean;
  notOverConcentrated: boolean;
  keyUncertaintiesResolved: boolean;
  answeredCount: number;
  summary: string;
}

export interface UserResponse {
  questionId: string;
  selectedOptionIds: string[];
  sliderValue?: number;
  probingContext?: ProbingContextType;
  timestamp: number;
}

export type AssessmentSyncStatus = 'SAVED' | 'SAVING' | 'PENDING' | 'ERROR' | 'DISABLED';

export interface UserProfile {
  name: string;
  schoolName?: string;
  educationLevel?: 'SMP' | 'SMA' | 'SMK' | 'Lainnya';
  gradeLevel: 'SMP' | 'SMA-10' | 'SMA-11' | 'SMA-12' | 'SMK' | 'Gap Year / Mahasiswa' | 'Tamu Eksplorasi' | string;
  className?: string; // kelas/rombel, misal: XI-2, X-A
  aspiration?: string; // aspirasi singkat opsional (maks 300 karakter)
  language?: 'id' | 'en';
  privacyNoticeVersion?: string;
  privacyAcknowledgedAt?: string;
  submissionId?: string; // ID sesi sinkronisasi Google Sheets
  externalInfluences?: {
    parentPressure: number; // 1-5
    explorationFreedom: number; // 1-5
  };
  notes?: string;
}

export interface CompetencyScore {
  id: CompetencyId;
  competencyId?: CompetencyId;
  rawScore: number;
  maxPossibleScore?: number;
  normalizedScore: number; // 0 - 100
  signalLevel: SignalLevel;
  level?: SignalLevel;
  evidencePoints: EvidencePoint[];
}

export interface FieldRecommendation {
  id: string;
  title: string;
  category: 'Saintek' | 'Soshum' | 'Interdisipliner';
  cluster: string;
  headline: string;
  matchReason: string;
  matchScore: number;
  alignedSignals: CompetencyId[];
  whatMaySuitYou: string[];
  whatMayChallengeYou: string[];
  microExperiment: {
    title: string;
    duration: string;
    actionableStep: string;
    reflectionQuestion: string;
  };
  sampleMajors: string[];
}

export interface InterdisciplinaryPair {
  id: string;
  title: string;
  competencyA: CompetencyId;
  competencyB: CompetencyId;
  conceptTitle: string;
  synthesisNarrative: string;
  fields: string[];
  experimentIdea: string;
}


export interface SpecificMajorResult {
  id: string;
  name: string;
  name_en?: string;
  matchScore: number;
  matchScoreExact?: number;
}

export interface LearningPreferenceResult {
  optionId: string;
  label: string;
  label_en?: string;
  title: string;
  title_en?: string;
  primaryMode: string;
  primaryMode_en?: string;
  shortDescription: string;
  shortDescription_en?: string;
  studyTips: string[];
  studyTips_en?: string[];
  reflectiveNote: string;
  reflectiveNote_en?: string;
  workActivityAlignment: string;
  workActivityAlignment_en?: string;
}

export type RelevanceTier = 'direct' | 'related' | 'interdisciplinary';

export interface MajorPathwayComparison {
  majorName: string;
  majorName_en?: string;
  category: 'Saintek' | 'Soshum' | 'Interdisipliner';
  relevanceTier?: RelevanceTier;
  relevanceReason?: string;
  relevanceReason_en?: string;
  keyStrengths: string[];
  keyStrengths_en?: string[];
  uniqueFocus: string;
  uniqueFocus_en?: string;
  typicalActivities: string[];
  typicalActivities_en?: string[];
  additionalCompetenciesNeeded: string[];
  additionalCompetenciesNeeded_en?: string[];
}

export interface CareerRecommendation {
  id: string;
  title: string;
  title_en?: string;
  cluster: string;
  cluster_en?: string;
  icon: string;
  headline: string;
  headline_en?: string;
  exploratoryReason: string;
  exploratoryReason_en?: string;
  coreCompetencies: string[];
  coreCompetencies_en?: string[];
  workStyleAndEnvironment: string;
  workStyleAndEnvironment_en?: string;
  supportingMajors: MajorPathwayComparison[];
  alternativePathways?: string;
  alternativePathways_en?: string;
  matchScore: number;
}

export interface SwotItem {
  title: string;
  title_en?: string;
  explanation: string;
  explanation_en?: string;
  evidence?: string[];
  development_action?: string;
  development_action_en?: string;
  related_fields?: string[];
  related_fields_en?: string[];
  suggested_experiments?: string[];
  suggested_experiments_en?: string[];
  mitigation?: string;
  mitigation_en?: string;
}

export interface SwotAnalysis {
  strengths: SwotItem[];
  weaknesses: SwotItem[];
  opportunities: SwotItem[];
  threats: SwotItem[];
  disclaimer: string;
  disclaimer_en?: string;
}

export interface CuratedPathwayItem {
  majorId?: string;
  tier: 'primary' | 'alternative' | 'exploratory';
  tierLabel: string;
  tierLabel_en: string;
  tierDescription: string;
  tierDescription_en: string;
  majorName: string;
  majorName_en: string;
  category: string;
  category_en: string;
  cluster: string;
  cluster_en: string;
  disciplineCluster?: string;
  disciplineCluster_en?: string;
  whatIsStudied: string;
  whatIsStudied_en: string;
  topInstitutions: string[];
  matchScore: number;
  matchReason: string;
  matchReason_en: string;
  supportingProfileDimensions: string[];
  supportingProfileDimensions_en: string[];
  developedCompetencies: string[];
  developedCompetencies_en: string[];
  careerOpportunities: string[];
  careerOpportunities_en: string[];
  thingsToExplore: string;
  thingsToExplore_en: string;
  reflectiveDisclaimer: string;
  reflectiveDisclaimer_en: string;
}

export interface CuratedPathwayRecommendations {
  primaryFit: CuratedPathwayItem;
  alternativePathway: CuratedPathwayItem;
  exploratoryPathway: CuratedPathwayItem;
}

export type EducationStagePhase = 'smp' | 'sma_early' | 'sma_final';

export type RiasecCode = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface HybridRiasecSignal {
  code: RiasecCode;
  label: string;
  label_en: string;
  everydayMeaning: string;
  everydayMeaning_en: string;
  score: number;
}

export interface HybridProfileInsight {
  riasecTop: HybridRiasecSignal[];
  workValue: {
    title: string;
    title_en: string;
    description: string;
    description_en: string;
  };
  scoreBalanceType: 'sharp_focus' | 'multi_potential' | 'broad_explorer';
  scoreBalanceHeadline: string;
  scoreBalanceHeadline_en: string;
  scoreBalanceNote: string;
  scoreBalanceNote_en: string;
  lowScoreGuidance: string;
  lowScoreGuidance_en: string;
}

export interface ParentSummaryData {
  whoChildIs: string;
  whoChildIs_en: string;
  fittingDirection: string;
  fittingDirection_en: string;
  howToSupportAtHome: string[];
  howToSupportAtHome_en: string[];
  parentReassurance: string;
  parentReassurance_en: string;
}

export interface EvidenceTrailBehavior {
  questionId: string;
  chapterTitle?: string;
  chosenLabel: string;
  everydayMeaning: string;
  everydayMeaning_en: string;
  competencyId: CompetencyId;
  competencyName: string;
  competencyName_en: string;
}

export interface EvidenceTrailLessChosen {
  competencyId: CompetencyId;
  competencyName: string;
  competencyName_en: string;
  everydayNote: string;
  everydayNote_en: string;
}

export interface EvidenceTrailSummary {
  topChosenBehaviors: EvidenceTrailBehavior[];
  avoidedOrLessChosen: EvidenceTrailLessChosen[];
  plainSummary: string;
  plainSummary_en: string;
}

export interface SmkMajorMatchItem {
  id: string;
  name: string;
  name_en: string;
  cluster: string;
  cluster_en: string;
  whyFit: string;
  whyFit_en: string;
  dailyPractice: string;
  dailyPractice_en: string;
  relatedWork: string[];
  relatedWork_en: string[];
  matchScore: number;
}

export interface SmpTrackRecommendation {
  recommendedTrack: 'SMA' | 'SMK' | 'SMA atau SMK';
  recommendedTrack_en: 'SMA (General High School)' | 'SMK (Vocational High School)' | 'SMA or SMK (Both Fit Well)';
  trackHeadline: string;
  trackHeadline_en: string;
  trackReasoning: string;
  trackReasoning_en: string;
  smaFocusNote: string;
  smaFocusNote_en: string;
  smkMajors: SmkMajorMatchItem[];
}

export interface SmaEarlySubjectItem {
  subject: string;
  subject_en: string;
  reason: string;
  reason_en: string;
}

export interface SmaEarlyGuidance {
  headline: string;
  headline_en: string;
  recommendedSubjects: SmaEarlySubjectItem[];
  extracurricularIdeas: string[];
  extracurricularIdeas_en: string[];
  earlyCollegeBridge: string;
  earlyCollegeBridge_en: string;
}

export interface WeeklyMicroExperiment {
  id: string;
  title: string;
  title_en: string;
  duration: string;
  duration_en: string;
  howToDoIt: string;
  howToDoIt_en: string;
  selfCheckQuestion: string;
  selfCheckQuestion_en: string;
}

export interface StageGuidance {
  phase: EducationStagePhase;
  phaseLabel: string;
  phaseLabel_en: string;
  smpTrack?: SmpTrackRecommendation;
  smaEarly?: SmaEarlyGuidance;
  recommendedSubjects?: SmaEarlySubjectItem[];
  subjectSource?: string;
  subjectSource_en?: string;
  smaFinalNote?: {
    headline: string;
    headline_en: string;
    pathOptions: { title: string; title_en: string; desc: string; desc_en: string }[];
  };
  weeklyExperiments: WeeklyMicroExperiment[];
}

export interface AssessmentResult {
  completedAt: string;
  userProfile: UserProfile;
  assessmentVersion: string;
  scores: Record<CompetencyId, CompetencyScore>;
  dna: { id: CompetencyId; name: string; description: string; name_en?: string; description_en?: string }[];
  whatWeNotice: string[];
  whatWeNotice_en?: string[];
  insight: string;
  insight_en?: string;
  growthEdge: string;
  growthEdge_en?: string;
  areasToExplore: string[];
  areasToExplore_en?: string[];
  totalResponsesCount: number;
  learningPreference?: LearningPreferenceResult;
  careerPathways?: CareerRecommendation[];
  curatedPathways?: CuratedPathwayRecommendations;
  allIndonesianMajorMatches?: CuratedPathwayItem[];
  laterMajorMatches?: CuratedPathwayItem[];
  recommendedSaintek: SpecificMajorResult[];
  recommendedSoshum: SpecificMajorResult[];
  recommendedInterdisciplinary: SpecificMajorResult[];
  swotAnalysis?: SwotAnalysis;
  fieldRecommendations?: FieldRecommendation[];
  interdisciplinaryDiscoveries?: InterdisciplinaryPair[];
  hybridInsight?: HybridProfileInsight;
  parentSummary?: ParentSummaryData;
  evidenceTrail?: EvidenceTrailSummary;
  stageGuidance?: StageGuidance;
}

export interface FeedbackData {
  relevanceRating: number; // 1-5
  whatFitBest: string;
  whatFeltOff: string;
  newDiscovery: string;
  fieldToExplore: string;
  timestamp: string;
}
