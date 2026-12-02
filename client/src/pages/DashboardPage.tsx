import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  RotateCcw,
  ChevronRight,
  FileCheck2,
  History,
  Sparkles,
  ListChecks,
  Route,
  ClipboardCheck,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import { getExamPaperById } from '../data/boardExamData';
import { useLearningProgress } from '../context/useLearningProgress';
import { ProgressBar } from '../components/common/ProgressBar';
import { getLearningRecommendation } from '../utils/learningRecommendation';
import { SpacedReviewPanel } from '../components/learning/SpacedReviewPanel';
import { StudyPlanPanel } from '../components/learning/StudyPlanPanel';

export const DashboardPage: React.FC = () => {
  const {
    studentName,
    setStudentName,
    selectedClass,
    setSelectedClass,
    recentlyViewed,
    quizScores,
    completedTopicIds,
    recommendationFeedback,
    recordRecommendationFeedback,
    getOverallStats,
    getClassProgress,
    getSubjectProgress,
    resetAllProgress,
    effectiveStreak,
    recordStudyCheckIn,
  } = useLearningProgress();

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(studentName);

  const stats = getOverallStats();
  const currentClassInfo =
    CLASSES_LIST.find((c) => c.id === selectedClass) || CLASSES_LIST[2];
  const subjects = CURRICULUM_DATA[selectedClass] || [];
  const classProgress = getClassProgress(selectedClass);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setStudentName(tempName.trim());
      setIsEditingName(false);
    }
  };

  const recommendedAction = getLearningRecommendation({
    classId: selectedClass,
    subjects,
    quizScores,
    completedTopicIds,
    recentlyViewed,
    feedback: recommendationFeedback,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Minimal Header */}
      <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 mb-1">
            <span>Student Dashboard</span>
            <span>•</span>
            <button
              onClick={() => {
                setTempName(studentName);
                setIsEditingName(!isEditingName);
              }}
              className="text-blue-400 hover:text-blue-300 underline cursor-pointer"
            >
              {isEditingName ? 'Cancel' : 'Edit Name'}
            </button>
          </div>

          {!isEditingName ? (
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {studentName}
            </h1>
          ) : (
            <div className="flex items-center gap-2 pt-1 max-w-sm">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="text-sm px-3 py-1.5 rounded-lg border border-neutral-700 focus:outline-blue-500 flex-1 font-semibold"
              />
              <button
                onClick={handleSaveName}
                className="bg-neutral-800 text-white text-xs px-3 py-1.5 rounded-lg font-semibold"
              >
                Save
              </button>
            </div>
          )}

          <div className="flex items-center gap-2 pt-3">
            <span className="text-xs text-neutral-400 font-medium">Standard:</span>
            <div className="inline-flex p-1 bg-neutral-800 rounded-lg text-xs font-semibold gap-1">
              {CLASSES_LIST.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`px-2.5 py-1 rounded-md transition-all ${selectedClass === cls.id
                    ? 'bg-neutral-900 text-white shadow-xs'
                    : 'text-neutral-300 hover:text-white'
                    }`}
                >
                  {cls.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Tools */}
        <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0 pt-2 md:pt-0">
          <button
            onClick={() => {
              if (window.confirm('Reset all completed topics and history?')) {
                resetAllProgress();
              }
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-neutral-300 hover:text-rose-400 text-xs font-semibold py-2 px-3.5 rounded-xl border border-neutral-800 bg-neutral-900 hover:border-rose-500/30 hover:bg-rose-500/10 transition-colors cursor-pointer shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>

      {recommendedAction && (
        <section className="rounded-2xl border border-blue-500/30 bg-neutral-900 p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-blue-300 uppercase tracking-wider">Your next step</span>
              <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">{recommendedAction.title}</h2>
              <p className="text-xs text-neutral-300 mt-1">{recommendedAction.detail}</p>
              <p className="text-xs text-neutral-400 mt-1">{recommendedAction.reason}</p>
              {recommendationFeedback[recommendedAction.id]?.status === 'helpful' && (
                <p className="text-[11px] text-emerald-300 mt-2">Thanks for your feedback.</p>
              )}
            </div>
            <div className="flex flex-col items-stretch gap-2 shrink-0">
              <Link
                to={recommendedAction.href}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
              >
                {recommendedAction.button}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <div className="flex items-center justify-end gap-3 text-[11px]">
                <button
                  type="button"
                  onClick={() => recordRecommendationFeedback(recommendedAction.id, 'helpful')}
                  className="text-neutral-400 hover:text-emerald-300 transition-colors"
                >
                  {recommendationFeedback[recommendedAction.id]?.status === 'helpful' ? 'Helpful ✓' : 'This helped'}
                </button>
                <button
                  type="button"
                  onClick={() => recordRecommendationFeedback(recommendedAction.id, 'dismissed')}
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Not now
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Daily Study Streak Card */}
      <section className="rounded-2xl border border-orange-500/25 bg-neutral-900 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-300">
                Daily Consistency
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                Best: {effectiveStreak.longestStreak} day{effectiveStreak.longestStreak === 1 ? '' : 's'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white">
              {effectiveStreak.currentStreak > 0
                ? `${effectiveStreak.currentStreak}-Day Study Streak`
                : 'Start Your Study Streak Today'}
            </h2>
            <p className="text-xs text-neutral-400">
              {effectiveStreak.isActiveToday
                ? 'You checked in today! Complete topics, quizzes, or planner blocks daily to grow your streak.'
                : 'Complete any topic, quiz, planner day, or tap Check In Today to lock in today’s streak.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
          {/* Last 7 Days Dots */}
          <div className="flex items-center gap-1.5 bg-neutral-950/70 border border-neutral-800 rounded-xl px-3 py-2 overflow-x-auto max-w-full">
            {effectiveStreak.last7Days.map((day) => (
              <div key={day.dateKey} className="flex flex-col items-center gap-1">
                <span className="text-[9px] font-semibold text-neutral-500">{day.label}</span>
                <span
                  className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold border ${
                    day.active
                      ? 'bg-orange-500/20 text-orange-300 border-orange-500/50'
                      : day.isToday
                      ? 'bg-neutral-900 text-neutral-400 border-neutral-600 border-dashed'
                      : 'bg-neutral-900 text-neutral-600 border-neutral-800'
                  }`}
                  title={day.dateKey}
                >
                  {day.active ? '✓' : ''}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={recordStudyCheckIn}
            disabled={effectiveStreak.isActiveToday}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              effectiveStreak.isActiveToday
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-default'
                : 'bg-orange-500 hover:bg-orange-600 text-white cursor-pointer'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{effectiveStreak.isActiveToday ? 'Active Today ✓' : 'Check In Today'}</span>
          </button>
        </div>
      </section>

      <StudyPlanPanel recommendation={recommendedAction} />
      <SpacedReviewPanel />

      {/* 4 Clean Metric Cards with flat product icons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 shadow-2xs space-y-2 hover:border-neutral-700 transition-all">
          <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
            <span>Topics Done</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
              <ListChecks className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {stats.totalCompletedTopics}
            <span className="text-xs text-neutral-500 font-normal ml-1">/ {stats.totalAvailableTopics}</span>
          </div>
          <div className="text-[11px] text-neutral-500">{stats.completionPercentage}% overall</div>
        </div>

        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 shadow-2xs space-y-2 hover:border-neutral-700 transition-all">
          <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
            <span>Chapters Done</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center">
              <Route className="w-4 h-4 text-sky-400" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {stats.completedChaptersCount}
            <span className="text-xs text-neutral-500 font-normal ml-1">/ {stats.totalChaptersCount}</span>
          </div>
          <div className="text-[11px] text-neutral-500">Chapters mastered</div>
        </div>

        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 shadow-2xs space-y-2 hover:border-neutral-700 transition-all">
          <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
            <span>Chapter Quizzes</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
              <ClipboardCheck className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {stats.chapterQuizzesAttempted}
          </div>
          <div className="text-[11px] text-neutral-500">
            {stats.chapterQuizzesAttempted > 0
              ? `Avg: ${stats.chapterAverageScore}%`
              : 'None taken'}
          </div>
        </div>

        <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 shadow-2xs space-y-2 hover:border-neutral-700 transition-all">
          <div className="flex items-center justify-between text-xs text-neutral-400 font-medium">
            <span>PYQs &amp; Mocks</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
              <FileCheck2 className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            {stats.paperQuizzesAttempted}
          </div>
          <div className="text-[11px] text-neutral-500">
            {stats.paperQuizzesAttempted > 0
              ? `Board Avg: ${stats.paperAverageScore}%`
              : `${currentClassInfo.name} (${classProgress.percentage}%)`}
          </div>
        </div>
      </div>

      {/* Enrolled Subjects */}
      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
          Enrolled Subjects ({currentClassInfo.name})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {subjects.map((sub) => {
            const subProgress = getSubjectProgress(sub.id, selectedClass);

            return (
              <div
                key={sub.id}
                className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 shadow-xs hover:border-neutral-700 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">
                    {sub.name}
                  </h3>
                  <span className="text-xs font-semibold text-neutral-300 bg-neutral-800 px-2 py-0.5 rounded">
                    {subProgress.percentage}%
                  </span>
                </div>

                <ProgressBar
                  completed={subProgress.completed}
                  total={subProgress.total}
                  percentage={subProgress.percentage}
                  size="sm"
                  showLabel={false}
                  colorTheme={subProgress.percentage === 100 ? 'blue' : 'sky'}
                />

                <div className="flex items-center justify-between text-xs text-neutral-400 pt-1 border-t border-neutral-800">
                  <span>{subProgress.completed} of {subProgress.total} topics</span>
                  <Link
                    to={`/class/${selectedClass}/${sub.id}`}
                    className="font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    <span>View Roadmap</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Board Exam Readiness (PYQs, Mock Papers & Predictable Quizzes) */}
      <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2 text-white font-bold text-xs sm:text-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Board Exam Readiness (PYQs &amp; Mock Papers)</span>
          </div>
          <Link
            to={`/exam-papers/${selectedClass}`}
            className="text-xs font-semibold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1"
          >
            <span>Open {currentClassInfo.name} PYQs &amp; Mocks</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {(() => {
          const paperEntries = Object.entries(quizScores).filter(
            ([id]) => id.startsWith('paper-quiz-') || id.startsWith('predictable-quiz-'),
          );
          if (paperEntries.length === 0) {
            return (
              <div className="text-center py-4 text-xs text-neutral-400">
                No PYQ or Mock Paper quizzes attempted yet. Try a timed paper in{' '}
                <Link to={`/exam-papers/${selectedClass}`} className="text-blue-400 underline font-semibold">
                  PYQs &amp; Mock Papers
                </Link>
                .
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {paperEntries.slice(0, 6).map(([id, rec]) => {
                const matchedPaper = getExamPaperById(id.replace(/-(easy|medium|hard)$/, ''));
                const label = matchedPaper
                  ? matchedPaper.title
                  : id.startsWith('predictable-quiz-')
                  ? `Most Predictable Questions (${id.replace('predictable-quiz-', '')})`
                  : id;
                const targetHref = matchedPaper
                  ? `/quiz/paper/${matchedPaper.id}`
                  : `/exam-papers/${selectedClass}`;

                return (
                  <Link
                    key={id}
                    to={targetHref}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl border border-neutral-800 bg-neutral-950/60 hover:border-amber-500/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-white block truncate">
                        {label}
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        {rec.score}/{rec.total} correct
                      </span>
                    </div>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0">
                      {rec.percentage}%
                    </span>
                  </Link>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* Recent Activity List */}
      <div className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
          <div className="flex items-center gap-2 text-white font-bold text-xs sm:text-sm">
            <History className="w-4 h-4 text-neutral-400" />
            <span>Recent History</span>
          </div>
          <span className="text-xs text-neutral-500">{recentlyViewed.length} items</span>
        </div>

        {recentlyViewed.length === 0 ? (
          <div className="text-center py-6 text-xs text-neutral-500">
            No recently opened topics. Start a topic to view history here.
          </div>
        ) : (
          <div className="divide-y divide-neutral-800">
            {recentlyViewed.map((item, idx) => (
              <div
                key={idx}
                className="py-2.5 flex items-center justify-between gap-2 text-xs"
              >
                <div className="truncate flex-1">
                  <Link
                    to={`/learn/${item.classId}/${item.subjectId}/${item.chapterId}/${item.topicId}`}
                    className="font-semibold text-neutral-100 hover:text-blue-400 truncate block"
                  >
                    {item.topicTitle}
                  </Link>
                  <span className="text-[11px] text-neutral-500 block truncate">
                    Class {item.classId} • {item.subjectName}
                  </span>
                </div>

                <Link
                  to={`/learn/${item.classId}/${item.subjectId}/${item.chapterId}/${item.topicId}`}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 shrink-0 ml-2"
                >
                  Open →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
