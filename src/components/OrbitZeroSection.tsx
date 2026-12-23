import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Radio, Orbit, Compass, Cpu, Maximize2, ShieldCheck, Telescope, HelpCircle } from 'lucide-react';
import { ORBIT_ZERO_ASSETS } from '../data/portfolioData';
import { AnimatedAnimeCharacter } from './AnimatedAnimeCharacter';
import type { LightboxSlide } from './LightboxModal';

interface OrbitZeroSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

const DOSSIER_TABS = [
  { id: 'episodes', label: '3 Episodes' },
  { id: 'loop', label: 'Gameplay Loop' },
  { id: 'science', label: 'Scientific Design' },
  { id: 'endings', label: '3 Endings' },
  { id: 'vision', label: 'Scope & Vision' },
] as const;

const GAMEPLAY_STEPS = [
  { n: '01', label: 'Observe', text: 'Examine signals, maps, measurements, and mission information.' },
  { n: '02', label: 'Understand', text: 'Identify meaningful patterns and interpret scientific evidence.' },
  { n: '03', label: 'Investigate', text: 'Explore information and develop a testable hypothesis.' },
  { n: '04', label: 'Apply', text: 'Use acquired understanding during mission decisions and actions.' },
  { n: '05', label: 'Experience Consequences', text: 'See how decisions shape mission conditions and subsequent events.' },
  { n: '06', label: 'Reinterpret', text: 'Reconsider earlier evidence as the story deepens.' },
  { n: '07', label: 'Choose an Outcome', text: 'Make the final decision and discover the resulting ending.' },
];

