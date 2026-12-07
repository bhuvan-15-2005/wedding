import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalDivider } from './RoyalOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isComplete: false };
}

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(weddingConfig.ceremony.weddingDateISO),
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingConfig.ceremony.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-royal-parchment px-4 py-20 sm:px-8 sm:py-24 text-[#2A0710]"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#8E172E]">
            Counting Down to the Sacred Muhurat
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#2A0710] text-balance">
            Until Forever Begins
          </h2>
          <RoyalDivider className="mx-auto mt-4 w-56 text-[#B88A2E]" />
        </motion.div>

        {timeLeft.isComplete ? (
          <p className="mt-10 font-display text-2xl sm:text-4xl italic text-[#7A1428]">
            The Royal Wedding Celebrations Have Begun!
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="relative flex flex-col items-center justify-center rounded-[4px] border border-[#C59836]/60 bg-[#280710] px-4 py-7 sm:py-9 shadow-[0_20px_44px_-16px_rgba(40,7,16,0.45)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-[#D4AF37]/25"
                />
                <div className="relative h-14 sm:h-16 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={unit.value}
                      initial={{ y: -14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 14, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-4xl sm:text-6xl font-semibold text-gold-foil tabular-nums"
                    >
                      {unit.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="mt-2 text-xs sm:text-sm tracking-[0.2em] text-[#EAD18A]/85">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <p className="mt-8 text-xs sm:text-sm text-[#5A2932]">
          {weddingConfig.ceremony.displayDate} · {weddingConfig.ceremony.muhuratTime}
        </p>
      </div>
    </section>
  );
};
