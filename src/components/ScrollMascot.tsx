import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ScrollMascotProps {
  /** Hide politely while reading a book or viewing fullscreen media */
  hidden?: boolean;
}

const GREETINGS = [
  'Hi there! 👋',
  'Ooh, nice scroll!',
  'Tap me for a comic fact!',
  'Hey! Turning pages? ✨',
  'Boop! Hi friend!',
];

const COMIC_FACTS = [
  'The word "manga" literally translates to "whimsical pictures"!',
  'The empty gaps between comic panels are called "gutters"—your brain draws the action inside them!',
  'Classic Japanese manga reads right-to-left, following traditional vertical calligraphy.',
  'In 1939, Superman #1 sold for just 10 cents at newsstands!',
  'Speech bubbles have ancestors in medieval scrolls and ancient Mayan carvings.',
  'Manga artists love "G-pen" dip nibs because pressure bends them from hairline to bold ink!',
  'The halftone dot shading in vintage comics is called "Ben-Day dots."',
  'Those dramatic rushing lines behind a hero are called "speed lines" (beta-flash / shūchūsen).',
  'Comic book sound words like BOOM! and WHOOSH! are called onomatopoeia—and Japanese has over 1,000!',
  'Early superheroes wore bright primary colors because cheap newsprint ink looked best in bold red, blue, and yellow.',
  'A rough tiny sketch plan of a whole comic page is called a "thumbnail" or "name" (neemu).',
  'The 1895 comic "The Yellow Kid" helped make newspaper comic strips a worldwide craze.',
  'Chibi literally means "short" or "tiny"—it exaggerates heads so emotions read instantly!',
  'Screentone sheets were originally physical plastic dot films cut by hand with a craft knife.',
  'A full double-page drawing meant to drop your jaw is called a "splash spread"!',
  'In comics, a jagged spiky speech bubble whispers danger or shouting—while a cloud means thoughts.',
  'Early comic inkers used blue pencils for rough drafts because old cameras couldn\'t see light blue!',
  'Flipping the corner of a sketchbook creates a flipbook—one of the oldest forms of animation!',
];

const FAST_SCROLL_LINES = [
  'Whoa—fast page flip! 💨',
  'Slow down, my beret! 🎩',
  'Zooming like speed lines!',
];

