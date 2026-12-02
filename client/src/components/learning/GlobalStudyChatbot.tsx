import React, { useEffect, useRef, useState } from 'react';
import { Bot, ChevronDown, LoaderCircle, MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useLearningProgress } from '../../context/useLearningProgress';
import { api } from '../../services/api';
import { TutorAnswer } from './TutorAnswer';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

const starters = ['Help me understand a difficult topic', 'Make a 20-minute revision plan', 'Give me a practice question'];

export const GlobalStudyChatbot: React.FC = () => {
  const { selectedClass } = useLearningProgress();
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [dailyLimit, setDailyLimit] = useState(20);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading, isOpen]);

  const send = async (event?: React.FormEvent) => {
    event?.preventDefault();
    const clean = question.trim();
    if (clean.length < 2 || isLoading) return;
    const previousMessages = messages.slice(-8);
    setMessages((current) => [...current, { role: 'user', content: clean }]);
    setQuestion('');
    setError('');
    setIsLoading(true);
    try {
      const result = await api.tutor.ask({
        question: clean,
        classId: selectedClass,
        subject: '',
        chapter: '',
        topic: '',
        lessonContext: '',
        history: previousMessages,
      });
      if (!result?.answer) throw new Error('The tutor returned no answer. Please try again.');
      setMessages((current) => [...current, { role: 'assistant', content: result.answer }]);
      setRemaining(result.remainingToday);
      setDailyLimit(result.dailyLimit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The tutor is temporarily unavailable.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-20 right-3.5 md:bottom-6 md:right-6 z-[60]">
      {isOpen && (
        <section aria-label="VidyaPath study chatbot" className="mb-3 flex h-[min(560px,calc(100dvh-148px))] md:h-[min(620px,calc(100dvh-110px))] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950/75 backdrop-blur-2xl surface-float">
          <header className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-500/15 p-2 text-indigo-300"><Bot className="h-5 w-5" /></div>
              <div><p className="text-sm font-bold text-white">VidyaPath Tutor</p><p className="text-[11px] text-neutral-400">Class {selectedClass} · Your AI study partner</p></div>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => { setMessages([]); setError(''); setRemaining(null); }} aria-label="Clear chat" title="Clear chat" className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white"><RotateCcw className="h-4 w-4" /></button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close VidyaPath Tutor" className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.length === 0 && <div className="space-y-4 pt-2">
              <div className="rounded-2xl rounded-tl-sm border border-neutral-800 bg-neutral-900 p-3.5 text-sm leading-relaxed text-neutral-200">Hi! Ask me about a school subject, revision, exam strategy, or a concept you’re stuck on.</div>
              <div className="space-y-2">{starters.map((starter) => <button key={starter} type="button" disabled={isLoading} onClick={() => setQuestion(starter)} className="block w-full rounded-xl border border-neutral-800 px-3 py-2.5 text-left text-xs text-neutral-300 hover:border-indigo-400/40 hover:bg-neutral-900">{starter}</button>)}</div>
            </div>}
            {messages.map((message, index) => <div key={`${index}-${message.role}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] rounded-2xl px-3.5 py-3 ${message.role === 'user' ? 'whitespace-pre-wrap rounded-br-sm bg-indigo-600 text-sm leading-relaxed text-white' : 'rounded-bl-sm border border-neutral-800 bg-neutral-900'}`}>
                {message.role === 'assistant' ? <TutorAnswer content={message.content} /> : message.content}
              </div>
            </div>)}
            {isLoading && <div className="flex items-center gap-2 text-xs text-neutral-400"><LoaderCircle className="h-4 w-4 animate-spin text-indigo-300" /> Working through that…</div>}
            {error && <p role="alert" className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">{error}</p>}
            <div ref={endRef} />
          </div>

          <div className="border-t border-white/10 bg-white/[0.03] p-3">
            <form onSubmit={send} className="flex items-end gap-2">
              <label htmlFor="global-study-chat-input" className="sr-only">Ask VidyaPath Tutor</label>
              <textarea id="global-study-chat-input" value={question} onChange={(event) => setQuestion(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void send(); } }} maxLength={2000} rows={2} placeholder="Ask a study question…" className="max-h-28 min-h-11 flex-1 resize-y rounded-xl border border-white/15 bg-neutral-950/75 px-3 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-indigo-400 focus:outline-none" />
              <button type="submit" disabled={question.trim().length < 2 || isLoading} aria-label="Send question" className="rounded-xl bg-indigo-600 p-3 text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50">{isLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}</button>
            </form>
            <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-neutral-500"><span className="inline-flex items-center gap-1"><Sparkles className="h-3 w-3" />Limited AI usage</span><span>{remaining === null ? `${dailyLimit} questions/day · shared limit` : `${remaining} of ${dailyLimit} left today`}</span></div>
          </div>
        </section>
      )}
      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-label={isOpen ? 'Hide VidyaPath Tutor' : 'Ask VidyaPath Tutor'} className="ml-auto flex items-center gap-2 rounded-full border border-indigo-300/35 bg-indigo-600/85 backdrop-blur-xl px-4 py-3 text-sm font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_30px_rgba(30,27,75,0.5)] transition hover:bg-indigo-500/90">
        {isOpen ? <ChevronDown className="h-4 w-4" /> : <MessageCircle className="h-4 w-4" />}{isOpen ? 'Close tutor' : 'Ask VidyaPath Tutor'}
      </button>
    </div>
  );
};
