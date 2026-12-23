import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Library, Search } from 'lucide-react';
import { BOOKS, type BookProject } from '../data/portfolioData';

interface ArchiveSectionProps {
  onOpenBook: (book: BookProject) => void;
}

const FILTERS = [
  { id: 'all', label: 'All Books', count: BOOKS.length },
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

export function ArchiveSection({ onOpenBook }: ArchiveSectionProps) {
  const [filter, setFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookProject>(BOOKS[0]);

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

  useEffect(() => {
    if (filteredBooks.length > 0 && !filteredBooks.some((b) => b.id === selectedBook.id)) {
      setSelectedBook(filteredBooks[0]);
    }
  }, [filteredBooks, selectedBook.id]);

  // Arrange illustrated books neatly across walnut wooden library shelves
  const shelves = useMemo(() => {
    const perShelf = 6;
    const rows: BookProject[][] = [];
    for (let i = 0; i < filteredBooks.length; i += perShelf) {
      rows.push(filteredBooks.slice(i, i + perShelf));
    }
    return rows;
  }, [filteredBooks]);

  return (
    <section
      id="work"
      className="paper-grain relative overflow-x-clip bg-paper-100 pb-20 pt-14 text-bt-ink md:pb-28 md:pt-20"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
        {/* Editorial Header */}
        <div className="grid gap-6 border-b-2 border-bt-ink/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bt-orange sm:text-[11px]">
              <Library className="h-3.5 w-3.5" />
              Selected Work · The BrainToon Library Wall
            </div>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.3rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-midnight-900">
              Stories, worlds &amp; <span className="font-serif font-normal italic text-bt-orange">visual</span> books.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-bt-ink/78 sm:text-base">
              Browse all <strong className="text-midnight-900">27 illustrated editions</strong> lined across the BrainToon wooden library wall. Hover or tap any cover to pull it onto the reading stand, then open its full digital book reader.
            </p>
          </div>
        </div>

        {/* Category Filter Pills & Search */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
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

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-midnight-900/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, language, topic..."
              aria-label="Search library books"
              className="w-full rounded-full border-2 border-midnight-900/15 bg-paper-50 py-2.5 pl-10 pr-4 text-sm text-midnight-900 placeholder:text-midnight-900/45 focus:border-bt-orange focus:outline-none"
            />
          </div>
        </div>

        {/* === INTERACTIVE LIBRARY WALL + READING STAND === */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Wooden Library Shelves with Real Illustrated Book Covers */}
          <div className="space-y-8 rounded-3xl border-2 border-midnight-900 bg-[#1a1310] p-4 shadow-[10px_10px_0_#0B1020] sm:space-y-10 sm:p-7 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/75">
              <span>Library Shelves · {filteredBooks.length} Illustrated Volumes</span>
              <span className="text-bt-orange">Tap cover to preview · Tap again to read</span>
            </div>

            {shelves.length > 0 ? (
              shelves.map((row, sIdx) => (
                <div key={`shelf-${sIdx}`} className="relative">
                  {/* Subtle warm recessed alcove light behind each shelf */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-0 h-full rounded-t-xl"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(255,190,120,0.08) 0%, rgba(26,19,16,0) 65%)',
                    }}
                  />

                  <div className="relative grid grid-cols-2 gap-x-3 gap-y-5 px-1 pb-2 pt-4 sm:grid-cols-3 sm:gap-x-4 md:grid-cols-6">
                    {row.map((book) => {
                      const isSelected = selectedBook.id === book.id;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          onMouseEnter={() => setSelectedBook(book)}
                          onFocus={() => setSelectedBook(book)}
                          onClick={() => {
                            if (isSelected) {
                              onOpenBook(book);
                            } else {
                              setSelectedBook(book);
                            }
                          }}
                          aria-label={`${isSelected ? 'Open' : 'Select'} book ${book.id}: ${book.title}`}
                          className={`group relative flex cursor-pointer flex-col items-center text-left transition-transform duration-200 ease-out focus:outline-none ${
                            isSelected ? 'z-20 -translate-y-2.5 scale-[1.04]' : 'hover:-translate-y-1.5'
                          }`}
                        >
                          {/* Illustrated Hardcover Book resting on the wooden shelf */}
                          <div
                            className={`relative aspect-[3/4] w-full overflow-hidden rounded-l-[3px] rounded-r-lg border-2 bg-midnight-900 transition-shadow duration-200 ${
                              isSelected
                                ? 'border-bt-orange shadow-[0_14px_26px_rgba(255,107,44,0.38)]'
                                : 'border-white/20 shadow-[4px_10px_18px_rgba(0,0,0,0.55)] group-hover:border-paper-100/70'
                            }`}
                          >
                            {/* Real Book Cover Artwork */}
                            <img
                              src={book.cover}
                              alt={`${book.title} cover`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                            />

                            {/* Realistic spine crease shadow on left edge */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/65 via-black/20 to-transparent"
                            />

                            {/* Subtle layered paper edge glint on right edge */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-[3px] right-0 w-[3px] bg-paper-100/80"
                            />

                            {/* Bottom gradient for crisp edition number */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                            {/* Edition number badge */}
                            <span
                              className="absolute left-2 top-2 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-midnight-950 shadow"
                              style={{ backgroundColor: book.accent }}
                            >
                              #{book.id}
                            </span>

                            {/* Page count pill */}
                            <span className="absolute right-2 top-2 rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[8px] font-bold leading-none text-paper-50">
                              {book.pageCount}p
                            </span>

                            {/* Title overlay on cover bottom */}
                            <div className="absolute inset-x-2 bottom-1.5 line-clamp-2 font-display text-[10px] font-bold leading-tight text-paper-50 drop-shadow">
                              {book.title}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Wooden Bookshelf Ledge */}
                  <div className="shelf-plank relative z-10 h-4 w-full rounded-sm" />
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-paper-200/80">
                <p className="font-display text-lg font-bold text-paper-50">
                  No books matched “{query}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setFilter('all');
                  }}
                  className="mt-4 rounded-full bg-bt-orange px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] text-midnight-950"
                >
                  Show all 27 books
                </button>
              </div>
            )}
          </div>

          {/* Pulled-Out Featured Book Reading Stand */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBook.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border-2 border-midnight-900 bg-paper-50 p-5 shadow-[8px_8px_0_#FF6B2C]"
              >
                <button
                  type="button"
                  onClick={() => onOpenBook(selectedBook)}
                  className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-l-md rounded-r-2xl border-2 border-midnight-900 bg-midnight-900 shadow-lg"
                >
                  <img
                    src={selectedBook.cover}
                    alt={selectedBook.title}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/55 to-transparent" />
                  <span
                    className="absolute left-3 top-3 rounded px-2.5 py-1 font-mono text-[11px] font-bold text-midnight-950 shadow"
                    style={{ backgroundColor: selectedBook.accent }}
                  >
                    #{selectedBook.id}
                  </span>
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded bg-midnight-950/85 px-2.5 py-1 font-mono text-[10px] font-bold text-paper-50">
                    <BookOpen className="h-3 w-3 text-bt-orange" />
                    {selectedBook.pageCount} Pages
                  </span>
                </button>

                <div className="mt-4">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                    {selectedBook.category}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-extrabold leading-snug text-midnight-900">
                    {selectedBook.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-bt-ink/78">
                    {selectedBook.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBook(selectedBook)}
                    className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-midnight-900 bg-midnight-900 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.12em] text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
                  >
                    <BookOpen className="h-4 w-4" />
                    Open Digital Book →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
