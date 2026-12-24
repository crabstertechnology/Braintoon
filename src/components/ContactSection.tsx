import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_LOGO, BUY_WHATSAPP_NUMBER } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState('Educational Comics');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const copy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const buildSummary = () =>
    `Hello BrainToon Team,\n\nName: ${name || 'Visitor'}\nContact: ${contactInfo || 'Not provided'}\nEnquiry Topic: ${topic}\n\nMessage:\n${message || 'I would like to know more about BrainToon products and services.'}`;

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = buildSummary();
    const waUrl = `https://wa.me/${BUY_WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmittedNote('Opening WhatsApp enquiry with your details pre-filled.');
    window.setTimeout(() => setSubmittedNote(null), 5000);
  };

  const handleEmailEnquiry = () => {
    const subject = `BrainToon Enquiry — ${topic}`;
    const body = buildSummary();
    window.location.href = `mailto:braintoon.edu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-midnight-950 pt-24 text-paper-50"
    >
      {/* Top accent bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-bt-orange via-bt-yellow to-bt-blue" />

      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 pb-20 lg:grid-cols-12 lg:items-start">
          {/* Left Dramatic Call to Action & Contact Info */}
          <div className="lg:col-span-6">
            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-paper-50"
            >
              LET&apos;S BUILD
              <span className="block text-stroke-paper">SOMETHING</span>
              <span className="block text-bt-orange">WORTH</span>
              <span className="block">REMEMBERING.</span>
            </motion.h2>
            <p className="mt-6 max-w-lg text-base text-paper-200/80">
              Reach out for educational comics, custom illustrations, learning products, bulk school editions, or studio collaborations.
            </p>

            {/* Contact Cards */}
            <div className="mt-8 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-midnight-900/90 p-4 transition hover:border-bt-orange">
                <a href="mailto:braintoon.edu@gmail.com" className="group flex min-w-0 flex-1 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bt-orange text-midnight-950">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/55">
                      Email
                    </span>
                    <span className="block truncate font-display text-base font-bold text-paper-50 group-hover:text-bt-orange">
                      braintoon.edu@gmail.com
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copy('braintoon.edu@gmail.com', 'email')}
                  aria-label="Copy email address"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-100 transition hover:border-bt-orange hover:text-bt-orange"
                >
                  {copied === 'email' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-midnight-900/90 p-4 transition hover:border-bt-blue">
                <a href="tel:+919345359539" className="group flex min-w-0 flex-1 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bt-blue text-midnight-950">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-paper-200/55">
                      Phone
                    </span>
                    <span className="block font-display text-base font-bold text-paper-50 group-hover:text-bt-blue">
                      +91 93453 59539
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => copy('+919345359539', 'phone')}
                  aria-label="Copy phone number"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-paper-100 transition hover:border-bt-blue hover:text-bt-blue"
                >
                  {copied === 'phone' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Address & CIN */}
              <div className="rounded-2xl border border-white/12 bg-midnight-900/60 p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-bt-yellow" />
                  <address className="not-italic text-sm leading-relaxed text-paper-200/85">
                    No.301, 2nd Floor, Dr. N.G.P. BBC, G Block, Kalapatti, Coimbatore – 641048, Tamil Nadu, India.
                  </address>
                </div>
                <div className="mt-3.5 flex items-center gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-paper-200/70">
                  <Building2 className="h-3.5 w-3.5 text-bt-orange" />
                  <span>CIN: U85500TZ2026PTC038240</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleEnquirySubmit}
              className="rounded-3xl border border-white/15 bg-midnight-900/90 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] md:p-8"
            >
              <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bt-orange/20 text-bt-orange">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-bt-orange">
                    Quick Enquiry
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-paper-50">
                    Send Us an Enquiry
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper-200/75"
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-white/15 bg-midnight-950 px-4 py-3 text-sm text-paper-50 placeholder:text-paper-200/35 focus:border-bt-orange focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper-200/75"
                    >
                      Email or Phone
                    </label>
                    <input
                      id="enquiry-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="you@example.com / +91..."
                      className="w-full rounded-xl border border-white/15 bg-midnight-950 px-4 py-3 text-sm text-paper-50 placeholder:text-paper-200/35 focus:border-bt-orange focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-topic"
                    className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper-200/75"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="enquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-midnight-950 px-4 py-3 text-sm text-paper-50 focus:border-bt-orange focus:outline-none"
                  >
                    <option value="Educational Comics">Educational Comics</option>
                    <option value="Illustrations">Illustrations</option>
                    <option value="Learning Products">Learning Products &amp; Book Orders</option>
                    <option value="School / Bulk Pilot">School / Institutional Pilot</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-paper-200/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the products, comics, or collaboration you have in mind..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-midnight-950 px-4 py-3 text-sm text-paper-50 placeholder:text-paper-200/35 focus:border-bt-orange focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-bt-orange bg-bt-orange px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-[0.12em] text-midnight-950 shadow-[4px_4px_0_#FCF9F3] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                  >
                    <Send className="h-4 w-4" />
                    Send WhatsApp Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailEnquiry}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-paper-100 transition hover:border-bt-blue hover:text-bt-blue"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email
                  </button>
                </div>

                {submittedNote && (
                  <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs text-emerald-300">
                    {submittedNote}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Studio Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 overflow-hidden rounded-lg border border-white/15 bg-midnight-900/80 p-1">
              <img src={BRAND_LOGO} alt="BrainToon logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display text-xs font-extrabold tracking-[0.14em] text-paper-50">
                BRAINTOON PRIVATE LIMITED
              </div>
              <div className="font-mono text-[10px] tracking-[0.16em] text-paper-200/55">
                World of Imagination · Knowledge · Story · Visuals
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
