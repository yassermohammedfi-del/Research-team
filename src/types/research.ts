export type Language = 'en' | 'ar';
export type ThemeMode = 'light' | 'dark';

export type AppRoute =
  | '/'
  | '/chapter/1'
  | '/chapter/2'
  | '/chapter/3'
  | '/chapter/4'
  | '/chapter/5'
  | '/references'
  | '/team'
  | '/admin';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface StudentMember {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  assignedChapterId: number;
}

export interface CustomSection {
  id: string;
  targetPage: 'home' | 'chapter1' | 'chapter2' | 'chapter3' | 'chapter4' | 'chapter5';
  title: LocalizedText;
  body: LocalizedText;
  imageUrl?: string;
  imageCaption?: LocalizedText;
}

export interface ChapterCmsData {
  id: number;
  route: AppRoute;
  shortLabel: LocalizedText;
  title: LocalizedText;
  officialQuestion: LocalizedText;
  summary: LocalizedText;
  readingFocus: LocalizedText;
  introHeading: LocalizedText;
  introBody: LocalizedText;
  imageUrl: string;
  imageCaption: LocalizedText;
  assignedStudentId: string;
  hidden?: boolean;
}

export interface ReferenceItem {
  id: string;
  title: string;
  publisher: string;
  year: string;
  url: string;
  category: 'Intel' | 'IBM' | 'IEA' | 'SPEC' | 'IEEE' | 'NASA' | 'Hardware Docs';
  supportsAxis: LocalizedText;
  annotation: LocalizedText;
}

export interface SiteCmsConfig {
  brandName: string;
  officialTitle: LocalizedText;
  mainQuestion: LocalizedText;
  courseContext: LocalizedText;
  ministryContext: LocalizedText;
  heroIntro: LocalizedText;
  heroImageUrl: string;
  heroImageCaption: LocalizedText;
  objectiveTitle: LocalizedText;
  objectiveBody: LocalizedText;
  methodologyTitle: LocalizedText;
  methodologyBody: LocalizedText;
  hiddenBuiltInBlocks: string[];
  students: StudentMember[];
  chapters: ChapterCmsData[];
  customSections: CustomSection[];
  references: ReferenceItem[];
  updatedAt: string;
}

export interface TimelineEra {
  id: string;
  yearMarker: number;
  period: LocalizedText;
  title: LocalizedText;
  imageUrl?: string;
  componentScale: LocalizedText;
  representativeExample: LocalizedText;
  exampleSpecs: LocalizedText;
  performanceShift: LocalizedText;
  energyEfficiencyNote: LocalizedText;
  scientificExplanation: LocalizedText;
  sourceLabel: string;
}

export interface ProcessorMilestone {
  year: number;
  name: string;
  transistors: number;
  theoreticalMoore: number;
  nodeLabel: string;
  category: string;
}

export interface IeaEnergyPoint {
  year: string;
  yearAr: string;
  twh: number;
  type: 'observed' | 'projected';
  shareNote: LocalizedText;
}

export interface ServerSpecRow {
  dimension: LocalizedText;
  server2010: string;
  serverModern: string;
  analyticalNote: LocalizedText;
}

export interface AcceleratorComparisonRow {
  criterion: LocalizedText;
  cpu: LocalizedText;
  gpu: LocalizedText;
  tpu: LocalizedText;
}

export interface SurveyBreakdownItem {
  label: string;
  count: number;
}

export interface SurveySummary {
  totalParticipants: number;
  firstSubmissionAt: string | null;
  lastSubmissionAt: string | null;
  byRole: SurveyBreakdownItem[];
  byDailyHours: SurveyBreakdownItem[];
  byService: SurveyBreakdownItem[];
  byAiFrequency: SurveyBreakdownItem[];
  byAwareness: SurveyBreakdownItem[];
}

export interface TeamAssignmentItem {
  taskId: string;
  title: string;
  scope: string;
  assignedTo: string[];
  status: string;
  notes: string;
  updatedAt: string | null;
}
