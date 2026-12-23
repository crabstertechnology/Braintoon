import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Quote, Award, GraduationCap, HeartHandshake, PackageCheck, Play } from 'lucide-react';
import { PROOF_DATA } from '../data/portfolioData';
import type { LightboxSlide } from './LightboxModal';

interface ProofSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number, badge?: string) => void;
}

export function ProofSection({ onOpenLightbox }: ProofSectionProps) {
  const [activeGracyIdx, setActiveGracyIdx] = useState(0);
  const salemSlides: LightboxSlide[] = PROOF_DATA.trustSalem.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: `Trust Outreach & Visit — 0${i + 1}`,
    meta: 'Salem, Tamil Nadu · 23 February 2026',
    caption: i === 0 ? 'Group presentation and distribution documentation.' : 'Audience-facing engagement and presentation documentation.',
  }));

  const ngoSlides: LightboxSlide[] = PROOF_DATA.ngoKozhikode.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: [
      'NGO Outreach & Visit — GPS Evidence',
      'NGO Visit — Team Documentation',
      'Feedback Evidence',
    ][i] || im.alt,
    meta: 'Hope Child Cancer Care Foundation · Kozhikode, Kerala · 20 February 2026',
  }));

  const gracyShotSlides: LightboxSlide[] = PROOF_DATA.clientGracyScreenshots.map((im, i) => ({
    src: im.src,
    alt: im.alt,
    title: i === 0 ? 'Client Feedback — Gracy (10/10 Rating)' : 'Follow-up Feedback — Gracy',
    meta: 'Delivered Client Work Documentation',
  }));

  return (
    <section
      id="proof"
      className="cv-auto relative border-t border-white/10 bg-midnight-950 py-24 text-paper-50 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        {/* Header */}
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-bt-orange">
              <Award className="h-3.5 w-3.5" />
              Field Work &amp; Proof
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-paper-50">
              Real visits. Real work. <span className="text-bt-orange">Real feedback.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-paper-200/80 md:text-base">
              Documented outreach visits, NGO engagement, finished client deliverables, direct feedback screenshots, and an academic pilot session—presented transparently without fabricated evidence.
            </p>
          </div>
        </div>

        {/* Row 1: Trust Outreach Salem + Hope Child Cancer Care Foundation */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Salem */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-orange">
                <MapPin className="h-3.5 w-3.5" />
                Salem, Tamil Nadu
              </span>
              <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
                23 Feb 2026
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-paper-50">Trust Outreach &amp; Visit</h3>
            <p className="mt-1.5 text-sm text-paper-200/75">
              Outreach presentation, distribution, and audience engagement documentation.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {PROOF_DATA.trustSalem.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  onClick={() => onOpenLightbox(salemSlides, i, 'Trust Outreach · Salem')}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/12 bg-black"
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

            {/* Honest GPS source note */}
            <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-paper-200/75">
              <strong className="font-mono text-[10px] uppercase tracking-[0.12em] text-bt-blue">
                GPS Source Record:
              </strong>{' '}
              23 Feb 2026 · 05:00 PM GMT+05:30 · Lat 11.676392°, Lon 78.142023°. The separate GPS-camera photograph binary was not included in the mounted export, so no substitute photo has been fabricated.
            </div>
          </motion.div>

          {/* Hope Child Cancer Care Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-bt-blue">
                <HeartHandshake className="h-3.5 w-3.5" />
                Kozhikode, Kerala
              </span>
              <span className="rounded-full bg-white/8 px-2.5 py-0.5 font-mono text-[10px] text-paper-200/75">
                20 Feb 2026
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-paper-50">
              Hope Child Cancer Care Foundation
            </h3>
            <p className="mt-1.5 text-sm text-paper-200/75">
              NGO outreach, GPS evidence, team visit photograph, and message-based feedback.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {PROOF_DATA.ngoKozhikode.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  onClick={() => onOpenLightbox(ngoSlides, i, 'NGO Outreach · Kozhikode')}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/12 bg-black"
                >
                  <img
                    src={im.src}
                    alt={im.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-1.5 bottom-1.5 truncate rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[9px] text-paper-100">
                    {['GPS Evidence', 'Team Visit', 'Feedback'][i] || `Photo ${i + 1}`}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Row 2: Client Work — Gracy (Full Width Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          className="mt-8 rounded-3xl border border-bt-orange/25 bg-midnight-900/90 p-6 md:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                <PackageCheck className="h-3.5 w-3.5" />
                Delivered Client Work
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-paper-50 md:text-3xl">
                Client Work — Gracy
              </h3>
              <p className="mt-1 text-sm text-paper-200/78">
                Two low-MB finished-product demo videos alongside direct client feedback screenshots.
              </p>
            </div>
            <span className="rounded-xl border border-bt-yellow/40 bg-bt-yellow/15 px-4 py-2 font-mono text-xs font-bold text-bt-yellow">
              Client Rating: 10 / 10
            </span>
          </div>

          {/* Interactive 3D Fanned Product Video Deck */}
          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border-2 border-bt-orange/45 bg-black shadow-[0_0_50px_rgba(255,107,44,0.18)]">
                <video
                  key={PROOF_DATA.clientGracyVideos[activeGracyIdx].id}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[9/12] max-h-[460px] w-full object-contain bg-black"
                >
                  <source src={PROOF_DATA.clientGracyVideos[activeGracyIdx].video} type="video/mp4" />
                </video>
                <div className="flex items-center justify-between border-t border-white/10 bg-midnight-950 px-4 py-3">
                  <div>
                    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                      Reel 0{activeGracyIdx + 1} / 0{PROOF_DATA.clientGracyVideos.length}
                    </div>
                    <div className="font-display text-sm font-bold text-paper-50">
                      {PROOF_DATA.clientGracyVideos[activeGracyIdx].title}
                    </div>
                  </div>
                  <span className="rounded-full bg-bt-orange/15 px-2.5 py-1 font-mono text-[9px] font-bold uppercase text-bt-orange">
                    Active
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {PROOF_DATA.clientGracyVideos.map((v, i) => {
                const isActive = i === activeGracyIdx;
                return (
                  <motion.button
                    key={v.id}
                    type="button"
                    whileHover={{ y: -3, scale: 1.015 }}
                    onClick={() => setActiveGracyIdx(i)}
                    className={`group relative overflow-hidden rounded-2xl border-2 text-left transition ${
                      isActive
                        ? 'border-bt-orange bg-midnight-950 shadow-[0_0_24px_rgba(255,107,44,0.28)]'
                        : 'border-white/12 bg-midnight-950/75 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div
                      className="flex aspect-[16/10] w-full flex-col justify-between p-4"
                      style={{
                        background: isActive
                          ? 'linear-gradient(135deg, rgba(255,107,44,0.26) 0%, #0B1020 68%)'
                          : 'linear-gradient(135deg, rgba(56,189,248,0.12) 0%, #090D1A 72%)',
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-bt-orange">
                          Reel 0{i + 1}
                        </span>
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                            isActive
                              ? 'bg-bt-orange text-midnight-950'
                              : 'border border-white/25 bg-midnight-950/80 text-paper-50 group-hover:border-bt-orange'
                          }`}
                        >
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        </span>
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold leading-snug text-paper-50 sm:text-base">
                          {v.title}
                        </div>
                        <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-paper-200/60">
                          {isActive ? 'Now playing in spotlight' : 'Click to load reel'}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
              <Quote className="mb-3 h-7 w-7 text-bt-orange" />
              <blockquote className="text-sm leading-relaxed text-paper-100/90 md:text-base">
                &ldquo;I am extremely satisfied with the final outcome! ❤️ I would confidently rate the work 10/10 for its exceptional creativity, quality, attention to detail, and dedication. The comic book turned out beautifully and everyone absolutely loved it. I received so many wonderful compliments, which made the experience even more special. The final result exceeded my expectations and brought our vision in anime style. Thank you so much for your excellent work and effort. Highly recommended! 💯&rdquo;
              </blockquote>
              <div className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-bt-orange">
                — Gracy · Written Client Feedback
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {PROOF_DATA.clientGracyScreenshots.map((im, i) => (
                <button
                  key={im.src}
                  type="button"
                  onClick={() => onOpenLightbox(gracyShotSlides, i, 'Client Feedback · Gracy')}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/15 bg-midnight-950"
                >
                  <img
                    src={im.src}
                    alt={im.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-1.5 bottom-1.5 rounded bg-midnight-950/85 px-1.5 py-0.5 font-mono text-[9px] text-paper-100">
                    {i === 0 ? 'Feedback Screenshot' : 'Follow-up Chat'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Row 3: Dr. N.G.P. Arts and Science College Pilot Session */}
        {PROOF_DATA.pilotNgp && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="mt-8 grid gap-8 overflow-hidden rounded-3xl border border-white/12 bg-midnight-900/85 p-6 md:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    [
                      {
                        src: PROOF_DATA.pilotNgp.src,
                        alt: PROOF_DATA.pilotNgp.alt,
                        title: 'Dr. N.G.P. Arts and Science College — Pilot Session',
                        caption: 'Classroom pilot session with students and BrainToon team.',
                      },
                    ],
                    0,
                    'College Pilot Session'
                  )
                }
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-black"
              >
                <img
                  src={PROOF_DATA.pilotNgp.src}
                  alt={PROOF_DATA.pilotNgp.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            </div>
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-blue">
                <GraduationCap className="h-4 w-4" />
                Educational Pilot Session
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-paper-50 md:text-3xl">
                Dr. N.G.P. Arts and Science College
              </h3>
              <blockquote className="mt-4 border-l-2 border-bt-blue pl-4 text-sm italic leading-relaxed text-paper-100/88 md:text-base">
                &ldquo;It was a truly wonderful and inspiring session. The three of you brought a very different kind of energy into the classroom. Your confidence, clarity, and genuine passion while sharing your journey made the students feel connected and interested. More than a session, it felt like a real conversation about ideas, courage, innovation, and taking the first step. I was especially happy to see how naturally you interacted with the students. Thank you for sharing your time, experiences, and enthusiasm with us. I sincerely wish all three of you great success in your journey ahead.&rdquo;
              </blockquote>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-paper-200/60">
                Participant / Host Feedback · Classroom Pilot
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
