import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import type { ClassId, RecentlyViewedItem, QuizScoreRecord, FeedbackSubmission, RecommendationFeedbackRecord, QuizQuestion, SpacedReviewItem, StudyPlanSettings, StudyStreak } from '../types';
import { safeGetItem, safeSetItem, safeRemoveItem } from '../utils/localStorage';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { api } from '../services/api';
import { LearningProgressContext, type ProgressStats } from './useLearningProgress';
import {
  EMPTY_STUDY_STREAK,
  applyStudyActivity,
  getEffectiveStreak,
  getLocalDateKey,
} from '../utils/studyStreak';

const STORAGE_KEYS = {
  COMPLETED_TOPICS: 'vidyapath_completed_topics_v2',
  RECENTLY_VIEWED: 'vidyapath_recently_viewed_v2',
  QUIZ_SCORES: 'vidyapath_quiz_scores_v2',
  RECOMMENDATION_FEEDBACK: 'vidyapath_recommendation_feedback_v1',
  REVIEW_ITEMS: 'vidyapath_review_items_v1',
  STUDY_PLAN: 'vidyapath_study_plan_v1',
  STUDY_STREAK: 'vidyapath_study_streak_v1',
  WELCOMED_USERS: 'vidyapath_welcomed_users_v1',
  SELECTED_CLASS: 'vidyapath_selected_class_v2',
  STUDENT_NAME: 'vidyapath_student_name_v2',
  FEEDBACK: 'vidyapath_feedback_submissions_v2',
  IS_LOGGED_IN: 'vidyapath_is_logged_in_v2',
  BACKEND_USER_ID: 'vidyapath_backend_user_id_v1',
};

