import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, Building2 } from 'lucide-react';
import { BRAND_LOGO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const copy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-midnight-950 pt-24 text-paper-50"
    >
      {/* Top diagonal orange line accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-bt-orange via-bt-yellow to-bt-blue" />

      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 pb-20 lg:grid-cols-12 lg:items-end">
          {/* Left Dramatic Call to Action */}
          <div className="lg:col-span-7">
            <div className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-bt-orange">
              Contact · BrainToon Private Limited
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="font-display text-[clamp(2.5rem,6vw,5.2rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-paper-50"
            >
              LET&apos;S BUILD
              <span className="block text-stroke-paper">SOMETHING</span>
              <span className="block text-bt-orange">WORTH</span>
              <span className="block">REMEMBERING.</span>
            </motion.h2>
            <p className="mt-6 max-w-lg text-base text-paper-200/80">
              Collaborations across educational storytelling, original IP, custom comics &amp; manga, 2D animation, interactive visual novels, and EdTech pilots.
            </p>
          </div>

          {/* Right Functional Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-midnight-900/90 p-5 transition hover:border-bt-orange">
              <a href="mailto:braintoon.edu@gmail.com" className="group flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bt-orange text-midnight-950">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/55">
                    Email
                  </span>
                  <span className="block truncate font-display text-base font-bold text-paper-50 group-hover:text-bt-orange md:text-lg">
                    braintoon.edu@gmail.com
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copy('braintoon.edu@gmail.com', 'email')}
                aria-label="Copy email address"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-100 transition hover:border-bt-orange hover:text-bt-orange"
              >
                {copied === 'email' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-midnight-900/90 p-5 transition hover:border-bt-blue">
              <a href="tel:+919345359539" className="group flex min-w-0 flex-1 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bt-blue text-midnight-950">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/55">
                    Phone
                  </span>
                  <span className="block font-display text-base font-bold text-paper-50 group-hover:text-bt-blue md:text-lg">
                    +91 93453 59539
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copy('+919345359539', 'phone')}
                aria-label="Copy phone number"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-100 transition hover:border-bt-blue hover:text-bt-blue"
              >
                {copied === 'phone' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            {/* Address & CIN */}
            <div className="rounded-2xl border border-white/12 bg-midnight-900/60 p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-bt-yellow" />
                <address className="not-italic text-sm leading-relaxed text-paper-200/85">
                  No.301, 2nd Floor, Dr. N.G.P. BBC, G Block, Kalapatti, Coimbatore – 641048, Tamil Nadu, India.
                </address>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3.5 font-mono text-[11px] text-paper-200/70">
                <Building2 className="h-3.5 w-3.5 text-bt-orange" />
                <span>CIN: U85500TZ2026PTC038240</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Studio Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <img src={BRAND_LOGO} alt="BrainToon logo" className="h-8 w-8 rounded-lg object-contain" />
            <div>
              <div className="font-display text-xs font-extrabold tracking-[0.14em] text-paper-50">
                BRAINTOON PRIVATE LIMITED
              </div>
              <div className="font-mono text-[10px] tracking-[0.16em] text-paper-200/55">
                World of Imagination · Knowledge → Story → Visual Experience
              </div>
            </div>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-paper-200/75 transition hover:text-bt-orange"
          >
            Back to top
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
