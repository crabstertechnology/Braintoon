import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative border-t border-white/10 bg-midnight-950 py-24 text-paper-50 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-bt-orange">
              <Palette className="h-3.5 w-3.5" />
              Capabilities · What BrainToon Creates
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-paper-50">
              Six disciplines. One <span className="text-bt-orange">storytelling</span> engine.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-paper-200/80 md:text-base">
              Grounded directly in the work we produce: visual storytelling, learning design, sequential art, illustration, characters, 2D animation, and expandable original intellectual property.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => (
            <motion.article
              key={cap.number}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: Math.min((idx % 3) * 0.08, 0.2) }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-midnight-900/90 transition hover:-translate-y-1.5 hover:border-white/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-midnight-800">
                <img
                  src={cap.image}
                  alt={cap.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-transparent to-midnight-950/25" />
                <span
                  className="absolute left-4 top-4 rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold text-midnight-950"
                  style={{ backgroundColor: cap.accent }}
                >
                  {cap.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-extrabold text-paper-50 md:text-2xl">
                  {cap.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-paper-200/80">
                  {cap.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-paper-100/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
