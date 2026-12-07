import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  BookOpen,
  PlayCircle,
} from 'lucide-react';
import type { ClassId } from '../types';
import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import { useLearningProgress } from '../context/useLearningProgress';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { VideoPlayer } from '../components/learning/VideoPlayer';
import { TopicSidebar } from '../components/learning/TopicSidebar';
import { StudyNotesView } from '../components/learning/StudyNotesView';
import { AskTutorPanel } from '../components/learning/AskTutorPanel';
import { Badge } from '../components/common/Badge';

export const TopicLearningPage: React.FC = () => {
  const { classId, subjectId, chapterId, topicId } = useParams<{
    classId: string;
    subjectId: string;
    chapterId: string;
    topicId: string;
  }>();

  const navigate = useNavigate();
  const [learningMode, setLearningMode] = useState<'video' | 'text'>(() => {
    try {
      return localStorage.getItem('vidyapath_learning_mode') === 'text' ? 'text' : 'video';
    } catch {
      return 'video';
    }
  });
  const {
    isTopicCompleted,
    toggleTopicCompletion,
    recordTopicVisit,
  } = useLearningProgress();

  const activeClassId = (classId as ClassId) || '10';
  const classInfo = CLASSES_LIST.find((c) => c.id === activeClassId) || CLASSES_LIST[2];
  const subjects = CURRICULUM_DATA[activeClassId] || [];
  const subject = subjects.find((s) => s.id === subjectId) || subjects[0];

  // Find chapter and topic
  const chapterIndex = subject?.chapters.findIndex((ch) => ch.id === chapterId) ?? 0;
  const resolvedChapterIndex = chapterIndex >= 0 ? chapterIndex : 0;
  const chapter = subject?.chapters[resolvedChapterIndex];
  const topicIndex = chapter?.topics.findIndex((t) => t.id === topicId) ?? 0;
  const resolvedTopicIndex = topicIndex >= 0 ? topicIndex : 0;
  const currentTopic = chapter?.topics[resolvedTopicIndex];

  // Navigation: previous and next topic (including across adjacent chapters in curriculum order)
  const prevChapter = resolvedChapterIndex > 0 ? subject?.chapters[resolvedChapterIndex - 1] : null;
  const nextChapter =
    subject && resolvedChapterIndex < subject.chapters.length - 1
      ? subject.chapters[resolvedChapterIndex + 1]
      : null;

  const prevTopicNav =
    resolvedTopicIndex > 0 && chapter
      ? { chapter, topic: chapter.topics[resolvedTopicIndex - 1] }
      : prevChapter && prevChapter.topics.length > 0
      ? { chapter: prevChapter, topic: prevChapter.topics[prevChapter.topics.length - 1] }
      : null;

  const nextTopicNav =
    chapter && resolvedTopicIndex < chapter.topics.length - 1
      ? { chapter, topic: chapter.topics[resolvedTopicIndex + 1] }
      : nextChapter && nextChapter.topics.length > 0
      ? { chapter: nextChapter, topic: nextChapter.topics[0] }
      : null;

  const currentTopicId = currentTopic?.id;
  const currentTopicTitle = currentTopic?.title;
  const currentChapterId = chapter?.id;
  const currentChapterTitle = chapter?.title;
  const currentSubjectId = subject?.id;
  const currentSubjectName = subject?.name;

  // Track visit to recently viewed in localStorage
  useEffect(() => {
    if (
      currentTopicId &&
      currentTopicTitle &&
      currentChapterId &&
      currentChapterTitle &&
      currentSubjectId &&
      currentSubjectName
    ) {
      recordTopicVisit({
        topicId: currentTopicId,
        topicTitle: currentTopicTitle,
        chapterId: currentChapterId,
        chapterTitle: currentChapterTitle,
        subjectId: currentSubjectId,
        subjectName: currentSubjectName,
        classId: activeClassId,
      });
      // Scroll to top upon topic change
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [
    currentTopicId,
    currentTopicTitle,
    currentChapterId,
    currentChapterTitle,
    currentSubjectId,
    currentSubjectName,
    activeClassId,
    recordTopicVisit,
  ]);

  if (!subject || !chapter || !currentTopic) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-neutral-100">Topic Not Found</h2>
        <p className="text-sm text-neutral-400">The requested learning topic could not be found.</p>
        <Link
          to={`/class/${activeClassId}`}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Curriculum</span>
        </Link>
      </div>
    );
  }

  const isCompleted = isTopicCompleted(currentTopic.id);
  const chooseLearningMode = (mode: 'video' | 'text') => {
    setLearningMode(mode);
    try {
      localStorage.setItem('vidyapath_learning_mode', mode);
    } catch {
      // Keep the current selection for this page if storage is unavailable.
    }
  };

  const handleToggleCompleted = () => {
    toggleTopicCompletion(currentTopic.id);
  };

  const handleGoNext = () => {
    if (nextTopicNav && nextTopicNav.chapter.id === chapter.id) {
      navigate(`/learn/${activeClassId}/${subject.id}/${chapter.id}/${nextTopicNav.topic.id}`);
    } else if (chapter.hasQuiz && chapter.quizId) {
      navigate(`/quiz/${activeClassId}/${subject.id}/${chapter.id}`);
    } else if (nextTopicNav) {
      navigate(`/learn/${activeClassId}/${subject.id}/${nextTopicNav.chapter.id}/${nextTopicNav.topic.id}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumb Hierarchy */}
      <Breadcrumbs
        items={[
          { label: classInfo.name, path: `/class/${activeClassId}` },
          { label: subject.name, path: `/class/${activeClassId}/${subject.id}` },
          { label: chapter.title, path: `/class/${activeClassId}/${subject.id}` },
          { label: currentTopic.title },
        ]}
      />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Main Learning Stage */}
        <div className="lg:col-span-8 space-y-6">
          {/* Topic Title Bar & Status Pill */}
          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge variant="sky" size="sm">
                  {classInfo.name} • {subject.name}
                </Badge>
                <span className="text-xs text-neutral-500">•</span>
                <span className="text-xs font-semibold text-neutral-300">
                  Chapter {chapter.chapterNumber}, Topic {currentTopic.topicNumber} of {chapter.topics.length}
                </span>
              </div>

              {isCompleted ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/30 px-3 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Topic Completed</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-400 bg-neutral-800 px-3 py-1 rounded-full">
                  <Circle className="w-3.5 h-3.5 text-neutral-500" />
                  <span>In Progress</span>
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {currentTopic.title}
            </h1>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {currentTopic.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-neutral-400 pt-1">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-neutral-500" />
                <span>{currentTopic.objectives.length} Target Objectives</span>
              </span>
            </div>
          </div>

          <section className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4 sm:p-5 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-white">Choose how you want to learn</h2>
              <p className="mt-1 text-xs text-neutral-400">Your choice is remembered for the next lesson.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => chooseLearningMode('video')} aria-pressed={learningMode === 'video'} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition-colors ${learningMode === 'video' ? 'border-blue-500 bg-blue-600 text-white' : 'border-neutral-700 bg-neutral-950 text-neutral-300 hover:border-neutral-500'}`}>
                <PlayCircle className="h-4 w-4" /> Video lesson
              </button>
              <button type="button" onClick={() => chooseLearningMode('text')} aria-pressed={learningMode === 'text'} className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition-colors ${learningMode === 'text' ? 'border-blue-500 bg-blue-600 text-white' : 'border-neutral-700 bg-neutral-950 text-neutral-300 hover:border-neutral-500'}`}>
                <BookOpen className="h-4 w-4" /> Text study
              </button>
            </div>
            {learningMode === 'video' ? (
              <VideoPlayer key={currentTopic.id} topic={currentTopic} subjectName={subject.name} chapterTitle={chapter.title} />
            ) : (
              <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-4 space-y-2">
                <h3 className="text-sm font-bold text-white">Text-only study · {currentTopic.title}</h3>
                <p className="text-xs leading-relaxed text-neutral-300">
                  Complete this lesson without video by following the sequence below: Learning Goals &amp; Prerequisites → Key Definitions/Formulas → Step-by-Step Notes → Worked Examples → Common Mistakes → Practice Questions → Quick Recap.
                </p>
              </div>
            )}
          </section>

          {/* Action Ribbon: Complete Button & Previous/Next Navigation */}
          <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Mark as Completed Button */}
            <button
              onClick={handleToggleCompleted}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer active:scale-95 ${
                isCompleted
                  ? 'bg-blue-500/10 text-blue-300 border border-blue-500/40 hover:bg-blue-500/20'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-100" />
                  <span>Completed (Click to Undo)</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark as Completed</span>
                </>
              )}
            </button>

            {/* Previous & Next Sequential Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              {prevTopicNav ? (
                <Link
                  to={`/learn/${activeClassId}/${subject.id}/${prevTopicNav.chapter.id}/${prevTopicNav.topic.id}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800/40 text-neutral-200 text-xs font-bold px-4 py-3 rounded-xl border border-neutral-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Previous:</span>
                  <span className="max-w-[120px] truncate">{prevTopicNav.topic.title}</span>
                </Link>
              ) : (
                <button
                  disabled
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-neutral-800 text-neutral-500 text-xs font-bold px-4 py-3 rounded-xl border border-neutral-800 cursor-not-allowed opacity-60"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>First Topic</span>
                </button>
              )}

              {nextTopicNav && nextTopicNav.chapter.id === chapter.id ? (
                <Link
                  to={`/learn/${activeClassId}/${subject.id}/${chapter.id}/${nextTopicNav.topic.id}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-blue-600 text-white text-xs font-bold px-4 py-3 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <span>Next Topic</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <>
                  {chapter.hasQuiz && (
                    <Link
                      to={`/quiz/${activeClassId}/${subject.id}/${chapter.id}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-3 rounded-xl transition-all shadow-sm shadow-blue-900/15 cursor-pointer active:scale-95"
                    >
                      <Sparkles className="w-4 h-4 text-blue-200" />
                      <span>Take Chapter Quiz</span>
                    </Link>
                  )}
                  {nextTopicNav && (
                    <Link
                      to={`/learn/${activeClassId}/${subject.id}/${nextTopicNav.chapter.id}/${nextTopicNav.topic.id}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-blue-600 text-white text-xs font-bold px-4 py-3 rounded-xl transition-all shadow-xs cursor-pointer"
                    >
                      <span>Ch. {nextTopicNav.chapter.chapterNumber}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {!chapter.hasQuiz && !nextTopicNav && (
                    <Link
                      to={`/class/${activeClassId}/${subject.id}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-neutral-800 hover:bg-blue-600 text-white text-xs font-bold px-4 py-3 rounded-xl transition-all cursor-pointer"
                    >
                      <span>Finish Subject</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Study Notes & Objectives Detailed View */}
          <div className="pt-2">
            <StudyNotesView key={currentTopic.id} topic={currentTopic} />
          </div>

          <AskTutorPanel topic={currentTopic} classId={activeClassId} subjectName={subject.name} chapterTitle={chapter.title} />

          {/* Bottom Navigation Prompt */}
          <div className="bg-neutral-800/40 border border-neutral-800 rounded-2xl p-6 text-center space-y-3">
            <h3 className="text-base font-bold text-white">
              {isCompleted
                ? 'Great progress on this milestone!'
                : 'Ready for the next step in this roadmap?'}
            </h3>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">
              Follow the sequential learning methodology: ensure you understand this concept before advancing to the next topic.
            </p>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              {nextTopicNav && nextTopicNav.chapter.id === chapter.id ? (
                <button
                  onClick={handleGoNext}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <span>Continue to Next Topic ({nextTopicNav.topic.title})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <>
                  {chapter.hasQuiz && (
                    <Link
                      to={`/quiz/${activeClassId}/${subject.id}/${chapter.id}`}
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm shadow-blue-900/15 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-blue-200" />
                      <span>Start Chapter Practice Quiz</span>
                    </Link>
                  )}
                  {nextTopicNav && (
                    <Link
                      to={`/learn/${activeClassId}/${subject.id}/${nextTopicNav.chapter.id}/${nextTopicNav.topic.id}`}
                      className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-xs cursor-pointer"
                    >
                      <span>Next Chapter: {nextTopicNav.chapter.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Sticky Chapter Roadmap Sidebar */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <TopicSidebar
            chapter={chapter}
            currentTopic={currentTopic}
            classId={activeClassId}
            subjectId={subject.id}
          />
        </div>
      </div>
    </div>
  );
};
