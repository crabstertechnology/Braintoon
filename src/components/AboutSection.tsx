import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Eye, Lightbulb, Sparkles, Target } from 'lucide-react';
import { HERO_SHOWCASE } from '../data/portfolioData';

const PILLARS = [
  {
    label: 'Foundation',
    title: 'Knowledge',
    icon: Lightbulb,
    color: '#38BDF8',
    text: 'Ideas, curricula, science, history and real-world questions gain depth when grounded in clarity and curiosity.',
  },
  {
    label: 'Narrative',
    title: 'Story',
    icon: BookOpen,
    color: '#FF6B2C',
    text: 'Characters, stakes, dialogue and narrative pacing transform abstract information into journeys people care about.',
  },
  {
    label: 'Experience',
    title: 'Visual Experience',
    icon: Sparkles,
    color: '#FACC15',
    text: 'Comics, manga, illustration, and learning products give every concept a vivid, unforgettable form.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="paper-grain cv-auto relative bg-paper-100 py-24 text-bt-ink md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy: Who We Are */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.3rem,4.6vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-midnight-900">
              Learning should be <span className="font-serif font-normal italic text-bt-orange">experienced,</span> not merely explained.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-bt-ink/82 md:text-lg">
              <strong>BrainToon Private Limited</strong> is a visual storytelling and EdTech company developing educational comics, illustrations, and learning products at the intersection of knowledge, story, and visual media.
            </p>
            <p className="mt-4 text-base leading-relaxed text-bt-ink/76">
              From syllabus-aligned educomics and regional folklore across five Indian languages to illustrated learning editions and custom client publications, we build original stories made to stick in young minds.
            </p>
          </div>

          {/* Right Studio Key Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border-2 border-midnight-900 bg-midnight-900 p-2 shadow-[10px_10px_0_#FF6B2C]">
              <img
                src={HERO_SHOWCASE}
                alt="BrainToon World of Imagination illustration showing characters stepping from textbooks into manga, stories, and visual learning"
                loading="lazy"
                className="aspect-[3/2] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="mt-3 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-midnight-900/55">
              Original BrainToon Studio Key Artwork
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-3xl border-2 border-midnight-900 bg-paper-50 p-7 shadow-[6px_6px_0_#FF6B2C] md:p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bt-orange text-midnight-950">
                <Target className="h-5 w-5" />
              </span>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                  Purpose &amp; Direction
                </div>
                <h3 className="font-display text-2xl font-extrabold text-midnight-900">
                  Our Mission
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-bt-ink/82 md:text-base">
              To turn complex educational concepts, real-world awareness, and cultural stories into vivid visual experiences—helping learners read with curiosity, understand deeply, and remember effortlessly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border-2 border-midnight-900 bg-midnight-900 p-7 text-paper-50 shadow-[6px_6px_0_#38BDF8] md:p-8"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bt-blue text-midnight-950">
                <Eye className="h-5 w-5" />
              </span>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-blue">
                  Long-Term Horizon
                </div>
                <h3 className="font-display text-2xl font-extrabold text-paper-50">
                  Our Vision
                </h3>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-paper-200/85 md:text-base">
              To build a trusted World of Imagination across print, digital learning, and visual media—where every textbook concept, regional story, and big idea finds a timeless illustrated home.
            </p>
          </motion.div>
        </div>

        {/* Core Philosophy: Knowledge -> Story -> Visual Experience */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative flex flex-col rounded-2xl border-2 border-midnight-900/15 bg-paper-50 p-7 transition hover:border-midnight-900 hover:shadow-[6px_6px_0_#0B1020]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-midnight-950"
                  style={{ backgroundColor: p.color }}
                >
                  <p.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-midnight-900/45">
                  {p.label}
                </span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-midnight-900">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-bt-ink/78">{p.text}</p>

              {idx < 2 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border-2 border-midnight-900 bg-bt-orange text-midnight-950 md:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
