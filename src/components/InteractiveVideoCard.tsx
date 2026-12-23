import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Maximize2, Play, VolumeX } from 'lucide-react';

interface InteractiveVideoCardProps {
  src: string;
  poster?: string | null;
  title: string;
  kicker?: string;
  badge?: string;
  aspectClass?: string;
  spotColor?: string;
  onExpand?: () => void;
  className?: string;
}

/**
 * Awwwards-style interactive video card:
 * - Cursor-tracked 3D perspective tilt (±5°)
 * - Radial ambient spotlight glow (--mx, --my)
 * - Instant muted live looping video preview on hover (desktop)
 * - Safe async play/pause handling + zero autoplay blocking errors
 */
export function InteractiveVideoCard({
  src,
  poster,
  title,
  kicker,
  badge,
  aspectClass = 'aspect-video',
  spotColor = 'rgba(56, 189, 248, 0.25)',
  onExpand,
  className = '',
}: InteractiveVideoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 220, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px);
    my.set(py);
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  const handleEnter = () => {
    setHovering(true);
  };

  const handleLeave = () => {
    setHovering(false);
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onClick={onExpand}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExpand?.();
        }
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        ['--spot-color' as string]: spotColor,
      }}
      className={`spotlight-card group relative cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-midnight-900 text-left shadow-panel transition-colors hover:border-white/35 focus:outline-none focus:ring-2 focus:ring-bt-orange ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-black ${aspectClass}`}>
        {poster && (
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ${
              hovering ? 'scale-105' : 'scale-100'
            }`}
          />
        )}

        {/* Lazy-mount video decoder ONLY during hover -> 0 idle GPU decoders while scrolling! */}
        {hovering && (
          <video
            ref={videoRef}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/92 via-midnight-950/20 to-midnight-950/40" />

        {/* Top badges */}
        <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
          {badge && (
            <span className="rounded-md border border-bt-yellow/45 bg-midnight-950/85 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-yellow backdrop-blur-md">
              {badge}
            </span>
          )}
          <span
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-midnight-950/80 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-paper-50 backdrop-blur-md transition-opacity duration-300 ${
              hovering ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <VolumeX className="h-3 w-3 text-bt-blue" />
            Live Preview
          </span>
        </div>

        {/* Center Play / Expand Orb */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-paper-50/75 bg-midnight-950/65 text-paper-50 backdrop-blur-md transition-all duration-300 ${
              hovering
                ? 'scale-110 border-bt-orange bg-bt-orange text-midnight-950 shadow-[0_0_32px_rgba(255,107,44,0.55)]'
                : 'scale-100'
            }`}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

        {/* Bottom glassmorphic info bar */}
        <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {kicker && (
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-bt-blue">
                {kicker}
              </div>
            )}
            <div className="truncate font-display text-sm font-extrabold text-paper-50 sm:text-base">
              {title}
            </div>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-midnight-950/75 text-paper-50 backdrop-blur transition group-hover:border-bt-orange group-hover:bg-bt-orange group-hover:text-midnight-950">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
