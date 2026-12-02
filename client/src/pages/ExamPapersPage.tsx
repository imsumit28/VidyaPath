import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  ChevronDown,
  Clock,
  FileCheck2,
  Flame,
  Layers,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { ClassId, ExamPaper } from '../types';
import { CLASSES_LIST, CURRICULUM_DATA } from '../data/curriculumData';
import {
  BOARD_TYPOLOGY_50_20_30,
  CLASS_PATTERN_SUMMARY,
  PREDICTABLE_TOPICS,
  getExamPapersForClass,
} from '../data/boardExamData';
import { useLearningProgress } from '../context/useLearningProgress';
import { Breadcrumbs } from '../components/common/Breadcrumbs';

export const ExamPapersPage: React.FC = () => {
  const { classId } = useParams<{ classId?: string }>();
  const { selectedClass } = useLearningProgress();

  const initialClass = (classId as ClassId) || selectedClass || '10';
  const [activeClassId, setActiveClassId] = useState<ClassId>(initialClass);

  const subjects = CURRICULUM_DATA[activeClassId] || [];
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [paperFilter, setPaperFilter] = useState<'all' | 'PYQ' | 'Mock Paper'>('all');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);

  const classMeta = CLASS_PATTERN_SUMMARY[activeClassId];
  const activeSubject =
    selectedSubjectId === 'all'
      ? subjects[0]
      : subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  const activeSubjectId = activeSubject?.id;
  const predictableList = activeSubjectId
    ? PREDICTABLE_TOPICS[activeClassId]?.[activeSubjectId] || []
    : [];

  const filteredPapers = useMemo(() => {
    const base = getExamPapersForClass(
      activeClassId,
      selectedSubjectId === 'all' ? undefined : selectedSubjectId,
    );
    if (paperFilter === 'all') return base;
    return base.filter((p) => p.kind === paperFilter);
  }, [activeClassId, selectedSubjectId, paperFilter]);

  const pyqPapers = filteredPapers.filter((p) => p.kind === 'PYQ');
  const mockPapers = filteredPapers.filter((p) => p.kind === 'Mock Paper');

  const handleClassChange = (newClass: ClassId) => {
    setActiveClassId(newClass);
    setSelectedSubjectId('all');
    setExpandedPaperId(null);
  };

  const renderPaperCard = (paper: ExamPaper) => {
    const isExpanded = expandedPaperId === paper.id;
    const isPyq = paper.kind === 'PYQ';

    return (
      <div
        key={paper.id}
        className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 space-y-4 hover:border-blue-500/40 transition-colors"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isPyq
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                }`}
              >
                <FileCheck2 className="w-3 h-3" />
                <span>{paper.kind}</span>
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-300">
                {paper.year}
              </span>
              <span className="text-[11px] text-neutral-400">
                {paper.subjectName} • Class {paper.classId}
              </span>
            </div>

            <h3 className="text-base font-bold text-white leading-snug">
              {paper.title}
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {paper.summary}
            </p>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-800 border border-neutral-700 font-bold text-white">
              <Award className="w-3.5 h-3.5 text-blue-400" />
              {paper.totalMarks} Marks
            </span>
            {paper.kind === 'Mock Paper' && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 font-bold text-blue-200">
                {paper.questionCount} Questions
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400">
              <Clock className="w-3.5 h-3.5" />
              {paper.duration}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-800">
          <button
            type="button"
            onClick={() => setExpandedPaperId(isExpanded ? null : paper.id)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 hover:text-white px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>{isExpanded ? 'Hide Paper Blueprint' : 'View Blueprint & Sample Qs'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>

          <Link
            to={`/quiz/paper/${paper.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl shadow-xs transition-colors"
          >
            <PlayCircle className="w-4 h-4" />
            <span>Attempt {isPyq ? 'PYQ' : 'Mock'} Quiz</span>
          </Link>
        </div>

        {/* Expandable Paper Blueprint & Sample Questions */}
        {isExpanded && (
          <div className="pt-3 border-t border-neutral-800 space-y-4 animate-fade-in">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Section-Wise Marks Structure
              </h4>
              {paper.patternUrl && (
                <a href={paper.patternUrl} target="_blank" rel="noreferrer" className="text-[11px] text-sky-300 hover:text-sky-200 underline underline-offset-2">
                  Verify CBSE 2026–27 sample paper
                </a>
              )}
              </div>
              <p className="text-[11px] text-neutral-500 mb-2">
                {paper.questionCountSource ?? 'Practice blueprint'} · numbered questions; internal-choice alternatives are not counted separately.
                {paper.kind === 'Mock Paper' ? ' The interactive quiz includes the full numbered question count shown above.' : ''}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {paper.sections.map((sec) => (
                  <div
                    key={sec.name}
                    className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <span>{sec.name}</span>
                      <span className="text-blue-400">{sec.totalMarks}M</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">
                      {sec.questionCount} numbered Qs · {sec.totalMarks} marks
                    </p>
                    <p className="text-[11px] text-neutral-300 leading-snug">{sec.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                High-Probability Blueprint Questions &amp; Marking Checkpoints
              </h4>
              <div className="space-y-2.5">
                {paper.sampleQuestions.map((sq) => (
                  <div
                    key={sq.qNo}
                    className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-3.5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-sky-400">
                        <span>{sq.qNo}</span>
                        <span>•</span>
                        <span>{sq.section}</span>
                        <span>•</span>
                        <span className="text-neutral-300">{sq.type}</span>
                      </div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {sq.marks} Marks
                      </span>
                    </div>
                    <p className="text-xs text-neutral-200 leading-relaxed">{sq.question}</p>
                    <ul className="space-y-1 text-[11px] text-neutral-400">
                      {sq.keyPoints.map((kp, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">✓</span>
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <Breadcrumbs
        items={[
          { label: `Class ${activeClassId}`, path: `/class/${activeClassId}` },
          { label: 'Board Patterns, PYQs & Mock Papers' },
        ]}
      />

      {/* Hero Header */}
      <div className="bg-neutral-900 rounded-2xl border border-neutral-800 p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{classMeta.badge}</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Board Exam Pattern, PYQs &amp; Mock Papers
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              {classMeta.paperMarks} — {classMeta.note}
            </p>
          </div>

          {/* Class Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-neutral-950 border border-neutral-800 self-start">
            {CLASSES_LIST.map((cls) => (
              <button
                key={cls.id}
                type="button"
                onClick={() => handleClassChange(cls.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeClassId === cls.id
                    ? 'bg-blue-600 text-white'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {cls.name}
              </button>
            ))}
          </div>
        </div>

        {/* 50-20-30 Pattern Breakdown Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-neutral-800">
          {BOARD_TYPOLOGY_50_20_30.map((item) => (
            <div
              key={item.type}
              className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{item.type}</span>
                <span className="text-sm font-extrabold text-sky-400">{item.percentage}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
              <div className="text-[11px] font-semibold text-blue-300">{item.marksLabel}</div>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subject Filter & Paper Type Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSubjectId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              selectedSubjectId === 'all'
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:text-white'
            }`}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setSelectedSubjectId(sub.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedSubjectId === sub.id
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:text-white'
              }`}
            >
              {sub.name}
            </button>
          ))}
        </div>

        <div className="inline-flex p-1 rounded-xl bg-neutral-900 border border-neutral-800 self-start">
          {(['all', 'PYQ', 'Mock Paper'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setPaperFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                paperFilter === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab === 'all' ? 'All Papers' : tab === 'PYQ' ? 'Previous Year (PYQ)' : 'Mock Papers'}
            </button>
          ))}
        </div>
      </div>

      {/* Most Predictable Questions & Chapters Section */}
      {activeSubject && predictableList.length > 0 && (
        <section className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Flame className="w-4 h-4" />
                <span>Most Predictable Board Questions</span>
              </div>
              <h2 className="text-lg font-bold text-white">
                Class {activeClassId} {activeSubject.name} — High-Repeat Blueprint
              </h2>
              <p className="text-xs text-neutral-400">
                Ranked by CBSE unit-wise marks weightage and multi-year PYQ repeat frequency — built to prioritize high-yield topics, not predict exact leaked questions.
              </p>
            </div>

            <Link
              to={`/quiz/predictable/${activeClassId}/${activeSubject.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-500/30 self-start sm:self-auto"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Practice Predictable Quiz</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {predictableList.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                      {item.chapter}
                    </span>
                    <span className="text-[11px] font-bold text-amber-300">
                      {item.marksPotential}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">{item.topic}</h3>
                  <div className="text-[11px] text-neutral-400 space-y-0.5">
                    <div>
                      <strong className="text-neutral-300">Frequency:</strong> {item.frequency}
                    </div>
                    <div>
                      <strong className="text-neutral-300">Format:</strong> {item.questionFormat}
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-neutral-800 text-xs text-emerald-300/90 flex items-start gap-2">
                  <Target className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{item.tip}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Previous Year Papers Section */}
      {pyqPapers.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Previous Year Question Papers (PYQs) ({pyqPapers.length})
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {pyqPapers.map(renderPaperCard)}
          </div>
        </section>
      )}

      {/* Mock Papers Section */}
      {mockPapers.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Full-Length Mock Papers ({mockPapers.length})
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {mockPapers.map(renderPaperCard)}
          </div>
        </section>
      )}
    </div>
  );
};
