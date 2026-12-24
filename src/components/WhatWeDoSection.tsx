import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { WHAT_WE_DO_ITEMS } from '../data/portfolioData';

export function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      className="cv-auto relative flex min-h-[calc(100svh-64px)] items-center border-t border-white/10 bg-midnight-950 py-14 text-paper-50 md:py-16"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8">
        {/* Compact Header */}
        <div className="grid gap-4 border-b border-white/10 pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(1.9rem,3.8vw,3.2rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-paper-50">
              Three core <span className="text-bt-orange">creative</span> pillars.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs leading-relaxed text-paper-200/80 md:text-sm">
              Turning complex ideas into clear, memorable visual stories across educational comics, illustrations, and learning products.
            </p>
          </div>
        </div>

        {/* 3 Core Cards: Educational Comics, Illustrations, Learning Products */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {WHAT_WE_DO_ITEMS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-midnight-900/90 transition hover:border-bt-orange/60"
            >
              <div className="relative h-40 w-full overflow-hidden bg-midnight-950 sm:h-44">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-900 via-midnight-900/20 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: item.accent }}
                  >
                    {item.subtitle}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-extrabold text-paper-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-paper-200/80 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-paper-100/85"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#products"
                    className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-bt-orange transition hover:text-bt-yellow"
                  >
                    View in Our Products
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
