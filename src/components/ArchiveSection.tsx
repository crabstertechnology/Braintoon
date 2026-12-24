import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  LayoutGrid,
  Library,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { BOOKS, getProductBuyUrl, type BookProject } from '../data/portfolioData';
import { FlipBookModal } from './FlipBookModal';

interface ArchiveSectionProps {
  onOpenBook?: (book: BookProject) => void;
  onPopupChange?: (isOpen: boolean) => void;
}

const FILTERS = [
  { id: 'all', label: 'All Products', count: BOOKS.length },
  {
    id: 'educational',
    label: 'Science & Learning',
    count: BOOKS.filter((b) => b.filterGroup === 'educational').length,
  },
  {
    id: 'folklore',
    label: 'Regional & Folklore',
    count: BOOKS.filter((b) => b.filterGroup === 'folklore').length,
  },
  {
    id: 'mystery',
    label: 'Mystery & Psych',
    count: BOOKS.filter((b) => b.filterGroup === 'mystery').length,
  },
  {
    id: 'civic',
    label: 'Civic & Startup',
    count: BOOKS.filter((b) => b.filterGroup === 'civic').length,
  },
] as const;

export function ArchiveSection({ onPopupChange }: ArchiveSectionProps) {
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'library' | 'cards'>('library');
  const [popupBook, setPopupBook] = useState<BookProject | null>(null);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((b) => {
      const matchFilter = filter === 'all' || b.filterGroup === filter;
      const matchQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.id.includes(q);
      return matchFilter && matchQuery;
    });
  }, [filter, query]);

  const openBookPreview = useCallback((book: BookProject) => {
    setPopupBook(book);
  }, []);

  useEffect(() => {
    onPopupChange?.(Boolean(popupBook));
  }, [popupBook, onPopupChange]);

  // Arrange books cleanly across full-width walnut library shelves
  const shelves = useMemo(() => {
    const perShelf = 7;
    const rows: BookProject[][] = [];
    for (let i = 0; i < filteredBooks.length; i += perShelf) {
      rows.push(filteredBooks.slice(i, i + perShelf));
    }
    return rows;
  }, [filteredBooks]);

  return (
    <section
      id="products"
      className="paper-grain relative min-h-screen overflow-x-clip bg-paper-100 pb-20 pt-16 text-bt-ink md:pb-28 md:pt-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-8">
        {/* Editorial Header */}
        <div className="grid gap-6 border-b-2 border-bt-ink/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.3rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-midnight-900">
              Our illustrated <span className="font-serif font-normal italic text-bt-orange">learning</span> products.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-bt-ink/78 sm:text-base">
              Browse all <strong className="text-midnight-900">{BOOKS.length} illustrated products</strong> on our interactive 3D library shelves or as individual product cards.
            </p>
          </div>
        </div>

        {/* Category Filter Pills, Search & View Toggle */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition sm:px-4 sm:py-2 sm:text-[11px] ${
                    active
                      ? 'border-midnight-900 bg-midnight-900 text-paper-50 shadow-[3px_3px_0_#FF6B2C]'
                      : 'border-midnight-900/15 bg-paper-50 text-midnight-900 hover:border-bt-orange'
                  }`}
                >
                  {f.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                      active ? 'bg-bt-orange text-midnight-950' : 'bg-midnight-900/10 text-midnight-900/70'
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex w-fit rounded-full border-2 border-midnight-900/15 bg-paper-50 p-1">
              <button
                type="button"
                onClick={() => setViewMode('library')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                  viewMode === 'library'
                    ? 'bg-midnight-900 text-paper-50'
                    : 'text-midnight-900/70 hover:text-midnight-900'
                }`}
              >
                <Library className="h-3.5 w-3.5" />
                3D Library
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                  viewMode === 'cards'
                    ? 'bg-midnight-900 text-paper-50'
                    : 'text-midnight-900/70 hover:text-midnight-900'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Product Cards
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-midnight-900/45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full rounded-full border-2 border-midnight-900/15 bg-paper-50 py-2 pl-10 pr-4 text-sm text-midnight-900 placeholder:text-midnight-900/45 focus:border-bt-orange focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* === SHARP ARCHITECTURAL WOODEN LIBRARY BOOKCASE === */}
        {viewMode === 'library' && (
          <div className="library-cabinet mt-9 overflow-hidden rounded-[4px] border-[8px] border-[#442817]">
            {/* Inner mitered cabinet trim */}
            <div className="border border-[#7e4f31]/40">
              {shelves.length > 0 ? (
                shelves.map((row, sIdx) => (
                  <div key={`shelf-${sIdx}`} className="relative">
                    {/* Recessed alcove depth & warm top gallery lighting */}
                    <div className="relative px-4 pt-6 sm:px-8 sm:pt-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-28"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(255,198,130,0.09) 28%, rgba(20,13,9,0) 100%)',
                        }}
                      />

                      <div className="perspective-stage relative grid grid-cols-2 items-end gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-5 md:grid-cols-5 lg:grid-cols-7 lg:gap-x-6">
                        {row.map((book) => (
                          <button
                            key={book.id}
                            type="button"
                            onClick={() => openBookPreview(book)}
                            aria-label={`Open book ${book.id}: ${book.title}`}
                            className="group relative flex cursor-pointer flex-col items-stretch text-left focus:outline-none"
                          >
                            {/* Sharp Hardcover Book resting flush on the wooden shelf */}
                            <div className="library-book-3d relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-white/20 bg-midnight-900 shadow-[4px_2px_10px_rgba(0,0,0,0.75)] group-hover:border-bt-orange group-hover:shadow-[8px_16px_26px_rgba(0,0,0,0.85)]">
                              <img
                                src={book.cover}
                                alt={`${book.title} cover`}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              />

                              {/* Sharp left spine binding crease & accent strip */}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-0 w-[6px]"
                                style={{
                                  background: `linear-gradient(90deg, ${book.accent} 0%, rgba(0,0,0,0.72) 45%, rgba(255,255,255,0.18) 75%, transparent 100%)`,
                                }}
                              />

                              {/* Flush layered paper page block on right edge */}
                              <div
                                aria-hidden="true"
                                className="book-pages-edge pointer-events-none absolute inset-y-[2px] right-0 w-[5px] border-l border-black/40"
                              />

                              {/* Clean small edition bookmark tag */}
                              <span
                                className="absolute left-2 top-0 rounded-b-[2px] px-1.5 py-1 font-mono text-[9px] font-bold leading-none text-midnight-950 shadow"
                                style={{ backgroundColor: book.accent }}
                              >
                                #{book.id}
                              </span>
                            </div>

                            {/* Sharp shelf contact shadow line right under book base */}
                            <div
                              aria-hidden="true"
                              className="h-[3px] w-full bg-black/90"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Sharp Beveled Wooden Shelf Plank */}
                    <div className="shelf-plank relative z-10 h-[18px] w-full" />
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-paper-200/80">
                  <p className="font-display text-lg font-bold text-paper-50">
                    No products matched “{query}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setFilter('all');
                    }}
                    className="mt-4 cursor-pointer rounded-full bg-bt-orange px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-midnight-950"
                  >
                    Show all {BOOKS.length} products
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === INDIVIDUAL PRODUCT CARDS GRID (only shown in Product Cards mode) === */}
        {viewMode === 'cards' && (
          <div className="mt-10">
            {filteredBooks.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBooks.map((book) => (
                  <article
                    key={`card-${book.id}`}
                    className="flex flex-col overflow-hidden rounded-3xl border-2 border-midnight-900 bg-paper-50 shadow-[6px_6px_0_#0B1020] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#FF6B2C]"
                  >
                    <div className="grid grid-cols-12 gap-4 p-5">
                      <button
                        type="button"
                        onClick={() => openBookPreview(book)}
                        className="group relative col-span-5 aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border-2 border-midnight-900 bg-midnight-900"
                        aria-label={`Open ${book.title} preview`}
                      >
                        <img
                          src={book.cover}
                          alt={book.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                        />
                        <span
                          className="absolute left-2 top-2 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-midnight-950 shadow"
                          style={{ backgroundColor: book.accent }}
                        >
                          #{book.id}
                        </span>
                      </button>

                      <div className="col-span-7 flex flex-col justify-between">
                        <div>
                          <div className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-bt-orange">
                            {book.category}
                          </div>
                          <h4 className="mt-1 font-display text-lg font-extrabold leading-snug text-midnight-900">
                            {book.title}
                          </h4>
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-bt-ink/78">
                            {book.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center gap-2 font-mono text-[10px] font-bold text-midnight-900/65">
                          <span>{book.pageCount} Pages</span>
                          <span>·</span>
                          <span>Illustrated Edition</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center gap-2.5 border-t-2 border-midnight-900/10 bg-paper-100/70 px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => openBookPreview(book)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-midnight-900 bg-paper-50 px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-midnight-900 transition hover:bg-midnight-900 hover:text-paper-50"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Preview Book
                      </button>
                      <a
                        href={getProductBuyUrl(book.title, book.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-bt-orange bg-bt-orange px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-midnight-950 transition hover:bg-bt-amber"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Buy Now →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-midnight-900/20 p-10 text-center text-midnight-900/70">
                No products matched “{query}”.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive Flipbook Modal (StPageFlip physics — no description, no buttons) */}
      <FlipBookModal book={popupBook} onClose={() => setPopupBook(null)} />
    </section>
  );
}
