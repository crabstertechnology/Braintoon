import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO } from '../data/portfolioData';

const NAV_ITEMS = [
  { href: '#work', label: 'Archive' },
  { href: '#orbit-zero', label: 'Orbit Zero' },
  { href: '#technology', label: 'Tech' },
  { href: '#motion', label: 'Motion' },
  { href: '#outreach', label: 'Outreach' },
  { href: '#proof', label: 'Proof' },
  { href: '#about', label: 'About' },
  { href: '#capabilities', label: 'Craft' },
  { href: '#dpiit-recognition', label: 'DPIIT' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Zero-reflow IntersectionObserver for active nav pill (no offsetTop layout thrash!)
    const ids = ['home', ...NAV_ITEMS.map((i) => i.href.slice(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-midnight-950/88 py-2.5 backdrop-blur-xl shadow-lg shadow-black/25'
          : 'bg-gradient-to-b from-midnight-950/80 via-midnight-950/35 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 md:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-white/15 bg-midnight-900/80 p-1 transition group-hover:border-bt-orange">
            <img
              src={BRAND_LOGO}
              alt="BrainToon logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <div className="font-display text-sm font-extrabold tracking-[0.14em] text-paper-50">
              BRAINTOON
            </div>
            <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-bt-orange">
              World of Imagination
            </div>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-midnight-900/65 px-2 py-1.5 backdrop-blur-md xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] transition ${
                  isActive
                    ? 'text-midnight-950'
                    : 'text-paper-100/80 hover:text-paper-50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-bt-orange"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#work"
            className="hidden rounded-full border border-bt-orange/60 bg-bt-orange/15 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-bt-orange transition hover:bg-bt-orange hover:text-midnight-950 sm:inline-flex"
          >
            27 Books
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-midnight-900/80 text-paper-50 transition hover:border-bt-orange xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="border-b border-white/10 bg-midnight-950/95 px-5 pb-6 pt-3 backdrop-blur-xl xl:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-paper-100 transition hover:border-bt-orange hover:text-bt-orange"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