export function ScrollMascot({ hidden = false }: ScrollMascotProps) {
  const moverRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right'>('left');
  const [mood, setMood] = useState<'normal' | 'happy' | 'blink' | 'surprised'>('normal');
  const [dismissed, setDismissed] = useState(false);

  const factIndexRef = useRef(0);
  const hideTimerRef = useRef<number | undefined>(undefined);
  const moodTimerRef = useRef<number | undefined>(undefined);
  const lastMilestoneRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastScrollTRef = useRef(performance.now());
  const facingRef = useRef<1 | -1>(1);
  const sideRef = useRef<'left' | 'right'>('left');

  const showBubble = (text: string, duration = 5000, tempMood?: 'happy' | 'surprised') => {
    setBubble(text);
    if (tempMood) {
      setMood(tempMood);
      window.clearTimeout(moodTimerRef.current);
      moodTimerRef.current = window.setTimeout(() => setMood('normal'), 1400);
    }
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setBubble(null), duration);
  };

  // Friendly greeting shortly after landing
  useEffect(() => {
    if (dismissed) return;
    const t = window.setTimeout(() => {
      showBubble('Hi! Tap me for random comic facts! ✨', 4600, 'happy');
    }, 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(hideTimerRef.current);
      window.clearTimeout(moodTimerRef.current);
    };
  }, [dismissed]);

  // Subtle natural blink loop
  useEffect(() => {
    if (dismissed) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let alive = true;
    let t1: number | undefined;
    let t2: number | undefined;
    const loop = () => {
      t1 = window.setTimeout(() => {
        if (!alive) return;
        setMood((m) => (m === 'normal' ? 'blink' : m));
        t2 = window.setTimeout(() => {
          if (!alive) return;
          setMood((m) => (m === 'blink' ? 'normal' : m));
          loop();
        }, 140);
      }, 3200 + Math.random() * 2600);
    };
    loop();
    return () => {
      alive = false;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [dismissed]);

  // 60fps pure GPU translate3d touring path driven directly by scroll (ZERO React state per pixel!)
  useEffect(() => {
    if (dismissed || hidden) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let currentX = 0;
    let currentY = 0;
    let currentTilt = 0;

    const place = (snap = false) => {
      const mover = moverRef.current;
      const sprite = spriteRef.current;
      if (!mover || !sprite) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      const spriteSize = isMobile ? 68 : 88;
      const margin = isMobile ? 10 : 20;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

      // Gentle touring route alternating subtly across the safe lower/mid edges
      let targetX: number;
      let targetY: number;

      if (isMobile) {
        // Stay compact along bottom corners on mobile so content is never blocked
        const wave = Math.sin(progress * Math.PI * 5);
        const onRight = wave >= -0.15;
        targetX = onRight ? vw - spriteSize - margin : margin;
        targetY = vh - spriteSize - 18 - Math.abs(Math.sin(progress * Math.PI * 8)) * 56;
        const newSide: 'left' | 'right' = onRight ? 'left' : 'right';
        if (newSide !== sideRef.current) {
          sideRef.current = newSide;
          setBubbleSide(newSide);
        }
      } else {
        // Graceful S-curve sweeping between right & left edges as you scroll
        const sideWave = Math.cos(progress * Math.PI * 4.5); // +1 right edge, -1 left edge
        const usableSpan = vw - spriteSize - margin * 2;
        const edgeRatio = (sideWave + 1) * 0.5;
        // Pull tightly near edges so center content stays unobstructed!
        const easedEdge = edgeRatio > 0.5 ? 0.9 + (edgeRatio - 0.5) * 0.2 : edgeRatio * 0.2;
        targetX = margin + usableSpan * easedEdge;
        targetY =
          vh * 0.78 -
          Math.sin(progress * Math.PI * 6) * (vh * 0.14) -
          (1 - Math.abs(sideWave)) * 34;

        const newSide: 'left' | 'right' = targetX > vw * 0.5 ? 'left' : 'right';
        if (newSide !== sideRef.current) {
          sideRef.current = newSide;
          setBubbleSide(newSide);
        }
      }

      if (snap) {
        currentX = targetX;
        currentY = targetY;
      } else {
        currentX += (targetX - currentX) * 0.18;
        currentY += (targetY - currentY) * 0.18;
      }

      const dx = targetX - currentX;
      if (Math.abs(dx) > 1.5) {
        facingRef.current = dx > 0 ? 1 : -1;
      }
      currentTilt = Math.max(-14, Math.min(14, dx * 0.08));

      mover.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      sprite.style.transform = `scaleX(${facingRef.current}) rotate(${currentTilt.toFixed(1)}deg)`;

      // Trigger occasional fun comic facts at scroll milestones (20%, 40%, 60%, 80%, 96%)
      const now = performance.now();
      const dt = Math.max(16, now - lastScrollTRef.current);
      const velocity = Math.abs(window.scrollY - lastScrollYRef.current) / dt;
      lastScrollYRef.current = window.scrollY;
      lastScrollTRef.current = now;

      if (velocity > 3.2 && now > lastMilestoneRef.current + 6000) {
        lastMilestoneRef.current = now;
        const line = FAST_SCROLL_LINES[Math.floor(Math.random() * FAST_SCROLL_LINES.length)];
        showBubble(line, 2600, 'surprised');
      } else if (now > lastMilestoneRef.current + 9000) {
        const step = Math.floor(progress * 6);
        if (step >= 1 && step <= 5) {
          lastMilestoneRef.current = now;
          const fact = COMIC_FACTS[factIndexRef.current % COMIC_FACTS.length];
          factIndexRef.current += 1;
          showBubble(fact, 5600);
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          place(false);
        });
      }
    };

    const onResize = () => place(true);
    place(true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [dismissed, hidden]);

  const handleTap = () => {
    const showGreeting = Math.random() < 0.25;
    if (showGreeting) {
      showBubble(GREETINGS[Math.floor(Math.random() * GREETINGS.length)], 3200, 'happy');
    } else {
      const fact = COMIC_FACTS[factIndexRef.current % COMIC_FACTS.length];
      factIndexRef.current += 1;
      showBubble(fact, 6200, 'happy');
    }
  };

  if (hidden) return null;

  // Compact wake button if user tucked the mascot away
  if (dismissed) {
    return (
      <button
        type="button"
        onClick={() => setDismissed(false)}
        aria-label="Summon comic buddy"
        className="fixed bottom-4 right-4 z-40 rounded-full border-2 border-bt-orange bg-midnight-950/92 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper-50 shadow-lg transition-transform hover:scale-105"
      >
        ✨ Facts
      </button>
    );
  }

  return (
    <div
      ref={moverRef}
      style={{ transform: 'translate3d(16px, 72vh, 0)' }}
      className="fixed left-0 top-0 z-40 will-change-transform"
    >
      <div className="relative">
        {/* Speech Bubble */}
        <AnimatePresence>
          {bubble && (
            <motion.div
              key={bubble}
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 6 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto absolute bottom-[calc(100%+10px)] w-[205px] rounded-2xl border-2 border-midnight-900 bg-paper-50 px-3.5 py-2.5 text-[11px] font-medium leading-snug text-midnight-950 shadow-[4px_4px_0_#FF6B2C] sm:w-[235px] sm:text-xs ${
                bubbleSide === 'left' ? 'right-0' : 'left-0'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setBubble(null);
                }}
                aria-label="Close speech bubble"
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full border border-midnight-900 bg-bt-orange text-midnight-950"
              >
                <X className="h-3 w-3" />
              </button>
              {bubble}
              {/* Speech tail */}
              <span
                aria-hidden="true"
                className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-b-2 border-r-2 border-midnight-900 bg-paper-50 ${
                  bubbleSide === 'left' ? 'right-5' : 'left-5'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hide/Dismiss micro dot on hover */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide floating character"
          className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-white/25 bg-midnight-950/90 text-[10px] text-paper-200 opacity-70 transition hover:opacity-100"
        >
          ×
        </button>

        {/* Original Hand-Drawn Anime Chibi Comic Mascot SVG (proper body structure!) */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap chibi anime mascot for a random comic fact"
          className="mascot-bob block cursor-pointer focus:outline-none active:scale-90"
        >
          <div ref={spriteRef} className="h-[74px] w-[68px] transition-transform duration-150 sm:h-[98px] sm:w-[88px]">
            <svg viewBox="0 0 120 134" fill="none" className="h-full w-full">
              <defs>
                {/* Hair cel gradient */}
                <linearGradient id="chibiHair" x1="25" y1="10" x2="95" y2="75" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B426F" />
                  <stop offset="0.58" stopColor="#262C4D" />
                  <stop offset="1" stopColor="#191D36" />
                </linearGradient>
                {/* Glossy amber anime eye iris */}
                <linearGradient id="chibiEye" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#5C2D12" />
                  <stop offset="0.48" stopColor="#D97706" />
                  <stop offset="1" stopColor="#FACC15" />
                </linearGradient>
                {/* Cape gradient */}
                <linearGradient id="chibiCape" x1="25" y1="74" x2="92" y2="112" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#28365C" />
                  <stop offset="1" stopColor="#141C33" />
                </linearGradient>
              </defs>

              {/* Soft shadow beneath hovering boots */}
              <ellipse cx="60" cy="126" rx="18" ry="4" fill="#070B16" fillOpacity="0.28" />

              {/* === BACK LAYER: Paper Wings + Flowing Scarf Tail + Back Hair === */}
              {/* Small folded-paper fairy wings tucked behind shoulders */}
              <g className="mascot-wing-l">
                <path
                  d="M42 82 L15 62 C12 69 16 80 28 86 L40 89 Z"
                  fill="#FCF9F3"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M21 71 L38 83" stroke="#D8C9AE" strokeWidth="1.6" strokeLinecap="round" />
              </g>
              <g className="mascot-wing-r">
                <path
                  d="M78 82 L105 62 C108 69 104 80 92 86 L80 89 Z"
                  fill="#FCF9F3"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M99 71 L82 83" stroke="#D8C9AE" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              {/* Flowing orange scarf tail waving gently behind back */}
              <path
                d="M40 77 C28 79 18 85 11 94 C18 96 27 93 34 89 C40 86 44 84 46 82 Z"
                fill="#FF6B2C"
                stroke="#141826"
                strokeWidth="2.5"
                strokeLinejoin="round"
                className="mascot-scarf"
              />
              <path d="M24 88 C30 85 37 83 41 81" stroke="#FF9A3D" strokeWidth="1.8" strokeLinecap="round" />

              {/* Back tousled anime hair silhouette behind neck/ears */}
              <path
                d="M28 50 C25 60 27 72 34 76 L37 71 C36 74 37 77 41 78 L80 78 C84 76 86 73 85 70 L88 74 C94 69 96 58 92 48 Z"
                fill="#191D36"
                stroke="#141826"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />

              {/* === PROPER CHIBI BODY: Legs, Boots, Torso, Cloak, Arms & Hands === */}
              {/* Little dangling boots / legs */}
              <g>
                {/* Left leg & boot */}
                <path d="M51 106 L49 116 L57 116 L58 106 Z" fill="#1E2230" stroke="#141826" strokeWidth="2.4" />
                <path
                  d="M46 115 C45 118 46 122 50 122 L57 122 C59 122 59 119 58 115 Z"
                  fill="#4A2E1E"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M48 118 H56" stroke="#FF6B2C" strokeWidth="1.8" strokeLinecap="round" />

                {/* Right leg & boot (slightly tucked up for playful floating pose) */}
                <path d="M64 106 L66 115 L74 113 L71 105 Z" fill="#1E2230" stroke="#141826" strokeWidth="2.4" />
                <path
                  d="M65 114 C65 118 67 121 71 120 L77 118 C79 117 78 113 75 111 Z"
                  fill="#4A2E1E"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path d="M67 116 L75 114" stroke="#FF6B2C" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              {/* Inner dark shirt / tunic torso */}
              <path
                d="M44 79 L76 79 L79 107 L41 107 Z"
                fill="#1D2436"
                stroke="#141826"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Orange tunic hem trim */}
              <path d="M42 103 H78" stroke="#FF6B2C" strokeWidth="2.4" strokeLinecap="round" />
              {/* Small belt & gold buckle */}
              <path d="M43 96 H77" stroke="#4A2E1E" strokeWidth="4" />
              <rect x="56" y="93" width="8" height="6" rx="1.2" fill="#FACC15" stroke="#141826" strokeWidth="1.8" />

              {/* Left waving arm (sleeve + little anime hand!) */}
              <g className="mascot-arm">
                <path
                  d="M43 82 C35 84 28 81 24 73 C26 70 30 69 32 71 C36 74 40 77 44 77 Z"
                  fill="#28365C"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="25" cy="69" r="5" fill="#F7D1B0" stroke="#141826" strokeWidth="2.2" />
                {/* Cute tiny thumb */}
                <ellipse cx="29" cy="68" rx="2" ry="1.6" fill="#F7D1B0" stroke="#141826" strokeWidth="1.6" />
              </g>

              {/* Layered anime artist cloak / capelet with vibrant orange trim */}
              <path
                d="M42 78 C36 85 33 93 34 102 C44 106 54 102 60 100 C66 102 76 106 86 102 C87 93 84 85 78 78 Z"
                fill="url(#chibiCape)"
                stroke="#141826"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Orange inner-edge cloak highlight trim */}
              <path
                d="M35 98 C44 101 54 98 60 96 C66 98 76 101 85 98"
                stroke="#FF6B2C"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Neck center split + brass clasp */}
              <path d="M55 79 L60 92 L65 79" fill="#1D2436" stroke="#141826" strokeWidth="2" />
              <circle cx="60" cy="83" r="3" fill="#FACC15" stroke="#141826" strokeWidth="1.6" />

              {/* Right arm holding tiny glowing golden G-pen nib */}
              <g>
                <path
                  d="M77 82 C86 85 92 89 94 96 C90 99 86 99 83 96 C80 93 78 89 75 87 Z"
                  fill="#28365C"
                  stroke="#141826"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="91" cy="95" r="4.6" fill="#F7D1B0" stroke="#141826" strokeWidth="2.2" />
                {/* Cute diagonal manga G-pen held in hand */}
                <g transform="translate(95, 92) rotate(32)">
                  <rect x="-2" y="-16" width="4" height="22" rx="1.5" fill="#1B2547" stroke="#141826" strokeWidth="1.8" />
                  <path d="M-2.8 -15 L0 -25 L2.8 -15 Z" fill="#FACC15" stroke="#141826" strokeWidth="1.8" strokeLinejoin="round" />
                </g>
              </g>

              {/* Cozy wrapped orange scarf collar around neck */}
              <path
                d="M41 72 C48 77 72 77 79 72 C82 76 81 82 74 84 C65 86 55 86 46 84 C39 82 38 76 41 72 Z"
                fill="#FF6B2C"
                stroke="#141826"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M45 78 C55 81 65 81 75 78" stroke="#D94E18" strokeWidth="1.8" strokeLinecap="round" />

              {/* === NECK & PROPER ANIME CHIBI HEAD === */}
              <rect x="54" y="68" width="12" height="9" rx="3" fill="#E2AD86" stroke="#141826" strokeWidth="2.2" />

              {/* Anime side ears */}
              <path
                d="M32 50 C26 48 25 57 31 61 C33 62 34 61 35 59 Z"
                fill="#F7D1B0"
                stroke="#141826"
                strokeWidth="2.4"
              />
              <path
                d="M88 50 C94 48 95 57 89 61 C87 62 86 61 85 59 Z"
                fill="#F7D1B0"
                stroke="#141826"
                strokeWidth="2.4"
              />

              {/* Soft rounded chibi jawline & face */}
              <path
                d="M32 45 C32 27 44 21 60 21 C76 21 88 27 88 45 C88 61 75 72 60 73 C45 72 32 61 32 45 Z"
                fill="#F7D1B0"
                stroke="#141826"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Soft peach shadow right beneath hair bangs */}
              <path d="M35 38 C46 43 74 43 85 38 L85 30 L35 30 Z" fill="#E8B994" fillOpacity="0.65" />

              {/* Soft rosy anime blush marks */}
              <ellipse cx="41" cy="59" rx="5.5" ry="2.8" fill="#FB7185" fillOpacity="0.48" />
              <ellipse cx="79" cy="59" rx="5.5" ry="2.8" fill="#FB7185" fillOpacity="0.48" />
              <path d="M39 58 L40 60 M42.5 58 L43.5 60" stroke="#E11D48" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M77 58 L78 60 M80.5 58 L81.5 60" stroke="#E11D48" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />

              {/* === EXPRESSIVE GLOSSY ANIME EYES === */}
              {mood === 'happy' && (
                <>
                  <path d="M39 53 C42 46 50 46 53 53" stroke="#141826" strokeWidth="3.4" strokeLinecap="round" />
                  <path d="M67 53 C70 46 78 46 81 53" stroke="#141826" strokeWidth="3.4" strokeLinecap="round" />
                </>
              )}
              {mood === 'blink' && (
                <>
                  <path d="M39 52 C43 54 49 54 53 52" stroke="#141826" strokeWidth="3" strokeLinecap="round" />
                  <path d="M67 52 C71 54 77 54 81 52" stroke="#141826" strokeWidth="3" strokeLinecap="round" />
                </>
              )}
              {mood === 'surprised' && (
                <>
                  <ellipse cx="46" cy="51" rx="6.5" ry="7.2" fill="#FFFFFF" stroke="#141826" strokeWidth="2.5" />
                  <circle cx="46" cy="51" r="3" fill="#141826" />
                  <circle cx="47.4" cy="49.2" r="1.3" fill="#FFFFFF" />
                  <ellipse cx="74" cy="51" rx="6.5" ry="7.2" fill="#FFFFFF" stroke="#141826" strokeWidth="2.5" />
                  <circle cx="74" cy="51" r="3" fill="#141826" />
                  <circle cx="75.4" cy="49.2" r="1.3" fill="#FFFFFF" />
                </>
              )}
              {mood === 'normal' && (
                <>
                  {/* Left Glossy Amber Anime Eye */}
                  <g transform="translate(46, 51)">
                    <ellipse cx="0" cy="0" rx="6.8" ry="7.4" fill="#FFFFFF" stroke="#141826" strokeWidth="2" />
                    <ellipse cx="0" cy="0.6" rx="5.2" ry="6.2" fill="url(#chibiEye)" />
                    <ellipse cx="0" cy="-0.4" rx="2.6" ry="3.2" fill="#1D120C" />
                    {/* Dual crisp anime catchlights */}
                    <circle cx="-2" cy="-2.8" r="2" fill="#FFFFFF" />
                    <circle cx="2.2" cy="2.6" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
                    {/* Thick expressive upper eyelash */}
                    <path d="M-7.2 -2.6 C-3 -8.2 4 -8.2 7.2 -2.2" stroke="#141826" strokeWidth="3.2" strokeLinecap="round" />
                  </g>
                  {/* Right Glossy Amber Anime Eye */}
                  <g transform="translate(74, 51)">
                    <ellipse cx="0" cy="0" rx="6.8" ry="7.4" fill="#FFFFFF" stroke="#141826" strokeWidth="2" />
                    <ellipse cx="0" cy="0.6" rx="5.2" ry="6.2" fill="url(#chibiEye)" />
                    <ellipse cx="0" cy="-0.4" rx="2.6" ry="3.2" fill="#1D120C" />
                    <circle cx="-2" cy="-2.8" r="2" fill="#FFFFFF" />
                    <circle cx="2.2" cy="2.6" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />
                    <path d="M-7.2 -2.2 C-4 -8.2 3 -8.2 7.2 -2.6" stroke="#141826" strokeWidth="3.2" strokeLinecap="round" />
                  </g>
                </>
              )}

              {/* Subtle anime eyebrows */}
              <path d="M40 41 C43 39 48 39 51 40.5" stroke="#1D223D" strokeWidth="2" strokeLinecap="round" />
              <path d="M69 40.5 C72 39 77 39 80 41" stroke="#1D223D" strokeWidth="2" strokeLinecap="round" />

              {/* Tiny anime nose dot & cute expression mouth */}
              <path d="M59.6 56 L60.6 57.4" stroke="#B77D59" strokeWidth="1.5" strokeLinecap="round" />
              {mood === 'surprised' ? (
                <ellipse cx="60" cy="63.5" rx="2.6" ry="3.2" fill="#E11D48" stroke="#141826" strokeWidth="1.6" />
              ) : mood === 'happy' ? (
                <path d="M54.5 61.5 C57 67 63 67 65.5 61.5 Z" fill="#FB7185" stroke="#141826" strokeWidth="1.8" strokeLinejoin="round" />
              ) : (
                <path d="M55.5 62.2 C58 65 62 65 64.5 62.2" stroke="#141826" strokeWidth="2" strokeLinecap="round" />
              )}

              {/* === LAYERED TOUSLED ANIME HAIR + BOUNCING AHOGE === */}
              <g>
                {/* Main sweeping hair dome & side spikes */}
                <path
                  d="M27 49 C22 40 24 27 34 20 C42 13 55 11 67 13 C80 14 91 21 95 34 C97 41 96 47 93 52
                     L90 43 C89 48 87 52 84 55 L82 40 C78 44 74 47 69 49 L68 35 C63 41 59 45 55 48
                     L56 34 C51 40 46 44 41 47 L42 36 C37 42 34 48 33 54 L29 45 Z"
                  fill="url(#chibiHair)"
                  stroke="#141826"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                {/* Classic anime halo highlight band across hair */}
                <path
                  d="M36 27 C47 21 71 21 83 27"
                  stroke="#7480C4"
                  strokeOpacity="0.65"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                {/* Orange mini hairpin clip for BrainToon accent! */}
                <rect x="74" y="29" width="11" height="3.6" rx="1.8" transform="rotate(14 74 29)" fill="#FF6B2C" stroke="#141826" strokeWidth="1.6" />
              </g>

              {/* Adorable bouncing ahoge hair tuft on crown */}
              <path
                d="M57 13 C53 4 64 2 69 6 C65 7 62 9 62 13"
                fill="#2F3660"
                stroke="#141826"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mascot-ahoge"
              />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}
