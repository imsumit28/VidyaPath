import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Flame,
  Sparkles,
  Target,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearningProgress } from '../../context/useLearningProgress';
import { CURRICULUM_DATA } from '../../data/curriculumData';
import type { LearningRecommendation } from '../../utils/learningRecommendation';
import {
  generateDayWiseRoutine,
  type DayRoutine,
  type RoutineBlock,
} from '../../utils/studyPlannerEngine';
import type { StudyFocusStyle, StudyTargetGoal } from '../../types';

const BLOCK_TYPE_STYLE: Record<RoutineBlock['blockType'], string> = {
  review: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  learn: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  practice: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  pyq: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  recap: 'bg-neutral-800 text-neutral-300 border-neutral-700',
};

const BLOCK_TYPE_LABEL: Record<RoutineBlock['blockType'], string> = {
  review: 'Spaced Review',
  learn: 'Concept Study',
  practice: 'Quiz Drill',
  pyq: 'PYQ / Mock',
  recap: 'Recap',
};

export const StudyPlanPanel: React.FC<{ recommendation: LearningRecommendation | null }> = ({
  recommendation,
}) => {
  const {
    selectedClass,
    studyPlan,
    updateStudyPlan,
    completedTopicIds,
    quizScores,
    reviewItems,
  } = useLearningProgress();

  const [nowMs] = useState<number>(() => Date.now());
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const [showFullWeek, setShowFullWeek] = useState<boolean>(false);

  const today = new Date(nowMs);
  const todayDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const subjects = useMemo(() => CURRICULUM_DATA[selectedClass] || [], [selectedClass]);
  const weakSubjects = studyPlan.weakSubjects || [];
  const completedRoutineDays = studyPlan.completedRoutineDays || [];
  const targetGoal: StudyTargetGoal = studyPlan.targetGoal || 'boards-90';
  const preferredFocus: StudyFocusStyle = studyPlan.preferredFocus || 'balanced';
  const studyDaysPerWeek = studyPlan.studyDaysPerWeek || 6;

  const analysis = useMemo(
    () =>
      generateDayWiseRoutine({
        classId: selectedClass,
        subjects,
        studyPlan,
        completedTopicIds,
        quizScores,
        reviewItems,
        nowMs,
      }),
    [selectedClass, subjects, studyPlan, completedTopicIds, quizScores, reviewItems, nowMs],
  );

  const toggleWeakSubject = (subjectId: string) => {
    const next = weakSubjects.includes(subjectId)
      ? weakSubjects.filter((id) => id !== subjectId)
      : [...weakSubjects, subjectId];
    updateStudyPlan({ ...studyPlan, weakSubjects: next });
  };

  const addSuggestedTopic = (topicText: string) => {
    const current = (studyPlan.weakTopicsNote || '').trim();
    if (current.toLowerCase().includes(topicText.toLowerCase())) return;
    const nextNote = current ? `${current}, ${topicText}` : topicText;
    updateStudyPlan({ ...studyPlan, weakTopicsNote: nextNote });
  };

  const toggleDayCompleted = (dayKey: string) => {
    const exists = completedRoutineDays.includes(dayKey);
    const next = exists
      ? completedRoutineDays.filter((k) => k !== dayKey)
      : [...completedRoutineDays, dayKey];
    updateStudyPlan({ ...studyPlan, completedRoutineDays: next });
  };

  const visibleDays: DayRoutine[] = showFullWeek
    ? analysis.days
    : [analysis.days[selectedDayIndex] || analysis.days[0]].filter(Boolean);

  return (
    <section className="rounded-2xl border border-sky-500/25 bg-neutral-900 p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-sky-500/10 border border-sky-500/20 p-2.5 text-sky-300 shrink-0">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300">
              Adaptive Lesson Planner
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-0.5">
              Day-Wise Study Routine &amp; Weakness Analyzer
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              Set your exam timeline, daily hours, weak subjects, and tricky chapters — VidyaPath analyzes your progress &amp; quiz gaps to generate a 7-day routine.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30 self-start shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{analysis.phaseLabel}</span>
        </span>
      </div>

      {/* Step 1: Student Requirements & Weakness Intake */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="space-y-1.5 text-[11px] font-semibold text-neutral-300">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-sky-300" /> Exam date
            </span>
            <input
              type="date"
              min={todayDate}
              value={studyPlan.examDate}
              onChange={(e) => updateStudyPlan({ ...studyPlan, examDate: e.target.value })}
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white"
            />
          </label>

          <label className="space-y-1.5 text-[11px] font-semibold text-neutral-300">
            <span className="flex items-center gap-1.5">
              <Clock3 className="w-3.5 h-3.5 text-sky-300" /> Daily study time
            </span>
            <select
              value={studyPlan.dailyMinutes}
              onChange={(e) =>
                updateStudyPlan({ ...studyPlan, dailyMinutes: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white"
            >
              {[30, 45, 60, 90, 120, 150, 180, 240].map((minutes) => (
                <option key={minutes} value={minutes}>
                  {minutes} min / day
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 text-[11px] font-semibold text-neutral-300">
            <span>Target goal</span>
            <select
              value={targetGoal}
              onChange={(e) =>
                updateStudyPlan({
                  ...studyPlan,
                  targetGoal: e.target.value as StudyTargetGoal,
                })
              }
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white"
            >
              <option value="boards-90">90%+ Board &amp; PYQ Mastery</option>
              <option value="pass-strong">Strong Core &amp; Exam Confidence</option>
              <option value="concept-foundation">Concept Foundation First</option>
            </select>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1.5 text-[11px] font-semibold text-neutral-300">
              <span>Study style</span>
              <select
                value={preferredFocus}
                onChange={(e) =>
                  updateStudyPlan({
                    ...studyPlan,
                    preferredFocus: e.target.value as StudyFocusStyle,
                  })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-2.5 py-2 text-xs text-white"
              >
                <option value="balanced">Balanced</option>
                <option value="practice-heavy">Practice Heavy</option>
                <option value="revision-heavy">Revision Heavy</option>
              </select>
            </label>

            <label className="space-y-1.5 text-[11px] font-semibold text-neutral-300">
              <span>Days / week</span>
              <select
                value={studyDaysPerWeek}
                onChange={(e) =>
                  updateStudyPlan({
                    ...studyPlan,
                    studyDaysPerWeek: Number(e.target.value),
                  })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-2.5 py-2 text-xs text-white"
              >
                {[5, 6, 7].map((d) => (
                  <option key={d} value={d}>
                    {d} days
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Weakness in Subject Selector */}
        <div className="space-y-2 pt-2 border-t border-neutral-800/80">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-neutral-200 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              Which subjects feel weakest or need extra time? (Gets 2× routine slots)
            </span>
            {analysis.autoWeakSubjects.length > 0 && (
              <span className="text-[10px] text-amber-300">
                Auto-flagged from quiz scores &lt; 70%
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {subjects.map((sub) => {
              const isUserWeak = weakSubjects.includes(sub.id);
              const isAutoWeak = analysis.autoWeakSubjects.includes(sub.id);
              const active = isUserWeak || isAutoWeak;

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => toggleWeakSubject(sub.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    isUserWeak
                      ? 'bg-amber-500/20 text-amber-200 border-amber-500/50'
                      : isAutoWeak
                      ? 'bg-rose-500/15 text-rose-200 border-rose-500/40'
                      : 'bg-neutral-900 text-neutral-300 border-neutral-700 hover:border-neutral-500'
                  }`}
                >
                  <span>{sub.name}</span>
                  {active && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/30 font-bold">
                      {isUserWeak ? 'Weak ✓' : 'Auto-flagged'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Specific Weak Chapters / Topics Input */}
        <div className="space-y-2">
          <label className="block space-y-1.5 text-[11px] font-semibold text-neutral-300">
            <span>Any specific weak chapters or topics? (Comma-separated — scheduled first on Days 1–3)</span>
            <input
              type="text"
              value={studyPlan.weakTopicsNote || ''}
              onChange={(e) => updateStudyPlan({ ...studyPlan, weakTopicsNote: e.target.value })}
              placeholder="e.g. Trigonometry, Carbon and its Compounds, Quadratic Equations"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs text-white placeholder-neutral-500"
            />
          </label>

          {analysis.suggestedTopics.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-neutral-500 font-semibold">Quick add:</span>
              {analysis.suggestedTopics.map((topicName) => (
                <button
                  key={topicName}
                  type="button"
                  onClick={() => addSuggestedTopic(topicName)}
                  className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-700 cursor-pointer"
                >
                  + {topicName}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Step 2: Requirement & Weakness Analysis Bar */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-white">
              Requirement Analysis — Class {selectedClass}
            </div>
            <p className="text-[11px] text-neutral-400">{analysis.phaseNote}</p>
          </div>
          {analysis.matchedWeakTopics.length > 0 && (
            <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg self-start">
              {analysis.matchedWeakTopics.length} weak chapter
              {analysis.matchedWeakTopics.length === 1 ? '' : 's'} prioritized first
            </span>
          )}
        </div>

        {/* Weekly Time Allocation Per Subject */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2">
          {analysis.subjectAllocations.map((alloc) => (
            <div
              key={alloc.subjectId}
              className={`rounded-lg border p-2.5 space-y-1 ${
                alloc.isWeak
                  ? 'border-amber-500/35 bg-amber-500/5'
                  : 'border-neutral-800 bg-neutral-900/70'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px]">
                <span className="font-bold text-white truncate">{alloc.subjectName}</span>
                {alloc.isWeak && <Flame className="w-3 h-3 text-amber-400 shrink-0" />}
              </div>
              <div className="text-xs font-extrabold text-sky-300">
                {alloc.minutes}m / wk{' '}
                <span className="text-[10px] font-normal text-neutral-400">
                  ({alloc.sharePercent}%)
                </span>
              </div>
              <div className="text-[10px] text-neutral-500">
                {alloc.completionPercent}% syllabus done
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 3: Day-Wise Routine Selector & Cards */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {analysis.days.map((day) => {
              const isSelected = !showFullWeek && selectedDayIndex === day.dayIndex;
              const isDone = completedRoutineDays.includes(day.dayKey);
              return (
                <button
                  key={day.dayKey}
                  type="button"
                  onClick={() => {
                    setShowFullWeek(false);
                    setSelectedDayIndex(day.dayIndex);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white border-blue-500'
                      : isDone
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-600'
                  }`}
                >
                  <span>Day {day.dayIndex + 1}</span>
                  {isDone && <CheckCircle2 className="w-3 h-3" />}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowFullWeek((prev) => !prev)}
            className="text-xs font-bold text-sky-400 hover:text-sky-300 self-start sm:self-auto cursor-pointer"
          >
            {showFullWeek ? 'Show Selected Day Only' : 'View Full 7-Day Routine →'}
          </button>
        </div>

        <div className="space-y-3">
          {visibleDays.map((day) => {
            const isDayDone = completedRoutineDays.includes(day.dayKey);

            return (
              <div
                key={day.dayKey}
                className={`rounded-xl border p-4 space-y-3 ${
                  isDayDone
                    ? 'border-emerald-500/35 bg-emerald-500/5'
                    : 'border-neutral-800 bg-neutral-950/70'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-neutral-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-sky-300 uppercase tracking-wider">
                        {day.dateLabel}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-neutral-800 text-neutral-200">
                        {day.totalMinutes} min
                      </span>
                      {day.subjectTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1">{day.focusTitle}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleDayCompleted(day.dayKey)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors self-start sm:self-auto cursor-pointer ${
                      isDayDone
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-neutral-900 text-neutral-200 border-neutral-700 hover:border-emerald-500/40'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isDayDone ? 'Day Completed' : 'Mark Day Done'}</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {day.blocks.map((block) => (
                    <div
                      key={block.id}
                      className="rounded-lg border border-neutral-800/90 bg-neutral-900/70 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${BLOCK_TYPE_STYLE[block.blockType]}`}
                          >
                            {BLOCK_TYPE_LABEL[block.blockType]}
                          </span>
                          <span className="text-[11px] font-mono font-bold text-neutral-300">
                            {block.minutes} min
                          </span>
                          {block.isWeakPriority && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                              Weakness Priority
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-white">{block.label}</p>
                        <p className="text-xs text-neutral-400 leading-relaxed">{block.detail}</p>
                      </div>

                      {block.href && (
                        <Link
                          to={block.href}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-sky-200 bg-sky-500/10 border border-sky-500/30 px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center"
                        >
                          {block.blockType === 'pyq' ? (
                            <FileCheck2 className="w-3.5 h-3.5" />
                          ) : (
                            <BookOpen className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {block.blockType === 'learn'
                              ? 'Open Lesson'
                              : block.blockType === 'pyq'
                              ? 'Attempt Paper'
                              : block.blockType === 'practice'
                              ? 'Take Quiz'
                              : 'Open'}
                          </span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {recommendation && (
          <div className="pt-1 flex items-center justify-between text-xs text-neutral-400">
            <span>Suggested next focus: {recommendation.title}</span>
            <Link
              to={recommendation.href}
              className="font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
            >
              <span>Jump straight in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
