import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, RoyalMandala, RoyalDivider } from './RoyalOrnaments';

interface EnvelopeProps {
  onOpenComplete: () => void;
  onStartMusic: () => void;
}

type Stage = 'closed' | 'breaking' | 'opening' | 'emerging' | 'expanding';

export const Envelope: React.FC<EnvelopeProps> = ({
  onOpenComplete,
  onStartMusic,
}) => {
  const [stage, setStage] = useState<Stage>('closed');

  const handleOpen = () => {
    if (stage !== 'closed') return;
    // Start royal instrumental music immediately inside the user click gesture
    onStartMusic();

    setStage('breaking');
    window.setTimeout(() => setStage('opening'), 420);
    window.setTimeout(() => setStage('emerging'), 1050);
    window.setTimeout(() => setStage('expanding'), 1820);
    window.setTimeout(() => onOpenComplete(), 2520);
  };

  const isOpened = stage === 'opening' || stage === 'emerging' || stage === 'expanding';
  const isEmerging = stage === 'emerging' || stage === 'expanding';
  const isExpanding = stage === 'expanding';

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-royal-velvet px-4 py-8"
      aria-label="Royal Wedding Invitation Envelope"
    >
      {/* Subtle architectural candlelight ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(212, 175, 55, 0.16) 0%, rgba(122, 20, 40, 0.22) 34%, rgba(22, 4, 9, 0.94) 78%)',
        }}
      />

      {/* Rotating golden mandala halo behind envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.14] text-[#D4AF37]"
      >
        <RoyalMandala className="h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] animate-royal-spin" />
      </div>

      {/* Perimeter gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#D4AF37]/25"
      >
        <CornerFiligree position="top-left" className="absolute -left-1 -top-1 h-10 w-10 text-[#D4AF37]/70" />
        <CornerFiligree position="top-right" className="absolute -right-1 -top-1 h-10 w-10 text-[#D4AF37]/70" />
        <CornerFiligree position="bottom-left" className="absolute -bottom-1 -left-1 h-10 w-10 text-[#D4AF37]/70" />
        <CornerFiligree position="bottom-right" className="absolute -bottom-1 -right-1 h-10 w-10 text-[#D4AF37]/70" />
      </div>

      {/* Top auspicious invocation */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: isExpanding ? 0 : 1, y: isExpanding ? -18 : 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-6 sm:mb-8 text-center"
      >
        <p className="text-xs sm:text-sm tracking-[0.26em] text-[#EAD18A]/85">
          {weddingConfig.ceremony.auspiciousInvocation}
        </p>
        <p className="mt-2 font-display text-lg sm:text-xl italic text-[#F9EED7]/80">
          A Royal Wedding Invitation
        </p>
      </motion.div>

      {/* 3D Velvet Envelope Stage */}
      <div
        className="relative z-20 flex w-full max-w-[440px] flex-col items-center"
        style={{ perspective: '1500px' }}
      >
        <motion.div
          animate={
            isExpanding
              ? { scale: 1.18, opacity: 0, y: -24 }
              : { scale: 1, opacity: 1, y: 0 }
          }
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[1.42/1] max-w-[420px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Soft grounded shadow beneath the envelope */}
          <div
            aria-hidden="true"
            className="absolute -bottom-7 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-full bg-black/70 blur-xl"
          />

          {/* Envelope Back Interior */}
          <div
            className="absolute inset-0 rounded-[4px] border border-[#D4AF37]/50"
            style={{
              background:
                'linear-gradient(155deg, #3D0A16 0%, #24050C 60%, #170308 100%)',
              boxShadow: '0 28px 65px -12px rgba(0, 0, 0, 0.85)',
            }}
          />

          {/* Emerging Royal Ivory Invitation Card */}
          <motion.div
            initial={{ y: 12, scale: 0.94, opacity: 0.95 }}
            animate={
              isExpanding
                ? { y: -115, scale: 1.38, opacity: 1 }
                : isEmerging
                  ? { y: -110, scale: 1.02, opacity: 1 }
                  : isOpened
                    ? { y: -22, scale: 0.96, opacity: 1 }
                    : { y: 12, scale: 0.94, opacity: 0.95 }
            }
            transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-4 bottom-3 top-3 z-10 flex flex-col items-center justify-center rounded-[3px] border border-[#C99B35]/70 bg-royal-parchment px-5 py-4 text-center shadow-2xl"
          >
            <div className="pointer-events-none absolute inset-2 border border-[#B88A2E]/40" />
            <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#7A1428]">
              {weddingConfig.ceremony.shortDate} · JAIPUR
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#2E0812]">
              {weddingConfig.couple.bride.firstName}{' '}
              <span className="italic font-normal text-[#A87E26]">&amp;</span>{' '}
              {weddingConfig.couple.groom.firstName}
            </h2>
            <RoyalDivider className="my-2 w-36 text-[#B88A2E]" />
            <p className="max-w-[240px] text-[11px] sm:text-xs leading-relaxed text-[#52232D]">
              Request the honour of your presence at their Royal Palace Wedding
            </p>
          </motion.div>

          {/* Envelope Front Left & Right Velvet Folds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[4px]"
          >
            {/* Left Fold */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
                background:
                  'linear-gradient(115deg, #560E21 0%, #3A0815 72%, #29050E 100%)',
                borderRight: '1px solid rgba(212, 175, 55, 0.25)',
              }}
            />
            {/* Right Fold */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
                background:
                  'linear-gradient(245deg, #560E21 0%, #3A0815 72%, #29050E 100%)',
              }}
            />
            {/* Bottom Velvet Pocket */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
                background:
                  'linear-gradient(180deg, #621126 0%, #440B1A 52%, #2D0610 100%)',
              }}
            />
            {/* Gold Filigree Border & Fold Trim */}
            <svg
              viewBox="0 0 420 296"
              fill="none"
              className="absolute inset-0 h-full w-full"
            >
              <rect
                x="6"
                y="6"
                width="408"
                height="284"
                stroke="#D4AF37"
                strokeOpacity="0.58"
                strokeWidth="1.2"
              />
              <rect
                x="12"
                y="12"
                width="396"
                height="272"
                stroke="#D4AF37"
                strokeOpacity="0.25"
                strokeWidth="0.7"
              />
              <path
                d="M2 294 L210 132 L418 294"
                stroke="#D4AF37"
                strokeOpacity="0.5"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* 3D Animated Top Envelope Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpened ? -178 : 0 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: isOpened ? 5 : 30,
            }}
            className="absolute inset-x-0 top-0 h-[62%] pointer-events-none"
          >
            {/* Flap Front Face */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, #6A1229 0%, #4C0C1D 62%, #350713 100%)',
                backfaceVisibility: 'hidden',
              }}
            >
              <svg
                viewBox="0 0 420 184"
                fill="none"
                className="h-full w-full"
              >
                <path
                  d="M4 2 L210 176 L416 2"
                  stroke="#E5C469"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                />
                <path
                  d="M24 2 L210 158 L396 2"
                  stroke="#D4AF37"
                  strokeOpacity="0.32"
                  strokeWidth="0.9"
                />
              </svg>
            </div>
            {/* Flap Back Face (Visible once opened) */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, #2D0610 0%, #4A0D1C 100%)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
              }}
            />
          </motion.div>

          {/* Personalized Antique-Gold Wax Seal (Interactive Button) */}
          <AnimatePresence>
            {(stage === 'closed' || stage === 'breaking') && (
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Break royal wax seal and open wedding invitation"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={
                  stage === 'breaking'
                    ? { scale: 1.24, opacity: 0, rotate: 14 }
                    : { scale: 1, opacity: 1, rotate: 0 }
                }
                exit={{ scale: 1.3, opacity: 0 }}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group absolute left-1/2 top-[58%] z-40 flex h-[84px] w-[84px] sm:h-[94px] sm:w-[94px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAD18A]"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, #FCE9A8 0%, #D4AF37 38%, #9A6F1C 78%, #6B4A0E 100%)',
                  boxShadow:
                    '0 10px 26px rgba(0, 0, 0, 0.72), inset 0 2px 5px rgba(255, 250, 224, 0.75), inset 0 -4px 8px rgba(74, 46, 8, 0.7)',
                }}
              >
                {/* Embossed inner wax rim */}
                <span className="flex h-[68px] w-[68px] sm:h-[76px] sm:w-[76px] items-center justify-center rounded-full border border-[#5B3B0A]/55 shadow-inner">
                  <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-[#3B1805] drop-shadow-[0_1px_0_rgba(255,244,205,0.65)]">
                    {weddingConfig.couple.initials}
                  </span>
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Editorial Coupling Caption & Primary Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: stage === 'closed' ? 1 : 0, y: stage === 'closed' ? 0 : 12 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 sm:mt-12 flex flex-col items-center text-center"
        >
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-wide text-gold-foil text-balance">
            {weddingConfig.couple.bride.firstName} &amp; {weddingConfig.couple.groom.firstName}
          </h1>
          <div className="mt-2.5 flex items-center gap-2.5 text-xs sm:text-sm text-[#EAD18A]/85">
            <span>{weddingConfig.ceremony.displayDate}</span>
            <span aria-hidden="true">·</span>
            <span>Jaipur, Rajasthan</span>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className="mt-7 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-3 rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] via-[#C99B35] to-[#A67B20] px-8 py-3 text-sm font-semibold tracking-[0.14em] text-[#24060D] shadow-[0_14px_34px_-8px_rgba(212,175,55,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAD18A] whitespace-nowrap shrink-0"
          >
            OPEN INVITATION
          </button>

          <p className="mt-3.5 text-xs text-[#F5E6CC]/65">
            Tap the golden seal or button above to enter with sound
          </p>
        </motion.div>
      </div>

      {/* Golden light bloom dissolve on final stage */}
      <AnimatePresence>
        {isExpanding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="pointer-events-none fixed inset-0 z-50"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(250, 232, 178, 0.92) 0%, rgba(182, 132, 39, 0.55) 45%, rgba(26, 5, 10, 0.95) 100%)',
            }}
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
};