export function OrbitZeroSection({ onOpenLightbox }: OrbitZeroSectionProps) {
  const [activeTab, setActiveTab] = useState<(typeof DOSSIER_TABS)[number]['id']>('episodes');
  const sectionRef = useRef<HTMLElement>(null);
  const envRef = useRef<HTMLDivElement>(null);

  // Lightweight rAF translate3d parallax (only when section intersects viewport!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth < 1024) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const sec = sectionRef.current;
      const env = envRef.current;
      if (!sec || !env) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < 0 || rect.top > vh) return;
      const p = (vh - rect.top) / (vh + rect.height);
      const ty = (p - 0.5) * 70;
      env.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="orbit-zero"
      ref={sectionRef}
      className="relative overflow-hidden bg-midnight-950 text-paper-50"
    >
      {/* Top manga diagonal edge from paper archive */}
      <div className="pointer-events-none relative z-20 bg-paper-100">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="block h-10 w-full md:h-14">
          <path d="M0 0L1440 52V60H0V0Z" fill="#070B16" />
          <path d="M0 0L1440 52" stroke="#38BDF8" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Scenic Orbit Zero Environment Hero Band */}
      <div className="relative min-h-[720px] overflow-hidden border-b border-white/10">
        <div ref={envRef} className="gpu-layer absolute -inset-y-12 inset-x-0 z-0 will-change-transform">
          <img
            src={ORBIT_ZERO_ASSETS.environment}
            alt="Alien moon canyon beneath a massive ringed gas giant with a planetary relay dish"
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-950/94 via-midnight-950/68 to-midnight-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-midnight-950/65" />
        </div>

        {/* Concentric Signal Pulse anchored around relay dish area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[28%] top-[28%] z-[3] hidden h-56 w-56 lg:block"
        >
          <span className="anim-signal-wave absolute inset-0 rounded-full border border-bt-blue/50" />
          <span
            className="anim-signal-wave absolute inset-0 rounded-full border border-bt-orange/40"
            style={{ animationDelay: '1.15s' }}
          />
          <span
            className="anim-signal-wave absolute inset-0 rounded-full border border-bt-blue/35"
            style={{ animationDelay: '2.3s' }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-end gap-10 px-5 pb-0 pt-20 md:px-8 lg:grid-cols-12 lg:pt-28">
          {/* Left Copy */}
          <div className="pb-14 lg:col-span-7 lg:pb-20">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-bt-blue/40 bg-midnight-950/90 px-4 py-1.5">
              <Radio className="h-3.5 w-3.5 text-bt-blue" />
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-bt-blue">
                BrainToon Original Product · Interactive Visual Novel
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-paper-50">
              ORBIT ZERO:
              <span className="mt-1 block text-bt-orange">THE LAST SIGNAL</span>
            </h2>

            <p className="mt-3 font-serif text-2xl italic text-bt-blue/95 md:text-3xl">
              A BrainToon Cinematic Educational Adventure.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-paper-100/85 md:text-lg">
              An original interactive science-fiction experience where knowledge becomes part of the action. Take the role of a Mission Science Navigator investigating an unexplained planetary signal.
            </p>

            {/* Key pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['Space Science', 'Planetary Science', 'Interactive Storytelling', "Ren'Py", '3-Episode Prototype', '~10–15 min Runtime'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/15 bg-midnight-950/90 px-3 py-1.5 font-mono text-[11px] font-medium text-paper-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {ORBIT_ZERO_ASSETS.cover && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          src: ORBIT_ZERO_ASSETS.cover!,
                          alt: 'ORBIT ZERO: THE LAST SIGNAL official cover artwork',
                          title: 'ORBIT ZERO: THE LAST SIGNAL — Official Cover Artwork',
                          caption: 'Original BrainToon interactive science-fiction educational visual novel prototype.',
                        },
                      ],
                      0,
                      'Original Product Artwork'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-white/25 bg-midnight-950/88 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-paper-50 transition-colors hover:border-bt-orange hover:text-bt-orange"
                >
                  <Maximize2 className="h-4 w-4" />
                  View Original Key Art
                </button>
              )}
            </div>
          </div>

          {/* Right Astronaut / Mission Navigator Cutout */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="anim-breathe relative max-w-[380px] lg:max-w-[440px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-8 top-8 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0.05) 48%, transparent 74%)',
                }}
              />
              <div className="relative z-10 aspect-[755/1059] w-[min(82vw,330px)] sm:w-[370px] lg:w-[420px] will-change-transform">
                <AnimatedAnimeCharacter
                  imageSrc={ORBIT_ZERO_ASSETS.navigator}
                  maskSrc={ORBIT_ZERO_ASSETS.navigatorWindMask}
                  hairStrength={0.0095}
                  scarfStrength={0}
                  speed={0.85}
                  alt="Original anime Mission Science Navigator character from Orbit Zero with gentle breeze-moving hair"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Mission Dossier + Real Gameplay Recording */}
      <div className="ink-grid relative mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-24">
        {/* Tabs */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 pb-4">
          {DOSSIER_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition ${
                  active ? 'text-midnight-950' : 'text-paper-200/75 hover:bg-white/5 hover:text-paper-50'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="oz-tab-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-bt-orange"
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-10 min-h-[260px]">
          <AnimatePresence mode="wait">
            {activeTab === 'episodes' && (
              <motion.div
                key="episodes"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="grid gap-6 md:grid-cols-3"
              >
                {[
                  {
                    ep: 'EPISODE 01',
                    title: 'The Signal',
                    color: '#38BDF8',
                    icon: Radio,
                    body: 'The investigation begins. Encounter the unexplained signal, inspect available evidence, identify patterns, and develop an initial scientific hypothesis.',
                  },
                  {
                    ep: 'EPISODE 02',
                    title: 'The Decision',
                    color: '#FF6B2C',
                    icon: Compass,
                    body: 'Scientific understanding becomes operational. Apply insights to trajectory stabilisation, route selection, hazard avoidance, power preservation, and communication.',
                  },
                  {
                    ep: 'EPISODE 03',
                    title: 'Revelation',
                    color: '#FACC15',
                    icon: Orbit,
                    body: 'Earlier evidence and decisions converge on the final interpretation. Revisit the mystery and make the concluding choice leading to one of three endings.',
                  },
                ].map((e) => (
                  <div key={e.ep} className="rounded-2xl border border-white/12 bg-midnight-900/80 p-7">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold tracking-[0.16em]" style={{ color: e.color }}>
                        {e.ep}
                      </span>
                      <e.icon className="h-5 w-5" style={{ color: e.color }} />
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-paper-50">{e.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-paper-200/82">{e.body}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'loop' && (
              <motion.div
                key="loop"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {GAMEPLAY_STEPS.map((st) => (
                  <div
                    key={st.n}
                    className="rounded-2xl border border-white/10 bg-midnight-900/75 p-5 transition hover:border-bt-orange/60"
                  >
                    <div className="font-mono text-xs font-bold text-bt-orange">{st.n}</div>
                    <h3 className="mt-2 font-display text-lg font-bold text-paper-50">{st.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper-200/78">{st.text}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'science' && (
              <motion.div
                key="science"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="rounded-2xl border border-white/12 bg-midnight-900/80 p-7 md:p-9"
              >
                <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-yellow">
                  Scientific Investigation &amp; Educational Design
                </div>
                <h3 className="font-display text-2xl font-bold text-paper-50 md:text-3xl">
                  Scientific concepts with a reason to matter.
                </h3>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[
                    'Recognising repetition and structure in signal patterns.',
                    'Understanding orbital movement and changing spatial relationships.',
                    'Reading surface maps and planetary terrain variation.',
                    'Considering environmental conditions when interpreting measurements.',
                    'Comparing temperature and atmospheric data across zones.',
                    'Investigating correlations without assuming causation automatically.',
                    'Developing hypotheses that remain open to challenge by new evidence.',
                    'Connecting immediate, delayed, and cumulative consequences.',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 text-sm text-paper-100/85">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-bt-blue" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'endings' && (
              <motion.div
                key="endings"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="grid gap-6 md:grid-cols-3"
              >
                {[
                  {
                    n: 'ENDING 01',
                    title: 'Safe Return',
                    icon: ShieldCheck,
                    color: '#34D399',
                    text: 'A resolution centred on prioritising survival and bringing the mission crew home safely.',
                  },
                  {
                    n: 'ENDING 02',
                    title: 'Discovery',
                    icon: Telescope,
                    color: '#38BDF8',
                    text: 'A resolution shaped by what disciplined evidence analysis and scientific investigation reveal.',
                  },
                  {
                    n: 'ENDING 03',
                    title: 'Unresolved Signal',
                    icon: HelpCircle,
                    color: '#FACC15',
                    text: 'A resolution that leaves the mystery open—reflecting honest limits of the available evidence.',
                  },
                ].map((end) => (
                  <div key={end.n} className="rounded-2xl border border-white/12 bg-midnight-900/80 p-7">
                    <end.icon className="mb-4 h-7 w-7" style={{ color: end.color }} />
                    <div className="font-mono text-[10px] font-bold tracking-[0.16em]" style={{ color: end.color }}>
                      {end.n}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-paper-50">{end.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-paper-200/80">{end.text}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'vision' && (
              <motion.div
                key="vision"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="grid gap-8 lg:grid-cols-2"
              >
                <div className="rounded-2xl border border-white/12 bg-midnight-900/80 p-7">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                    <Cpu className="h-3.5 w-3.5" />
                    The BrainToon Vision
                  </div>
                  <h3 className="font-display text-2xl font-bold text-paper-50">
                    Knowledge into interactive storytelling.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper-200/85">
                    ORBIT ZERO represents an early proof of concept for a reusable storytelling architecture capable of supporting different academic subjects, original narratives, and branching interactive experiences built in Ren&apos;Py.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-midnight-900/80 p-7">
                  <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-blue">
                    Built to Invite Collaboration
                  </div>
                  <ul className="space-y-2.5 text-sm text-paper-200/85">
                    <li>• Educational institutions &amp; educators exploring interactive science learning.</li>
                    <li>• EdTech companies investigating narrative-led experiences.</li>
                    <li>• Game studios, publishers &amp; IP partners.</li>
                    <li>• Investors &amp; strategic partners evaluating BrainToon&apos;s product direction.</li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
