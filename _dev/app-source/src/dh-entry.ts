/* Dermaga Harapan engine, bundled for the static site. Everything here comes from the app's own source. */
import { CHAPTERS } from './data/assessmentData';
import { COMPETENCIES } from './data/competenciesMeta';
import { calculateAssessmentResult, setFunnelBank } from './utils/scoringEngine';
import { ALL_CANONICAL_QUESTIONS, selectNextAdaptiveQuestion, evaluateAdaptiveSufficiency, CORE_QUESTIONS_COUNT, MIN_ADAPTIVE_QUESTIONS, MAX_ADAPTIVE_QUESTIONS } from './utils/adaptiveEngine';
import { ALL_NAVIGATION_BADGES, getEarnedNavigationBadges } from './utils/navigationBadges';
import { getOptionExplanation } from './data/optionExplanations';
import { SHORT_OPTION_LABELS } from './data/explanations/shortLabels';
import { DEMO_ARCHETYPES } from './data/demoProfiles';
import { DISCIPLINE_CLUSTERS, INDONESIAN_MAJORS_CATALOG } from './data/indonesianMajorsCatalog';
import { EVERYDAY_COMPETENCY_TRANSLATIONS, SMK_MAJORS_CATALOG, resolveEducationStage, getAllTargetChoiceOptions, evaluateTargetChoiceBridge } from './data/indonesianEducationGuidance';
import { MAJOR_SUBJECTS } from './data/majorSubjects';
import { LEARNING_STYLES } from './data/learningPreferencesData';
import { POTENTIAL_CATEGORIES, getCompetencyVisualGuide, getLearningStyleVisualGuide } from './utils/potentialVisualGuide';

(window as any).DHE = {
  CHAPTERS, COMPETENCIES, calculateAssessmentResult, setFunnelBank,
  ALL_CANONICAL_QUESTIONS, selectNextAdaptiveQuestion, evaluateAdaptiveSufficiency, CORE_QUESTIONS_COUNT, MIN_ADAPTIVE_QUESTIONS, MAX_ADAPTIVE_QUESTIONS,
  ALL_NAVIGATION_BADGES, getEarnedNavigationBadges, getOptionExplanation, SHORT_OPTION_LABELS, DEMO_ARCHETYPES,
  DISCIPLINE_CLUSTERS, INDONESIAN_MAJORS_CATALOG, EVERYDAY_COMPETENCY_TRANSLATIONS, SMK_MAJORS_CATALOG, resolveEducationStage,
  getAllTargetChoiceOptions, evaluateTargetChoiceBridge, MAJOR_SUBJECTS, LEARNING_STYLES, POTENTIAL_CATEGORIES, getCompetencyVisualGuide, getLearningStyleVisualGuide
};
