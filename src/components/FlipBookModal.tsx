import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageFlip } from 'page-flip';
import type { BookProject } from '../data/portfolioData';

interface FlipBookModalProps {
  book: BookProject | null;
  onClose: () => void;
}

export function FlipBookModal({ book, onClose }: FlipBookModalProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!book || !stageRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const stage = stageRef.current;
    stage.innerHTML = '';

    // Dedicated host element because PageFlip.destroy() removes its root element
    const host = document.createElement('div');
    host.className = 'mx-auto';
    stage.appendChild(host);

    // Preload all pages of this book so flips never show blank frames
    book.pages.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });

    const pageNodes: HTMLElement[] = book.pages.map((src, idx) => {
      const page = document.createElement('div');
      const isHard = idx === 0 || idx === book.pages.length - 1;
      page.setAttribute('data-density', isHard ? 'hard' : 'soft');
      // NOTE: Do NOT add Tailwind's "relative" class here — it overrides StPageFlip's .stf__item { position: absolute }!
      page.className = 'overflow-hidden bg-white shadow-[inset_0_0_18px_rgba(0,0,0,0.05)]';

      const img = document.createElement('img');
      img.src = src;
      img.alt = `${book.title} page ${idx + 1}`;
      img.draggable = false;
      img.className = 'pointer-events-none h-full w-full select-none object-contain';
      page.appendChild(img);

      // Subtle center spine fold shading
      const spineShade = document.createElement('div');
      spineShade.className =
        idx % 2 === 1
          ? 'pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/14 via-black/[0.03] to-transparent'
          : 'pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/14 via-black/[0.03] to-transparent';
      page.appendChild(spineShade);

      return page;
    });

    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const ratio = 0.715;
    const maxPageH = Math.max(360, Math.min(680, Math.floor(vh * 0.84)));
    const basePageW = Math.round(maxPageH * ratio);
    const maxPageW =
      vw < 768
        ? Math.min(basePageW, Math.floor(vw * 0.88))
        : Math.min(basePageW, Math.floor((vw * 0.86) / 2));
    const finalH = Math.round(maxPageW / ratio);

    const pageFlip = new PageFlip(host, {
      width: maxPageW,
      height: finalH,
      size: 'stretch',
      minWidth: 240,
      maxWidth: maxPageW,
      minHeight: 320,
      maxHeight: finalH,
      drawShadow: true,
      maxShadowOpacity: 0.35,
      flippingTime: 700,
      usePortrait: true,
      startZIndex: 10,
      startPage: 0,
      autoSize: true,
      showCover: true,
      showPageCorners: true,
      mobileScrollSupport: true,
      useMouseEvents: true,
      disableFlipByClick: false,
      swipeDistance: 24,
    });

    let openTimer: number | undefined;
    pageFlip.on('init', (e) => {
      const payload = e.data as { mode?: string } | undefined;
      if (payload?.mode === 'landscape' && book.pages.length > 1) {
        openTimer = window.setTimeout(() => {
          try {
            pageFlip.flipNext('bottom');
          } catch {
            // Ignore if unmounted
          }
        }, 160);
      }
    });

    pageFlip.loadFromHTML(pageNodes);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        pageFlip.flipNext('bottom');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        pageFlip.flipPrev('bottom');
      }
    };

    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(openTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      try {
        pageFlip.destroy();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [book, onClose]);

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${book.title} interactive flipbook`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-midnight-950/90 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[1080px] items-center justify-center"
          >
            <div
              ref={stageRef}
              className="bt-flipbook-stage flex w-full items-center justify-center"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
