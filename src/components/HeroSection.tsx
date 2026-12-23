import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, BookOpen, Compass } from 'lucide-react';
import { HERO_ART } from '../data/portfolioData';
import { AnimatedAnimeCharacter } from './AnimatedAnimeCharacter';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const charRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);

  // Natural irregular anime eyelid blink (with occasional double-blink)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let alive = true;
    let t1: number | undefined;
    let t2: number | undefined;
    let t3: number | undefined;

    const scheduleBlink = () => {
      const delay = 3600 + Math.random() * 2800;
      t1 = window.setTimeout(() => {
        if (!alive) return;
        setIsBlinking(true);
        t2 = window.setTimeout(() => {
          if (!alive) return;
          setIsBlinking(false);
          if (Math.random() < 0.28) {
            t3 = window.setTimeout(() => {
              if (!alive) return;
              setIsBlinking(true);
              t2 = window.setTimeout(() => {
                if (!alive) return;
                setIsBlinking(false);
                scheduleBlink();
              }, 115);
            }, 130);
          } else {
            scheduleBlink();
          }
        }, 145);
      }, delay);
    };

    t1 = window.setTimeout(() => {
      if (!alive) return;
      setIsBlinking(true);
      t2 = window.setTimeout(() => {
        if (!alive) return;
        setIsBlinking(false);
        scheduleBlink();
      }, 150);
    }, 1800);

    return () => {
      alive = false;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  // GSAP ScrollTrigger cinematic camera parallax (desktop only for clean mobile scrolling)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            yPercent: 18,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }
        if (charRef.current) {
          gsap.to(charRef.current, {
            yPercent: -10,
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
        if (textRef.current) {
          gsap.to(textRef.current, {
            yPercent: -22,
            opacity: 0.15,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '85% top',
              scrub: 0.5,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-x-clip overflow-y-hidden bg-midnight-950"
    >
      {/* Layer 1: Painted Anime World Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 origin-center scale-[1.03] will-change-transform"
      >
        <img
          src={HERO_ART.world}
          alt="BrainToon cliffside drafting observatory at twilight above drifting clouds"
          className="h-full w-full object-cover object-[72%_40%] sm:object-[70%_42%]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/88 via-midnight-950/32 to-midnight-950/92 lg:bg-gradient-to-r lg:from-midnight-950/92 lg:via-midnight-950/58 lg:to-midnight-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-midnight-950/55" />
      </div>

      {/* Layer 2: Soft Hand-Painted Cloud Silhouettes Drifting Slowly */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[8%] z-[2] h-40 overflow-hidden opacity-35 md:h-56">
        <svg
          className="anim-cloud-slow h-full w-[140%]"
          viewBox="0 0 1800 220"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 165C95 140 160 110 260 120C345 128 380 86 490 92C600 98 670 135 765 130C875 124 960 66 1085 78C1210 90 1265 130 1380 118C1495 106 1560 72 1675 95C1745 109 1780 130 1800 135V220H0V165Z"
            fill="url(#heroCloudWarm)"
          />
          <defs>
            <linearGradient id="heroCloudWarm" x1="0" y1="70" x2="0" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFBA82" stopOpacity="0.45" />
              <stop offset="1" stopColor="#070B16" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Layer 2b: Subtle Drifting Hand-Drawn Story Pages (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] hidden overflow-hidden lg:block">
        <svg
          className="anim-paper-flutter absolute left-[52%] top-[24%] w-10 text-paper-100/75"
          viewBox="0 0 48 60"
          fill="none"
        >
          <path d="M8 6L39 2L43 52L11 57L8 6Z" fill="currentColor" fillOpacity="0.82" stroke="#1B2547" strokeWidth="1.2" />
          <path d="M14 17H34M14 25H32M15 33H28" stroke="#1B2547" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg
          className="anim-paper-flutter absolute left-[46%] bottom-[26%] w-7 text-paper-100/60"
          viewBox="0 0 48 60"
          fill="none"
          style={{ animationDelay: '-3.1s', animationDuration: '9.2s' }}
        >
          <path d="M10 4L41 8L37 56L5 50L10 4Z" fill="currentColor" fillOpacity="0.72" stroke="#1B2547" strokeWidth="1.2" />
          <path d="M15 18L32 21M14 26L28 28" stroke="#FF6B2C" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>

      {/* === DESKTOP CHARACTER (side-by-side right layer, >= 1024px) === */}
      <div
        ref={charRef}
        className="pointer-events-none absolute bottom-0 right-[2%] z-[6] hidden h-[92svh] w-[50vw] items-end justify-end lg:flex xl:right-[4%]"
      >
        <motion.div
          initial={{ opacity: 0, x: 48, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-full w-full items-end justify-end"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[8%] right-[10%] h-[72%] w-[70%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,107,44,0.22) 0%, rgba(255,107,44,0.06) 45%, transparent 72%)',
            }}
          />
          <div className="anim-breathe relative h-full max-h-[860px] aspect-[820/1092] select-none will-change-transform">
            <AnimatedAnimeCharacter
              imageSrc={HERO_ART.character}
              maskSrc={HERO_ART.windMask}
              blinkSrc={HERO_ART.blink}
              isBlinking={isBlinking}
              hairStrength={0.0115}
              scarfStrength={0.024}
              speed={1.05}
              alt="Original BrainToon anime storyteller character with wind-animated hair and flowing orange scarf"
            />
          </div>
        </motion.div>
      </div>

      {/* === CONTENT LAYER: Vertical Unobstructed Flow on Mobile (< lg), Left Editorial Column on Desktop (>= lg) === */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-4 pb-20 pt-24 sm:px-6 md:px-8 lg:justify-center lg:pb-24 lg:pt-28"
      >
        {/* Top Headline Block */}
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-midnight-950/65 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-bt-orange" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-paper-100 sm:text-[11px]">
              BrainToon Private Limited · World of Imagination
            </span>
          </motion.div>

          <h1 className="hero-title-mobile font-display text-[clamp(2.8rem,9.5vw,6.8rem)] font-extrabold leading-[0.89] tracking-[-0.03em] text-paper-50">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              STORIES.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block text-stroke-paper"
            >
              WORLDS.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="block text-bt-orange drop-shadow-[0_6px_28px_rgba(255,107,44,0.35)]"
            >
              KNOWLEDGE.
            </motion.span>
          </h1>
        </div>

        {/* === MOBILE & TABLET CHARACTER SHOWCASE (< 1024px) — UNOBSTRUCTED, FULL FACE & HAIR! === */}
        <div className="relative my-3 flex w-full items-end justify-center lg:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[10%] bottom-[8%] top-[8%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(255,107,44,0.24) 0%, rgba(255,107,44,0.06) 48%, transparent 74%)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hero-mobile-mask anim-breathe relative mx-auto aspect-[820/1092] w-[min(86vw,360px)] sm:w-[min(62vw,420px)] will-change-transform"
          >
            <AnimatedAnimeCharacter
              imageSrc={HERO_ART.character}
              maskSrc={HERO_ART.windMask}
              blinkSrc={HERO_ART.blink}
              isBlinking={isBlinking}
              hairStrength={0.0125}
              scarfStrength={0.025}
              speed={1.05}
              alt="Original BrainToon anime storyteller character with moving hair and flowing scarf"
            />
          </motion.div>
        </div>

        {/* Supporting Copy & CTAs — Below Character on Mobile, Directly Below Headline on Desktop */}
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-2 rounded-2xl border border-white/12 bg-midnight-950/68 p-4 text-sm font-light leading-relaxed text-paper-100/92 backdrop-blur-md sm:text-base lg:mt-6 lg:border-none lg:bg-transparent lg:p-0 lg:text-lg lg:backdrop-blur-none"
          >
            BrainToon builds visual experiences that bring ideas to life through stories, characters, worlds, comics, manga, illustration, learning content and animation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.6 }}
            className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:mt-8 lg:gap-4"
          >
            <a
              href="#work"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-bt-orange bg-bt-orange px-6 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-midnight-950 shadow-[4px_4px_0_#FCF9F3] transition hover:-translate-x-0.5 hover:-translate-y-0.5 sm:w-auto"
            >
              <BookOpen className="h-4 w-4" />
              Explore Our Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#about"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-paper-50/45 bg-midnight-950/60 px-6 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-paper-50 backdrop-blur-md transition hover:border-bt-blue hover:bg-bt-blue/15 hover:text-bt-blue sm:w-auto"
            >
              <Compass className="h-4 w-4" />
              Discover BrainToon
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.78 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/80 sm:justify-start sm:text-[11px] lg:mt-10"
          >
            <span>Knowledge</span>
            <span className="text-bt-orange">→</span>
            <span>Story</span>
            <span className="text-bt-orange">→</span>
            <span className="text-bt-yellow">Visual Experience</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom diagonal manga panel transition into Archive */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" className="block h-10 w-full md:h-16">
          <path d="M0 72L1440 16V72H0Z" fill="#F6F0E4" />
          <path d="M0 72L1440 16" stroke="#FF6B2C" strokeWidth="3" />
        </svg>
      </div>
    </section>
  );
}
