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
      const spriteSize = isMobile ? 58 : 74;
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
          showBubble(fact, 5600, 'normal');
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

        {/* Original Hand-Drawn Magical Comic Sprite SVG */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap comic sprite for a random comic fact"
          className="mascot-bob block cursor-pointer focus:outline-none active:scale-90"
        >
          <div ref={spriteRef} className="h-[58px] w-[58px] transition-transform duration-150 sm:h-[74px] sm:w-[74px]">
            <svg viewBox="0 0 100 100" fill="none" className="h-full w-full">
              {/* Trailing orange scarf */}
              <path
                d="M28 60 Q14 58 8 68 Q18 70 30 66 Z"
                fill="#FF6B2C"
                stroke="#0B1020"
                strokeWidth="2.4"
                strokeLinejoin="round"
                className="mascot-wing-l"
              />

              {/* Folded paper left wing */}
              <path
                d="M32 52 L10 38 L16 58 Z"
                fill="#FCF9F3"
                stroke="#0B1020"
                strokeWidth="2.4"
                strokeLinejoin="round"
                className="mascot-wing-l"
              />
              {/* Folded paper right wing */}
              <path
                d="M68 52 L90 38 L84 58 Z"
                fill="#FCF9F3"
                stroke="#0B1020"
                strokeWidth="2.4"
                strokeLinejoin="round"
                className="mascot-wing-r"
              />

              {/* Little round magical body */}
              <ellipse cx="50" cy="58" rx="22" ry="20" fill="#FCF9F3" stroke="#0B1020" strokeWidth="3" />
              {/* Cozy orange scarf collar */}
              <path d="M31 64 Q50 72 69 64 Q67 74 50 76 Q33 74 31 64 Z" fill="#FF6B2C" stroke="#0B1020" strokeWidth="2.4" />

              {/* Wizard / Manga-Artist Beret Hat */}
              <path
                d="M24 44 Q48 16 78 36 Q64 46 24 44 Z"
                fill="#1B2547"
                stroke="#0B1020"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M27 42 Q49 48 73 39" stroke="#FACC15" strokeWidth="3.2" strokeLinecap="round" />
              {/* Golden ink-nib bobble on hat tip */}
              <circle cx="52" cy="22" r="4.5" fill="#FACC15" stroke="#0B1020" strokeWidth="2.2" />

              {/* Rosy cheeks */}
              <ellipse cx="38" cy="58" rx="4" ry="2.2" fill="#FB7185" fillOpacity="0.65" />
              <ellipse cx="62" cy="58" rx="4" ry="2.2" fill="#FB7185" fillOpacity="0.65" />

              {/* Expressive Eyes */}
              {mood === 'happy' && (
                <>
                  <path d="M39 53 Q43 47 47 53" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" />
                  <path d="M53 53 Q57 47 61 53" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" />
                </>
              )}
              {mood === 'blink' && (
                <>
                  <path d="M39 52 H47" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" />
                  <path d="M53 52 H61" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" />
                </>
              )}
              {mood === 'surprised' && (
                <>
                  <circle cx="43" cy="52" r="4.2" fill="#FCF9F3" stroke="#0B1020" strokeWidth="2.4" />
                  <circle cx="43" cy="52" r="1.8" fill="#0B1020" />
                  <circle cx="57" cy="52" r="4.2" fill="#FCF9F3" stroke="#0B1020" strokeWidth="2.4" />
                  <circle cx="57" cy="52" r="1.8" fill="#0B1020" />
                </>
              )}
              {mood === 'normal' && (
                <>
                  <circle cx="43" cy="52" r="3.4" fill="#0B1020" />
                  <circle cx="44.2" cy="50.7" r="1.2" fill="#FCF9F3" />
                  <circle cx="57" cy="52" r="3.4" fill="#0B1020" />
                  <circle cx="58.2" cy="50.7" r="1.2" fill="#FCF9F3" />
                </>
              )}

              {/* Cute mouth */}
              {mood === 'surprised' ? (
                <circle cx="50" cy="60" r="2.2" fill="#0B1020" />
              ) : (
                <path d="M46 58 Q50 62 54 58" stroke="#0B1020" strokeWidth="2.2" strokeLinecap="round" />
              )}

              {/* Tiny floating magic gold pen nib beside sprite */}
              <g className="mascot-nib" transform="translate(76, 62) rotate(28)">
                <path d="M0 0 L6 14 L0 18 L-6 14 Z" fill="#FACC15" stroke="#0B1020" strokeWidth="2" />
                <line x1="0" y1="0" x2="0" y2="10" stroke="#0B1020" strokeWidth="1.6" />
              </g>
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}
