import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  MapPin,
  PackageCheck,
  Play,
  Quote,
  Star,
} from 'lucide-react';
import { PROOF_DATA } from '../data/portfolioData';
import type { LightboxSlide } from './LightboxModal';

interface FeedbackSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function FeedbackSection({ onOpenLightbox }: FeedbackSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const autoDirRef = useRef<1 | -1>(1);
  const [activeGracyIdx, setActiveGracyIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const gracyShotSlides: LightboxSlide[] = PROOF_DATA.clientGracyScreenshots.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: i === 0 ? 'Client Feedback — Gracy (10/10 Rating)' : 'Follow-up Feedback — Gracy',
    meta: 'Delivered Client Work Documentation',
  }));

  const ngoSlides: LightboxSlide[] = PROOF_DATA.ngoKozhikode.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title:
      [
        'NGO Outreach & Visit — GPS Evidence',
        'NGO Visit — Team Documentation',
        'NGO Appreciation & Feedback',
      ][i] || im.alt,
    meta: 'Hope Child Cancer Care Foundation · Kozhikode, Kerala · 20 February 2026',
  }));

  const salemSlides: LightboxSlide[] = PROOF_DATA.trustSalem.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: `Trust Outreach & Visit — 0${i + 1}`,
    meta: 'Salem, Tamil Nadu · 23 February 2026',
    caption:
      i === 0
        ? 'Group presentation and distribution documentation.'
        : 'Audience-facing engagement and presentation documentation.',
  }));

  // Smooth horizontal ping-pong auto-scroll across single card set (pauses on hover or video playback)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isHovered || isVideoPlaying) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 38;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 4) {
        el.scrollLeft += autoDirRef.current * speedPxPerSec * dt;
        if (el.scrollLeft >= maxScroll - 1) {
          el.scrollLeft = maxScroll;
          autoDirRef.current = -1;
        } else if (el.scrollLeft <= 1) {
          el.scrollLeft = 0;
          autoDirRef.current = 1;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isHovered, isVideoPlaying]);

  const scrollByCard = (delta: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const renderCards = (copyTag: string) => (
    <>
      {/* Card 1: Client Work — Gracy (Demo Video Reels + 10/10 Rating from attached image 2) */}
      <article
        key={`gracy-work-${copyTag}`}
        className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-bt-orange/35 bg-midnight-900/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:w-[540px] md:w-[620px]"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-orange">
                <PackageCheck className="h-3.5 w-3.5" />
                Delivered Client Work
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold text-paper-50 sm:text-2xl">
                Client Work — Gracy
              </h3>
              <p className="mt-0.5 text-xs text-paper-200/75">
                Finished-product demo reels showcasing the delivered comic book edition.
              </p>
            </div>
            <span className="rounded-xl border border-bt-yellow/40 bg-bt-yellow/15 px-3 py-1.5 font-mono text-[11px] font-bold text-bt-yellow">
              Client Rating: 10 / 10
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-12 sm:items-center">
            <div className="overflow-hidden rounded-2xl border-2 border-bt-orange/45 bg-black sm:col-span-6">
              <video
                key={`${copyTag}-${PROOF_DATA.clientGracyVideos[activeGracyIdx].id}`}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsVideoPlaying(true)}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
                className="aspect-[9/12] max-h-[270px] w-full bg-black object-contain"
              >
                <source
                  src={PROOF_DATA.clientGracyVideos[activeGracyIdx].video}
                  type="video/mp4"
                />
              </video>
              <div className="flex items-center justify-between border-t border-white/10 bg-midnight-950 px-3 py-2">
                <span className="truncate font-display text-xs font-bold text-paper-50">
                  {PROOF_DATA.clientGracyVideos[activeGracyIdx].title}
                </span>
                <span className="rounded-full bg-bt-orange/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-bt-orange">
                  Active
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:col-span-6">
              {PROOF_DATA.clientGracyVideos.map((v, i) => {
                const isActive = i === activeGracyIdx;
                return (
                  <button
                    key={`${copyTag}-${v.id}`}
                    type="button"
                    onClick={() => setActiveGracyIdx(i)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                      isActive
                        ? 'border-bt-orange bg-midnight-950 shadow-[0_0_20px_rgba(255,107,44,0.24)]'
                        : 'border-white/12 bg-midnight-950/75 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                        Reel 0{i + 1}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-paper-50">
                        {v.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-paper-200/60">
                        {isActive ? 'Now playing in spotlight' : 'Click to load reel'}
                      </div>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isActive
                          ? 'bg-bt-orange text-midnight-950'
                          : 'border border-white/25 bg-midnight-900 text-paper-50'
                      }`}
                    >
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </article>

      {/* Card 2: Written Client Feedback — Gracy + WhatsApp Screenshots */}
      <article
        key={`gracy-quote-${copyTag}`}
        className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/15 bg-midnight-900/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:w-[520px] md:w-[580px]"
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-orange">
              <Star className="h-3.5 w-3.5 fill-current" />
              Written Client Feedback
            </span>
            <span className="rounded-full bg-bt-yellow/15 px-3 py-1 font-mono text-[10px] font-bold text-bt-yellow">
              10 / 10 Rating
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-12 sm:items-center">
            <div className="sm:col-span-7">
              <Quote className="mb-2 h-6 w-6 text-bt-orange" />
              <blockquote className="text-xs leading-relaxed text-paper-100/90 sm:text-sm">
                &ldquo;I am extremely satisfied with the final outcome! ❤️ I would confidently rate the work 10/10 for its exceptional creativity, quality, attention to detail, and dedication. The comic book turned out beautifully and everyone absolutely loved it... Thank you so much for your excellent work and effort. Highly recommended! 💯&rdquo;
              </blockquote>
              <div className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                — Gracy · Client Testimonial
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:col-span-5">
              {PROOF_DATA.clientGracyScreenshots.map((im, i) => (
                <button
                  key={`${copyTag}-${im.src}`}
                  type="button"
                  onClick={() => onOpenLightbox(gracyShotSlides, i, 'Client Feedback · Gracy')}
                  className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-midnight-950"
                >
                  <img
                    src={im.src}
                    alt={im.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-1 bottom-1 truncate rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[8px] text-paper-100">
                    {i === 0 ? 'Feedback' : 'Follow-up'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Card 3: Hope Child Cancer Care Foundation — NGO Appreciation */}
      <article
        key={`ngo-feedback-${copyTag}`}
        className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/15 bg-midnight-900/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:w-[460px]"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-blue">
              <HeartHandshake className="h-3.5 w-3.5" />
              Kozhikode, Kerala
            </span>
            <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
              20 Feb 2026
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-extrabold text-paper-50">
            Hope Child Cancer Care Foundation
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-paper-200/80 sm:text-sm">
            &ldquo;Thank you, Deekshitha, Siraj, Cibi, and Sunjay. It was truly a wonderful day. You are a real inspiration to the younger generation...&rdquo;
          </p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          {PROOF_DATA.ngoKozhikode.map((im, i) => (
            <button
              key={`${copyTag}-${im.src}`}
              type="button"
              onClick={() => onOpenLightbox(ngoSlides, i, 'NGO Feedback · Kozhikode')}
              className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-black"
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-1 bottom-1 truncate rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[8px] text-paper-100">
                {['GPS Evidence', 'Team Visit', 'Feedback'][i] || `Photo ${i + 1}`}
              </span>
            </button>
          ))}
        </div>
      </article>

      {/* Card 4: Trust Outreach & Visit — Salem */}
      <article
        key={`salem-feedback-${copyTag}`}
        className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-white/15 bg-midnight-900/95 p-6 shadow-[0_18px_50px_rgba(0,0,0,0.4)] sm:w-[460px]"
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-orange">
              <MapPin className="h-3.5 w-3.5" />
              Salem, Tamil Nadu
            </span>
            <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
              23 Feb 2026
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-extrabold text-paper-50">
            Trust Outreach &amp; Visit
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-paper-200/80 sm:text-sm">
            Outreach presentation, book distribution, and audience engagement snapshots from our Salem visit.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {PROOF_DATA.trustSalem.map((im, i) => (
            <button
              key={`${copyTag}-${im.src}`}
              type="button"
              onClick={() => onOpenLightbox(salemSlides, i, 'Trust Outreach · Salem')}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-white/12 bg-black"
            >
              <img
                src={im.src}
                alt={im.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded bg-midnight-950/80 px-2 py-0.5 font-mono text-[9px] text-paper-100">
                Visit 0{i + 1}
              </span>
            </button>
          ))}
        </div>
      </article>
    </>
  );

  return (
    <section
      id="feedback"
      className="cv-auto relative overflow-hidden border-t border-white/10 bg-charcoal-950 py-24 text-paper-50 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        {/* Header */}
        <div className="border-b border-white/10 pb-8">
          <h2 className="font-display text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-paper-50">
            Real work. <span className="text-bt-orange">Real feedback.</span>
          </h2>
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Feedback Track with Hover < > Side Buttons */}
      <div
        className="group/track relative mt-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <button
          type="button"
          onClick={() => scrollByCard(-480)}
          aria-label="Scroll feedback left"
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-midnight-950/90 text-paper-50 shadow-lg backdrop-blur transition-all duration-200 hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 sm:opacity-0 sm:group-hover/track:opacity-100 md:left-6 md:h-12 md:w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(480)}
          aria-label="Scroll feedback right"
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-midnight-950/90 text-paper-50 shadow-lg backdrop-blur transition-all duration-200 hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950 sm:opacity-0 sm:group-hover/track:opacity-100 md:right-6 md:h-12 md:w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          className="no-scrollbar flex w-full overflow-x-auto px-5 pb-4 md:px-8"
        >
          <div className="flex w-max items-stretch gap-6">
            {renderCards('single')}
          </div>
        </div>
      </div>
    </section>
  );
}
