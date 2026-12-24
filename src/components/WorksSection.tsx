import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { OUTREACH_PHOTOS, PROOF_DATA } from '../data/portfolioData';
import type { LightboxSlide } from './LightboxModal';

interface WorksSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function WorksSection({ onOpenLightbox }: WorksSectionProps) {
  const [outreachIndex, setOutreachIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = OUTREACH_PHOTOS.length;
  const activePhoto = OUTREACH_PHOTOS[outreachIndex];

  const go = useCallback(
    (next: number) => {
      setOutreachIndex((next + count) % count);
    },
    [count]
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      setOutreachIndex((i) => (i + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const outreachSlides: LightboxSlide[] = OUTREACH_PHOTOS.map((p) => ({
    src: p.src,
    alt: p.alt,
    title: p.title,
    meta: `${p.location} · ${p.date}`,
    caption: p.caption,
  }));

  const salemSlides: LightboxSlide[] = PROOF_DATA.trustSalem.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: `Trust Outreach & Visit — 0${i + 1}`,
    meta: 'Salem, Tamil Nadu · 23 February 2026',
    caption:
      i === 0
        ? 'Group presentation and distribution documentation.'
        : 'Audience-facing engagement and presentation documentation.',
  }));

  const ngoSlides: LightboxSlide[] = PROOF_DATA.ngoKozhikode.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title:
      [
        'NGO Outreach & Visit — GPS Evidence',
        'NGO Visit — Team Documentation',
        'Feedback Evidence',
      ][i] || im.alt,
    meta: 'Hope Child Cancer Care Foundation · Kozhikode, Kerala · 20 February 2026',
  }));

  return (
    <section
      id="work"
      className="cv-auto relative border-t border-white/10 bg-midnight-950 py-24 text-paper-50 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        {/* Top Our Work Header */}
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.3rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper-50">
              Learning <span className="font-serif font-normal italic text-bt-orange">beyond</span> the page.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-paper-200/80 md:text-base">
              School outreach sessions, NGO visits, classroom pilots, and field documentation—presented transparently as verified proof of our work.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="#work-outreach"
                className="rounded-full border border-bt-orange/50 bg-bt-orange/15 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-bt-orange transition hover:bg-bt-orange hover:text-midnight-950"
              >
                School Outreach
              </a>
              <a
                href="#work-proof"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper-100 transition hover:border-bt-blue hover:text-bt-blue"
              >
                Field Visits &amp; Proof
              </a>
            </div>
          </div>
        </div>

        {/* === SUBSECTION 1: SCHOOL OUTREACH === */}
        <div id="work-outreach" className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-paper-50 md:text-3xl">
                Interactive Presentations &amp; Student Sessions
              </h3>
            </div>
            <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-paper-200/80">
              23 February 2026 · 6 Field Photos
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-8">
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-white/15 bg-midnight-900 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() =>
                      onOpenLightbox(outreachSlides, outreachIndex, 'School Outreach · 23 Feb 2026')
                    }
                    className="h-full w-full cursor-zoom-in object-cover"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(outreachSlides, outreachIndex, 'School Outreach · 23 Feb 2026')
                  }
                  aria-label="Open photograph fullscreen"
                  className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-midnight-950/90 text-paper-50 transition-colors hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                <span className="absolute left-4 top-4 rounded-lg bg-midnight-950/90 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper-50">
                  Photo {String(outreachIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-8 lg:col-span-4">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                  Documentation Record
                </div>
                <h4 className="mt-2 font-display text-2xl font-extrabold text-paper-50">
                  {activePhoto.title}
                </h4>

                <div className="mt-4 space-y-2 border-y border-white/10 py-4 text-sm text-paper-200/85">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-bt-orange" />
                    <span>{activePhoto.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-bt-orange" />
                    <span>{activePhoto.date}</span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-paper-200/80">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go(outreachIndex - 1)}
                    aria-label="Previous outreach photo"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(outreachIndex + 1)}
                    aria-label="Next outreach photo"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-bt-orange/60 bg-bt-orange/15 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-bt-orange transition hover:bg-bt-orange hover:text-midnight-950"
                >
                  {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                  {paused ? 'Play' : 'Pause'}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {OUTREACH_PHOTOS.map((p, i) => {
              const isActive = i === outreachIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setOutreachIndex(i)}
                  aria-label={`View photo ${i + 1}: ${p.title}`}
                  className={`group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    isActive
                      ? 'border-bt-orange shadow-[0_0_20px_rgba(255,107,44,0.3)]'
                      : 'border-white/15 opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <span
                    className={`absolute bottom-1.5 right-1.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                      isActive ? 'bg-bt-orange text-midnight-950' : 'bg-midnight-950/85 text-paper-50'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* === SUBSECTION 2: FIELD WORK & PROOF === */}
        <div id="work-proof" className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-paper-50 md:text-4xl">
                Real visits. Real work. <span className="text-bt-orange">Verified proof.</span>
              </h3>
            </div>
            <a
              href="#feedback"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper-100 transition hover:border-bt-orange hover:text-bt-orange"
            >
              View Client Feedback →
            </a>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* Salem */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-orange">
                  <MapPin className="h-3.5 w-3.5" />
                  Salem, Tamil Nadu
                </span>
                <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
                  23 Feb 2026
                </span>
              </div>
              <h4 className="font-display text-2xl font-bold text-paper-50">
                Trust Outreach &amp; Visit
              </h4>
              <p className="mt-1.5 text-sm text-paper-200/75">
                Outreach presentation, distribution, and audience engagement documentation.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {PROOF_DATA.trustSalem.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => onOpenLightbox(salemSlides, i, 'Trust Outreach · Salem')}
                    className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-black"
                  >
                    <img
                      src={im.src}
                      alt={im.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 left-2 rounded bg-midnight-950/80 px-2 py-0.5 font-mono text-[9px] text-paper-100">
                      Visit 0{i + 1}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-paper-200/75">
                <strong className="font-mono text-[10px] uppercase tracking-[0.12em] text-bt-blue">
                  GPS Source Record:
                </strong>{' '}
                23 Feb 2026 · 05:00 PM GMT+05:30 · Lat 11.676392°, Lon 78.142023°.
              </div>
            </motion.div>

            {/* Hope Child Cancer Care Foundation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.08 }}
              className="rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-blue">
                  <HeartHandshake className="h-3.5 w-3.5" />
                  Kozhikode, Kerala
                </span>
                <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
                  20 Feb 2026
                </span>
              </div>
              <h4 className="font-display text-2xl font-bold text-paper-50">
                Hope Child Cancer Care Foundation
              </h4>
              <p className="mt-1.5 text-sm text-paper-200/75">
                NGO outreach, GPS evidence, team visit photograph, and message-based feedback.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {PROOF_DATA.ngoKozhikode.map((im, i) => (
                  <button
                    key={im.src}
                    type="button"
                    onClick={() => onOpenLightbox(ngoSlides, i, 'NGO Outreach · Kozhikode')}
                    className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-black"
                  >
                    <img
                      src={im.src}
                      alt={im.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-1.5 bottom-1.5 truncate rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[9px] text-paper-100">
                      {['GPS Evidence', 'Team Visit', 'Feedback'][i] || `Photo ${i + 1}`}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Educational Pilot Session — Dr. N.G.P. Arts and Science College */}
          {PROOF_DATA.pilotNgp && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="mt-8 grid gap-8 overflow-hidden rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          src: PROOF_DATA.pilotNgp.src,
                          alt: PROOF_DATA.pilotNgp.alt,
                          title: 'Dr. N.G.P. Arts and Science College — Pilot Session',
                          caption: 'Classroom pilot session with students and BrainToon team.',
                        },
                      ],
                      0,
                      'College Pilot Session'
                    )
                  }
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-black"
                >
                  <img
                    src={PROOF_DATA.pilotNgp.src}
                    alt={PROOF_DATA.pilotNgp.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
              </div>
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-blue">
                  <GraduationCap className="h-4 w-4" />
                  Educational Pilot Session
                </span>
                <h4 className="mt-2 font-display text-2xl font-extrabold text-paper-50 md:text-3xl">
                  Dr. N.G.P. Arts and Science College
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-paper-200/82 md:text-base">
                  In-classroom interactive pilot session engaging students directly with BrainToon&apos;s visual storytelling approach, ideas, and prototype learning books.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
