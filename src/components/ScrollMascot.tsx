import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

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
  'Hold on, my fairy wings! 🧚‍♀️',
  'Zooming like speed lines! ✨',
];

export function ScrollMascot({ hidden = false }: ScrollMascotProps) {
  const moverRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right'>('left');
  const [mood, setMood] = useState<'normal' | 'happy' | 'blink' | 'surprised'>('normal');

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
    const t = window.setTimeout(() => {
      showBubble('Hi! Tap me for random comic facts! ✨', 4600, 'happy');
    }, 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(hideTimerRef.current);
      window.clearTimeout(moodTimerRef.current);
    };
  }, []);

  // Subtle natural blink loop
  useEffect(() => {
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
  }, []);

  // 60fps pure GPU translate3d touring path driven directly by scroll (ZERO React state per pixel!)
  useEffect(() => {
    if (hidden) return;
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
  }, [hidden]);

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
              className={`pointer-events-auto absolute bottom-[calc(100%+10px)] w-[205px] rounded-2xl border-2 border-pink-400 bg-white px-3.5 py-2.5 text-[11px] font-medium leading-snug text-midnight-950 shadow-[4px_4px_0_#F472B6] sm:w-[235px] sm:text-xs ${
                bubbleSide === 'left' ? 'right-0' : 'left-0'
              }`}
            >
              {bubble}
              {/* Speech tail */}
              <span
                aria-hidden="true"
                className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-b-2 border-r-2 border-pink-400 bg-white ${
                  bubbleSide === 'left' ? 'right-5' : 'left-5'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Original Hand-Drawn Anime Chibi Magical Fairy (Pink & White) */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap pink and white anime fairy for a random comic fact"
          className="mascot-bob block cursor-pointer focus:outline-none active:scale-90"
        >
          <div ref={spriteRef} className="h-[78px] w-[72px] transition-transform duration-150 sm:h-[104px] sm:w-[96px]">
            <svg viewBox="0 0 128 140" fill="none" className="h-full w-full">
              <defs>
                {/* Sakura pink to pearl-white hair gradient */}
                <linearGradient id="fairyHair" x1="28" y1="12" x2="100" y2="82" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#FFD6E8" />
                  <stop offset="0.48" stopColor="#F9A8D4" />
                  <stop offset="1" stopColor="#F472B6" />
                </linearGradient>
                {/* Glossy translucent fairy wing gradient */}
                <linearGradient id="fairyWing" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.96" />
                  <stop offset="0.55" stopColor="#FCE7F3" stopOpacity="0.92" />
                  <stop offset="1" stopColor="#F9A8D4" stopOpacity="0.88" />
                </linearGradient>
                {/* Glossy rose-magenta anime eye gradient */}
                <linearGradient id="fairyEye" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#701A5C" />
                  <stop offset="0.48" stopColor="#DB2777" />
                  <stop offset="1" stopColor="#F9A8D4" />
                </linearGradient>
                {/* Pearl-white & blossom-pink petal dress */}
                <linearGradient id="fairyDress" x1="40" y1="78" x2="90" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="0.65" stopColor="#FCE7F3" />
                  <stop offset="1" stopColor="#FBCFE8" />
                </linearGradient>
              </defs>

              {/* Soft hovering shadow */}
              <ellipse cx="64" cy="132" rx="18" ry="4" fill="#831843" fillOpacity="0.18" />

              {/* === BACK LAYER: Translucent Gossamer Double Fairy Wings === */}
              <g className="mascot-wing-l">
                {/* Upper large butterfly wing */}
                <path
                  d="M52 84 C32 56 6 52 8 74 C10 88 30 94 50 90 Z"
                  fill="url(#fairyWing)"
                  stroke="#EC4899"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Lower teardrop wing */}
                <path
                  d="M50 88 C28 92 16 106 24 114 C34 119 46 108 52 94 Z"
                  fill="url(#fairyWing)"
                  stroke="#EC4899"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                {/* Delicate white wing vein highlights */}
                <path d="M16 70 Q32 76 47 84" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="22" cy="70" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <circle cx="30" cy="103" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
              </g>

              <g className="mascot-wing-r">
                <path
                  d="M76 84 C96 56 122 52 120 74 C118 88 98 94 78 90 Z"
                  fill="url(#fairyWing)"
                  stroke="#EC4899"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M78 88 C100 92 112 106 104 114 C94 119 82 108 76 94 Z"
                  fill="url(#fairyWing)"
                  stroke="#EC4899"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M112 70 Q96 76 81 84" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="106" cy="70" r="2.2" fill="#FFFFFF" fillOpacity="0.9" />
                <circle cx="98" cy="103" r="1.8" fill="#FFFFFF" fillOpacity="0.85" />
              </g>

              {/* Floating pink silk fairy ribbon swaying gently behind waist */}
              <path
                d="M46 89 C32 94 20 100 12 111 C20 112 31 106 41 99 C46 95 49 93 52 91 Z"
                fill="#F472B6"
                stroke="#831843"
                strokeWidth="2"
                strokeLinejoin="round"
                className="mascot-scarf"
              />
              <path d="M26 104 C34 99 42 95 48 92" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />

              {/* Back flowing sakura-pink hair locks framing shoulders */}
              <path
                d="M32 48 C25 60 22 76 28 89 C34 86 38 80 39 74 C40 79 42 84 46 86 L82 86 C86 84 88 79 89 74 C90 80 94 86 100 89 C106 76 103 60 96 48 Z"
                fill="#EC4899"
                stroke="#581C42"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Soft white hair-tip highlight accents */}
              <path d="M28 79 C28 83 29 86 31 87" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.7" />
              <path d="M100 79 C100 83 99 86 97 87" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.7" />

              {/* === PROPER CHIBI FAIRY BODY: Legs, Ballet Slippers, Petal Dress, Arms === */}
              {/* Dainty floating legs in white tights & pink ribbon ballet slippers */}
              <g>
                {/* Left leg & slipper */}
                <path d="M55 110 L53 121 L60 121 L61 110 Z" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.1" />
                <path
                  d="M50 121 C49 124 51 127 55 127 L60 126 C62 125 62 122 60 120 Z"
                  fill="#F472B6"
                  stroke="#581C42"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path d="M53 118 L60 119" stroke="#F472B6" strokeWidth="1.6" strokeLinecap="round" />

                {/* Right leg & slipper (playfully bent back) */}
                <path d="M68 109 L71 119 L78 117 L74 108 Z" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.1" />
                <path
                  d="M70 118 C71 122 73 124 77 123 L81 121 C83 119 81 116 78 115 Z"
                  fill="#F472B6"
                  stroke="#581C42"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path d="M70 115 L76 113" stroke="#F472B6" strokeWidth="1.6" strokeLinecap="round" />
              </g>

              {/* Soft pink under-petticoat ruffle peeking beneath white petals */}
              <path
                d="M39 109 C46 117 56 115 64 117 C72 115 82 117 89 109 L82 99 L46 99 Z"
                fill="#F9A8D4"
                stroke="#581C42"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Pearl-white scalloped fairy petal dress */}
              <path
                d="M49 80 L79 80 L84 95 C89 101 90 107 84 111 C77 109 72 111 64 114 C56 111 51 109 44 111 C38 107 39 101 44 95 Z"
                fill="url(#fairyDress)"
                stroke="#581C42"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Soft pink waist ribbon & tiny white star brooch */}
              <path d="M47 93 C56 97 72 97 81 93" stroke="#EC4899" strokeWidth="4.2" strokeLinecap="round" />
              <path
                d="M64 89 L66.2 93 L70.5 93.4 L67.2 96.2 L68.1 100.3 L64 98.1 L59.9 100.3 L60.8 96.2 L57.5 93.4 L61.8 93 Z"
                fill="#FFFFFF"
                stroke="#BE185D"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Delicate pink neckline collar */}
              <path d="M51 80 C58 86 70 86 77 80" fill="#F9A8D4" stroke="#581C42" strokeWidth="2" strokeLinejoin="round" />

              {/* Left waving arm (puff sleeve + tiny hand!) */}
              <g className="mascot-arm">
                <ellipse cx="45" cy="83" rx="6" ry="5.5" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.1" />
                <path
                  d="M42 84 C34 84 29 79 27 72 C30 70 33 71 35 73 C38 76 41 78 44 79 Z"
                  fill="#FDE2CF"
                  stroke="#581C42"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <circle cx="28" cy="70" r="4.6" fill="#FDE2CF" stroke="#581C42" strokeWidth="2.1" />
              </g>

              {/* Right arm holding cute star-tipped pink & white fairy wand */}
              <g>
                <ellipse cx="83" cy="83" rx="6" ry="5.5" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.1" />
                <path
                  d="M84 85 C92 86 98 90 99 97 C96 100 92 99 89 96 C86 93 83 90 81 88 Z"
                  fill="#FDE2CF"
                  stroke="#581C42"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <circle cx="96" cy="96" r="4.4" fill="#FDE2CF" stroke="#581C42" strokeWidth="2.1" />
                {/* Pearl-white fairy wand with sparkling pink-white star tip */}
                <g transform="translate(100, 92) rotate(26)">
                  <rect x="-1.8" y="-18" width="3.6" height="24" rx="1.8" fill="#FFFFFF" stroke="#BE185D" strokeWidth="1.6" />
                  <path
                    d="M0 -30 L3 -22 L11 -22 L4.5 -17 L7 -9 L0 -14 L-7 -9 L-4.5 -17 L-11 -22 L-3 -22 Z"
                    fill="#F9A8D4"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="0" cy="-19" r="2.6" fill="#FFFFFF" />
                </g>
              </g>

              {/* === NECK & PROPER ANIME CHIBI HEAD === */}
              <rect x="58" y="71" width="12" height="10" rx="3" fill="#F2C8AE" stroke="#581C42" strokeWidth="2.1" />

              {/* Soft anime side ears */}
              <path d="M36 51 C30 49 29 58 35 62 C37 63 38 61 39 60 Z" fill="#FDE2CF" stroke="#581C42" strokeWidth="2.2" />
              <path d="M92 51 C98 49 99 58 93 62 C91 63 90 61 89 60 Z" fill="#FDE2CF" stroke="#581C42" strokeWidth="2.2" />

              {/* Soft rounded chibi face */}
              <path
                d="M36 46 C36 28 48 22 64 22 C80 22 92 28 92 46 C92 62 79 73 64 74 C49 73 36 62 36 46 Z"
                fill="#FDE2CF"
                stroke="#581C42"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              {/* Soft blush shadow under bangs */}
              <path d="M39 39 C50 44 78 44 89 39 L89 31 L39 31 Z" fill="#F5C4B0" fillOpacity="0.58" />

              {/* Sweet rosy anime cheek blushes */}
              <ellipse cx="45" cy="60" rx="5.8" ry="2.8" fill="#F472B6" fillOpacity="0.45" />
              <ellipse cx="83" cy="60" rx="5.8" ry="2.8" fill="#F472B6" fillOpacity="0.45" />
              <path d="M43 59 L44 61 M46.5 59 L47.5 61" stroke="#DB2777" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M81 59 L82 61 M84.5 59 L85.5 61" stroke="#DB2777" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />

              {/* === BIG GLOSSY ROSE-PINK ANIME EYES === */}
              {mood === 'happy' && (
                <>
                  <path d="M43 54 C46 47 54 47 57 54" stroke="#581C42" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M71 54 C74 47 82 47 85 54" stroke="#581C42" strokeWidth="3.2" strokeLinecap="round" />
                </>
              )}
              {mood === 'blink' && (
                <>
                  <path d="M43 53 C47 55 53 55 57 53" stroke="#581C42" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M71 53 C75 55 81 55 85 53" stroke="#581C42" strokeWidth="2.8" strokeLinecap="round" />
                </>
              )}
              {mood === 'surprised' && (
                <>
                  <ellipse cx="50" cy="52" rx="6.6" ry="7.4" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.4" />
                  <circle cx="50" cy="52" r="3" fill="#831843" />
                  <circle cx="51.4" cy="50.2" r="1.4" fill="#FFFFFF" />
                  <ellipse cx="78" cy="52" rx="6.6" ry="7.4" fill="#FFFFFF" stroke="#581C42" strokeWidth="2.4" />
                  <circle cx="78" cy="52" r="3" fill="#831843" />
                  <circle cx="79.4" cy="50.2" r="1.4" fill="#FFFFFF" />
                </>
              )}
              {mood === 'normal' && (
                <>
                  <g transform="translate(50, 52)">
                    <ellipse cx="0" cy="0" rx="6.9" ry="7.6" fill="#FFFFFF" stroke="#581C42" strokeWidth="2" />
                    <ellipse cx="0" cy="0.6" rx="5.3" ry="6.3" fill="url(#fairyEye)" />
                    <ellipse cx="0" cy="-0.4" rx="2.5" ry="3.1" fill="#4A0E2E" />
                    <circle cx="-2.1" cy="-2.8" r="2.1" fill="#FFFFFF" />
                    <circle cx="2.2" cy="2.6" r="1.15" fill="#FFFFFF" fillOpacity="0.95" />
                    <path d="M-7.4 -2.4 C-3 -8.4 4 -8.4 7.4 -2.2" stroke="#581C42" strokeWidth="3.1" strokeLinecap="round" />
                    {/* Tiny delicate lower-corner wing lash */}
                    <path d="M-7.8 -1 L-9.5 -2.6" stroke="#581C42" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                  <g transform="translate(78, 52)">
                    <ellipse cx="0" cy="0" rx="6.9" ry="7.6" fill="#FFFFFF" stroke="#581C42" strokeWidth="2" />
                    <ellipse cx="0" cy="0.6" rx="5.3" ry="6.3" fill="url(#fairyEye)" />
                    <ellipse cx="0" cy="-0.4" rx="2.5" ry="3.1" fill="#4A0E2E" />
                    <circle cx="-2.1" cy="-2.8" r="2.1" fill="#FFFFFF" />
                    <circle cx="2.2" cy="2.6" r="1.15" fill="#FFFFFF" fillOpacity="0.95" />
                    <path d="M-7.4 -2.2 C-4 -8.4 3 -8.4 7.4 -2.4" stroke="#581C42" strokeWidth="3.1" strokeLinecap="round" />
                    <path d="M7.8 -1 L9.5 -2.6" stroke="#581C42" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                </>
              )}

              {/* Delicate pink-brown eyebrows */}
              <path d="M44 42 C47 40 52 40 55 41.5" stroke="#9D174D" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M73 41.5 C76 40 81 40 84 42" stroke="#9D174D" strokeWidth="1.8" strokeLinecap="round" />

              {/* Tiny nose & sweet smile */}
              <path d="M63.6 57 L64.5 58.3" stroke="#C58B72" strokeWidth="1.4" strokeLinecap="round" />
              {mood === 'surprised' ? (
                <ellipse cx="64" cy="64.5" rx="2.6" ry="3.2" fill="#F472B6" stroke="#581C42" strokeWidth="1.6" />
              ) : mood === 'happy' ? (
                <path d="M58.5 62.5 C61 68 67 68 69.5 62.5 Z" fill="#F472B6" stroke="#581C42" strokeWidth="1.8" strokeLinejoin="round" />
              ) : (
                <path d="M59.5 63.2 C62 66 66 66 68.5 63.2" stroke="#581C42" strokeWidth="1.9" strokeLinecap="round" />
              )}

              {/* === LAYERED SAKURA-PINK HAIR + WHITE RIBBON BOW & FLOWER === */}
              <path
                d="M31 50 C26 39 29 26 39 19 C47 13 59 11 71 13 C84 14 95 22 99 35 C101 42 100 48 97 53
                   L94 43 C93 48 91 53 88 57 L86 41 C82 45 78 48 73 50 L72 36 C67 42 63 46 59 49
                   L60 35 C55 41 50 45 45 48 L46 37 C41 43 38 49 37 55 L33 46 Z"
                fill="url(#fairyHair)"
                stroke="#581C42"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Soft glossy pearl-white anime hair halo highlight */}
              <path
                d="M40 28 C51 22 75 22 87 28"
                stroke="#FFFFFF"
                strokeOpacity="0.88"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Cute white-and-pink ribbon bow perched on side hair */}
              <g transform="translate(86, 26) rotate(22)">
                <path d="M0 0 C-9 -7 -13 4 -2 3 Z" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M0 0 C9 -7 13 4 2 3 Z" fill="#FFFFFF" stroke="#DB2777" strokeWidth="1.6" strokeLinejoin="round" />
                <circle cx="0" cy="1" r="2.6" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.2" />
              </g>
              {/* Tiny white blossom flower on left side */}
              <g transform="translate(41, 29)">
                <circle cx="0" cy="-3.5" r="2.8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="1.2" />
                <circle cx="3.2" cy="0" r="2.8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="1.2" />
                <circle cx="-3.2" cy="0" r="2.8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="1.2" />
                <circle cx="0" cy="3" r="2.8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="1.2" />
                <circle cx="0" cy="0" r="2" fill="#F472B6" />
              </g>

              {/* Cute bouncing sakura-pink ahoge hair tuft */}
              <path
                d="M61 13 C57 4 68 2 73 6 C69 7 66 9 66 13"
                fill="#F9A8D4"
                stroke="#581C42"
                strokeWidth="2.2"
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
