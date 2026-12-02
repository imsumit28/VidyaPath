import React, { useMemo, useState } from 'react';
import { BrainCircuit, CheckCircle2, Clock3, RotateCcw } from 'lucide-react';
import { useLearningProgress } from '../../context/useLearningProgress';

export const SpacedReviewPanel: React.FC = () => {
  const { reviewItems, gradeReviewQuestion } = useLearningProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [now] = useState<number>(() => Date.now());
  const items = useMemo(
    () => Object.values(reviewItems).sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt)),
    [reviewItems],
  );
  const allDueItems = items.filter((item) => Date.parse(item.dueAt) <= now);
  const dueItems = allDueItems.slice(0, 3);
  const nextItem = items.find((item) => Date.parse(item.dueAt) > now);

  return (
    <section className="rounded-2xl border border-violet-500/25 bg-neutral-900 p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-300">Spaced revision</span>
          <h2 className="text-lg font-bold text-white mt-0.5">Your error notebook</h2>
          <p className="text-xs text-neutral-400 mt-1">Missed questions return for active recall, then move further apart as you remember them.</p>
        </div>
        <div className="shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 px-3 py-2 text-center">
          <div className="text-lg font-extrabold text-violet-200">{allDueItems.length}</div>
          <div className="text-[10px] text-violet-300">due now</div>
        </div>
      </div>

      {dueItems.length === 0 ? (
        <div className="flex items-center gap-2 rounded-xl bg-neutral-950/70 border border-neutral-800 p-3 text-xs text-neutral-300">
          {items.length === 0 ? <BrainCircuit className="w-4 h-4 text-violet-300" /> : <Clock3 className="w-4 h-4 text-violet-300" />}
          <span>{items.length === 0 ? 'Missed quiz questions will appear here for review.' : `You are caught up. Next review ${nextItem ? new Date(nextItem.dueAt).toLocaleDateString() : 'soon'}.`}</span>
        </div>
      ) : (
        <div className="space-y-3">
          {dueItems.map((item) => {
            const question = item.question;
            const isChecked = Boolean(checked[question.id]);
            const isCorrect = answers[question.id] === question.correctIndex;
            return (
              <article key={question.id} className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-violet-200">{item.concept}</span>
                  <span className="text-[10px] text-neutral-500">{item.repetitions} successful review{item.repetitions === 1 ? '' : 's'}</span>
                </div>
                <p className="text-sm font-semibold leading-relaxed text-white whitespace-pre-line">{question.questionText}</p>
                <div className="grid gap-2">
                  {question.options.map((option, index) => {
                    const selected = answers[question.id] === index;
                    const correctChoice = isChecked && index === question.correctIndex;
                    const wrongChoice = isChecked && selected && !isCorrect;
                    return (
                      <button
                        key={`${question.id}-${index}`}
                        type="button"
                        disabled={isChecked}
                        onClick={() => setAnswers((previous) => ({ ...previous, [question.id]: index }))}
                        className={`rounded-lg border p-2.5 text-left text-xs transition-colors ${correctChoice ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200' : wrongChoice ? 'border-rose-500/50 bg-rose-500/10 text-rose-200' : selected ? 'border-violet-400/50 bg-violet-500/10 text-white' : 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:border-neutral-700'}`}
                      >
                        {String.fromCharCode(65 + index)}. {option}
                      </button>
                    );
                  })}
                </div>
                {isChecked && (
                  <div className={`rounded-lg p-3 text-xs ${isCorrect ? 'bg-emerald-500/10 text-emerald-200' : 'bg-amber-500/10 text-amber-100'}`}>
                    <p className="font-bold">{isCorrect ? 'Correct — review moved further out.' : 'Keep this in tomorrow’s review.'}</p>
                    <p className="mt-1 text-neutral-300">{question.explanation}</p>
                  </div>
                )}
                <div className="flex justify-end">
                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={answers[question.id] === undefined}
                      onClick={() => {
                        setChecked((previous) => ({ ...previous, [question.id]: true }));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Check recall
                    </button>
                  ) : (
                    <button type="button" onClick={() => gradeReviewQuestion(question.id, isCorrect)} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-xs font-semibold text-neutral-200 hover:bg-neutral-800">
                      <RotateCcw className="w-3.5 h-3.5" /> Schedule next review
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
