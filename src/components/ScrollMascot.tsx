import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_LOGO } from '../data/portfolioData';

interface ScrollMascotProps {
  /** Hide politely while reading a book or viewing fullscreen media */
  hidden?: boolean;
}

const GREETINGS = [
  'Welcome to BrainToon! 👋',
  'Exploring our products? ✨',
  'Tap the logo for a comic fact!',
  'World of Imagination! 🚀',
  'Knowledge · Story · Visuals!',
];

const COMIC_FACTS = [
  'The word "manga" literally translates to "whimsical pictures"!',
  'The empty gaps between comic panels are called "gutters"—your brain draws the action inside them!',
  'Classic Japanese manga reads right-to-left, following traditional vertical calligraphy.',
  'In 1939, Superman #1 sold for just 10 cents at newsstands!',
  'Speech bubbles have ancestors in medieval scrolls and ancient Mayan carvings.',
  'Manga artists love "G-pen" dip nibs because pressure bends them from hairline to bold ink!',
  'The halftone dot shading in vintage comics is called "Ben-Day dots."',
  'Those dramatic rushing lines behind a hero are called "speed lines" (shūchūsen).',
  'Comic book sound words like BOOM! and WHOOSH! are called onomatopoeia.',
  'A rough tiny sketch plan of a whole comic page is called a "thumbnail" or "name" (neemu).',
  'A full double-page drawing meant to drop your jaw is called a "splash spread"!',
  'Flipping the corner of a sketchbook creates a flipbook—one of the oldest forms of animation!',
];

const FAST_SCROLL_LINES = [
  'Whoa—fast page flip! 💨',
  'Zooming through BrainToon! 🚀',
  'Turning pages at speed-line pace! ✨',
];

export function ScrollMascot({ hidden = false }: ScrollMascotProps) {
  const moverRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleSide, setBubbleSide] = useState<'left' | 'right'>('left');

  const factIndexRef = useRef(0);
  const hideTimerRef = useRef<number | undefined>(undefined);
  const lastMilestoneRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastScrollTRef = useRef(performance.now());
  const sideRef = useRef<'left' | 'right'>('left');

  const showBubble = (text: string, duration = 5000) => {
    setBubble(text);
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setBubble(null), duration);
  };

  useEffect(() => {
    const t = window.setTimeout(() => {
      showBubble('Hi! Tap the BrainToon emblem for comic facts! ✨', 4600);
    }, 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  // 60fps pure GPU translate3d touring path driven directly by scroll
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
      const spriteSize = isMobile ? 60 : 76;
      const margin = isMobile ? 12 : 22;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

      let targetX: number;
      let targetY: number;

      if (isMobile) {
        const wave = Math.sin(progress * Math.PI * 5);
        const onRight = wave >= -0.15;
        targetX = onRight ? vw - spriteSize - margin : margin;
        targetY = vh - spriteSize - 18 - Math.abs(Math.sin(progress * Math.PI * 8)) * 52;
        const newSide: 'left' | 'right' = onRight ? 'left' : 'right';
        if (newSide !== sideRef.current) {
          sideRef.current = newSide;
          setBubbleSide(newSide);
        }
      } else {
        const sideWave = Math.cos(progress * Math.PI * 4.5);
        const usableSpan = vw - spriteSize - margin * 2;
        const edgeRatio = (sideWave + 1) * 0.5;
        const easedEdge = edgeRatio > 0.5 ? 0.9 + (edgeRatio - 0.5) * 0.2 : edgeRatio * 0.2;
        targetX = margin + usableSpan * easedEdge;
        targetY =
          vh * 0.78 -
          Math.sin(progress * Math.PI * 6) * (vh * 0.14) -
          (1 - Math.abs(sideWave)) * 32;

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
      currentTilt = Math.max(-12, Math.min(12, dx * 0.08));

      mover.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      sprite.style.transform = `rotate(${currentTilt.toFixed(1)}deg)`;

      const now = performance.now();
      const dt = Math.max(16, now - lastScrollTRef.current);
      const velocity = Math.abs(window.scrollY - lastScrollYRef.current) / dt;
      lastScrollYRef.current = window.scrollY;
      lastScrollTRef.current = now;

      if (velocity > 3.2 && now > lastMilestoneRef.current + 6000) {
        lastMilestoneRef.current = now;
        const line = FAST_SCROLL_LINES[Math.floor(Math.random() * FAST_SCROLL_LINES.length)];
        showBubble(line, 2600);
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
      showBubble(GREETINGS[Math.floor(Math.random() * GREETINGS.length)], 3200);
    } else {
      const fact = COMIC_FACTS[factIndexRef.current % COMIC_FACTS.length];
      factIndexRef.current += 1;
      showBubble(fact, 6200);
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
              className={`pointer-events-auto absolute bottom-[calc(100%+10px)] w-[205px] rounded-2xl border-2 border-bt-orange bg-white px-3.5 py-2.5 text-[11px] font-medium leading-snug text-midnight-950 shadow-[4px_4px_0_#FF6B2C] sm:w-[235px] sm:text-xs ${
                bubbleSide === 'left' ? 'right-0' : 'left-0'
              }`}
            >
              {bubble}
              <span
                aria-hidden="true"
                className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-b-2 border-r-2 border-bt-orange bg-white ${
                  bubbleSide === 'left' ? 'right-5' : 'left-5'
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Company Logo Floating Companion */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap BrainToon logo for a random comic fact"
          className="mascot-bob block cursor-pointer focus:outline-none active:scale-90"
        >
          <div
            ref={spriteRef}
            className="flex h-[64px] w-[64px] items-center justify-center transition-transform duration-150 hover:scale-105 sm:h-[82px] sm:w-[82px]"
          >
            <img
              src={BRAND_LOGO}
              alt="BrainToon company logo"
              className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(255,107,44,0.45)]"
            />
          </div>
        </button>
      </div>
    </div>
  );
}
