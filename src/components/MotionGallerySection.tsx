import { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Eye, Play, Sparkles } from 'lucide-react';
import { MOTION_ITEMS } from '../data/portfolioData';
import { InteractiveVideoCard } from './InteractiveVideoCard';
import type { LightboxSlide } from './LightboxModal';

interface MotionGallerySectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function MotionGallerySection({ onOpenLightbox }: MotionGallerySectionProps) {
  const [expandedIdx, setExpandedIdx] = useState<number>(0);

  const slides: LightboxSlide[] = MOTION_ITEMS.map((m) => ({
    src: m.video,
    alt: m.label,
    title: m.label,
    poster: m.poster,
    type: 'video',
    meta: 'Visual / Art Style Reference Only',
    caption: 'Low-MB selected visual / motion style reference — clearly distinguished from original BrainToon published work.',
  }));

  return (
    <section
      id="motion"
      className="relative overflow-x-clip border-t border-white/10 bg-midnight-950 py-20 text-paper-50 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bt-blue sm:text-[11px]">
              <Film className="h-3.5 w-3.5" />
              Motion &amp; Visual Art · Selected Reels
            </div>
            <h2 className="font-display text-[clamp(2.1rem,4.8vw,4.1rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-paper-50">
              Visual / Art Style <span className="font-serif font-normal italic text-bt-blue">Reference Only.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-paper-200/80 md:text-base">
              Three lightweight selected motion references for fast playback across desktop and mobile. Hover any reel to preview live motion or click to open fullscreen cinema mode.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-bt-yellow/35 bg-bt-yellow/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-bt-yellow">
              <Eye className="h-3 w-3" />
              Not Original BrainToon Releases
            </span>
          </div>
        </div>

        {/* Expanding Horizon Accordion Reel (Desktop) */}
        <div className="mt-10 hidden lg:block">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/55">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-bt-orange" />
              Expanding Horizon Reel — Hover to expand &amp; preview live
            </span>
            <span>{MOTION_ITEMS.length} Low-MB Reels · Click to expand fullscreen</span>
          </div>

          <div className="flex h-[380px] gap-4">
            {MOTION_ITEMS.map((item, idx) => {
              const active = idx === expandedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setExpandedIdx(idx)}
                  onFocus={() => setExpandedIdx(idx)}
                  onClick={() => onOpenLightbox(slides, idx, 'Visual / Art Style Reference Only')}
                  style={{ flex: active ? 3.2 : 1 }}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-black text-left transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus:ring-2 focus:ring-bt-blue"
                >
                  {item.poster && (
                    <img
                      src={item.poster}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-500 ${
                        active ? 'scale-105' : 'grayscale opacity-65'
                      }`}
                    />
                  )}
                  {active && (
                    <video
                      src={item.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/92 via-midnight-950/15 to-midnight-950/35" />

                  <span className="absolute left-4 top-4 rounded-md border border-bt-yellow/40 bg-midnight-950/80 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-yellow">
                    {active ? 'Ref Only · Playing' : `0${idx + 1}`}
                  </span>

                  <div
                    className={`absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 transition-all duration-300 ${
                      active ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-bt-blue">
                        Visual / Art Style Reference Only
                      </div>
                      <div className="mt-0.5 font-display text-xl font-extrabold text-paper-50">
                        {item.label}
                      </div>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bt-orange text-midnight-950">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet 3D Tilt Spotlight Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:hidden">
          {MOTION_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <InteractiveVideoCard
                src={item.video}
                poster={item.poster}
                title={item.label}
                kicker="Visual / Art Style Reference Only"
                badge="Reference Only"
                spotColor={idx % 2 === 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(255, 107, 44, 0.25)'}
                onExpand={() => onOpenLightbox(slides, idx, 'Visual / Art Style Reference Only')}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
