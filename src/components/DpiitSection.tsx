import { motion } from 'framer-motion';
import { ShieldCheck, Maximize2, FileBadge } from 'lucide-react';
import { DPIIT_CERT } from '../data/portfolioData';
import type { LightboxSlide } from './LightboxModal';

interface DpiitSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function DpiitSection({ onOpenLightbox }: DpiitSectionProps) {
  const openCert = () => {
    onOpenLightbox(
      [
        {
          src: DPIIT_CERT,
          alt: 'BrainToon Private Limited DPIIT Certificate of Recognition — DIPP252653',
          title: 'Certificate of Recognition — DIPP252653',
          meta: 'Government of India · DPIIT · Issued 27 March 2026',
          caption:
            'Official Startup India / DPIIT recognition certificate for BrainToon Private Limited. Recognised sectors: Education and Education Technology.',
        },
      ],
      0,
      'Government of India Recognition'
    );
  };

  return (
    <section
      id="dpiit-recognition"
      className="paper-grain cv-auto relative bg-paper-100 py-24 text-bt-ink md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 rounded-[2rem] border-2 border-midnight-900 bg-paper-50 p-6 shadow-[10px_10px_0_#0B1020] md:p-10 lg:grid-cols-12 lg:items-center">
          {/* Left Certificate Info */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-700/25 bg-emerald-50 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Official Recognition · Government of India
            </div>
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-midnight-900">
              DPIIT Startup Recognition
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-bt-ink/80 md:text-base">
              BrainToon Private Limited is recognised as a startup by the Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce &amp; Industry, Government of India.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-midnight-900/12 py-5 sm:grid-cols-2">
              <div className="rounded-xl bg-paper-100 p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-midnight-900/55">
                  Certificate Number
                </dt>
                <dd className="mt-1 font-mono text-base font-bold text-midnight-900">
                  DIPP252653
                </dd>
              </div>
              <div className="rounded-xl bg-paper-100 p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-midnight-900/55">
                  Date of Issue
                </dt>
                <dd className="mt-1 font-display text-base font-bold text-midnight-900">
                  27 March 2026
                </dd>
              </div>
              <div className="rounded-xl bg-paper-100 p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-midnight-900/55">
                  Incorporation / Validity
                </dt>
                <dd className="mt-1 text-sm font-semibold text-midnight-900">
                  09 Mar 2026 – 08 Mar 2036
                </dd>
              </div>
              <div className="rounded-xl bg-paper-100 p-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-midnight-900/55">
                  Recognised Sectors
                </dt>
                <dd className="mt-1 text-sm font-semibold text-bt-orange">
                  Education · Education Technology
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-bt-ink/65">
              Recognition is valid for up to ten years from incorporation, subject to certificate conditions including turnover not exceeding ₹100 crore in any financial year.
            </p>

            <button
              type="button"
              onClick={openCert}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-midnight-900 bg-midnight-900 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-[0.12em] text-paper-50 transition hover:border-bt-orange hover:bg-bt-orange hover:text-midnight-950"
            >
              <Maximize2 className="h-4 w-4" />
              View Full Certificate
            </button>
          </div>

          {/* Right Original Certificate Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={openCert}
              aria-label="Enlarge original DPIIT certificate"
              className="group relative block w-full overflow-hidden rounded-2xl border-2 border-midnight-900/20 bg-white p-2 shadow-lg transition hover:border-bt-orange"
            >
              <img
                src={DPIIT_CERT}
                alt="Original DPIIT Certificate of Recognition DIPP252653 for BrainToon Private Limited"
                loading="lazy"
                className="w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-midnight-950/92 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-paper-50 transition-colors group-hover:bg-bt-orange group-hover:text-midnight-950">
                <FileBadge className="h-3.5 w-3.5" />
                Inspect Fullscreen
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
