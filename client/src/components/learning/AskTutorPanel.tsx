import React, { useMemo, useState } from 'react';
import { Bot, LoaderCircle, Send, Sparkles } from 'lucide-react';
import type { ClassId, Topic } from '../../types';
import { api } from '../../services/api';
import { TutorAnswer } from './TutorAnswer';

interface Props {
  topic: Topic;
  classId: ClassId;
  subjectName: string;
  chapterTitle: string;
}

const suggestions = ['Explain this more simply', 'Show me a worked example', 'What mistake should I avoid?'];

export const AskTutorPanel: React.FC<Props> = ({ topic, classId, subjectName, chapterTitle }) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const lessonContext = useMemo(() => [
    `Topic: ${topic.title}`,
    `Description: ${topic.description}`,
    `Learning objectives: ${topic.objectives.join('; ')}`,
    ...(topic.keyFormulasOrConcepts || []).map((item) => `${item.label}: ${item.formulaOrRule}${item.note ? ` (${item.note})` : ''}`),
    ...topic.studyNotes.flatMap((section) => [section.sectionTitle, ...section.content, section.calloutBox?.text || '']),
  ].filter(Boolean).join('\n').slice(0, 8500), [topic]);

  const ask = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleanQuestion = question.trim();
    if (!cleanQuestion || isLoading) return;
    setIsLoading(true);
    setError('');
    setAnswer('');
    const result = await api.tutor.ask({
      question: cleanQuestion,
      classId,
      subject: subjectName,
      chapter: chapterTitle,
      topic: topic.title,
      lessonContext,
    });
    if (result?.answer) {
      setAnswer(result.answer);
      setQuestion('');
    } else {
      setError('The tutor is unavailable right now. Check that the server has DEEPSEEK_API_KEY configured, then try again.');
    }
    setIsLoading(false);
  };

  return (
    <section className="rounded-2xl border border-indigo-500/25 bg-neutral-900 p-5 sm:p-6 space-y-4">
      <div className="flex items-start gap-3">
        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-2.5 text-indigo-300"><Bot className="w-5 h-5" /></div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">VidyaPath Tutor · Lesson-grounded AI</span>
          <h2 className="text-lg font-bold text-white mt-0.5">Ask VidyaPath Tutor</h2>
          <p className="text-xs text-neutral-400 mt-1">Answers use this topic’s notes and objectives. If the lesson does not cover something, the tutor should say so.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button key={suggestion} type="button" disabled={isLoading} onClick={() => setQuestion(suggestion)} className="rounded-full border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-[11px] font-semibold text-neutral-300 hover:border-indigo-400/40 hover:text-white disabled:opacity-50">{suggestion}</button>
        ))}
      </div>

      <form onSubmit={ask} className="space-y-2">
        <label htmlFor={`tutor-question-${topic.id}`} className="sr-only">Ask a question about {topic.title}</label>
        <textarea id={`tutor-question-${topic.id}`} value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={2000} rows={3} placeholder={`Ask about ${topic.title}…`} className="w-full resize-y rounded-xl border border-neutral-700 bg-neutral-950 p-3 text-sm text-white placeholder:text-neutral-500 focus:border-indigo-400 focus:outline-none" />
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] text-neutral-500">Lesson notes and your question are sent to DeepSeek for this answer.</span>
          <button type="submit" disabled={!question.trim() || isLoading} className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50">
            {isLoading ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            {isLoading ? 'Thinking…' : 'Ask tutor'}
          </button>
        </div>
      </form>

      {error && <p role="alert" className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200">{error}</p>}
      {answer && (
        <div className="rounded-xl border border-indigo-500/20 bg-neutral-950/80 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-indigo-300"><Sparkles className="h-3.5 w-3.5" /> Tutor explanation</div>
          <TutorAnswer content={answer} />
          <p className="mt-3 border-t border-neutral-800 pt-2 text-[10px] text-neutral-500">AI explanations can make mistakes. Check key facts against your lesson or teacher’s guidance.</p>
        </div>
      )}
    </section>
  );
};
