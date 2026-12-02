import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Flame,
  Layers,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import type { ClassId } from '../types';
import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import { PREDICTABLE_TOPICS, getExamPapersForClass } from '../data/boardExamData';
import { ChapterAccordion } from '../components/cards/ChapterAccordion';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useLearningProgress } from '../context/useLearningProgress';
import { ProgressBar } from '../components/common/ProgressBar';
import { RecommendedBooksSection } from '../components/learning/RecommendedBooksSection';

export const SubjectDetailPage: React.FC = () => {
  const { classId, subjectId } = useParams<{ classId: string; subjectId: string }>();
  const { getSubjectProgress } = useLearningProgress();

  const activeClassId = (classId as ClassId) || '10';
  const classInfo = CLASSES_LIST.find((c) => c.id === activeClassId) || CLASSES_LIST[2];
  const subjects = CURRICULUM_DATA[activeClassId] || [];
  const subject = subjects.find((s) => s.id === subjectId) || subjects[0];

  if (!subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-neutral-100">Subject Not Found</h2>
        <Link
          to={`/class/${activeClassId}`}
          className="inline-flex items-center gap-2 bg-neutral-800 text-white px-4 py-2 rounded-xl text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {classInfo.name}</span>
        </Link>
      </div>
    );
  }

  const progress = getSubjectProgress(subject.id, activeClassId);
  const totalTopics = subject.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const books = subject.books ?? [];
  const subjectPapers = getExamPapersForClass(activeClassId, subject.id);
  const pyqPapers = subjectPapers.filter((p) => p.kind === 'PYQ');
  const mockPapers = subjectPapers.filter((p) => p.kind === 'Mock Paper');
  const predictableTopics = PREDICTABLE_TOPICS[activeClassId]?.[subject.id] || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: classInfo.name, path: `/class/${activeClassId}` },
          { label: subject.name },
        ]}
      />

      {/* Clean Subject Header */}
      <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
            <span>{classInfo.name}</span>
            <span>•</span>
            <span>{subject.category}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {subject.name}
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2">
            {subject.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-neutral-400">
            <span className="flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-neutral-500" />
              <span>{totalTopics} Topics</span>
            </span>
            {books.length > 0 && (
              <a
                href="#books"
                className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-medium"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{books.length} Reference Books</span>
              </a>
            )}
          </div>
          {subject.syllabus && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] text-neutral-500">
              <span>{subject.syllabus.board} · Session {subject.syllabus.academicSession}</span>
              <span>•</span>
              <a href={subject.syllabus.sourceUrl} target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 underline underline-offset-2">
                Official syllabus source
              </a>
              <span>•</span>
              <span>{subject.syllabus.reviewStatus}</span>
            </div>
          )}
        </div>

        {/* Minimal Progress Widget */}
        <div className="bg-neutral-800/40 border border-neutral-800 rounded-xl p-3.5 w-full sm:w-auto sm:min-w-[220px] shrink-0 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-neutral-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              <span>Mastery</span>
            </span>
            <span className="font-bold text-white">{progress.percentage}%</span>
          </div>

          <ProgressBar
            completed={progress.completed}
            total={totalTopics}
            percentage={progress.percentage}
            size="sm"
            showLabel={false}
            colorTheme={progress.percentage === 100 ? 'blue' : 'sky'}
          />

          <div className="text-[11px] text-neutral-400">
            {progress.completed} of {totalTopics} topics completed
          </div>
        </div>
      </div>

      {/* Recommended Books & Study Resources */}
      <RecommendedBooksSection
        books={books}
        subjectName={subject.name}
        classNameLabel={classInfo.name}
      />

      {/* Board Exam Pattern, PYQs & Mock Papers Section */}
      {subjectPapers.length > 0 && (
        <section className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Board Pattern, PYQs &amp; Mock Papers
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  50% Competency, 20% MCQs/A-R, 30% SA/LA • Ranked by CBSE unit weightage &amp; multi-year PYQ frequency (study prioritization, not exact paper leaks).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/quiz/predictable/${activeClassId}/${subject.id}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Predictable Quiz</span>
              </Link>
              <Link
                to={`/exam-papers/${activeClassId}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700"
              >
                <span>All Class {activeClassId} Papers →</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Most Predictable Topics Preview */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Flame className="w-3.5 h-3.5" />
                <span>Most Predictable Topics</span>
              </div>
              <ul className="space-y-1.5 text-xs text-neutral-300">
                {predictableTopics.slice(0, 3).map((pt, i) => (
                  <li key={i} className="leading-snug">
                    <span className="font-semibold text-white">{pt.chapter}:</span>{' '}
                    <span className="text-neutral-400">{pt.topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PYQ Quiz Links */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                Previous Year Papers (PYQs)
              </div>
              <div className="space-y-2">
                {pyqPapers.map((p) => (
                  <Link
                    key={p.id}
                    to={`/quiz/paper/${p.id}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-neutral-800 bg-neutral-900 hover:border-blue-500/40 text-xs text-neutral-200 transition-colors"
                  >
                    <span className="truncate font-semibold">
                      PYQ {p.year} ({p.totalMarks}M)
                    </span>
                    <PlayCircle className="w-4 h-4 text-blue-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Mock Paper Quiz Links */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                Mock Papers (2026 Pattern)
              </div>
              <div className="space-y-2">
                {mockPapers.map((p) => (
                  <Link
                    key={p.id}
                    to={`/quiz/paper/${p.id}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-neutral-800 bg-neutral-900 hover:border-emerald-500/40 text-xs text-neutral-200 transition-colors"
                  >
                    <span className="truncate font-semibold">
                      {p.year} ({p.totalMarks}M)
                    </span>
                    <PlayCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Chapters Accordion Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Chapters ({subject.chapters.length})
          </h2>
          <span className="text-xs text-neutral-500">Click chapter to open topics</span>
        </div>

        <div className="space-y-3">
          {subject.chapters.map((chapter, index) => (
            <ChapterAccordion
              key={chapter.id}
              chapter={chapter}
              classId={activeClassId}
              subjectId={subject.id}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
