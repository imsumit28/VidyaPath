import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Sparkles, Layers, BookOpen } from 'lucide-react';
import type { Chapter, ClassId, Topic } from '../../types';
import { getSubjectBooks } from '../../data/subjectBooksData';
import { useLearningProgress } from '../../context/useLearningProgress';
import { ProgressBar } from '../common/ProgressBar';

interface TopicSidebarProps {
  chapter: Chapter;
  currentTopic: Topic;
  classId: ClassId;
  subjectId: string;
}

export const TopicSidebar: React.FC<TopicSidebarProps> = ({
  chapter,
  currentTopic,
  classId,
  subjectId,
}) => {
  const { isTopicCompleted, toggleTopicCompletion, getChapterProgress, quizScores } =
    useLearningProgress();

  const progress = getChapterProgress(chapter.id);
  const quizRecord = chapter.quizId ? quizScores[chapter.quizId] : undefined;
  const subjectBooks = getSubjectBooks(classId, subjectId);

  return (
    <div className="bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xs p-4 flex flex-col h-full">
      {/* Chapter Title & Progress */}
      <div className="pb-4 border-b border-neutral-800">
        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span>Chapter {chapter.chapterNumber} Roadmap</span>
        </div>
        <h3 className="text-sm font-bold text-white leading-snug mb-3">
          {chapter.title}
        </h3>

        {/* Chapter Progress */}
        <ProgressBar
          completed={progress.completed}
          total={progress.total}
          percentage={progress.percentage}
          size="sm"
          showLabel={true}
          colorTheme={progress.percentage === 100 ? 'blue' : 'sky'}
        />
      </div>

      {/* Ordered List of Topics */}
      <div className="py-3 flex-1 overflow-y-auto space-y-1.5 max-h-[calc(100vh-320px)] pr-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 px-2 py-1">
          Sequential Step-by-Step Flow
        </div>

        {chapter.topics.map((t, idx) => {
          const isCurrent = t.id === currentTopic.id;
          const completed = isTopicCompleted(t.id);

          return (
            <div
              key={t.id}
              className={`rounded-xl transition-all flex items-center justify-between p-2.5 gap-2.5 text-xs ${
                isCurrent
                  ? 'bg-blue-500/10 border border-blue-500/40 text-blue-100 font-bold shadow-xs'
                  : 'hover:bg-neutral-800/40 text-neutral-200 border border-transparent'
              }`}
            >
              {/* Checkbox toggle */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleTopicCompletion(t.id);
                }}
                className="text-neutral-500 hover:text-blue-400 transition-colors p-0.5 focus:outline-hidden shrink-0"
                title={completed ? 'Mark pending' : 'Mark completed'}
                aria-label={`Toggle completion for ${t.title}`}
              >
                {completed ? (
                  <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-500/20" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 hover:text-blue-500" />
                )}
              </button>

              {/* Title & Link */}
              <Link
                to={`/learn/${classId}/${subjectId}/${chapter.id}/${t.id}`}
                className="flex-1 min-w-0"
                title={t.title}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] text-neutral-500 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span
                    className={`truncate ${
                      completed && !isCurrent ? 'text-neutral-400 line-through decoration-blue-400' : ''
                    }`}
                  >
                    {t.title}
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Chapter Quiz Card / Trigger */}
      {chapter.hasQuiz && chapter.quizId && (
        <div className="pt-3 border-t border-neutral-800 mt-auto">
          <Link
            to={`/quiz/${classId}/${subjectId}/${chapter.id}`}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 hover:border-blue-500/40 transition-all text-xs text-blue-100 group shadow-2xs"
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold shrink-0 shadow-xs">
                <Sparkles className="w-4 h-4 text-blue-200" />
              </div>
              <div>
                <span className="font-bold block leading-tight">Chapter Test</span>
                <span className="text-[10px] text-neutral-400">
                  {quizRecord ? `Score: ${quizRecord.percentage}%` : '3 Test Tiers Ready'}
                </span>
              </div>
            </div>

            <span className="text-[11px] font-bold text-blue-400 group-hover:underline">
              {quizRecord ? 'Review' : 'Start →'}
            </span>
          </Link>
        </div>
      )}

      {subjectBooks.length > 0 && (
        <div className="pt-3 border-t border-neutral-800 mt-3">
          <Link
            to={`/class/${classId}/${subjectId}#books`}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-blue-500/40 transition-all text-xs text-neutral-200 group"
          >
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold block leading-tight">Reference Books</span>
                <span className="text-[10px] text-neutral-400 truncate block">
                  {subjectBooks.length} curated books available
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-blue-400 group-hover:underline shrink-0">
              View →
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};
