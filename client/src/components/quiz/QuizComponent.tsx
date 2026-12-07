import React, { useState, useMemo, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Award,
  ArrowRight,
  BookOpen,
  Sparkles,
  Flame,
  ShieldCheck,
  Zap,
  Target,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
} from 'lucide-react';
import type { Chapter, Quiz, Topic } from '../../types';
import { useLearningProgress } from '../../context/useLearningProgress';
import { Link, useNavigate } from 'react-router-dom';
import { analyzeQuizPerformance, findTopicForQuestion } from '../../utils/quizDiagnostics';
import { getSubjectBooks } from '../../data/subjectBooksData';

export type DifficultyLevel = 'all' | 'easy' | 'medium' | 'hard';
export type TimerPreset = 'off' | '15m' | '30m' | '60m' | '120m' | '180m';

const TIMER_PRESET_SECONDS: Record<TimerPreset, number> = {
  off: 0,
  '15m': 15 * 60,
  '30m': 30 * 60,
  '60m': 60 * 60,
  '120m': 120 * 60,
  '180m': 180 * 60,
};

function getPaperTimerPreset(minutes?: number): TimerPreset {
  if (!minutes || minutes <= 15) return '15m';
  if (minutes <= 30) return '30m';
  if (minutes <= 60) return '60m';
  if (minutes <= 120) return '120m';
  return '180m';
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface QuizComponentProps {
  quiz: Quiz;
  subjectId?: string;
  classId?: string;
  topics?: Topic[];
  chapters?: Chapter[];
  onFinish?: (score: number, total: number) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  quiz,
  subjectId,
  classId,
  topics = [],
  chapters = [],
  onFinish,
}) => {
  const navigate = useNavigate();
  const { saveQuizScore, queueQuestionsForReview } = useLearningProgress();

  // Test Type / Difficulty state
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('all');
  // State: selected answers for each question index in active pool
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  // Track if submitted
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  // Current active question index
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  // Missed-only drill mode
  const [missedOnlyIds, setMissedOnlyIds] = useState<string[] | null>(null);
  // Exam timer state (auto-enabled for PYQ, Mock, and Predictable board quizzes)
  const isBoardExamMode =
    quiz.quizCategory === 'pyq' ||
    quiz.quizCategory === 'mock' ||
    quiz.quizCategory === 'predictable';
  const initialExamTimer = isBoardExamMode ? getPaperTimerPreset(quiz.durationMinutes) : 'off';
  const timerOptions: TimerPreset[] = ['off', '15m', '30m', '60m', '120m', '180m'];
  const [timerPreset, setTimerPreset] = useState<TimerPreset>(initialExamTimer);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    TIMER_PRESET_SECONDS[initialExamTimer],
  );
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(isBoardExamMode);
  const [timedOut, setTimedOut] = useState<boolean>(false);

  // Group questions by difficulty
  const easyQuestions = useMemo(
    () => quiz.questions.filter((q) => q.difficulty === 'easy'),
    [quiz.questions]
  );
  const mediumQuestions = useMemo(
    () => quiz.questions.filter((q) => q.difficulty === 'medium'),
    [quiz.questions]
  );
  const hardQuestions = useMemo(
    () => quiz.questions.filter((q) => q.difficulty === 'hard'),
    [quiz.questions]
  );

  // Active question pool based on selected difficulty tier (or missed-only drill)
  const activeQuestions = useMemo(() => {
    const basePool =
      selectedDifficulty === 'easy'
        ? easyQuestions.length > 0
          ? easyQuestions
          : quiz.questions
        : selectedDifficulty === 'medium'
        ? mediumQuestions.length > 0
          ? mediumQuestions
          : quiz.questions
        : selectedDifficulty === 'hard'
        ? hardQuestions.length > 0
          ? hardQuestions
          : quiz.questions
        : quiz.questions;

    if (missedOnlyIds && missedOnlyIds.length > 0) {
      const idSet = new Set(missedOnlyIds);
      const filtered = basePool.filter((q) => idSet.has(q.id));
      if (filtered.length > 0) return filtered;
    }
    return basePool;
  }, [quiz.questions, selectedDifficulty, easyQuestions, mediumQuestions, hardQuestions, missedOnlyIds]);

  const totalQuestions = activeQuestions.length;
  const currentQuestion = activeQuestions[currentIndex] || activeQuestions[0];

  const resolvedTopics = useMemo(() => {
    if (topics.length > 0) return topics;
    return chapters.flatMap((ch) => ch.topics);
  }, [topics, chapters]);

  const topicChapterMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const ch of chapters) {
      for (const t of ch.topics) {
        map.set(t.id, ch.id);
      }
    }
    return map;
  }, [chapters]);

  const getTopicLearnPath = useCallback(
    (topic?: Topic) => {
      if (!classId || !subjectId) return undefined;
      if (!topic) return `/class/${classId}/${subjectId}`;
      const targetChapterId = topicChapterMap.get(topic.id) || quiz.chapterId;
      return `/learn/${classId}/${subjectId}/${targetChapterId}/${topic.id}`;
    },
    [classId, subjectId, topicChapterMap, quiz.chapterId],
  );

  const reviewTopic = useMemo(() => {
    if (!resolvedTopics.length || !currentQuestion) return undefined;
    return findTopicForQuestion(currentQuestion, resolvedTopics);
  }, [currentQuestion, resolvedTopics]);

  const reviewChapterTitle = useMemo(() => {
    if (!reviewTopic) return undefined;
    const chId = topicChapterMap.get(reviewTopic.id);
    return chapters.find((ch) => ch.id === chId)?.title;
  }, [reviewTopic, topicChapterMap, chapters]);

  // Dynamic pass benchmark based on difficulty
  const passBenchmark =
    selectedDifficulty === 'hard'
      ? 75
      : selectedDifficulty === 'medium'
      ? 70
      : quiz.passingScore || 60;

  const handleSwitchDifficulty = (level: DifficultyLevel) => {
    if (level === selectedDifficulty && !missedOnlyIds) return;
    setSelectedDifficulty(level);
    setMissedOnlyIds(null);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentIndex(0);
    setTimedOut(false);
    if (timerPreset !== 'off') {
      setRemainingSeconds(TIMER_PRESET_SECONDS[timerPreset]);
      setIsTimerRunning(true);
    }
  };

  const handleSelectTimerPreset = (preset: TimerPreset) => {
    setTimerPreset(preset);
    setTimedOut(false);
    if (preset === 'off') {
      setRemainingSeconds(0);
      setIsTimerRunning(false);
    } else {
      setRemainingSeconds(TIMER_PRESET_SECONDS[preset]);
      setIsTimerRunning(!isSubmitted);
    }
  };

  const handleSelectOption = useCallback((questionIdx: number, optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIdx]: optionIdx,
    }));
  }, [isSubmitted]);

  const calculateScore = useCallback(() => {
    let score = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score += 1;
      }
    });
    return score;
  }, [activeQuestions, selectedAnswers]);

  const handleSubmitQuiz = useCallback(() => {
    setIsSubmitted(true);
    setIsTimerRunning(false);
    const score = calculateScore();
    const quizRecordId =
      selectedDifficulty === 'all' ? quiz.id : `${quiz.id}-${selectedDifficulty}`;
    const missedQuestions = activeQuestions.filter((question, index) =>
      selectedAnswers[index] !== question.correctIndex
    );
    const conceptCounts = new Map<string, number>();
    missedQuestions.forEach((question) => {
      const concept = question.keyConcept?.trim() || findTopicForQuestion(question, resolvedTopics)?.title;
      if (concept) conceptCounts.set(concept, (conceptCounts.get(concept) || 0) + 1);
    });
    const missedConcepts = [...conceptCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([concept]) => concept);
    saveQuizScore(
      quizRecordId,
      score,
      totalQuestions,
      missedConcepts,
      missedQuestions.map((question) => question.id)
    );
    queueQuestionsForReview(missedQuestions, quiz.id);

    const percentage = Math.round((score / totalQuestions) * 100);
    if (percentage >= passBenchmark) {
      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
        });
      } catch (e) {
        console.warn('Confetti error:', e);
      }
    }

    if (onFinish) {
      onFinish(score, totalQuestions);
    }
  }, [activeQuestions, calculateScore, onFinish, passBenchmark, quiz.id, queueQuestionsForReview, resolvedTopics, saveQuizScore, selectedAnswers, selectedDifficulty, totalQuestions]);

  const handleRetryQuiz = () => {
    setMissedOnlyIds(null);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentIndex(0);
    setTimedOut(false);
    if (timerPreset !== 'off') {
      setRemainingSeconds(TIMER_PRESET_SECONDS[timerPreset]);
      setIsTimerRunning(true);
    }
  };

  const handleRetryMissedOnly = () => {
    const ids = activeQuestions
      .filter((q, idx) => selectedAnswers[idx] !== q.correctIndex)
      .map((q) => q.id);
    if (ids.length === 0) return;
    setMissedOnlyIds(ids);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentIndex(0);
    setTimedOut(false);
    if (timerPreset !== 'off') {
      setRemainingSeconds(TIMER_PRESET_SECONDS[timerPreset]);
      setIsTimerRunning(true);
    }
  };

  // Countdown tick for optional Exam Timer
  useEffect(() => {
    if (timerPreset === 'off' || !isTimerRunning || isSubmitted) return;

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            setTimedOut(true);
            handleSubmitQuiz();
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timerPreset, isTimerRunning, isSubmitted, handleSubmitQuiz]);

  const answeredCount = Object.keys(selectedAnswers).length;
  const allAnswered = activeQuestions.every((_, idx) => selectedAnswers[idx] !== undefined);
  const currentScore = calculateScore();
  const percentage = totalQuestions > 0 ? Math.round((currentScore / totalQuestions) * 100) : 0;
  const isPassed = percentage >= passBenchmark;
  const recommendedBooks = useMemo(() => {
    if (!classId || !subjectId) return [];
    const books = getSubjectBooks(classId as import('../../types').ClassId, subjectId);
    const preferred = percentage === 100
      ? ['NCERT Exemplar', 'Reference', 'Competitive Prep']
      : percentage < 70
        ? ['Core Textbook', 'NCERT Exemplar']
        : ['NCERT Exemplar', 'Reference'];
    return preferred.flatMap((category) => books.filter((book) => book.category === category)).slice(0, 2);
  }, [classId, percentage, subjectId]);
  const diagnostics = useMemo(() => isSubmitted
    ? analyzeQuizPerformance(activeQuestions, selectedAnswers, resolvedTopics, passBenchmark, currentScore)
    : null,
  [activeQuestions, currentScore, isSubmitted, passBenchmark, selectedAnswers, resolvedTopics]);
  const recommendedTopic = diagnostics?.focusAreas[0]?.title || quiz.chapterTitle;

  // Keyboard navigation: 1-4 for options, Left/Right arrows for questions
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is inside an input or textarea
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      if (!isSubmitted && ['1', '2', '3', '4'].includes(e.key)) {
        const optionIdx = parseInt(e.key, 10) - 1;
        if (currentQuestion && optionIdx < currentQuestion.options.length) {
          handleSelectOption(currentIndex, optionIdx);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter' && !isSubmitted && allAnswered) {
        handleSubmitQuiz();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [allAnswered, currentIndex, currentQuestion, handleSelectOption, handleSubmitQuiz, isSubmitted, totalQuestions]);

  const difficultyMeta = {
    easy: {
      name: 'Easy Test',
      badge: 'Foundational Recall',
      desc: 'Focuses on core definitions, direct axioms, and standard formula recognition.',
      icon: ShieldCheck,
    },
    medium: {
      name: 'Medium Test',
      badge: 'NCERT Board Standard',
      desc: 'Focuses on step-by-step problem-solving and standard textbook derivations.',
      icon: Zap,
    },
    hard: {
      name: 'Hard Test',
      badge: 'Exemplar Challenge',
      desc: 'Focuses on multi-step synthesis, edge cases, and high-weightage board patterns.',
      icon: Flame,
    },
    all: {
      name: 'Full Marathon',
      badge: 'All Difficulties',
      desc: 'Comprehensive chapter test spanning foundational recall to advanced exemplar challenges.',
      icon: Sparkles,
    },
  }[selectedDifficulty];

  const completionPercentage = Math.round((answeredCount / totalQuestions) * 100);

  return (
    <div className="space-y-6">
      {/* 1. Header: Clean Modern Educational Canvas Deck */}
      <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                {quiz.subjectName} •{' '}
                {quiz.quizCategory === 'pyq'
                  ? 'PYQ Paper Quiz'
                  : quiz.quizCategory === 'mock'
                  ? 'Mock Paper Quiz'
                  : quiz.quizCategory === 'predictable'
                  ? 'Most Predictable Quiz'
                  : 'Chapter Practice Quiz'}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-bold text-neutral-400">
                Class {quiz.classId}
              </span>
              {missedOnlyIds && (
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer"
                  title="Exit missed-questions drill and restore full test"
                >
                  <span>Missed-Only Drill ({activeQuestions.length} Qs)</span>
                  <span className="text-amber-400">✕</span>
                </button>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
              {quiz.chapterTitle}
            </h1>

            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              {difficultyMeta.desc}
            </p>
          </div>

          {/* Benchmark Info Card & Exam Timer */}
          <div className="bg-neutral-800/40 border border-neutral-800 rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center gap-4 shrink-0 shadow-2xs self-start lg:self-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold shrink-0">
                <Target className="w-5 h-5" />
            </div>
              <div>
                <span className="text-neutral-500 block text-[10px] uppercase font-bold tracking-wider">Active Pool</span>
                <span className="font-extrabold text-white text-sm">{totalQuestions} MCQs</span>
            </div>
            </div>
            <div className="h-9 w-px bg-neutral-800" />
            <div>
              <span className="text-neutral-500 block text-[10px] uppercase font-bold tracking-wider">Pass Benchmark</span>
              <span className="font-extrabold text-blue-400 text-sm">{passBenchmark}%</span>
            </div>
            <div className="h-9 w-px bg-neutral-800 hidden sm:block" />
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-neutral-500 text-[10px] uppercase font-bold tracking-wider">
                  Exam Timer
                </span>
            </div>
              <div className="flex items-center gap-1.5">
                {timerOptions.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSelectTimerPreset(preset)}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                      timerPreset === preset
                        ? 'bg-blue-600 text-white'
                        : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-700'
                    }`}
                  >
                    {preset === 'off' ? 'Untimed' : preset}
                  </button>
                ))}
                {timerPreset !== 'off' && (
                  <div className="flex items-center gap-1 ml-1">
                    <span
                      className={`font-mono text-xs font-extrabold px-2 py-0.5 rounded border ${
                        remainingSeconds <= 120
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                          : 'bg-neutral-900 text-sky-300 border-neutral-700'
                      }`}
                    >
                      {formatDuration(remainingSeconds)}
                    </span>
                    {!isSubmitted && (
                      <button
                        type="button"
                        onClick={() => setIsTimerRunning((r) => !r)}
                        className="p-1 rounded bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
                        title={isTimerRunning ? 'Pause timer' : 'Resume timer'}
                        aria-label={isTimerRunning ? 'Pause timer' : 'Resume timer'}
                      >
                        {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      </button>
                    )}
            </div>
                )}
            </div>
            </div>
          </div>
        </div>

        {/* 2. Segmented Difficulty Switcher Ribbon */}
        <div className="mt-5 pt-5 border-t border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-200 shrink-0">
            <Zap className="w-4 h-4 text-blue-400" />
            <span>Select Difficulty Tier:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-800 rounded-xl">
            {/* Easy Button */}
            <button
              onClick={() => handleSwitchDifficulty('easy')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDifficulty === 'easy'
                  ? 'bg-neutral-900 text-blue-400 shadow-xs ring-1 ring-neutral-800'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>Easy</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 font-mono font-bold">
                {easyQuestions.length}
              </span>
            </button>

            {/* Medium Button */}
            <button
              onClick={() => handleSwitchDifficulty('medium')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDifficulty === 'medium'
                  ? 'bg-neutral-900 text-blue-400 shadow-xs ring-1 ring-neutral-800'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>Medium</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 font-mono font-bold">
                {mediumQuestions.length}
              </span>
            </button>

            {/* Hard Button */}
            <button
              onClick={() => handleSwitchDifficulty('hard')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDifficulty === 'hard'
                  ? 'bg-neutral-900 text-blue-400 shadow-xs ring-1 ring-neutral-800'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-blue-400" />
              <span>Hard</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 font-mono font-bold">
                {hardQuestions.length}
              </span>
            </button>

            {/* All Questions Button */}
            <button
              onClick={() => handleSwitchDifficulty('all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDifficulty === 'all'
                  ? 'bg-neutral-900 text-blue-400 shadow-xs ring-1 ring-neutral-800'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>All MCQs</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 font-mono font-bold">
                {quiz.questions.length}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Exam Grid Layout (12 columns on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Active Question Canvas (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Score Summary Banner (If Submitted) */}
          {isSubmitted && (
            <div
              className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-5 animate-fade-in shadow-xs ${
                isPassed
                  ? 'bg-blue-500/15 border-blue-500/30 text-blue-100'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-100'
              }`}
            >
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-md ${
                    isPassed ? 'bg-blue-600' : 'bg-amber-600'
                  }`}
                >
                  <Award className="w-8 h-8" />
            </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h3 className="text-lg font-bold">
                      {isPassed
                        ? `Passed ${difficultyMeta.name}!`
                        : `Keep Practicing (${difficultyMeta.name})`}
                    </h3>
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-neutral-900 border border-current shadow-2xs">
                      {percentage}% ({currentScore}/{totalQuestions} Correct)
                    </span>
                    {timedOut && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-500/30">
                        Time Expired • Auto-Submitted
                      </span>
                    )}
            </div>
                  <p className="text-xs text-neutral-300 max-w-lg leading-relaxed">
                    {isPassed
                      ? `Great job! You achieved ${percentage}%, beating the ${passBenchmark}% pass benchmark. Review the explanations below or advance to the next level!`
                      : `You scored ${percentage}% (pass benchmark: ${passBenchmark}%). Review the verified textbook derivations below to strengthen your understanding.`}
                  </p>
                  <div className="mt-3 rounded-xl border border-white/10 bg-neutral-950/50 p-3 text-left">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200">Recommended next step</p>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-200">
                      {percentage === 100
                        ? hardQuestions.length > 0 && selectedDifficulty !== 'hard'
                          ? 'Perfect score. Move up to the harder question set to keep building mastery.'
                          : 'Perfect score. Try a different practice set for this chapter, then review the key ideas tomorrow.'
                        : percentage < 50
                          ? 'Revisit the lesson, practise easy questions, and retry this test. Work through missed questions until the method is clear.'
                          : percentage < passBenchmark
                            ? 'Review the missed concepts, retry only the questions you missed, then take the full test again.'
                            : 'Strong result. Review any missed concepts, then try the next difficulty level.'}
                    </p>
                    {percentage < 70 && easyQuestions.length > 0 && selectedDifficulty !== 'easy' && (
                      <button type="button" onClick={() => handleSwitchDifficulty('easy')} className="mt-2 rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-blue-500">Start easy practice</button>
                    )}
                    {percentage < 100 && diagnostics?.focusAreas[0] && (
                      <p className="mt-1.5 text-[11px] text-neutral-400">First focus: {diagnostics.focusAreas[0].title} ({diagnostics.focusAreas[0].missedCount} missed)</p>
                    )}
                    {recommendedBooks.length > 0 && (
                      <div className="mt-3 border-t border-white/10 pt-3">
                        <p className="text-[11px] font-bold text-neutral-200">Book practice for {recommendedTopic}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {recommendedBooks.map((book) => (
                            <button key={book.id} type="button" onClick={() => navigate(`/class/${classId}/${subjectId}`)} className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1.5 text-left text-[11px] font-semibold text-blue-200 hover:bg-blue-500/20">
                              {book.title} <span className="text-blue-300/70">· {percentage === 100 ? 'challenge practice' : percentage < 70 ? 'build foundations' : 'stretch practice'}</span>
                            </button>
                          ))}
                        </div>
                        <p className="mt-2 text-[10px] text-neutral-500">Open Books &amp; Study Resources for publisher details and available links. Use the chapter matching {recommendedTopic}; exact exercise numbers are not available in the app.</p>
                      </div>
                    )}
                  </div>
                  {diagnostics && diagnostics.focusAreas.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block">
                        Focus on these parts ({diagnostics.missedPoints} missed):
                      </span>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                        {diagnostics.focusAreas.slice(0, 4).map((area) => {
                          const firstMissed = area.missedQuestions[0]?.question;
                          const missedIdx = firstMissed
                            ? activeQuestions.findIndex((q) => q.id === firstMissed.id)
                            : -1;
                          const learnHref = area.topic ? getTopicLearnPath(area.topic) : undefined;
                          return learnHref ? (
                            <Link
                              key={area.id}
                              to={learnHref}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30 transition-colors"
                            >
                              <span>{area.title}</span>
                              <span className="text-amber-400">({area.missedCount})</span>
                            </Link>
                          ) : (
                            <button
                              key={area.id}
                              type="button"
                              onClick={() => missedIdx >= 0 && setCurrentIndex(missedIdx)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30 transition-colors cursor-pointer"
                            >
                              <span>{area.title}</span>
                              <span className="text-amber-400">({area.missedCount})</span>
                            </button>
                          );
                        })}
            </div>
            </div>
                  )}
            </div>
            </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto justify-end">
                {isPassed && selectedDifficulty === 'easy' && mediumQuestions.length > 0 && (
                  <button
                    onClick={() => handleSwitchDifficulty('medium')}
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    <span>Level Up to Medium Test</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {isPassed && selectedDifficulty === 'medium' && hardQuestions.length > 0 && (
                  <button
                    onClick={() => handleSwitchDifficulty('hard')}
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    <span>Challenge Hard Test</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {diagnostics && diagnostics.missedPoints > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryMissedOnly}
                    className="inline-flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-xs font-bold px-4 py-2.5 rounded-xl border border-amber-500/40 transition-all shadow-xs cursor-pointer"
                  >
                    <Target className="w-3.5 h-3.5 text-amber-400" />
                    <span>Retry Missed Only ({diagnostics.missedPoints})</span>
                  </button>
                )}

                <button
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800/40 text-neutral-100 text-xs font-bold px-4 py-2.5 rounded-xl border border-neutral-700 transition-all shadow-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{missedOnlyIds ? 'Full Test' : 'Retry Test'}</span>
                </button>

                <Link
                  to={`/class/${quiz.classId}${subjectId ? `/${subjectId}` : ''}`}
                  className="inline-flex items-center gap-1.5 bg-neutral-800 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-xs"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Back to Chapters</span>
                </Link>
            </div>
            </div>
          )}

          {/* Main Question Card */}
          {currentQuestion && (
            <div className="bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xs overflow-hidden">
              {/* Progress bar across card top */}
              <div className="w-full bg-neutral-800 h-1.5 overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300 ease-out"
                  style={{ width: `${completionPercentage}%` }}
                />
            </div>

              {/* Mobile Question Quick Stepper Ribbon (visible on small screens) */}
              <div className="lg:hidden bg-neutral-800/40 px-4 py-2.5 border-b border-neutral-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 custom-scrollbar">
                  {activeQuestions.map((_, idx) => {
                    const answered = selectedAnswers[idx] !== undefined;
                    const isCorrect =
                      isSubmitted && selectedAnswers[idx] === activeQuestions[idx].correctIndex;
                    const isCurrent = idx === currentIndex;

                    let buttonClass = 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-neutral-800';

                    if (isCurrent) {
                      buttonClass = 'ring-2 ring-blue-500 bg-blue-600 text-white shadow-xs scale-105';
                    } else if (isSubmitted) {
                      buttonClass = isCorrect
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                        : 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold';
                    } else if (answered) {
                      buttonClass = 'bg-blue-500/10 text-blue-400 border-blue-500/40 font-bold';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-7 h-7 shrink-0 rounded-lg text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${buttonClass}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
            </div>
                <span className="text-[11px] font-bold text-neutral-400 shrink-0">
                  {answeredCount}/{totalQuestions}
                </span>
            </div>

              {/* Question Card Header */}
              <div className="px-4 sm:px-6 py-4 bg-neutral-800/40 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    Question {currentIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-neutral-900 text-neutral-200 border border-neutral-800 shadow-2xs">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        currentQuestion.difficulty === 'hard'
                          ? 'bg-rose-500'
                          : currentQuestion.difficulty === 'medium'
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                    />
                    <span>{currentQuestion.difficulty || 'medium'} difficulty</span>
                  </span>
                  {currentQuestion.questionType && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                      {currentQuestion.questionType}
                    </span>
                  )}
                  {currentQuestion.yearTag && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-900 text-neutral-300 border border-neutral-700">
                      {currentQuestion.yearTag}
                    </span>
                  )}
                  {currentQuestion.isPredictable && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      <Flame className="w-3 h-3" />
                      Predictable
                    </span>
                  )}
            </div>

                <span className="text-xs font-semibold text-neutral-400 hidden sm:inline">
                  {answeredCount} of {totalQuestions} answered
                </span>
            </div>

              {/* Question Text & Options */}
              <div className="p-6 sm:p-8 space-y-6">
                <h2 className="text-lg sm:text-xl font-bold text-white leading-snug whitespace-pre-line">
                  {currentQuestion.questionText}
                </h2>

                {/* Options List */}
                <div className="space-y-3">
                  {currentQuestion.options.map((option, optIdx) => {
                    const isSelected = selectedAnswers[currentIndex] === optIdx;
                    const isCorrectOption = currentQuestion.correctIndex === optIdx;

                    let optionStyle =
                      'border-neutral-800 hover:border-blue-500/50 hover:bg-blue-500/10 bg-neutral-900 text-neutral-100';

                    if (isSubmitted) {
                      if (isCorrectOption) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-500/10 text-emerald-200 font-semibold ring-2 ring-emerald-500/20';
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle =
                          'border-rose-500/50 bg-rose-500/10 text-rose-200 ring-2 ring-rose-400/20';
                      } else {
                        optionStyle =
                          'border-neutral-800 bg-neutral-800/40 text-neutral-500 opacity-60';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-blue-600 bg-blue-500/10 text-blue-100 font-bold ring-2 ring-blue-500/20 shadow-xs';
                    }

                    return (
                      <div
                        key={optIdx}
                        onClick={() => handleSelectOption(currentIndex, optIdx)}
                        className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3.5 text-xs sm:text-sm select-none ${optionStyle}`}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectOption(currentIndex, optIdx);
                          }
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-blue-600 text-white'
                                : 'bg-neutral-800 text-neutral-200'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="leading-relaxed font-medium">{option}</span>
            </div>

                        {/* Icon Indicator */}
                        <div className="shrink-0">
                          {isSubmitted ? (
                            isCorrectOption ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/20" />
                            ) : isSelected ? (
                              <XCircle className="w-5 h-5 text-rose-400 fill-rose-500/20" />
                            ) : null
                          ) : isSelected ? (
                            <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                              <Check className="w-3 h-3 stroke-[3]" />
            </div>
                          ) : null}
            </div>
            </div>
                    );
                  })}
            </div>

                {/* Verified Full Solution & Step-by-Step Breakdown (Visible on Submit) */}
                {isSubmitted && (
                  <div className="rounded-2xl border border-blue-500/30 bg-neutral-900 p-5 sm:p-6 space-y-4 animate-fade-in shadow-xs">
                    {/* Solution Header: Correct Option & Concept Badge */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-blue-500/30">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                          <CheckCircle2 className="w-5 h-5" />
            </div>
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-400 block">
                            {selectedAnswers[currentIndex] === currentQuestion.correctIndex
                              ? 'Your answer is correct'
                              : 'Let’s work through this one'}
                          </span>
                          <span className="text-xs sm:text-sm font-extrabold text-white">
                            Option {String.fromCharCode(65 + currentQuestion.correctIndex)}: {currentQuestion.options[currentQuestion.correctIndex]}
                          </span>
            </div>
            </div>

                      {currentQuestion.keyConcept && (
                        <span className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-neutral-900 text-blue-400 border border-blue-500/30 shadow-2xs">
                          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                          <span className="truncate max-w-[280px]">{currentQuestion.keyConcept}</span>
                        </span>
                      )}
            </div>

                    {selectedAnswers[currentIndex] !== currentQuestion.correctIndex && (
                      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-3">
                        <div className="flex items-start gap-2.5">
                          <Target className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <div className="space-y-1 min-w-0">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 block">
                              Focus on this part of the topic
                            </span>
                            <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                              {reviewTopic
                                ? `${reviewChapterTitle ? `${reviewChapterTitle} • ` : ''}${reviewTopic.title}`
                                : currentQuestion.keyConcept || quiz.chapterTitle}
                            </p>
                            <p className="text-xs text-neutral-200 leading-relaxed">
                              {reviewTopic?.studyNotes?.[0]?.sectionTitle
                                ? `Revisit section "${reviewTopic.studyNotes[0].sectionTitle}" — ${reviewTopic.description}`
                                : currentQuestion.keyConcept
                                ? `Focus on "${currentQuestion.keyConcept}": ${currentQuestion.explanation}`
                                : currentQuestion.explanation}
                            </p>
            </div>
            </div>

                        <div className="flex flex-wrap items-center gap-2 pl-6">
                          {classId && subjectId && (
                            <Link
                              to={getTopicLearnPath(reviewTopic) || `/class/${classId}/${subjectId}`}
                              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-neutral-900 px-3.5 py-2 text-xs font-bold text-amber-200 hover:bg-neutral-800 transition-colors"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                              {reviewTopic ? `Focus & Revise: ${reviewTopic.title}` : 'Open chapter roadmap'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                          {selectedDifficulty !== 'easy' && (
                            <button
                              type="button"
                              onClick={() => handleSwitchDifficulty('easy')}
                              className="inline-flex items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-bold text-neutral-200 hover:border-blue-500/40 transition-colors cursor-pointer"
                            >
                              Try an easier set
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
            </div>
            </div>
                    )}

                    {/* Step-by-Step Complete Solution Breakdown */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-neutral-100 uppercase tracking-wider">
                        <BookOpen className="w-4 h-4 text-blue-400" />
                        <span>Step-by-Step Complete Solution:</span>
            </div>

                      {currentQuestion.solutionSteps && currentQuestion.solutionSteps.length > 0 ? (
                        <div className="space-y-2.5">
                          {currentQuestion.solutionSteps.map((step, sIdx) => (
                            <div
                              key={sIdx}
                              className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xs text-xs sm:text-sm text-neutral-200 leading-relaxed"
                            >
                              <span className="w-6 h-6 rounded-lg bg-blue-500/10 text-blue-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 border border-blue-500/30">
                                {sIdx + 1}
                              </span>
                              <span className="flex-1 font-medium">{step}</span>
            </div>
                          ))}
            </div>
                      ) : (
                        <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 shadow-2xs text-xs sm:text-sm text-neutral-200 leading-relaxed font-medium">
                          {currentQuestion.explanation}
            </div>
                      )}
            </div>

                    {/* NCERT Examiner Note & Concept Summary */}
                    {currentQuestion.explanation && currentQuestion.solutionSteps && currentQuestion.solutionSteps.length > 0 && (
                      <div className="pt-2.5 text-xs text-neutral-300 border-t border-blue-500/30 flex items-start gap-2">
                        <HelpCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          <strong className="text-blue-200">NCERT Examiner Note:</strong> {currentQuestion.explanation}
                        </p>
            </div>
                    )}
            </div>
                )}

                {/* Navigation & Submit Footer */}
                <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                      disabled={currentIndex === 0}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl border border-neutral-800 text-neutral-200 hover:bg-neutral-800/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Previous</span>
                    </button>
                    <button
                      onClick={() =>
                        setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                      }
                      disabled={currentIndex === totalQuestions - 1}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl border border-neutral-800 text-neutral-200 hover:bg-neutral-800/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
            </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <span className="hidden sm:inline text-[11px] text-neutral-500 font-medium">
                      Keys 1–4 to pick, Enter to submit
                    </span>

                    {!isSubmitted ? (
                      <button
                        onClick={handleSubmitQuiz}
                        disabled={!allAnswered}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-neutral-800 disabled:text-neutral-600 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-all shadow-xs disabled:cursor-not-allowed cursor-pointer"
                      >
                        <span>
                          {allAnswered
                            ? `Submit ${difficultyMeta.name} Answers`
                            : `Answer all questions (${answeredCount}/${totalQuestions})`}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <div className="text-xs text-blue-400 font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Completed. Click palette to review any question.</span>
            </div>
                    )}
            </div>
            </div>
            </div>
            </div>
          )}

          {isSubmitted && diagnostics && (
            <section className="rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-500/10 to-neutral-900 p-5 sm:p-7 space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-blue-300">Performance debrief</span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">What affected your score</h2>
                  <p className="text-sm text-neutral-300 mt-2 max-w-2xl leading-relaxed">{diagnostics.primaryPattern}</p>
            </div>
                <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs font-bold text-neutral-200">
                  <Target className="w-3.5 h-3.5 text-blue-400" />
                  {percentage}% accuracy
                </span>
            </div>

              <div className="grid grid-cols-2 xl:grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500">Correct</span>
                  <p className="text-lg font-extrabold text-white mt-1">{currentScore}<span className="text-xs text-neutral-500 font-medium"> / {totalQuestions}</span></p>
            </div>
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500">Points lost</span>
                  <p className="text-lg font-extrabold text-rose-300 mt-1">{diagnostics.missedPoints}</p>
            </div>
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500">Pass gap</span>
                  <p className="text-lg font-extrabold text-amber-200 mt-1">
                    {isPassed ? 'Met' : `${diagnostics.neededCorrectToPass} more correct`}
                  </p>
            </div>
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500">Next session plan</span>
                  <p className="text-lg font-extrabold text-blue-200 mt-1">{diagnostics.missedPoints ? `${diagnostics.totalStudyMinutes} min` : '10 min review'}</p>
            </div>
            </div>

              <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xs font-bold text-neutral-100 uppercase tracking-wider">Accuracy by difficulty</h3>
                  <span className="text-[11px] text-neutral-500">Use this to choose what to practise next</span>
            </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {diagnostics.difficultyResults.map((result) => (
                    <div key={result.difficulty} className="rounded-lg bg-neutral-900 border border-neutral-800 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold capitalize text-neutral-200">{result.difficulty}</span>
                        <span className={`text-xs font-extrabold ${result.accuracy < 70 ? 'text-amber-300' : 'text-emerald-300'}`}>{result.accuracy}%</span>
            </div>
                      <p className="text-[11px] text-neutral-500 mt-1">{result.correct}/{result.questions} correct · {result.missed} to revisit</p>
                      <div className="h-1.5 rounded-full bg-neutral-800 mt-2 overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${result.accuracy}%` }} />
            </div>
            </div>
                  ))}
            </div>
            </div>

              {diagnostics.focusAreas.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1">
                    <div>
                      <h3 className="text-sm font-bold text-white">Priority focus areas</h3>
                      <p className="text-[11px] text-neutral-500 mt-1">Ranked by missed points and accuracy in each mapped area.</p>
            </div>
                    <span className="text-[11px] text-blue-300 font-semibold">{diagnostics.totalPracticeTarget} targeted practice questions</span>
            </div>

                  {diagnostics.focusAreas.map((area, index) => (
                    <details key={area.id} open={index === 0} className="group rounded-xl border border-neutral-800 bg-neutral-900/80 overflow-hidden">
                      <summary className="list-none cursor-pointer p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-xs font-extrabold text-blue-300 shrink-0">{index + 1}</span>
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-white">{area.title}</h4>
                            <p className="text-[11px] text-neutral-400 mt-1">
                              Missed {area.missedCount} of {area.questionCount} mapped questions · {area.accuracy}% area accuracy · about {area.impactPercentagePoints} points of this quiz’s accuracy
                            </p>
                            {area.concepts.length > 0 && <p className="text-[11px] text-blue-300 mt-1">Related concepts: {area.concepts.join(' · ')}</p>}
            </div>
            </div>
                        <div className="flex flex-wrap items-center gap-2 pl-10 lg:pl-0 shrink-0">
                          <span className="rounded-lg bg-neutral-800 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-200">{area.studyMinutes} min</span>
                          <span className="rounded-lg bg-neutral-800 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-200">{area.practiceTarget} questions</span>
                          {(area.topic || (classId && subjectId)) && <span className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-blue-200">{area.topic ? 'Lesson mapped' : 'Chapter roadmap'}</span>}
            </div>
                      </summary>
                      <div className="border-t border-neutral-800 divide-y divide-neutral-800/80">
                        {classId && subjectId && (
                          <div className="p-4">
                            <Link
                              to={getTopicLearnPath(area.topic) || `/class/${classId}/${subjectId}`}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3 py-2 text-[11px] font-bold text-white transition-colors"
                            >
                              {area.topic ? `Focus & Revise: ${area.topic.title}` : 'Open chapter roadmap'}
                              <ArrowRight className="w-3 h-3" />
                            </Link>
            </div>
                        )}
                        {area.missedQuestions.map((miss) => (
                          <div key={miss.question.id} className="p-4 space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider font-bold">
                              <span className="text-neutral-500">{miss.difficulty} question</span>
                              <span className="text-neutral-700">•</span>
                              <span className={miss.topicMatch === 'concept' ? 'text-emerald-300' : miss.topicMatch === 'question' ? 'text-amber-300' : 'text-neutral-500'}>
                                {miss.topicMatch === 'concept' ? 'Concept-tag match' : miss.topicMatch === 'question' ? 'Best-fit lesson from wording' : 'No direct lesson match'}
                              </span>
            </div>
                            <p className="text-xs sm:text-sm font-semibold text-neutral-100 leading-relaxed whitespace-pre-line">{miss.question.questionText}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                              <div className="rounded-lg bg-rose-500/5 border border-rose-500/15 p-2.5 text-rose-200"><span className="font-bold">Your answer: </span>{miss.question.options[miss.selectedAnswerIndex] || 'No answer recorded'}</div>
                              <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/15 p-2.5 text-emerald-200"><span className="font-bold">Correct answer: </span>{miss.question.options[miss.question.correctIndex]}</div>
            </div>
                            <p className="text-[11px] text-neutral-400 leading-relaxed"><span className="text-blue-300 font-bold">Correction: </span>{miss.question.explanation}</p>
                            <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-3 space-y-2">
                              <p className="text-[11px] font-bold text-blue-200">Your next study steps</p>
                              <p className="text-[11px] text-neutral-300">
                                Focus on <span className="font-semibold text-white">{miss.topic?.title || miss.concept}</span>
                                {miss.topicMatch === 'question' ? ' (lesson matched from the question wording)' : miss.topicMatch === 'none' ? ' (chapter-level focus; no exact lesson match was found)' : ''}.
                              </p>
                              {miss.topic && classId && subjectId && (
                                <Link to={getTopicLearnPath(miss.topic) || `/class/${classId}/${subjectId}`} className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-300 hover:text-blue-200">
                                  Review {miss.topic.title} lesson <ArrowRight className="w-3 h-3" />
                                </Link>
                              )}
                              {recommendedBooks.length > 0 ? (
                                <p className="text-[11px] text-neutral-300">
                                  Then practise the matching {quiz.chapterTitle} chapter in <span className="font-semibold text-white">{recommendedBooks[0].title}</span> ({recommendedBooks[0].category}).
                                  {percentage < 70 ? ' Start with worked examples and basic exercises before harder problems.' : ' Try the chapter practice and explain each step without looking at the solution.'}
                                </p>
                              ) : (
                                <p className="text-[11px] text-neutral-300">Review the correction above, then retry this question and the easy practice set. No matching book is listed for this subject.</p>
                              )}
                              <p className="text-[10px] text-neutral-500">Book recommendations identify a resource and chapter to study; the app does not verify exact exercise or question numbers.</p>
                            </div>
            </div>
                        ))}
            </div>
                    </details>
                  ))}
            </div>
              ) : (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <h3 className="text-sm font-bold text-emerald-200">No missed answers in this attempt</h3>
                  <p className="text-xs text-neutral-300 mt-1">Wait a day, then try a different difficulty tier to check whether this accuracy holds without immediate recall.</p>
            </div>
              )}

              {diagnostics.missedPoints > 0 && (
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-2">
                  <h3 className="text-xs font-bold text-blue-200 uppercase tracking-wider">Recommended study sequence</h3>
                  <ol className="space-y-1.5 text-xs text-neutral-300 list-decimal list-inside">
                    {diagnostics.focusAreas.slice(0, 3).map((area) => (
                      <li key={area.id}>Spend about {area.studyMinutes} minutes on <strong className="text-white">{area.title}</strong>, then solve {area.practiceTarget} related practice questions.</li>
                    ))}
                    <li>Retake this difficulty tier after reviewing. On a repeat of this quiz, correcting all {diagnostics.missedPoints} missed answers represents up to {Math.round((diagnostics.missedPoints / totalQuestions) * 100)} percentage points of possible recovery; it is a target, not a guaranteed score.</li>
                  </ol>
            </div>
              )}
            </section>
          )}
        </div>

        {/* Right Column: Question Navigator Palette & Stats Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          {/* Question Palette Card */}
          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white">Question Palette</h3>
            </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/30">
                {answeredCount}/{totalQuestions}
              </span>
            </div>

            {/* Status Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-400 pb-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-600" />
                <span>Current</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-500/20 border border-blue-500/40" />
                <span>Answered</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-neutral-800 border border-neutral-800" />
                <span>Pending</span>
              </span>
            </div>

            {/* Question Buttons Grid (5 cols) */}
            <div className="grid grid-cols-5 gap-2 max-h-[320px] overflow-y-auto p-1 custom-scrollbar">
              {activeQuestions.map((_, idx) => {
                const answered = selectedAnswers[idx] !== undefined;
                const isCorrect =
                  isSubmitted && selectedAnswers[idx] === activeQuestions[idx].correctIndex;
                const isCurrent = idx === currentIndex;

                let btnClass = 'bg-neutral-800/40 text-neutral-300 border border-neutral-800 hover:bg-neutral-800';

                if (isCurrent) {
                  btnClass = 'ring-2 ring-blue-500 bg-blue-600 text-white font-extrabold shadow-xs scale-105';
                } else if (isSubmitted) {
                  btnClass = isCorrect
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40 font-bold';
                } else if (answered) {
                  btnClass = 'bg-blue-500/10 text-blue-400 border-blue-500/40 font-bold';
                }

                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-xl text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${btnClass}`}
                    title={`Question ${idx + 1}${answered ? ' (Answered)' : ''}`}
                  >
                    <span>{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            {/* Completion Summary */}
            <div className="pt-3 border-t border-neutral-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-neutral-300">
                <span>Progress:</span>
                <span className="font-bold text-white">{completionPercentage}% Completed</span>
            </div>
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300 rounded-full"
                  style={{ width: `${completionPercentage}%` }}
                />
            </div>
            </div>
          </div>

          {/* NCERT Guidelines & Quick Tips */}
          <div className="bg-neutral-800/40 rounded-2xl border border-neutral-800 p-4 space-y-2.5 text-xs text-neutral-300 shadow-2xs">
            <div className="flex items-center gap-1.5 font-bold text-neutral-100">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              <span>NCERT Exam Guidelines</span>
            </div>
            <ul className="space-y-1.5 text-neutral-400 text-[11px] list-disc list-inside">
              <li>Each question has exactly one correct choice.</li>
              <li>Pass benchmark is set to {passBenchmark}%.</li>
              <li>Press keyboard keys 1–4 to pick options quickly.</li>
              <li>Verified step-by-step explanations unlock on submit.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
