import React, { useMemo, useState } from 'react';
import { BookMarked, BookOpen, ChevronDown, ExternalLink, Library, Target } from 'lucide-react';
import type { BookResource, BookResourceCategory } from '../../types';

interface RecommendedBooksSectionProps {
  books: BookResource[];
  subjectName: string;
  classNameLabel: string;
}

const CATEGORY_BADGE_STYLES: Record<BookResourceCategory, string> = {
  'Core Textbook': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'NCERT Exemplar': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  Reference: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Question Bank': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Competitive Prep': 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
};

export const RecommendedBooksSection: React.FC<RecommendedBooksSectionProps> = ({
  books,
  subjectName,
  classNameLabel,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BookResourceCategory>('All');
  const [isExpanded, setIsExpanded] = useState(true);

  const categories = useMemo(() => {
    const present = Array.from(new Set(books.map((b) => b.category)));
    return ['All', ...present] as Array<'All' | BookResourceCategory>;
  }, [books]);

  const filteredBooks = useMemo(() => {
    if (selectedCategory === 'All') return books;
    return books.filter((b) => b.category === selectedCategory);
  }, [books, selectedCategory]);

  if (books.length === 0) return null;

  return (
    <section
      id="books"
      className="bg-neutral-900 rounded-2xl border border-neutral-800 p-5 sm:p-6 shadow-xs space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
            <Library className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Books &amp; Study Resources
              </h2>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                {books.length} Books
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Recommended textbooks, reference guides, and question banks for {classNameLabel} {subjectName}.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 self-start sm:self-auto cursor-pointer"
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? 'Hide Books' : 'Show Books'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4 pt-1">
          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === 'All' ? books.length : books.filter((b) => b.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-neutral-800/70 text-neutral-300 border-neutral-700/80 hover:border-neutral-600 hover:text-white'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Book Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredBooks.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-neutral-800 bg-neutral-950/70 p-4 flex flex-col justify-between gap-3 hover:border-blue-500/40 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${CATEGORY_BADGE_STYLES[item.category]}`}
                    >
                      <BookMarked className="w-3 h-3" />
                      <span>{item.category}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-neutral-400 mt-1">
                      <span className="text-neutral-300 font-medium">{item.authors}</span>
                      {' • '}
                      <span>{item.publisher}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2.5 border-t border-neutral-800/80">
                  <div className="flex items-start gap-2 text-xs text-neutral-300 leading-relaxed">
                    <BookOpen className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item.bestFor}</span>
                  </div>
                  {item.chapterFocus && (
                    <div className="flex items-start gap-2 text-[11px] text-amber-300/90 leading-snug">
                      <Target className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item.chapterFocus}</span>
                    </div>
                  )}
                  {item.officialUrl && (
                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-400 hover:text-blue-300 pt-0.5"
                    >
                      <span>Open Official NCERT Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
