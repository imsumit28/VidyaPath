import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, FileCheck2, Flame, HelpCircle, PlayCircle, Sparkles } from 'lucide-react';
import type { ClassId } from '../types';
import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import { QUIZZES_DATA, getQuizForChapter } from '../data/quizzesData';
import {
  getExamPaperById,
  getExamPapersForClass,
  getPaperQuiz,
  getPredictableQuizForSubject,
} from '../data/boardExamData';
import { QuizComponent } from '../components/quiz/QuizComponent';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const QuizPage: React.FC = () => {
  const { classId, subjectId, chapterId, paperId } = useParams<{
    classId?: string;
    subjectId?: string;
    chapterId?: string;
    paperId?: string;
  }>();

  const isPredictableRoute = !paperId && !chapterId && Boolean(classId && subjectId);
  const paper = paperId ? getExamPaperById(paperId) : undefined;

  const activeClassId = (paper?.classId || (classId as ClassId) || '10') as ClassId;
  const classInfo = CLASSES_LIST.find((c) => c.id === activeClassId) || CLASSES_LIST[2];
  const subjects = CURRICULUM_DATA[activeClassId] || [];
  const resolvedSubjectId = paper?.subjectId || subjectId;
  const subject = subjects.find((s) => s.id === resolvedSubjectId) || subjects[0];
  const chapter = chapterId ? subject?.chapters.find((ch) => ch.id === chapterId) : undefined;

  const quiz = paperId
    ? getPaperQuiz(paperId)
    : isPredictableRoute && subject
    ? getPredictableQuizForSubject(activeClassId, subject.id)
    : (() => {
        const quizId = chapter?.quizId || (chapter ? `quiz-${chapter.id}` : 'quiz-10-math-real-numbers');
        return (
          QUIZZES_DATA[quizId] ||
          (chapter && subject ? getQuizForChapter(chapter, subject, activeClassId) : undefined)
        );
      })();

  const subjectPapers = subject ? getExamPapersForClass(activeClassId, subject.id) : [];
  const pyqPapers = subjectPapers.filter((p) => p.kind === 'PYQ');
  const mockPapers = subjectPapers.filter((p) => p.kind === 'Mock Paper');

  if (!quiz) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-100">Quiz Not Available</h2>
        <p className="text-sm text-neutral-400">
          A practice quiz for this selection is being prepared. Check back shortly!
        </p>
        <Link
          to={`/class/${activeClassId}/${subject?.id || 'mathematics'}`}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Subject Chapters</span>
        </Link>
      </div>
    );
  }

  const breadcrumbLeaf = paper
    ? paper.kind === 'PYQ'
      ? `PYQ Paper (${paper.year})`
      : `Mock Paper (${paper.year})`
    : isPredictableRoute
    ? 'Most Predictable Board Quiz'
    : 'Chapter Practice Quiz';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: classInfo.name, path: `/class/${activeClassId}` },
          { label: subject?.name || 'Subject', path: `/class/${activeClassId}/${subject?.id}` },
          ...(chapter ? [{ label: chapter.title, path: `/class/${activeClassId}/${subject?.id}` }] : []),
          { label: breadcrumbLeaf },
        ]}
      />

      {/* Quiz Component Container */}
      <QuizComponent
        key={quiz.id}
        quiz={quiz}
        subjectId={subject?.id}
        classId={activeClassId}
        topics={chapter ? chapter.topics : subject?.chapters.flatMap((ch) => ch.topics)}
        chapters={chapter ? [chapter] : subject?.chapters}
      />

      {/* Separate Quiz Section: Previous Year Papers, Mock Papers & Most Predictable Board Quiz */}
      {subject && subjectPapers.length > 0 && (
        <section
          id="board-papers-quiz-section"
          className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <FileCheck2 className="w-4 h-4" />
                <span>Separate Board Exam Quiz Section</span>
              </div>
              <h2 className="text-lg font-bold text-white">
                Previous Year Papers (PYQs) &amp; Mock Paper Quizzes — {subject.name}
              </h2>
              <p className="text-xs text-neutral-400">
                Switch anytime between chapter practice, CBSE previous-year pattern quizzes, full mock tests, and high-probability predictable questions.
              </p>
            </div>

            <Link
              to={`/exam-papers/${activeClassId}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 bg-blue-500/10 border border-blue-500/30 px-3.5 py-2 rounded-xl shrink-0 self-start sm:self-auto"
            >
              <span>Full Pattern &amp; Blueprint Hub</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Most Predictable Questions Quiz Card */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                isPredictableRoute
                  ? 'border-amber-500/60 bg-amber-500/10'
                  : 'border-neutral-800 bg-neutral-950/60'
              }`}
            >
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  <Flame className="w-3 h-3" />
                  High-Yield Predictable
                </span>
                <h3 className="text-sm font-bold text-white">
                  Most Predictable Board Questions
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Curated Assertion–Reasoning, Case-Study, and recurring board questions for Class {activeClassId} {subject.name}.
                </p>
              </div>
              <Link
                to={`/quiz/predictable/${activeClassId}/${subject.id}`}
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/30"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isPredictableRoute ? 'Currently Active' : 'Start Predictable Quiz'}</span>
              </Link>
            </div>

            {/* PYQ Papers Group */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                Previous Year Papers (PYQs)
              </div>
              <div className="space-y-2">
                {pyqPapers.map((p) => {
                  const isCurrent = paper?.id === p.id;
                  return (
                    <Link
                      key={p.id}
                      to={`/quiz/paper/${p.id}`}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-xs transition-colors ${
                        isCurrent
                          ? 'border-blue-500 bg-blue-500/15 text-white font-bold'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-200 hover:border-blue-500/40'
                      }`}
                    >
                      <span className="truncate">PYQ {p.year} ({p.totalMarks}M Pattern)</span>
                      <PlayCircle className="w-4 h-4 text-blue-400 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mock Papers Group */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Full-Length Mock Papers
              </div>
              <div className="space-y-2">
                {mockPapers.map((p) => {
                  const isCurrent = paper?.id === p.id;
                  return (
                    <Link
                      key={p.id}
                      to={`/quiz/paper/${p.id}`}
                      className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-xs transition-colors ${
                        isCurrent
                          ? 'border-emerald-500 bg-emerald-500/15 text-white font-bold'
                          : 'border-neutral-800 bg-neutral-900 text-neutral-200 hover:border-emerald-500/40'
                      }`}
                    >
                      <span className="truncate">{p.year} ({p.totalMarks}M)</span>
                      <PlayCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Educational Guideline Note */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-5 text-xs text-neutral-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
        <span className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Scores are recorded locally in your progress profile. You can retake the quiz anytime to improve mastery.</span>
        </span>
        <Link
          to={`/class/${activeClassId}/${subject?.id}`}
          className="text-blue-400 font-bold hover:text-blue-400 hover:underline shrink-0 text-xs flex items-center gap-1"
        >
          <span>Back to Chapter Topics</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
};
