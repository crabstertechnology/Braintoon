import { useRef, useState } from 'react';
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
 * 60fps interactive video card:
 * - Zero idle video decoders (video mounts only on hover)
 * - Zero spring/blur overhead on scroll
 * - GPU-composited hover scale & radial spotlight glow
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

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onClick={onExpand}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExpand?.();
        }
      }}
      style={{ ['--spot-color' as string]: spotColor }}
      className={`spotlight-card group relative cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-midnight-900 text-left shadow-lg transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-white/35 focus:outline-none focus:ring-2 focus:ring-bt-orange ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-black ${aspectClass}`}>
        {poster && (
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-300 ${
              hovering ? 'scale-105' : 'scale-100'
            }`}
          />
        )}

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

        <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
          {badge && (
            <span className="rounded-md border border-bt-yellow/45 bg-midnight-950/92 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-yellow">
              {badge}
            </span>
          )}
          <span
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-midnight-950/92 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-paper-50 transition-opacity duration-200 ${
              hovering ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <VolumeX className="h-3 w-3 text-bt-blue" />
            Live Preview
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-paper-50/80 bg-midnight-950/85 text-paper-50 transition-transform duration-200 ${
              hovering ? 'scale-110 border-bt-orange bg-bt-orange text-midnight-950' : 'scale-100'
            }`}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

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
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-midnight-950/90 text-paper-50 transition-colors group-hover:border-bt-orange group-hover:bg-bt-orange group-hover:text-midnight-950">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
