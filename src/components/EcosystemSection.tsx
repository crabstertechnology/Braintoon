import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Network } from 'lucide-react';
import { BRAND_LOGO, ECOSYSTEM_NODES } from '../data/portfolioData';

export function EcosystemSection() {
  const [activeId, setActiveId] = useState(ECOSYSTEM_NODES[0].id);
  const activeNode = ECOSYSTEM_NODES.find((n) => n.id === activeId) || ECOSYSTEM_NODES[0];

  const cx = 260;
  const cy = 260;
  const radius = 178;

  const coords = ECOSYSTEM_NODES.map((n) => {
    const rad = (n.angle * Math.PI) / 180;
    return {
      ...n,
      x: cx + Math.cos(rad) * radius,
      y: cy + Math.sin(rad) * radius,
    };
  });

  return (
    <section
      id="ecosystem"
      className="relative border-t border-white/10 bg-charcoal-950 py-24 text-paper-50 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Interactive Orbital Studio Diagram */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <svg viewBox="0 0 520 520" className="h-full w-full" aria-label="Interactive BrainToon creative ecosystem diagram">
                {/* Outer orbit guide rings */}
                <circle cx={cx} cy={cy} r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="6 8" />
                <circle cx={cx} cy={cy} r={112} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                {/* Connection arcs between neighboring nodes */}
                {coords.map((a, i) => {
                  const b = coords[(i + 1) % coords.length];
                  const isRel = a.id === activeId || b.id === activeId;
                  return (
                    <line
                      key={`${a.id}-${b.id}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isRel ? activeNode.color : 'rgba(255,255,255,0.08)'}
                      strokeOpacity={isRel ? 0.55 : 1}
                      strokeWidth={isRel ? 2 : 1}
                    />
                  );
                })}

                {/* Spokes from center hub to each node */}
                {coords.map((n) => {
                  const active = n.id === activeId;
                  return (
                    <line
                      key={`spoke-${n.id}`}
                      x1={cx}
                      y1={cy}
                      x2={n.x}
                      y2={n.y}
                      stroke={active ? n.color : 'rgba(255,255,255,0.14)'}
                      strokeWidth={active ? 3.5 : 1.5}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Center BrainToon Hub */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-bt-orange bg-midnight-950 p-3 text-center shadow-[0_0_50px_rgba(255,107,44,0.28)] sm:h-32 sm:w-32">
                <img src={BRAND_LOGO} alt="BrainToon core" className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
                <span className="mt-1 font-display text-[10px] font-extrabold tracking-[0.14em] text-paper-50 sm:text-xs">
                  BRAINTOON
                </span>
              </div>

              {/* Interactive Outer Nodes */}
              {coords.map((n) => {
                const active = n.id === activeId;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveId(n.id)}
                    onMouseEnter={() => setActiveId(n.id)}
                    style={{
                      left: `${(n.x / 520) * 100}%`,
                      top: `${(n.y / 520) * 100}%`,
                      borderColor: active ? n.color : 'rgba(255,255,255,0.2)',
                      boxShadow: active ? `0 0 28px ${n.color}55` : undefined,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 px-3 py-2 text-center backdrop-blur-md transition-all duration-300 sm:px-4 sm:py-2.5 ${
                      active
                        ? 'z-20 scale-110 bg-midnight-900 text-paper-50'
                        : 'z-10 bg-midnight-950/90 text-paper-200/80 hover:scale-105'
                    }`}
                  >
                    <span
                      className="mx-auto mb-1 block h-2 w-2 rounded-full"
                      style={{ backgroundColor: n.color }}
                    />
                    <span className="block max-w-[100px] font-display text-[10px] font-bold leading-tight sm:max-w-[125px] sm:text-xs">
                      {n.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Inspector Panel */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-bt-blue">
              <Network className="h-3.5 w-3.5" />
              Ecosystem · One Company. Five Connected Directions.
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-paper-50">
              An interconnected <span className="text-bt-blue">creative</span> universe.
            </h2>
            <p className="mt-4 text-base text-paper-200/78">
              Select or hover any node in the diagram to explore how BrainToon&apos;s five directions reinforce one another.
            </p>

            {/* Quick mobile/accessible tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {ECOSYSTEM_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveId(n.id)}
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                    n.id === activeId
                      ? 'border-transparent text-midnight-950'
                      : 'border-white/15 bg-white/[0.03] text-paper-200/75 hover:border-white/40'
                  }`}
                  style={{ backgroundColor: n.id === activeId ? n.color : undefined }}
                >
                  {n.title.split(' / ')[0]}
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[210px] rounded-3xl border border-white/15 bg-midnight-900/85 p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: activeNode.color }}
                  >
                    {activeNode.short}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold text-paper-50 md:text-3xl">
                    {activeNode.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper-200/85 md:text-base">
                    {activeNode.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeNode.outputs.map((o) => (
                      <span
                        key={o}
                        className="rounded-lg border px-3 py-1 font-mono text-[11px] font-medium text-paper-50"
                        style={{
                          borderColor: `${activeNode.color}55`,
                          backgroundColor: `${activeNode.color}1A`,
                        }}
                      >
                        {o}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
