import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, MessageCircle, Send, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, RoyalDivider } from './RoyalOrnaments';

interface SubmittedRSVP {
  guestName: string;
  attending: 'yes' | 'no';
  guestCount: number;
  note: string;
  whatsappUrl: string;
  formattedMessage: string;
}

export const RSVP: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRSVP | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name so the royal host family can welcome you.');
      return;
    }

    setError('');
    const coupleNames = `${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName}`;
    const attendanceText =
      attending === 'yes'
        ? `Joyfully Attending (${guestCount} ${guestCount === 1 ? 'Guest' : 'Guests'})`
        : 'Regretfully Unable to Attend';

    const lines = [
      `Royal Wedding RSVP — ${coupleNames}`,
      `Guest Name: ${trimmedName}`,
      `Response: ${attendanceText}`,
      `Wedding Date: ${weddingConfig.ceremony.displayDate}`,
      note.trim() ? `Message / Blessings: ${note.trim()}` : '',
    ].filter(Boolean);

    const formattedMessage = lines.join('\n');
    const whatsappUrl = `https://wa.me/${weddingConfig.rsvp.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage,
    )}`;

    setSubmitted({
      guestName: trimmedName,
      attending,
      guestCount,
      note: note.trim(),
      whatsappUrl,
      formattedMessage,
    });
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-royal-parchment px-4 py-20 sm:px-8 sm:py-28 text-[#2A0710]"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#8E172E]">
            Répondez S&apos;il Vous Plaît
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#2A0710] text-balance">
            Confirm Your Royal Presence
          </h2>
          <RoyalDivider className="mx-auto mt-4 w-56 text-[#B88A2E]" />
          <p className="mt-4 text-xs sm:text-sm text-[#5A2932]">
            {weddingConfig.rsvp.deadline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="relative mt-10 rounded-[4px] border border-[#C59836]/60 bg-[#27060F] p-6 sm:p-11 text-[#FAF3E3] shadow-[0_28px_70px_-20px_rgba(39,6,15,0.55)]"
        >
          <CornerFiligree
            position="top-left"
            className="pointer-events-none absolute left-2 top-2 h-10 w-10 text-[#D4AF37]/70"
          />
          <CornerFiligree
            position="top-right"
            className="pointer-events-none absolute right-2 top-2 h-10 w-10 text-[#D4AF37]/70"
          />
          <CornerFiligree
            position="bottom-left"
            className="pointer-events-none absolute bottom-2 left-2 h-10 w-10 text-[#D4AF37]/70"
          />
          <CornerFiligree
            position="bottom-right"
            className="pointer-events-none absolute bottom-2 right-2 h-10 w-10 text-[#D4AF37]/70"
          />

          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-6">
              {/* Guest Name */}
              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block text-xs sm:text-sm font-medium tracking-[0.12em] text-[#EAD18A]"
                >
                  Guest / Family Name
                </label>
                <input
                  id="rsvp-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="e.g., Aarav & Priya Sharma"
                  autoComplete="name"
                  className="mt-2 w-full min-h-[46px] rounded-sm border border-[#D4AF37]/40 bg-[#1B050B] px-4 py-3 text-sm text-[#FAF3E3] placeholder:text-[#F5E6CC]/40 focus:border-[#EAD18A] focus:outline-none"
                />
                {error && (
                  <p role="alert" className="mt-2 text-xs text-[#FCA5A5]">
                    {error}
                  </p>
                )}
              </div>

              {/* Attending / Not Attending Selector */}
              <div>
                <span className="block text-xs sm:text-sm font-medium tracking-[0.12em] text-[#EAD18A]">
                  Will You Be Attending?
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setAttending('yes')}
                    aria-pressed={attending === 'yes'}
                    className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-4 py-3 text-xs sm:text-sm font-medium transition-colors ${
                      attending === 'yes'
                        ? 'border-[#E5C469] bg-[#D4AF37] text-[#22050C]'
                        : 'border-[#D4AF37]/35 bg-[#1B050B] text-[#F5E6CC] hover:border-[#D4AF37]/70'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>Joyfully Attending</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttending('no')}
                    aria-pressed={attending === 'no'}
                    className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-4 py-3 text-xs sm:text-sm font-medium transition-colors ${
                      attending === 'no'
                        ? 'border-[#E5C469] bg-[#D4AF37] text-[#22050C]'
                        : 'border-[#D4AF37]/35 bg-[#1B050B] text-[#F5E6CC] hover:border-[#D4AF37]/70'
                    }`}
                  >
                    <X className="h-4 w-4" />
                    <span>Regretfully Unable</span>
                  </button>
                </div>
              </div>

              {/* Number of Attendees */}
              {attending === 'yes' && (
                <div>
                  <label
                    htmlFor="rsvp-guest-count"
                    className="block text-xs sm:text-sm font-medium tracking-[0.12em] text-[#EAD18A]"
                  >
                    Number of Guests Attending
                  </label>
                  <select
                    id="rsvp-guest-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="mt-2 w-full min-h-[46px] cursor-pointer rounded-sm border border-[#D4AF37]/40 bg-[#1B050B] px-4 py-3 text-sm text-[#FAF3E3] focus:border-[#EAD18A] focus:outline-none tabular-nums"
                  >
                    {Array.from(
                      { length: weddingConfig.rsvp.maxGuestsPerInvite },
                      (_, i) => i + 1,
                    ).map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Optional Blessings Note */}
              <div>
                <label
                  htmlFor="rsvp-note"
                  className="block text-xs sm:text-sm font-medium tracking-[0.12em] text-[#EAD18A]"
                >
                  Blessings or Dietary Preferences (Optional)
                </label>
                <textarea
                  id="rsvp-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share your warm wishes for the couple or any travel arrival notes..."
                  className="mt-2 w-full rounded-sm border border-[#D4AF37]/40 bg-[#1B050B] px-4 py-3 text-sm text-[#FAF3E3] placeholder:text-[#F5E6CC]/40 focus:border-[#EAD18A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] to-[#B08324] px-6 py-3 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#22050C] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                <span>PREPARE WHATSAPP RSVP</span>
              </button>

              <p className="text-center text-xs leading-relaxed text-[#F5E6CC]/60">
                Direct WhatsApp RSVP mode — prepares a pre-filled WhatsApp message for the wedding
                hosts. No external database storage is active in this template preview.
              </p>
            </form>
          ) : (
            <div className="relative z-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#E5C469] bg-[#D4AF37]/20 text-[#EAD18A]">
                <Check className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-gold-foil">
                Thank You, {submitted.guestName}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F5E6CC]/80">
                Your royal RSVP message is ready. Send it directly to the host family on WhatsApp:
              </p>

              <pre className="mt-5 whitespace-pre-wrap rounded-sm border border-[#D4AF37]/30 bg-[#1A040A] p-4 text-left font-sans text-xs sm:text-sm leading-relaxed text-[#EAD18A]">
                {submitted.formattedMessage}
              </pre>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={submitted.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] to-[#B08324] px-6 py-3 text-xs sm:text-sm font-semibold tracking-[0.1em] text-[#22050C] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#D4AF37]/45 bg-[#1B050B] px-5 py-3 text-xs sm:text-sm font-medium text-[#FAF3E3] transition-colors hover:border-[#EAD18A] whitespace-nowrap shrink-0"
                >
                  {copied ? <Check className="h-4 w-4 text-[#EAD18A]" /> : <Copy className="h-4 w-4 text-[#EAD18A]" />}
                  <span>{copied ? 'Copied' : 'Copy RSVP Text'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="mt-5 cursor-pointer text-xs text-[#EAD18A]/80 underline underline-offset-4 hover:text-[#FAF3E3]"
              >
                Edit RSVP Details
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
