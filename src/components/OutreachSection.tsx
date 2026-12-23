import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, MapPin, Calendar, Maximize2 } from 'lucide-react';
import { OUTREACH_PHOTOS } from '../data/portfolioData';
import type { LightboxSlide } from './LightboxModal';

interface OutreachSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function OutreachSection({ onOpenLightbox }: OutreachSectionProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = OUTREACH_PHOTOS.length;
  const active = OUTREACH_PHOTOS[index];

  const go = useCallback(
    (next: number) => {
      setIndex((next + count) % count);
    },
    [count]
  );

  // Respect prefers-reduced-motion for autoplay
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const lightboxSlides: LightboxSlide[] = OUTREACH_PHOTOS.map((p) => ({
    src: p.src,
    alt: p.alt,
    title: p.title,
    meta: `${p.location} · ${p.date}`,
    caption: p.caption,
  }));

  return (
    <section
      id="outreach"
      className="paper-grain relative bg-paper-100 py-24 text-bt-ink md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        {/* Header */}
        <div className="grid gap-8 border-b-2 border-midnight-900/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-bt-orange">
              School Outreach · Selavadi, Tamil Nadu
            </div>
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-midnight-900">
              Learning <span className="font-serif font-normal italic text-bt-orange">beyond</span> the page.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-bt-ink/80">
              Six original field photographs documenting BrainToon&apos;s educational outreach, interactive presentations, and student engagement sessions on <strong className="text-midnight-900">23 February 2026</strong>.
            </p>
          </div>
        </div>

        {/* Interactive Featured Showcase */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-midnight-900 bg-midnight-900 shadow-[8px_8px_0_#0B1020]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onOpenLightbox(lightboxSlides, index, 'School Outreach · 23 Feb 2026')}
                  className="h-full w-full cursor-zoom-in object-cover"
                />
              </AnimatePresence>

              {/* Expand button */}
              <button
                type="button"
                onClick={() => onOpenLightbox(lightboxSlides, index, 'School Outreach · 23 Feb 2026')}
                aria-label="Open photograph fullscreen"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-midnight-950/75 text-paper-50 backdrop-blur transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              <span className="absolute left-4 top-4 rounded-lg bg-midnight-950/80 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper-50 backdrop-blur">
                Photo {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border-2 border-midnight-900/15 bg-paper-50 p-6 md:p-8 lg:col-span-4">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                Documentation Record
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-midnight-900">
                {active.title}
              </h3>

              <div className="mt-4 space-y-2 border-y border-midnight-900/10 py-4 text-sm text-midnight-900/80">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-bt-orange" />
                  <span>{active.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-bt-orange" />
                  <span>{active.date}</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-bt-ink/80">
                {active.caption}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous outreach photo"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-midnight-900/20 bg-paper-100 text-midnight-900 transition hover:border-midnight-900 hover:bg-bt-orange hover:text-midnight-950"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next outreach photo"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-midnight-900/20 bg-paper-100 text-midnight-900 transition hover:border-midnight-900 hover:bg-bt-orange hover:text-midnight-950"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-midnight-900 bg-midnight-900 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper-50 transition hover:bg-bt-orange hover:text-midnight-950 hover:border-bt-orange"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                {paused ? 'Play' : 'Pause'}
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {OUTREACH_PHOTOS.map((p, i) => {
            const isActive = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View photo ${i + 1}: ${p.title}`}
                className={`group relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition ${
                  isActive
                    ? 'border-bt-orange shadow-[3px_3px_0_#0B1020]'
                    : 'border-midnight-900/15 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span
                  className={`absolute bottom-1.5 right-1.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    isActive ? 'bg-bt-orange text-midnight-950' : 'bg-midnight-950/75 text-paper-50'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
