import { createContext, useContext } from 'react';
import type {
  ClassId,
  FeedbackSubmission,
  QuizScoreRecord,
  RecentlyViewedItem,
  RecommendationFeedbackRecord,
  QuizQuestion,
  SpacedReviewItem,
  StudyPlanSettings,
  StudyStreak,
} from '../types';
import type { EffectiveStreakView } from '../utils/studyStreak';

export interface ProgressStats {
  completed: number;
  total: number;
  percentage: number;
}

export interface OverallLearningStats {
  totalCompletedTopics: number;
  totalAvailableTopics: number;
  completionPercentage: number;
  completedChaptersCount: number;
  totalChaptersCount: number;
  quizzesAttemptedCount: number;
  averageQuizScore: number;
  chapterQuizzesAttempted: number;
  chapterAverageScore: number;
  paperQuizzesAttempted: number;
  paperAverageScore: number;
}

export interface LearningProgressContextType {
  isLoggedIn: boolean;
  authLoading: boolean;
  backendUserId: string;
  learningMode: 'video' | 'text';
  setLearningMode: (mode: 'video' | 'text') => void;
  checkedObjectives: Record<string, Record<number, boolean>>;
  toggleTopicObjective: (topicId: string, objectiveIndex: number) => void;
  loginStudent: (name: string, classId: ClassId, credentials: { username: string; password: string; createAccount: boolean }) => Promise<void>;
  logoutStudent: () => Promise<void>;
  completedTopicIds: Set<string>;
  toggleTopicCompletion: (topicId: string) => boolean;
  isTopicCompleted: (topicId: string) => boolean;
  markTopicComplete: (topicId: string) => void;
  markTopicIncomplete: (topicId: string) => void;
  recentlyViewed: RecentlyViewedItem[];
  recordTopicVisit: (item: Omit<RecentlyViewedItem, 'timestamp'> & { timestamp?: number }) => void;
  quizScores: Record<string, QuizScoreRecord>;
  saveQuizScore: (
    quizId: string,
    score: number,
    total: number,
    missedConcepts?: string[],
    missedQuestionIds?: string[],
  ) => void;
  reviewItems: Record<string, SpacedReviewItem>;
  queueQuestionsForReview: (questions: QuizQuestion[], sourceQuizId: string) => void;
  gradeReviewQuestion: (questionId: string, recalled: boolean) => void;
  studyPlan: StudyPlanSettings;
  updateStudyPlan: (settings: StudyPlanSettings) => void;
  studyStreak: StudyStreak;
  effectiveStreak: EffectiveStreakView;
  recordStudyCheckIn: () => void;
  showWelcomeModal: boolean;
  dismissWelcomeModal: () => void;
  recommendationFeedback: Record<string, RecommendationFeedbackRecord>;
  recordRecommendationFeedback: (
    recommendationId: string,
    status: RecommendationFeedbackRecord['status'],
  ) => void;
  selectedClass: ClassId;
  setSelectedClass: (classId: ClassId) => void;
  studentName: string;
  setStudentName: (name: string) => void;
  getChapterProgress: (chapterId: string) => ProgressStats;
  getSubjectProgress: (subjectId: string, classId: ClassId) => ProgressStats;
  getClassProgress: (classId: ClassId) => ProgressStats;
  getOverallStats: () => OverallLearningStats;
  feedbackList: FeedbackSubmission[];
  addFeedback: (submission: Omit<FeedbackSubmission, 'id' | 'submittedAt'>) => void;
  resetAllProgress: () => void;
  loadSupervisorDemoProfile: () => void;
}

export const LearningProgressContext = createContext<LearningProgressContextType | undefined>(
  undefined,
);

export const useLearningProgress = (): LearningProgressContextType => {
  const context = useContext(LearningProgressContext);
  if (!context) {
    throw new Error('useLearningProgress must be used within a LearningProgressProvider');
  }
  return context;
};
