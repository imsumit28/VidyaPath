import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  GraduationCap,
} from 'lucide-react';

import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import { SubjectCard } from '../components/cards/SubjectCard';
import { ClassCard } from '../components/cards/ClassCard';
import { useLearningProgress } from '../context/useLearningProgress';
import { VidyaPathLogo } from '../components/common/VidyaPathLogo';
import { getLearningRecommendation } from '../utils/learningRecommendation';
import type { ClassId } from '../types';

import iconVideo3D from '../assets/3d-video.png';
import iconNotes3D from '../assets/3d-notes.png';
import iconQuiz3D from '../assets/3d-quiz.png';
import iconRoadmap3D from '../assets/3d-roadmap.png';

interface DemoSheetTopic {
  id: string;
  num: string;
  title: string;
  time: string;
  chapterId?: string;
}

interface DemoSheetData {
  classId: ClassId;
  subjectId: string;
  chapterId: string;
  title: string;
  tabLabel: string;
  topics: DemoSheetTopic[];
}

export const HomePage: React.FC = () => {
  const {
    isTopicCompleted,
    toggleTopicCompletion,
    studentName,
    selectedClass,
    isLoggedIn,
    recentlyViewed,
    quizScores,
    completedTopicIds,
    recommendationFeedback,
    recordRecommendationFeedback,
  } = useLearningProgress();

  const currentClassInfo =
    CLASSES_LIST.find((c) => c.id === selectedClass) || CLASSES_LIST[2];
  const enrolledSubjects = CURRICULUM_DATA[selectedClass] || [];
  const recommendedAction = getLearningRecommendation({
    classId: selectedClass,
    subjects: enrolledSubjects,
    quizScores,
    completedTopicIds,
    recentlyViewed,
    feedback: recommendationFeedback,
  });

  // Multi-class dynamic demo sheets derived from CURRICULUM_DATA so every link matches a real chapter & topic ID.
  const buildSheet = (cls: ClassId, subjectId: string, tabLabel: string): DemoSheetData | null => {
    const sub = (CURRICULUM_DATA[cls] || []).find((s) => s.id === subjectId);
    const ch1 = sub?.chapters[0];
    if (!sub || !ch1) return null;
    const rows: Array<DemoSheetTopic & { chapterId: string }> =
      ch1.topics.length >= 3
        ? ch1.topics.slice(0, 7).map((t) => ({
            id: t.id,
            num: String(t.topicNumber),
            title: t.title,
            time: t.duration.replace(/\s*mins?/, 'm'),
            chapterId: ch1.id,
          }))
        : sub.chapters.slice(0, 4).flatMap((ch) =>
            ch.topics.slice(0, 1).map((t) => ({
              id: t.id,
              num: String(ch.chapterNumber),
              title: `${ch.title}: ${t.title}`,
              time: t.duration.replace(/\s*mins?/, 'm'),
              chapterId: ch.id,
            })),
          );
    return {
      classId: cls,
      subjectId: sub.id,
      chapterId: ch1.id,
      title: `Class ${cls} ${sub.name}: ${ch1.topics.length >= 3 ? ch1.title : 'Chapter Roadmap'}`,
      tabLabel,
      topics: rows,
    };
  };

  const classSheetsMap: Record<ClassId, DemoSheetData[]> = {
    '8': [buildSheet('8', 'mathematics', 'Math 8'), buildSheet('8', 'science', 'Science 8')].filter(
      (s): s is DemoSheetData => s !== null,
    ),
    '9': [buildSheet('9', 'science', 'Science 9'), buildSheet('9', 'mathematics', 'Math 9')].filter(
      (s): s is DemoSheetData => s !== null,
    ),
    '10': [buildSheet('10', 'mathematics', 'Math 10'), buildSheet('10', 'science', 'Science 10')].filter(
      (s): s is DemoSheetData => s !== null,
    ),
    '11': [buildSheet('11', 'mathematics', 'Math 11'), buildSheet('11', 'physics', 'Physics 11')].filter(
      (s): s is DemoSheetData => s !== null,
    ),
    '12': [buildSheet('12', 'mathematics', 'Math 12'), buildSheet('12', 'physics', 'Physics 12')].filter(
      (s): s is DemoSheetData => s !== null,
    ),
  };

  const currentClassSheets = classSheetsMap[selectedClass] || classSheetsMap['10'];
  const [activeSheetTab, setActiveSheetTab] = useState<number>(0);
  const activeSheetIdx = activeSheetTab < currentClassSheets.length ? activeSheetTab : 0;

  const currentSheet = currentClassSheets[activeSheetIdx] || currentClassSheets[0];
  const activeCompleted = currentSheet.topics.filter((t) => isTopicCompleted(t.id)).length;
  const activeTotal = currentSheet.topics.length;
  const activePercent = Math.round((activeCompleted / activeTotal) * 100);

  // State to toggle seeing all classes or focused enrolled class
  const [showAllClasses, setShowAllClasses] = useState(false);

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* =========================================================================
          1. MINIMAL HERO
          ========================================================================= */}
      <section className="home-hero pt-9 sm:pt-14 pb-10 border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="hero-eyebrow inline-flex items-center gap-2 text-neutral-200 px-3 py-1 rounded-full text-xs font-semibold">
            <span>Enrolled Standard: {currentClassInfo.name}</span>
            <span>•</span>
            <span className="text-blue-400 font-bold">{currentClassInfo.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
            {isLoggedIn ? (
              <>
                Welcome, <span className="text-blue-400">{studentName.split(' ')[0]}</span>. Your path to learning.
              </>
            ) : (
              <>
                A clearer path to <span className="text-blue-400">learning well.</span>
              </>
            )}
          </h1>

          <p className="hero-description text-sm sm:text-base max-w-2xl font-normal leading-relaxed text-neutral-300">
            Build understanding one lesson at a time—choose video lectures or complete text-only study with worked examples, clear notes, and practice quizzes.
          </p>

          {recommendedAction && (
            <div className="max-w-2xl rounded-2xl border border-blue-500/30 bg-blue-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-blue-300 uppercase tracking-wider">Your next step</span>
                <h2 className="text-sm sm:text-base font-bold text-white mt-0.5">{recommendedAction.title}</h2>
                <p className="text-xs text-neutral-300 mt-0.5">{recommendedAction.detail}</p>
                <p className="text-[11px] text-neutral-400 mt-0.5">{recommendedAction.reason}</p>
                {recommendationFeedback[recommendedAction.id]?.status === 'helpful' && (
                  <p className="text-[11px] text-emerald-300 mt-2">Thanks for your feedback.</p>
                )}
              </div>
              <div className="flex flex-col items-stretch gap-2 shrink-0">
                <Link
                  to={recommendedAction.href}
                  className="inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors"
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
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/class/${selectedClass}`}
              className="hero-primary inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-md active:scale-95"
            >
              <span>Continue Class {selectedClass} Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {!isLoggedIn ? (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-100 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-neutral-800 transition-all active:scale-95"
              >
                <GraduationCap className="w-4 h-4 text-blue-400" />
                <span>Sign In / Change Class</span>
              </Link>
            ) : (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-100 font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl border border-neutral-800 transition-all active:scale-95"
              >
                <span>My Dashboard</span>
              </Link>
            )}
          </div>
        </div>

        {/* =========================================================================
            2. INTERACTIVE ROADMAP PREVIEW (Synchronized to Selected Class)
            ========================================================================= */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-9">
          <div className="roadmap-card bg-neutral-900 rounded-2xl border border-neutral-800 shadow-sm overflow-hidden">
            {/* Minimal Segmented Control */}
            <div className="p-3 bg-neutral-800/40 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <VidyaPathLogo size="sm" showWordmark={false} />
                <span className="roadmap-heading text-xs font-bold text-white">
                  {currentSheet.title}
                </span>
                <span className="text-[10px] bg-blue-500/20 text-blue-200 font-bold px-2 py-0.5 rounded-full">
                  Class {selectedClass} Active
                </span>
              </div>

              {/* Subject Tabs for Selected Class */}
              <div className="inline-flex self-start sm:self-auto p-1 bg-neutral-700 rounded-lg text-xs font-medium">
                {currentClassSheets.map((sheet, idx) => (
                  <button
                    key={sheet.tabLabel}
                    onClick={() => setActiveSheetTab(idx)}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeSheetIdx === idx
                        ? 'bg-neutral-900 text-white shadow-xs font-bold'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {sheet.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress status */}
            <div className="px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <span>Completed: {activeCompleted} of {activeTotal}</span>
                <span className="text-slate-300">•</span>
                <span className="font-bold text-blue-400">{activePercent}%</span>
              </div>
              <span className="text-[11px] text-neutral-500">Click circle to toggle topic completion</span>
            </div>

            {/* Topic Rows */}
            <div key={`${selectedClass}-${activeSheetIdx}`} className="divide-y divide-neutral-800 animate-fade-in">
              {currentSheet.topics.map((t) => {
                const completed = isTopicCompleted(t.id);
                return (
                  <div
                    key={t.id}
                    className={`px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm transition-colors ${
                      completed ? 'bg-neutral-800/40' : 'hover:bg-neutral-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <button
                        onClick={() => toggleTopicCompletion(t.id)}
                        className="text-slate-300 hover:text-blue-400 transition-colors p-0.5 cursor-pointer shrink-0"
                        title={completed ? 'Completed' : 'Mark complete'}
                      >
                        {completed ? (
                          <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-50" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 hover:text-blue-400" />
                        )}
                      </button>

                      <span className="text-xs font-mono text-neutral-500 shrink-0">
                        {t.num}.
                      </span>

                      <Link
                        to={`/learn/${currentSheet.classId}/${currentSheet.subjectId}/${t.chapterId || currentSheet.chapterId}/${t.id}`}
                        className={`truncate font-medium transition-colors hover:text-blue-400 ${
                          completed ? 'text-neutral-500 line-through' : 'text-neutral-100'
                        }`}
                      >
                        {t.title}
                      </Link>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-xs">
                      <span className="text-neutral-500 font-mono text-[11px]">{t.time}</span>
                      <Link
                        to={`/learn/${currentSheet.classId}/${currentSheet.subjectId}/${t.chapterId || currentSheet.chapterId}/${t.id}`}
                        className="text-blue-400 hover:text-blue-300 font-bold text-xs"
                      >
                        Study →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Widget bottom bar */}
            <div className="p-3 bg-neutral-800/40 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-neutral-400">Includes notes & self-check questions</span>
              <Link
                to={`/class/${selectedClass}`}
                className="font-bold text-blue-400 hover:text-blue-300"
              >
                View all Class {selectedClass} chapters →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FOUR CORE PILLARS WITH 3D ICONS
          ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900 space-y-3 shadow-2xs hover:shadow-xs hover:border-neutral-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-neutral-800/40 flex items-center justify-center p-1 border border-neutral-800 shadow-2xs">
              <img src={iconRoadmap3D} alt="Roadmaps" className="w-full h-full object-contain" />
            </div>
            <div className="space-y-1">
              <h3 className="text-white font-bold text-sm">Step-by-Step Path</h3>
              <p className="text-xs text-neutral-400 leading-normal">
                Curriculum roadmaps arranged in textbook chapter sequence.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900 space-y-3 shadow-2xs hover:shadow-xs hover:border-neutral-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-neutral-800/40 flex items-center justify-center p-1 border border-neutral-800 shadow-2xs">
              <img src={iconVideo3D} alt="Video Lessons" className="w-full h-full object-contain" />
            </div>
            <div className="space-y-1">
              <h3 className="text-white font-bold text-sm">Video Lessons</h3>
              <p className="text-xs text-neutral-400 leading-normal">
                Curated concept lectures mapped to textbook chapters.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900 space-y-3 shadow-2xs hover:shadow-xs hover:border-neutral-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-neutral-800/40 flex items-center justify-center p-1 border border-neutral-800 shadow-2xs">
              <img src={iconNotes3D} alt="Revision Notes" className="w-full h-full object-contain" />
            </div>
            <div className="space-y-1">
              <h3 className="text-white font-bold text-sm">Revision Notes</h3>
              <p className="text-xs text-neutral-400 leading-normal">
                Key formulas, definitions, and memory aids in concise cards.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-neutral-800 bg-neutral-900 space-y-3 shadow-2xs hover:shadow-xs hover:border-neutral-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-neutral-800/40 flex items-center justify-center p-1 border border-neutral-800 shadow-2xs">
              <img src={iconQuiz3D} alt="Practice Quizzes" className="w-full h-full object-contain" />
            </div>
            <div className="space-y-1">
              <h3 className="text-white font-bold text-sm">Practice Quizzes</h3>
              <p className="text-xs text-neutral-400 leading-normal">
                NCERT-aligned chapter quizzes with instant explanations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. ENROLLED CLASS CURRICULUM SECTION (Showing Selected Class Content Only)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                Personalized Curriculum
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs text-neutral-400 font-medium">
                Enrolled in {currentClassInfo.name}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-0.5">
              Your {currentClassInfo.name} Subjects
            </h2>
            <p className="text-xs text-neutral-400">
              Only {currentClassInfo.name} content is shown. Use the Profile menu or button to change your class anytime.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setShowAllClasses(!showAllClasses)}
              className="text-xs font-bold text-neutral-200 hover:text-white bg-neutral-900 px-3.5 py-2 rounded-xl border border-neutral-800 transition-colors cursor-pointer shadow-2xs hover:border-neutral-700"
            >
              {showAllClasses ? 'Show Enrolled Class Only' : 'Overview All Standards'}
            </button>
          </div>
        </div>

        {/* Display Subjects for the ENROLLED SELECTED CLASS */}
        {!showAllClasses ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
            {enrolledSubjects.map((sub) => (
              <SubjectCard key={sub.id} subject={sub} classId={selectedClass} />
            ))}
          </div>
        ) : (
          /* Secondary overview of all standards when toggled */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in">
            {CLASSES_LIST.map((cls) => (
              <ClassCard key={cls.id} classInfo={cls} />
            ))}
          </div>
        )}
      </section>

      {/* =========================================================================
          5. COMMUNITY LEARNING NOTE
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="p-5 rounded-2xl bg-neutral-800 border border-neutral-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-wider uppercase text-blue-400">
              Community Education Initiative
            </span>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Open Educational Platform for School Students
            </h3>
            <p className="text-xs text-slate-400 max-w-lg">
              Designed for independent study without paid subscriptions or ads. All student progress saves locally.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/about"
              className="text-xs font-semibold text-neutral-900 bg-white hover:bg-neutral-200 px-3.5 py-2 rounded-lg transition-colors"
            >
              About Project
            </Link>
            <Link
              to="/about#feedback"
              className="text-xs font-semibold text-slate-300 hover:text-white bg-neutral-700 px-3.5 py-2 rounded-lg transition-colors"
            >
              Feedback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