export const LearningProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedInState] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [backendUserId, setBackendUserId] = useState(() => safeGetItem<string>(STORAGE_KEYS.BACKEND_USER_ID, ''));
  const [completedTopicArray, setCompletedTopicArray] = useState<string[]>(() =>
    safeGetItem<string[]>(STORAGE_KEYS.COMPLETED_TOPICS, [])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<RecentlyViewedItem[]>(() =>
    safeGetItem<RecentlyViewedItem[]>(STORAGE_KEYS.RECENTLY_VIEWED, [])
  );
  const [quizScores, setQuizScores] = useState<Record<string, QuizScoreRecord>>(() =>
    safeGetItem<Record<string, QuizScoreRecord>>(STORAGE_KEYS.QUIZ_SCORES, {})
  );
  const [recommendationFeedback, setRecommendationFeedback] = useState<Record<string, RecommendationFeedbackRecord>>(() =>
    safeGetItem<Record<string, RecommendationFeedbackRecord>>(STORAGE_KEYS.RECOMMENDATION_FEEDBACK, {})
  );
  const [reviewItems, setReviewItems] = useState<Record<string, SpacedReviewItem>>(() =>
    safeGetItem<Record<string, SpacedReviewItem>>(STORAGE_KEYS.REVIEW_ITEMS, {})
  );
  const [studyPlan, setStudyPlan] = useState<StudyPlanSettings>(() =>
    safeGetItem<StudyPlanSettings>(STORAGE_KEYS.STUDY_PLAN, { examDate: '', dailyMinutes: 60 })
  );
  const [studyStreak, setStudyStreak] = useState<StudyStreak>(() =>
    safeGetItem<StudyStreak>(STORAGE_KEYS.STUDY_STREAK, EMPTY_STUDY_STREAK)
  );
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [todayKey] = useState(() => getLocalDateKey());
  const [selectedClass, setSelectedClassState] = useState<ClassId>(() =>
    safeGetItem<ClassId>(STORAGE_KEYS.SELECTED_CLASS, '10')
  );
  const [studentName, setStudentNameState] = useState<string>(() =>
    safeGetItem<string>(STORAGE_KEYS.STUDENT_NAME, 'Aarav Sharma')
  );
  const [feedbackList, setFeedbackList] = useState<FeedbackSubmission[]>(() =>
    safeGetItem<FeedbackSubmission[]>(STORAGE_KEYS.FEEDBACK, [
      {
        id: 'fb-demo-1',
        name: 'Mrs. S. Bannerjee',
        userType: 'Teacher',
        classLevel: '10',
        difficulty: 'Students get distracted by recommendation feeds on social video platforms.',
        suggestions: 'The structured A2Z sheet-like format prevents random skipping and helps verify chapter continuity.',
        submittedAt: '2026-10-08T14:30:00.000Z',
      },
    ])
  );

  // Purge legacy storage keys on mount so stale demo progress is completely removed
  useEffect(() => {
    try {
      localStorage.removeItem('vidyapath_completed_topics_v1');
      localStorage.removeItem('vidyapath_recently_viewed_v1');
      localStorage.removeItem('vidyapath_quiz_scores_v1');
      localStorage.removeItem('vidyapath_completed_topics');
      localStorage.removeItem('vidyapath_recently_viewed');
      localStorage.removeItem('vidyapath_quiz_scores');
    } catch {
      // ignore
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    safeSetItem(STORAGE_KEYS.COMPLETED_TOPICS, completedTopicArray);
  }, [completedTopicArray]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewed);
  }, [recentlyViewed]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.QUIZ_SCORES, quizScores);
  }, [quizScores]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.RECOMMENDATION_FEEDBACK, recommendationFeedback);
  }, [recommendationFeedback]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.REVIEW_ITEMS, reviewItems);
  }, [reviewItems]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.STUDY_PLAN, studyPlan);
  }, [studyPlan]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.STUDY_STREAK, studyStreak);
  }, [studyStreak]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.SELECTED_CLASS, selectedClass);
  }, [selectedClass]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.STUDENT_NAME, studentName);
  }, [studentName]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.FEEDBACK, feedbackList);
  }, [feedbackList]);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.IS_LOGGED_IN, isLoggedIn);
  }, [isLoggedIn]);

  const hydratedUserRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.auth.getMe().then((profile) => {
      if (cancelled) return;
      if (profile?.id) {
        const storedUserId = safeGetItem<string>(STORAGE_KEYS.BACKEND_USER_ID, '');
        if (storedUserId !== profile.id) {
          setCompletedTopicArray([]);
          setRecentlyViewed([]);
          setQuizScores({});
          setRecommendationFeedback({});
          setReviewItems({});
          setStudyPlan({ examDate: '', dailyMinutes: 60 });
        }
        setBackendUserId(profile.id);
        setStudentNameState(profile.name);
        setSelectedClassState(profile.classLevel as ClassId);
        setIsLoggedInState(true);
      } else {
        setBackendUserId('');
        setIsLoggedInState(false);
      }
    }).finally(() => {
      if (!cancelled) setAuthLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    safeSetItem(STORAGE_KEYS.BACKEND_USER_ID, backendUserId);
  }, [backendUserId]);

  // Hydrate progress from Express backend when logged in (merges cleanly with localStorage)
  useEffect(() => {
    if (!isLoggedIn || !backendUserId) return;
    let cancelled = false;

    api.progress
      .getProgress(backendUserId)
      .then((remote) => {
        if (cancelled) return;
        hydratedUserRef.current = backendUserId;
        if (!remote) return;

        if (Array.isArray(remote.completedTopics) && remote.completedTopics.length > 0) {
          setCompletedTopicArray((prev) =>
            Array.from(new Set([...prev, ...(remote.completedTopics as string[])])),
          );
        }

        if (remote.quizScores && typeof remote.quizScores === 'object') {
          setQuizScores((prev) => {
            const merged = { ...prev };
            for (const [qId, rec] of Object.entries(
              remote.quizScores as Record<string, QuizScoreRecord>,
            )) {
              const localRec = merged[qId];
              if (!localRec || new Date(rec.date).getTime() > new Date(localRec.date).getTime()) {
                merged[qId] = { ...rec, quizId: rec.quizId || qId };
              }
            }
            return merged;
          });
        }

        if (Array.isArray(remote.recentlyViewed) && remote.recentlyViewed.length > 0) {
          setRecentlyViewed((prev) => {
            const byId = new Map<string, RecentlyViewedItem>();
            for (const item of [...prev, ...(remote.recentlyViewed as RecentlyViewedItem[])]) {
              if (!item?.topicId) continue;
              const existing = byId.get(item.topicId);
              if (!existing || item.timestamp > existing.timestamp) {
                byId.set(item.topicId, item);
              }
            }
            return [...byId.values()].sort((a, b) => b.timestamp - a.timestamp).slice(0, 8);
          });
        }

        if (remote.recommendationFeedback && typeof remote.recommendationFeedback === 'object') {
          setRecommendationFeedback((prev) => ({
            ...(remote.recommendationFeedback as Record<string, RecommendationFeedbackRecord>),
            ...prev,
          }));
        }

        if (remote.reviewItems && typeof remote.reviewItems === 'object') {
          setReviewItems((prev) => ({ ...(remote.reviewItems as Record<string, SpacedReviewItem>), ...prev }));
        }

        if (remote.studyPlan && typeof remote.studyPlan === 'object') {
          setStudyPlan(remote.studyPlan as StudyPlanSettings);
        }

        if (remote.studyStreak && typeof remote.studyStreak === 'object') {
          const remoteStreak = remote.studyStreak as StudyStreak;
          setStudyStreak((prev) => {
            const mergedDates = Array.from(
              new Set([...(prev.activeDates || []), ...(remoteStreak.activeDates || [])]),
            )
              .sort()
              .slice(-60);
            const lastDate =
              (prev.lastActiveDate || '') >= (remoteStreak.lastActiveDate || '')
                ? prev.lastActiveDate
                : remoteStreak.lastActiveDate;
            return {
              currentStreak: Math.max(prev.currentStreak || 0, remoteStreak.currentStreak || 0),
              longestStreak: Math.max(prev.longestStreak || 0, remoteStreak.longestStreak || 0),
              lastActiveDate: lastDate,
              activeDates: mergedDates,
            };
          });
        }
      })
      .catch(() => {
        hydratedUserRef.current = backendUserId;
      });

    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, backendUserId]);

  // Debounced full-state sync to Express backend (topics, quiz scores, history, active class)
  useEffect(() => {
    if (!isLoggedIn || hydratedUserRef.current !== backendUserId) return;
    const timer = window.setTimeout(() => {
      api.progress
        .syncProgress({
          userId: backendUserId,
          completedTopics: completedTopicArray,
          activeClass: selectedClass,
          quizScores,
          recentlyViewed,
          recommendationFeedback,
          reviewItems,
          studyPlan,
          studyStreak,
          updatedAt: new Date().toISOString(),
        })
        .catch(() => {});
    }, 300);

    return () => window.clearTimeout(timer);
  }, [
    isLoggedIn,
    backendUserId,
    completedTopicArray,
    selectedClass,
    quizScores,
    recentlyViewed,
    recommendationFeedback,
    reviewItems,
    studyPlan,
    studyStreak,
  ]);

  const recordStudyCheckIn = useCallback(() => {
    setStudyStreak((prev) => applyStudyActivity(prev, getLocalDateKey()));
  }, []);

  const effectiveStreak = useMemo(
    () => getEffectiveStreak(studyStreak, todayKey),
    [studyStreak, todayKey],
  );

  const dismissWelcomeModal = useCallback(() => {
    setShowWelcomeModal(false);
    const activeKey = backendUserId || 'demo-supervisor';
    const welcomed = safeGetItem<Record<string, boolean>>(STORAGE_KEYS.WELCOMED_USERS, {});
    if (!welcomed[activeKey]) {
      safeSetItem(STORAGE_KEYS.WELCOMED_USERS, { ...welcomed, [activeKey]: true });
    }
  }, [backendUserId]);

  const loginStudent = async (
    name: string,
    classId: ClassId,
    credentials: { username: string; password: string; createAccount: boolean },
  ) => {
    const profile = credentials.createAccount
      ? await api.auth.register({ username: credentials.username, password: credentials.password, name: name.trim(), classLevel: classId })
      : await api.auth.login({ username: credentials.username, password: credentials.password });
    if (!profile?.id) throw new Error('Account request failed. Check your details and try again.');

    hydratedUserRef.current = null;
    setCompletedTopicArray([]);
    setRecentlyViewed([]);
    setQuizScores({});
    setRecommendationFeedback({});
    setReviewItems({});
    setStudyPlan({ examDate: '', dailyMinutes: 60 });
    setStudyStreak(EMPTY_STUDY_STREAK);
    setBackendUserId(profile.id);
    setStudentNameState(profile.name);
    setSelectedClassState(profile.classLevel as ClassId);
    setIsLoggedInState(true);

    const welcomed = safeGetItem<Record<string, boolean>>(STORAGE_KEYS.WELCOMED_USERS, {});
    if (credentials.createAccount || !welcomed[profile.id]) {
      setShowWelcomeModal(true);
    }
  };

  const logoutStudent = () => {
    api.auth.logout().catch(() => {});
    setIsLoggedInState(false);
    setShowWelcomeModal(false);
    setBackendUserId('');
    hydratedUserRef.current = null;
  };

  const completedTopicIds = useMemo(() => new Set(completedTopicArray), [completedTopicArray]);

  const toggleTopicCompletion = (topicId: string): boolean => {
    const willComplete = !completedTopicIds.has(topicId);
    setCompletedTopicArray((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId],
    );
    if (willComplete) {
      recordStudyCheckIn();
    }
    // Sync with backend API
    api.progress.toggleTopic(backendUserId, topicId).catch(() => {});
    return willComplete;
  };

  const markTopicComplete = (topicId: string) => {
    setCompletedTopicArray((prev) => (prev.includes(topicId) ? prev : [...prev, topicId]));
    recordStudyCheckIn();
  };

  const markTopicIncomplete = (topicId: string) => {
    setCompletedTopicArray((prev) => prev.filter((id) => id !== topicId));
  };

  const isTopicCompleted = (topicId: string): boolean => {
    return completedTopicIds.has(topicId);
  };

  const recordTopicVisit = useCallback(
    (item: Omit<RecentlyViewedItem, 'timestamp'> & { timestamp?: number }) => {
      const entry: RecentlyViewedItem = {
        ...item,
        timestamp: item.timestamp ?? Date.now(),
      };
      setRecentlyViewed((prev) => {
        const filtered = prev.filter((it) => it.topicId !== entry.topicId);
        return [entry, ...filtered].slice(0, 8); // Keep last 8 viewed
      });
    },
    [],
  );

  const saveQuizScore = useCallback((quizId: string, score: number, total: number, missedConcepts: string[] = [], missedQuestionIds: string[] = []) => {
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    setQuizScores((prev) => ({
      ...prev,
      [quizId]: {
        quizId,
        score,
        total,
        percentage,
        date: new Date().toISOString(),
        missedConcepts,
        missedQuestionIds,
      },
    }));
    recordStudyCheckIn();
  }, [recordStudyCheckIn]);

  const queueQuestionsForReview = useCallback((questions: QuizQuestion[], sourceQuizId: string) => {
    const dueAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    setReviewItems((previous) => {
      const next = { ...previous };
      for (const question of questions) {
        if (!question?.id) continue;
        next[question.id] = {
          question,
          sourceQuizId,
          concept: question.keyConcept || question.questionText.slice(0, 80),
          dueAt: previous[question.id]?.dueAt || dueAt,
          intervalDays: previous[question.id]?.intervalDays || 1,
          repetitions: previous[question.id]?.repetitions || 0,
        };
      }
      return next;
    });
  }, []);

  const gradeReviewQuestion = useCallback((questionId: string, recalled: boolean) => {
    setReviewItems((previous) => {
      const item = previous[questionId];
      if (!item) return previous;
      const intervalDays = recalled ? Math.min(item.intervalDays * 2, 30) : 1;
      const dueAt = new Date(Date.now() + intervalDays * 24 * 60 * 60 * 1000).toISOString();
      return {
        ...previous,
        [questionId]: {
          ...item,
          intervalDays,
          repetitions: recalled ? item.repetitions + 1 : 0,
          dueAt,
          lastReviewedAt: new Date().toISOString(),
        },
      };
    });
    recordStudyCheckIn();
  }, [recordStudyCheckIn]);

  const updateStudyPlan = useCallback(
    (settings: StudyPlanSettings) => {
      const nextDays = Array.isArray(settings.completedRoutineDays)
        ? settings.completedRoutineDays
        : [];
      const prevLen = studyPlan.completedRoutineDays?.length || 0;
      setStudyPlan({
        ...settings,
        examDate: settings.examDate,
        dailyMinutes: Math.min(240, Math.max(15, Math.round(settings.dailyMinutes || 60))),
        weakSubjects: Array.isArray(settings.weakSubjects) ? settings.weakSubjects : [],
        weakTopicsNote: settings.weakTopicsNote ?? '',
        targetGoal: settings.targetGoal ?? 'boards-90',
        preferredFocus: settings.preferredFocus ?? 'balanced',
        studyDaysPerWeek: Math.min(7, Math.max(3, settings.studyDaysPerWeek || 6)),
        completedRoutineDays: nextDays,
      });
      if (nextDays.length > prevLen) {
        recordStudyCheckIn();
      }
    },
    [recordStudyCheckIn, studyPlan.completedRoutineDays],
  );

  const recordRecommendationFeedback = (recommendationId: string, status: RecommendationFeedbackRecord['status']) => {
    setRecommendationFeedback((previous) => ({
      ...previous,
      [recommendationId]: { status, date: new Date().toISOString() },
    }));
  };

  const setSelectedClass = (cls: ClassId) => {
    setSelectedClassState(cls);
  };

  const setStudentName = (name: string) => {
    setStudentNameState(name);
  };

  // Dynamic progress calculations
  const getChapterProgress = (chapterId: string): ProgressStats => {
    let total = 0;
    let completed = 0;

    for (const classKey in CURRICULUM_DATA) {
      const subjects = CURRICULUM_DATA[classKey as ClassId];
      for (const sub of subjects) {
        const chapter = sub.chapters.find((ch) => ch.id === chapterId);
        if (chapter) {
          total = chapter.topics.length;
          completed = chapter.topics.filter((t) => completedTopicIds.has(t.id)).length;
          return {
            completed,
            total,
            percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
          };
        }
      }
    }

    return { completed: 0, total: 0, percentage: 0 };
  };

  const getSubjectProgress = (subjectId: string, classId: ClassId): ProgressStats => {
    const subjects = CURRICULUM_DATA[classId] || [];
    const subject = subjects.find((s) => s.id === subjectId);
    if (!subject) return { completed: 0, total: 0, percentage: 0 };

    let total = 0;
    let completed = 0;

    for (const chapter of subject.chapters) {
      total += chapter.topics.length;
      completed += chapter.topics.filter((t) => completedTopicIds.has(t.id)).length;
    }

    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  };

  const getClassProgress = (classId: ClassId): ProgressStats => {
    const subjects = CURRICULUM_DATA[classId] || [];
    let total = 0;
    let completed = 0;

    for (const sub of subjects) {
      for (const ch of sub.chapters) {
        total += ch.topics.length;
        completed += ch.topics.filter((t) => completedTopicIds.has(t.id)).length;
      }
    }

    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  };

  const getOverallStats = () => {
    let totalAvailableTopics = 0;
    let totalCompletedTopics = 0;
    let totalChaptersCount = 0;
    let completedChaptersCount = 0;

    for (const classKey in CURRICULUM_DATA) {
      const subjects = CURRICULUM_DATA[classKey as ClassId];
      for (const sub of subjects) {
        for (const ch of sub.chapters) {
          totalChaptersCount += 1;
          const chTotal = ch.topics.length;
          const chCompleted = ch.topics.filter((t) => completedTopicIds.has(t.id)).length;
          totalAvailableTopics += chTotal;
          totalCompletedTopics += chCompleted;
          if (chTotal > 0 && chCompleted === chTotal) {
            completedChaptersCount += 1;
          }
        }
      }
    }

    const quizKeys = Object.keys(quizScores);
    const isPaperQuiz = (key: string) =>
      key.startsWith('paper-quiz-') || key.startsWith('predictable-quiz-');
    const chapterQuizKeys = quizKeys.filter((k) => !isPaperQuiz(k));
    const paperQuizKeys = quizKeys.filter(isPaperQuiz);

    const calcAvg = (keys: string[]) =>
      keys.length > 0
        ? Math.round(
            keys.reduce((acc, k) => acc + (quizScores[k]?.percentage || 0), 0) / keys.length,
          )
        : 0;

    return {
      totalCompletedTopics,
      totalAvailableTopics,
      completionPercentage:
        totalAvailableTopics > 0
          ? Math.round((totalCompletedTopics / totalAvailableTopics) * 100)
          : 0,
      completedChaptersCount,
      totalChaptersCount,
      quizzesAttemptedCount: quizKeys.length,
      averageQuizScore: calcAvg(quizKeys),
      chapterQuizzesAttempted: chapterQuizKeys.length,
      chapterAverageScore: calcAvg(chapterQuizKeys),
      paperQuizzesAttempted: paperQuizKeys.length,
      paperAverageScore: calcAvg(paperQuizKeys),
    };
  };

  const addFeedback = (submission: Omit<FeedbackSubmission, 'id' | 'submittedAt'>) => {
    const newEntry: FeedbackSubmission = {
      ...submission,
      id: `fb-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setFeedbackList((prev) => [newEntry, ...prev]);
    // Sync with backend API
    api.feedback.submit({
      name: submission.name,
      userType: submission.userType,
      classLevel: submission.classLevel || 'General',
      difficulty: submission.difficulty,
      suggestions: submission.suggestions,
    }).catch(() => {});
  };

  const resetAllProgress = () => {
    setCompletedTopicArray([]);
    setRecentlyViewed([]);
    setQuizScores({});
    setRecommendationFeedback({});
    setReviewItems({});
    setStudyPlan({ examDate: '', dailyMinutes: 60 });
    setStudyStreak(EMPTY_STUDY_STREAK);
    // Sync with backend API
    api.progress.resetProgress(backendUserId).catch(() => {});
  };

  const loadSupervisorDemoProfile = () => {
    // Reset to clean 0% state
    setCompletedTopicArray([]);
    setRecentlyViewed([]);
    setQuizScores({});
    setRecommendationFeedback({});
    setStudyStreak(EMPTY_STUDY_STREAK);
    setSelectedClassState('10');
    setBackendUserId('');
    setStudentNameState('Aarav Sharma');
    setIsLoggedInState(true);
    const welcomed = safeGetItem<Record<string, boolean>>(STORAGE_KEYS.WELCOMED_USERS, {});
    if (!welcomed['demo-supervisor']) {
      setShowWelcomeModal(true);
    }
    safeRemoveItem(STORAGE_KEYS.COMPLETED_TOPICS);
    safeRemoveItem(STORAGE_KEYS.RECENTLY_VIEWED);
    safeRemoveItem(STORAGE_KEYS.QUIZ_SCORES);
    safeRemoveItem(STORAGE_KEYS.RECOMMENDATION_FEEDBACK);
    safeRemoveItem(STORAGE_KEYS.REVIEW_ITEMS);
    safeRemoveItem(STORAGE_KEYS.STUDY_STREAK);
  };

  return (
    <LearningProgressContext.Provider
      value={{
        isLoggedIn,
        authLoading,
        loginStudent,
        logoutStudent,
        completedTopicIds,
        toggleTopicCompletion,
        isTopicCompleted,
        markTopicComplete,
        markTopicIncomplete,
        recentlyViewed,
        recordTopicVisit,
        quizScores,
        saveQuizScore,
        reviewItems,
        queueQuestionsForReview,
        gradeReviewQuestion,
        studyPlan,
        updateStudyPlan,
        studyStreak,
        effectiveStreak,
        recordStudyCheckIn,
        showWelcomeModal,
        dismissWelcomeModal,
        recommendationFeedback,
        recordRecommendationFeedback,
        selectedClass,
        setSelectedClass,
        studentName,
        setStudentName,
        getChapterProgress,
        getSubjectProgress,
        getClassProgress,
        getOverallStats,
        feedbackList,
        addFeedback,
        resetAllProgress,
        loadSupervisorDemoProfile,
      }}
    >
      {children}
    </LearningProgressContext.Provider>
  );
};
