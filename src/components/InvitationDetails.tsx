import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, RoyalArchHeader, RoyalDivider, RoyalMandala } from './RoyalOrnaments';

export const InvitationDetails: React.FC = () => {
  const { couple, ceremony, venue } = weddingConfig;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-royal-velvet px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Soft ambient mandala behind invitation card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D4AF37] opacity-[0.07]"
      >
        <RoyalMandala className="h-[640px] w-[640px] animate-royal-spin" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[4px] border border-[#D4AF37]/55 bg-[#2A0710]/92 px-6 py-12 sm:px-14 sm:py-16 text-center shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]"
        >
          {/* Inner ornamental border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#D4AF37]/25"
          />

          <CornerFiligree
            position="top-left"
            className="pointer-events-none absolute left-3 top-3 sm:left-5 sm:top-5 h-12 w-12 text-[#D4AF37]/80"
          />
          <CornerFiligree
            position="top-right"
            className="pointer-events-none absolute right-3 top-3 sm:right-5 sm:top-5 h-12 w-12 text-[#D4AF37]/80"
          />
          <CornerFiligree
            position="bottom-left"
            className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 h-12 w-12 text-[#D4AF37]/80"
          />
          <CornerFiligree
            position="bottom-right"
            className="pointer-events-none absolute bottom-3 right-3 sm:bottom-5 sm:right-5 h-12 w-12 text-[#D4AF37]/80"
          />

          <div className="relative z-10 flex flex-col items-center">
            <RoyalArchHeader className="h-12 w-36 text-[#E5C469]" />

            <p className="mt-3 text-sm tracking-[0.24em] text-[#EAD18A]">
              {ceremony.auspiciousInvocation}
            </p>
            <p className="mt-2 max-w-lg text-xs sm:text-sm italic text-[#F5E6CC]/75">
              {ceremony.blessingSubtitle}
            </p>

            <RoyalDivider className="my-7 w-64 text-[#D4AF37]/75" />

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#F5E6CC]/85">
              {ceremony.invitationLead}
            </p>

            {/* Bride & Parents */}
            <div className="mt-8">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-gold-foil text-balance">
                {couple.bride.fullName}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#EAD18A]/85">
                <span className="italic text-[#F5E6CC]/70">{couple.bride.title}</span>{' '}
                {couple.bride.parents}
              </p>
            </div>

            <div className="my-5 font-display text-2xl sm:text-3xl italic text-[#D4AF37]">
              with
            </div>

            {/* Groom & Parents */}
            <div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-gold-foil text-balance">
                {couple.groom.fullName}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#EAD18A]/85">
                <span className="italic text-[#F5E6CC]/70">{couple.groom.title}</span>{' '}
                {couple.groom.parents}
              </p>
            </div>

            <RoyalDivider className="my-8 w-64 text-[#D4AF37]/75" />

            {/* Structured Ceremonial Details Grid */}
            <div className="grid w-full max-w-2xl grid-cols-1 gap-6 border-y border-[#D4AF37]/25 py-7 sm:grid-cols-3 sm:gap-4">
              <div>
                <p className="text-xs tracking-[0.18em] text-[#D4AF37]">Wedding Date</p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#FAF3E3]">
                  {ceremony.displayDate}
                </p>
              </div>
              <div className="sm:border-x sm:border-[#D4AF37]/25 sm:px-4">
                <p className="text-xs tracking-[0.18em] text-[#D4AF37]">Muhurat &amp; Time</p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#FAF3E3]">
                  {ceremony.muhuratTime}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-[#D4AF37]">Royal Venue</p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#FAF3E3]">
                  {venue.name}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-xs sm:text-sm text-[#EAD18A]/85">
              {venue.wing} · {venue.addressLine1}, {venue.addressLine2}
            </p>

            {/* Personal Family Message */}
            <blockquote className="mt-8 max-w-2xl font-display text-lg sm:text-xl italic leading-relaxed text-[#FAF3E3]/90">
              “{ceremony.personalMessage}”
            </blockquote>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
