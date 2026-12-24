import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Grid,
} from 'lucide-react';
import { BRAND_LOGO, type BookProject } from '../data/portfolioData';

interface BookReaderProps {
  book: BookProject | null;
  onClose: () => void;
}

export function BookReader({ book, onClose }: BookReaderProps) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbs, setShowThumbs] = useState(true);
  const [jumpValue, setJumpValue] = useState('1');
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (book) {
      setPage(0);
      setDirection('next');
      setZoom(1);
      setJumpValue('1');
    }
  }, [book]);

  useEffect(() => {
    setJumpValue(String(page + 1));
    activeThumbRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [page]);

  // Preload adjacent pages
  useEffect(() => {
    if (!book) return;
    [page - 1, page + 1].forEach((idx) => {
      if (idx >= 0 && idx < book.pages.length) {
        const img = new Image();
        img.src = book.pages[idx];
      }
    });
  }, [book, page]);

  // Lock body scroll
  useEffect(() => {
    if (!book) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [book]);

  // Track fullscreen changes
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const go = useCallback(
    (target: number, dir?: 'next' | 'prev') => {
      if (!book) return;
      const clamped = Math.max(0, Math.min(book.pages.length - 1, target));
      if (clamped === page) return;
      setDirection(dir ?? (clamped > page ? 'next' : 'prev'));
      setPage(clamped);
    },
    [book, page]
  );

  const next = useCallback(() => go(page + 1, 'next'), [go, page]);
  const prev = useCallback(() => go(page - 1, 'prev'), [go, page]);

  // Keyboard navigation
  useEffect(() => {
    if (!book) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        go(0, 'prev');
      } else if (e.key === 'End') {
        e.preventDefault();
        go(book.pages.length - 1, 'next');
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [book, next, prev, go, onClose]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on restricted browsers
    }
  };

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Digital book reader: ${book.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[90] flex flex-col bg-midnight-950 text-paper-50"
        >
          {/* Reader Header */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-midnight-900/95 px-3 py-2.5 backdrop-blur-xl md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Products</span>
              </button>
              <img
                src={BRAND_LOGO}
                alt="BrainToon"
                className="hidden h-7 w-7 rounded-md object-contain sm:block"
              />
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-bold text-paper-50 md:text-base">
                  <span className="mr-2 font-mono text-xs text-bt-orange">#{book.id}</span>
                  {book.title}
                </div>
                <div className="hidden truncate font-mono text-[10px] uppercase tracking-[0.12em] text-paper-200/60 sm:block">
                  {book.category}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-2">
              <span className="rounded-lg bg-white/5 px-2.5 py-1.5 font-mono text-xs font-bold text-paper-100">
                {page + 1} / {book.pages.length}
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.2).toFixed(2))))}
                aria-label="Zoom out"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange sm:flex"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="hidden h-9 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 font-mono text-[11px] text-paper-50 transition hover:border-bt-orange sm:flex"
              >
                <RotateCcw className="h-3 w-3" />
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.2).toFixed(2))))}
                aria-label="Zoom in"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange sm:flex"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowThumbs((v) => !v)}
                aria-label="Toggle thumbnails"
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                  showThumbs
                    ? 'border-bt-orange bg-bt-orange/15 text-bt-orange'
                    : 'border-white/15 bg-white/5 text-paper-50 hover:border-bt-orange'
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Reading Stage */}
          <div
            className="relative flex flex-1 touch-pan-y items-center justify-center overflow-auto bg-[#050811] p-3 md:p-6"
            onPointerDown={(e) => {
              pointerStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (pointerStartX.current === null || zoom > 1.05) return;
              const dx = e.clientX - pointerStartX.current;
              pointerStartX.current = null;
              if (Math.abs(dx) > 48) {
                if (dx < 0) next();
                else prev();
              }
            }}
          >
            {/* Side Prev button */}
            <button
              type="button"
              onClick={prev}
              disabled={page === 0}
              aria-label="Previous page"
              className="fixed left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-900/85 text-paper-50 backdrop-blur transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 disabled:cursor-not-allowed disabled:opacity-25 md:left-5 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div
              className="flex items-center justify-center transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
            >
              <div
                key={`${book.id}-${page}`}
                className={`relative overflow-hidden rounded-lg border border-white/10 bg-white shadow-[0_28px_80px_rgba(0,0,0,0.7)] ${
                  direction === 'next' ? 'book-turn-next' : 'book-turn-prev'
                }`}
              >
                <img
                  src={book.pages[page]}
                  alt={`${book.title} — Page ${page + 1}`}
                  className="block max-h-[calc(100vh-230px)] w-auto max-w-[90vw] select-none object-contain md:max-w-[78vw]"
                  draggable={false}
                />
              </div>
            </div>

            {/* Side Next button */}
            <button
              type="button"
              onClick={next}
              disabled={page >= book.pages.length - 1}
              aria-label="Next page"
              className="fixed right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-900/85 text-paper-50 backdrop-blur transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 disabled:cursor-not-allowed disabled:opacity-25 md:right-5 md:h-12 md:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Thumbnail Rail */}
          {showThumbs && (
            <div className="border-t border-white/10 bg-midnight-900/85 px-4 py-2.5">
              <div className="no-scrollbar mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto pb-0.5">
                {book.pages.map((src, idx) => {
                  const active = idx === page;
                  return (
                    <button
                      key={src + idx}
                      ref={active ? activeThumbRef : null}
                      type="button"
                      onClick={() => go(idx)}
                      aria-label={`Go to page ${idx + 1}`}
                      className={`group relative h-16 w-12 shrink-0 overflow-hidden rounded border-2 transition ${
                        active
                          ? 'border-bt-orange ring-2 ring-bt-orange/40'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                      <span
                        className={`absolute bottom-0 right-0 rounded-tl px-1 font-mono text-[9px] font-bold ${
                          active ? 'bg-bt-orange text-midnight-950' : 'bg-midnight-950/85 text-paper-100'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Bottom Controls */}
          <footer className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 bg-midnight-900/95 px-4 py-2.5 md:gap-3">
            <button
              type="button"
              onClick={() => go(0, 'prev')}
              disabled={page === 0}
              aria-label="First page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange disabled:opacity-30"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={prev}
              disabled={page === 0}
              className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] transition hover:border-bt-orange disabled:opacity-30"
            >
              Prev
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const parsed = parseInt(jumpValue, 10);
                if (!Number.isNaN(parsed)) go(parsed - 1);
              }}
              className="flex items-center gap-1.5 font-mono text-xs text-paper-200/80"
            >
              <span>Page</span>
              <input
                type="number"
                min={1}
                max={book.pages.length}
                value={jumpValue}
                onChange={(e) => setJumpValue(e.target.value)}
                onBlur={() => {
                  const parsed = parseInt(jumpValue, 10);
                  if (!Number.isNaN(parsed)) go(parsed - 1);
                  else setJumpValue(String(page + 1));
                }}
                aria-label="Jump to page number"
                className="w-12 rounded-md border border-white/20 bg-midnight-950 px-1.5 py-1 text-center text-paper-50 focus:border-bt-orange focus:outline-none"
              />
              <span>of {book.pages.length}</span>
            </form>

            <button
              type="button"
              onClick={next}
              disabled={page >= book.pages.length - 1}
              className="rounded-lg border border-bt-orange bg-bt-orange px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-midnight-950 transition hover:bg-bt-amber disabled:opacity-30"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => go(book.pages.length - 1, 'next')}
              disabled={page >= book.pages.length - 1}
              aria-label="Last page"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange disabled:opacity-30"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
            <span className="ml-2 hidden font-mono text-[10px] uppercase tracking-[0.12em] text-paper-200/45 lg:inline">
              Keys: ← → · Swipe on mobile · Esc to close
            </span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
