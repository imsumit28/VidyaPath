import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, FileCheck2, Layers, Search, Sparkles, X } from 'lucide-react';
import { searchVidyaPath, type GlobalSearchResult } from '../../utils/globalSearch';
import { useLearningProgress } from '../../context/useLearningProgress';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KIND_BADGE: Record<GlobalSearchResult['kind'], string> = {
  Subject: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Chapter: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Topic: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  Book: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Paper: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { selectedClass } = useLearningProgress();

  useEffect(() => {
    if (!isOpen) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const results = useMemo(
    () => searchVidyaPath(query, selectedClass, 18),
    [query, selectedClass],
  );

  if (!isOpen) return null;

  const handleSelect = (href: string) => {
    setQuery('');
    onClose();
    navigate(href);
  };

  const renderIcon = (kind: GlobalSearchResult['kind']) => {
    if (kind === 'Book') return <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />;
    if (kind === 'Paper') return <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0" />;
    if (kind === 'Topic') return <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />;
    return <Layers className="w-4 h-4 text-blue-400 shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Curriculum Search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-neutral-900/75 backdrop-blur-2xl border border-white/15 surface-float overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, topics, books (e.g. R.D. Sharma), or PYQs..."
            className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-neutral-400 hover:text-white px-2 py-1 rounded bg-neutral-800"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
          {!query.trim() ? (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs text-neutral-400">
                Try searching <span className="text-neutral-200 font-semibold">Trigonometry</span>,{' '}
                <span className="text-neutral-200 font-semibold">R.D. Sharma</span>,{' '}
                <span className="text-neutral-200 font-semibold">H.C. Verma</span>,{' '}
                <span className="text-neutral-200 font-semibold">PYQ 2024</span>, or{' '}
                <span className="text-neutral-200 font-semibold">Calculus</span>.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 text-center text-xs text-neutral-400">
              No matching chapters, topics, books, or papers found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.href)}
                className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-xl border border-transparent hover:border-blue-500/40 hover:bg-neutral-800/70 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {renderIcon(item.kind)}
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-white block truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-neutral-400 block truncate">
                      {item.subtitle}
                    </span>
                  </div>
                </div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${KIND_BADGE[item.kind]}`}
                >
                  {item.kind}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
