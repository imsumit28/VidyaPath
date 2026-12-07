import React, { useState } from 'react';
import {
  BookOpen,
  Target,
  Sparkles,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Compass,
  Calculator,
  ShieldAlert,
  ListChecks,
  CheckCircle2,
} from 'lucide-react';
import type { Topic } from '../../types';

interface StudyNotesViewProps {
  topic: Topic;
}

export const StudyNotesView: React.FC<StudyNotesViewProps> = ({ topic }) => {
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [checkedRecap, setCheckedRecap] = useState<Record<number, boolean>>({});

  const toggleHint = (id: string) => {
    setRevealedHints((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSolution = (id: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRecap = (idx: number) => {
    setCheckedRecap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const difficultyStyles: Record<string, string> = {
    basic: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    intermediate: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    challenging: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  };

  return (
    <div className="space-y-8">
      {/* 1. Learning Goals & Prerequisite Knowledge */}
      <section aria-labelledby="goals-heading" className="bg-sky-500/10 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2.5 mb-3 text-sky-300">
            <div className="w-8 h-8 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <h3 id="goals-heading" className="text-base font-bold text-white">
              Learning Goals
            </h3>
          </div>
          <ul className="space-y-2 mt-2">
            {topic.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {topic.prerequisites && topic.prerequisites.length > 0 && (
          <div className="pt-4 border-t border-sky-500/20">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300 mb-2.5">
              <Compass className="w-3.5 h-3.5" />
              <span>What You Should Already Know (Prerequisites)</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {topic.prerequisites.map((pre, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-xl bg-neutral-950/60 border border-sky-500/20 px-3 py-2 text-xs text-neutral-200 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                  <span>{pre}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 2. Key Formulas, Laws & Definitions (if applicable) */}
      {topic.keyFormulasOrConcepts && topic.keyFormulasOrConcepts.length > 0 && (
        <section aria-labelledby="formulas-heading" className="space-y-3">
          <div className="flex items-center gap-2 text-neutral-100">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h3 id="formulas-heading" className="text-base font-bold text-white">
              Key Definitions, Laws &amp; Formulas
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {topic.keyFormulasOrConcepts.map((item, idx) => (
              <div
                key={idx}
                className="bg-neutral-900 rounded-xl border border-amber-500/30 p-4 shadow-xs relative overflow-hidden group hover:border-amber-500/40 transition-all"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
                <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wider block mb-1">
                  {item.label}
                </span>
                <div className="font-mono text-xs sm:text-sm font-bold text-white bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/30 my-2 break-words whitespace-pre-line overflow-x-auto">
                  {item.formulaOrRule}
                </div>
                {item.note && (
                  <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                    {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Concept Explanations & Study Notes */}
      <section aria-labelledby="notes-heading" className="space-y-6">
        <div className="flex items-center gap-2 text-neutral-100">
          <BookOpen className="w-4 h-4 text-blue-400" />
          <h3 id="notes-heading" className="text-base font-bold text-white">
            Step-by-Step Lesson Notes
          </h3>
        </div>

        <div className="space-y-5">
          {topic.studyNotes.map((section, sIdx) => (
            <article
              key={sIdx}
              className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs space-y-4"
            >
              <h4 className="text-sm sm:text-base font-bold text-white border-b border-neutral-800 pb-2">
                {section.sectionTitle}
              </h4>

              <div className="space-y-3 text-xs sm:text-sm text-neutral-200 leading-relaxed">
                {section.content.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed whitespace-pre-line break-words">
                    {p}
                  </p>
                ))}
              </div>

              {section.calloutBox && (
                <div
                  className={`rounded-xl p-4 border text-xs sm:text-sm flex items-start gap-3 ${
                    section.calloutBox.type === 'tip'
                      ? 'bg-sky-500/10 border-sky-500/30 text-sky-200'
                      : section.calloutBox.type === 'warning'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                      : 'bg-blue-500/10 border-blue-500/30 text-blue-100'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {section.calloutBox.type === 'tip' && (
                      <Lightbulb className="w-4 h-4 text-sky-400" />
                    )}
                    {section.calloutBox.type === 'warning' && (
                      <AlertTriangle className="w-4 h-4 text-rose-400" />
                    )}
                    {section.calloutBox.type === 'remember' && (
                      <CheckCircle className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <div>
                    {section.calloutBox.title && (
                      <span className="font-bold block mb-0.5">
                        {section.calloutBox.title}
                      </span>
                    )}
                    <p className="leading-relaxed whitespace-pre-line">{section.calloutBox.text}</p>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 4. Worked Examples (Step-by-Step + Checked Answer) */}
      {topic.workedExamples && topic.workedExamples.length > 0 && (
        <section aria-labelledby="worked-examples-heading" className="space-y-4">
          <div className="flex items-center gap-2 text-neutral-100">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <h3 id="worked-examples-heading" className="text-base font-bold text-white">
              Worked Examples (With Checked Answers)
            </h3>
          </div>

          <div className="space-y-4">
            {topic.workedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-neutral-900 rounded-2xl border border-emerald-500/30 p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Worked Example {idx + 1} · {ex.title}
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed bg-neutral-950/70 border border-neutral-800 rounded-xl p-3.5 whitespace-pre-line">
                    {ex.problem}
                  </p>
                </div>

                <ol className="space-y-2.5">
                  {ex.steps.map((step, stepIdx) => (
                    <li
                      key={stepIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200 leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                        {stepIdx + 1}
                      </span>
                      <span className="whitespace-pre-line break-words">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 text-xs sm:text-sm text-emerald-100">
                  <span className="font-bold text-emerald-300 block mb-0.5">
                    Answer Check
                  </span>
                  <p className="leading-relaxed whitespace-pre-line">{ex.answerCheck}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Common Mistakes & How to Avoid Them */}
      {topic.commonMistakes && topic.commonMistakes.length > 0 && (
        <section aria-labelledby="mistakes-heading" className="space-y-4">
          <div className="flex items-center gap-2 text-neutral-100">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <h3 id="mistakes-heading" className="text-base font-bold text-white">
              Common Mistakes &amp; How to Avoid Them
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {topic.commonMistakes.map((cm, idx) => (
              <div
                key={idx}
                className="bg-neutral-900 rounded-2xl border border-rose-500/25 p-4 sm:p-5 space-y-2.5"
              >
                <div className="text-xs sm:text-sm font-bold text-rose-200 leading-snug">
                  Mistake: {cm.mistake}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  <span className="font-semibold text-neutral-200">Why it happens: </span>
                  {cm.whyItHappens}
                </p>
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-2.5 text-xs text-emerald-100 leading-relaxed">
                  <span className="font-bold text-emerald-300">How to avoid it: </span>
                  {cm.howToAvoid}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Practice Questions (Basic to Challenging) */}
      {topic.practiceQuestions && topic.practiceQuestions.length > 0 && (
        <section aria-labelledby="practice-heading" className="space-y-4 pt-2">
          <div className="flex items-center gap-2 text-neutral-100">
            <HelpCircle className="w-4 h-4 text-sky-400" />
            <h3 id="practice-heading" className="text-base font-bold text-white">
              Practice Questions (Step-by-Step Self-Check)
            </h3>
          </div>

          <div className="space-y-3">
            {topic.practiceQuestions.map((pq, idx) => {
              const isHintOpen = !!revealedHints[pq.id];
              const isSolutionOpen = !!revealedSolutions[pq.id];
              const diffLabel = pq.difficulty || (idx === 0 ? 'basic' : idx === 1 ? 'intermediate' : 'challenging');
              return (
                <div
                  key={pq.id}
                  className="bg-neutral-900 rounded-xl border border-neutral-800 p-4 sm:p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold text-neutral-400 font-mono">
                          QUESTION {idx + 1}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            difficultyStyles[diffLabel] || difficultyStyles.basic
                          }`}
                        >
                          {diffLabel}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed whitespace-pre-line">
                        {pq.question}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-neutral-800">
                    <button
                      type="button"
                      onClick={() => toggleHint(pq.id)}
                      aria-expanded={isHintOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{isHintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSolution(pq.id)}
                      aria-expanded={isSolutionOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      <span>{isSolutionOpen ? 'Hide Solution' : 'Reveal Solution & Steps'}</span>
                      {isSolutionOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {isHintOpen && (
                    <div className="text-xs bg-amber-500/10 p-3 rounded-xl border border-amber-500/25 text-amber-100 leading-relaxed">
                      <span className="font-bold text-amber-300">Hint: </span>
                      <span>{pq.hint}</span>
                    </div>
                  )}

                  {isSolutionOpen && (
                    <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-xs sm:text-sm text-blue-100 leading-relaxed animate-fade-in">
                      <span className="font-bold block text-blue-200 mb-1">Verified Solution:</span>
                      <p className="whitespace-pre-line break-words">{pq.solution}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 7. Quick Recap & Self-Check Before Advancing */}
      {topic.recap && topic.recap.length > 0 && (
        <section aria-labelledby="recap-heading" className="bg-neutral-900 border border-blue-500/25 rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-blue-300">
              <ListChecks className="w-4 h-4" />
              <h3 id="recap-heading" className="text-base font-bold text-white">
                Quick Recap &amp; Self-Check Before Advancing
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-neutral-400">
              {Object.values(checkedRecap).filter(Boolean).length}/{topic.recap.length} checked
            </span>
          </div>
          <p className="text-xs text-neutral-400">
            Tick each point once you can explain or solve it without looking back at the notes:
          </p>
          <ul className="space-y-2">
            {topic.recap.map((item, idx) => {
              const checked = !!checkedRecap[idx];
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleRecap(idx)}
                    aria-pressed={checked}
                    className={`w-full text-left flex items-start gap-2.5 p-3 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                      checked
                        ? 'bg-blue-500/10 border-blue-500/40 text-blue-100'
                        : 'bg-neutral-950/60 border-neutral-800 text-neutral-200 hover:border-neutral-700'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        checked ? 'text-blue-400' : 'text-neutral-600'
                      }`}
                    />
                    <span className="leading-relaxed">{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Verification / Source Transparency Footer */}
      {topic.verification && (
        <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 px-4 py-3 text-[11px] text-neutral-400 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-neutral-300">Content status:</strong>{' '}
            {topic.verification.status === 'verified-core'
              ? 'Core concepts and worked answers verified'
              : 'Needs printed NCERT textbook cross-check for edition-specific details'}
            {' · '}
            {topic.verification.source}
          </span>
          {topic.verification.note && <span className="text-neutral-500">{topic.verification.note}</span>}
        </div>
      )}
    </div>
  );
};
