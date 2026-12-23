import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, FlaskConical, FileText, BookMarked, AlertCircle, Maximize2 } from 'lucide-react';
import { TECH_DEMOS } from '../data/portfolioData';
import { InteractiveVideoCard } from './InteractiveVideoCard';
import type { LightboxSlide } from './LightboxModal';

interface TechSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function TechSection({ onOpenLightbox }: TechSectionProps) {
  const [selectedApp, setSelectedApp] = useState<'papetoy' | 'storyverse'>('papetoy');

  const slides: LightboxSlide[] = TECH_DEMOS.map((d) => ({
    src: d.video || d.poster || '',
    alt: d.title,
    title: d.title,
    poster: d.poster,
    type: d.video ? 'video' : 'image',
    meta: `${d.kicker} · Early-Stage Internal Prototype`,
    caption: d.video
      ? d.caption
      : `${d.caption} (Preview frame shown in this lightweight web edition.)`,
  }));

  return (
    <section
      id="technology"
      className="relative overflow-x-clip border-t border-white/10 bg-charcoal-950 py-20 text-paper-50 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="grid gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bt-violet sm:text-[11px]">
              <Code2 className="h-3.5 w-3.5" />
              Technology &amp; Digital Product Development
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-paper-50">
              From imagination to <span className="text-bt-violet">working</span> prototypes.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-paper-200/80 md:text-base">
              BrainToon also builds internal working software prototypes—exploring how paper-based creativity, narrative workflows, and digital storytelling environments can evolve interactively.
            </p>
          </div>
        </div>

        {/* Prototype Status Notice Banner */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-bt-yellow/35 bg-bt-yellow/[0.08] p-4 sm:p-5">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-bt-yellow" />
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-bt-yellow sm:text-[11px]">
              Early-Stage Working Prototypes — Not Commercial Releases
            </span>
            <p className="mt-1 text-xs leading-relaxed text-paper-100/85 sm:text-sm">
              Both apps below are internal working demos built through practical experimentation—not polished commercial products or publicly released applications.
            </p>
          </div>
        </div>

        {/* Interactive App Concept Switcher */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {[
              {
                id: 'papetoy' as const,
                tag: 'APP 01 · Prototype',
                name: 'PAPETOY',
                color: '#FF6B2C',
                icon: FileText,
                desc: 'An internal BrainToon prototype exploring our idea of turning paper-based creativity and storytelling into an interactive digital experience.',
              },
              {
                id: 'storyverse' as const,
                tag: 'APP 02 · Prototype',
                name: 'STORYVERSE',
                color: '#38BDF8',
                icon: BookMarked,
                desc: 'An internal BrainToon prototype exploring a digital storytelling environment for developing, organizing, and working with stories and creative content.',
              },
            ].map((app) => {
              const active = selectedApp === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedApp(app.id)}
                  className={`rounded-2xl border-2 p-5 text-left transition-all duration-300 ${
                    active
                      ? 'border-white/40 bg-charcoal-900 shadow-panel'
                      : 'border-white/10 bg-charcoal-900/50 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-midnight-950"
                      style={{ backgroundColor: app.color }}
                    >
                      <app.icon className="h-3 w-3" />
                      {app.tag}
                    </span>
                    <FlaskConical className="h-4 w-4 text-paper-200/50" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-paper-50">
                    {app.name}
                  </h3>
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 overflow-hidden text-sm leading-relaxed text-paper-200/82"
                      >
                        {app.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Interactive Prototype Preview Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {TECH_DEMOS.map((demo, idx) => (
              <div key={demo.id} className="flex flex-col gap-3">
                {demo.video ? (
                  <InteractiveVideoCard
                    src={demo.video}
                    poster={demo.poster}
                    title={demo.title}
                    kicker={demo.kicker}
                    badge="Internal Demo"
                    spotColor={idx === 0 ? 'rgba(255, 107, 44, 0.30)' : 'rgba(139, 92, 246, 0.30)'}
                    aspectClass="aspect-video"
                    onExpand={() => onOpenLightbox(slides, idx, 'Internal Working Prototype Demo')}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(slides, idx, 'Internal Prototype Preview')}
                    className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-midnight-900 text-left shadow-panel transition hover:border-bt-violet"
                  >
                    {demo.poster && (
                      <img
                        src={demo.poster}
                        alt={demo.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/15 to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-md border border-bt-violet/45 bg-midnight-950/85 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-violet">
                      Prototype Frame
                    </span>
                    <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                          {demo.kicker}
                        </div>
                        <div className="truncate font-display text-sm font-extrabold text-paper-50 sm:text-base">
                          {demo.title}
                        </div>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-midnight-950/80 text-paper-50 group-hover:border-bt-violet group-hover:bg-bt-violet group-hover:text-midnight-950">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                )}
                <div className="flex items-center justify-between gap-2 px-1">
                  <p className="text-xs text-paper-200/72">{demo.caption}</p>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(slides, idx, 'Internal Prototype Preview')}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-bt-violet transition hover:text-bt-orange"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-paper-200/50">
          Built to learn through experimentation — ready to expand with future engineering &amp; strategic partnerships.
        </p>
      </div>
    </section>
  );
}
