import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  meta?: string;
  type?: 'image' | 'video';
  poster?: string | null;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
  badge?: string;
}

export function LightboxModal({
  slides,
  index,
  onClose,
  onChangeIndex,
  badge,
}: LightboxModalProps) {
  const isOpen = index !== null && slides.length > 0;
  const active = isOpen ? slides[index] : null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (slides.length > 1) {
        if (e.key === 'ArrowRight') onChangeIndex((index! + 1) % slides.length);
        if (e.key === 'ArrowLeft') onChangeIndex((index! - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, index, slides.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && active && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={active.title || active.alt || 'Media viewer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-[100] flex flex-col bg-midnight-950/95 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between border-b border-white/10 px-4 py-3 md:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              {badge && (
                <span className="mb-0.5 inline-block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                  {badge}
                </span>
              )}
              <div className="truncate font-display text-sm font-bold text-paper-50 md:text-base">
                {active.title || active.alt}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {slides.length > 1 && (
                <span className="font-mono text-xs text-paper-200/70">
                  {String(index! + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Media stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden p-4 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {slides.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((index! - 1 + slides.length) % slides.length)}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-900/80 text-paper-50 backdrop-blur transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 md:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={active.src + index}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full max-w-6xl flex-col items-center justify-center"
              >
                {active.type === 'video' ? (
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-10 -z-10 rounded-[2.5rem]"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(255,107,44,0.16) 45%, transparent 72%)',
                      }}
                    />
                    <video
                      key={active.src}
                      src={active.src}
                      poster={active.poster || undefined}
                      controls
                      autoPlay
                      playsInline
                      className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-white/20 bg-black shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
                    />
                  </div>
                ) : (
                  <img
                    src={active.src}
                    alt={active.alt}
                    className="max-h-[74vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-panel"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((index! + 1) % slides.length)}
                aria-label="Next item"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-900/80 text-paper-50 backdrop-blur transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 md:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Caption bar */}
          {(active.meta || active.caption) && (
            <div
              className="border-t border-white/10 px-4 py-3 text-center md:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              {active.meta && (
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-bt-blue">
                  {active.meta}
                </div>
              )}
              {active.caption && (
                <p className="mx-auto mt-1 max-w-3xl text-sm text-paper-200/85">
                  {active.caption}
                </p>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
