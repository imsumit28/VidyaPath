export type ClassId = '8' | '9' | '10' | '11' | '12';

export interface KeyConceptOrFormula {
  label: string;
  formulaOrRule: string;
  note?: string;
}

export interface StudyNoteSection {
  sectionTitle: string;
  content: string[];
  calloutBox?: {
    type: 'tip' | 'warning' | 'remember';
    title?: string;
    text: string;
  };
}

export interface PracticeQuestion {
  id: string;
  question: string;
  hint: string;
  solution: string;
  difficulty?: 'basic' | 'intermediate' | 'challenging';
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answerCheck: string;
}

export interface CommonMistake {
  mistake: string;
  whyItHappens: string;
  howToAvoid: string;
}

export interface TopicVerification {
  source: string;
  status: 'verified-core' | 'needs-textbook-check';
  note?: string;
}

export interface Topic {
  id: string;
  topicNumber: number;
  title: string;
  duration: string;
  description: string;
  videoUrl: string;
  videoEmbedId?: string;
  videoSourceNote?: string;
  objectives: string[];
  prerequisites?: string[];
  keyFormulasOrConcepts?: KeyConceptOrFormula[];
  studyNotes: StudyNoteSection[];
  workedExamples?: WorkedExample[];
  commonMistakes?: CommonMistake[];
  practiceQuestions?: PracticeQuestion[];
  recap?: string[];
  verification?: TopicVerification;
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  description: string;
  estimatedHours: number;
  hasQuiz: boolean;
  quizId?: string;
  topics: Topic[];
}

export type BookResourceCategory =
  | 'Core Textbook'
  | 'NCERT Exemplar'
  | 'Reference'
  | 'Question Bank'
  | 'Competitive Prep';

export interface BookResource {
  id: string;
  title: string;
  authors: string;
  publisher: string;
  category: BookResourceCategory;
  bestFor: string;
  officialUrl?: string;
  chapterFocus?: string;
}

export interface Subject {
  id: string;
  name: string;
  classId: ClassId;
  iconName: string;
  category: 'STEM' | 'Humanities' | 'Languages';
  color: string;
  description: string;
  books?: BookResource[];
  syllabus?: SyllabusMetadata;
  chapters: Chapter[];
}

export interface SyllabusMetadata {
  board: 'CBSE' | 'NCERT-aligned';
  academicSession: string;
  sourceUrl: string;
  reviewStatus: 'Official source linked; content audit pending';
}

export interface ClassInfo {
  id: ClassId;
  name: string;
  level: string;
  badge: string;
  description: string;
  targetFocus: string;
  subjectsCount: number;
}

export type QuizQuestionType =
  | 'MCQ'
  | 'Assertion-Reasoning'
  | 'Case-Study'
  | 'Competency'
  | 'PYQ';

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  solutionSteps?: string[];
  keyConcept?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  questionType?: QuizQuestionType;
  yearTag?: string;
  marks?: number;
  isPredictable?: boolean;
}

export interface Quiz {
  id: string;
  chapterId: string;
  chapterTitle: string;
  subjectName: string;
  classId: ClassId;
  description: string;
  passingScore: number;
  quizCategory?: 'chapter' | 'pyq' | 'mock' | 'predictable';
  durationMinutes?: number;
  questions: QuizQuestion[];
}

export interface QuestionTypologyItem {
  type: string;
  percentage: number;
  marksLabel: string;
  description: string;
}

export interface PredictableTopic {
  topic: string;
  chapter: string;
  frequency: string;
  questionFormat: string;
  marksPotential: string;
  tip: string;
}

export interface ExamPaperSection {
  name: string;
  marksPerQuestion: number;
  questionCount: number;
  totalMarks: number;
  focus: string;
}

export interface ExamPaperSampleQuestion {
  qNo: string;
  section: string;
  type: string;
  marks: number;
  question: string;
  keyPoints: string[];
}

export interface ExamPaper {
  id: string;
  title: string;
  kind: 'PYQ' | 'Mock Paper';
  year: string;
  classId: ClassId;
  subjectId: string;
  subjectName: string;
  totalMarks: number;
  questionCount: number;
  questionCountSource?: string;
  patternUrl?: string;
  duration: string;
  quizId: string;
  summary: string;
  sections: ExamPaperSection[];
  sampleQuestions: ExamPaperSampleQuestion[];
}

export interface RecentlyViewedItem {
  topicId: string;
  topicTitle: string;
  chapterId: string;
  chapterTitle: string;
  subjectId: string;
  subjectName: string;
  classId: ClassId;
  timestamp: number;
}

export interface QuizScoreRecord {
  quizId: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
  missedConcepts?: string[];
  missedQuestionIds?: string[];
}

export interface SpacedReviewItem {
  question: QuizQuestion;
  sourceQuizId: string;
  concept: string;
  dueAt: string;
  intervalDays: number;
  repetitions: number;
  lastReviewedAt?: string;
}

export type StudyTargetGoal = 'boards-90' | 'pass-strong' | 'concept-foundation';
export type StudyFocusStyle = 'balanced' | 'practice-heavy' | 'revision-heavy';

export interface StudyPlanSettings {
  examDate: string;
  dailyMinutes: number;
  weakSubjects?: string[];
  weakTopicsNote?: string;
  targetGoal?: StudyTargetGoal;
  preferredFocus?: StudyFocusStyle;
  studyDaysPerWeek?: number;
  completedRoutineDays?: string[];
}

export interface StudyStreak {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  activeDates: string[];
}

export interface RecommendationFeedbackRecord {
  status: 'dismissed' | 'helpful';
  date: string;
}

export interface FeedbackSubmission {
  id: string;
  name?: string;
  userType: 'Student' | 'Teacher' | 'Parent' | 'Community Educator' | 'Supervisor/Reviewer' | 'Other';
  classLevel?: string;
  difficulty: string;
  suggestions: string;
  submittedAt: string;
}
