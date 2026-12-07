import React, { useState } from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { EventMedallion, RoyalDivider } from './RoyalOrnaments';

type EventItem = (typeof weddingConfig.events)[number];

const DAY_FILTERS = [
  { id: 'all', label: 'All 5 Ceremonies' },
  { id: '16 February', label: 'Day 1 · 16 Feb' },
  { id: '17 February', label: 'Day 2 · 17 Feb' },
  { id: '18 February', label: 'Day 3 · 18 Feb' },
  { id: '19 February', label: 'Day 4 · 19 Feb' },
];

const THEME_ACCENTS: Record<string, { border: string; glow: string; label: string }> = {
  haldi: {
    border: 'border-[#D97706]/45',
    glow: 'from-[#D97706]/24 via-[#260710]/90 to-[#1D050B]',
    label: 'text-[#F5B041]',
  },
  mehendi: {
    border: 'border-[#148F77]/45',
    glow: 'from-[#0F5C5C]/30 via-[#1D0812]/90 to-[#19050B]',
    label: 'text-[#67D5C4]',
  },
  sangeet: {
    border: 'border-[#2574A9]/45',
    glow: 'from-[#123B5D]/38 via-[#1E0814]/92 to-[#19050B]',
    label: 'text-[#89C4F4]',
  },
  wedding: {
    border: 'border-[#D4AF37]/55',
    glow: 'from-[#7A1428]/42 via-[#2A0710]/92 to-[#1B050B]',
    label: 'text-[#F1D27A]',
  },
  reception: {
    border: 'border-[#B83B6F]/45',
    glow: 'from-[#6B153B]/36 via-[#250711]/92 to-[#19050B]',
    label: 'text-[#F2A7C6]',
  },
};

const EventCard: React.FC<{ event: EventItem; index: number }> = ({ event, index }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = THEME_ACCENTS[event.surfaceTheme] ?? THEME_ACCENTS.wedding;
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`group grid grid-cols-1 overflow-hidden rounded-[4px] border ${theme.border} bg-gradient-to-br ${theme.glow} lg:grid-cols-12 items-stretch shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]`}
    >
      {/* Editorial Artwork / Photography Column */}
      <div
        className={`relative min-h-[240px] sm:min-h-[290px] lg:col-span-5 overflow-hidden ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {!imgFailed ? (
          <img
            src={event.image}
            alt={`${event.title} at ${event.venue}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center p-8"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${event.accentHex}55, #1D050B 80%)`,
            }}
          >
            <EventMedallion eventId={event.id} className="h-24 w-24 text-[#EAD18A]" />
          </div>
        )}

        {/* Measured subtle contrast vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19050B]/70 via-transparent to-transparent"
        />
      </div>

      {/* Ceremony Typography & Details Column */}
      <div
        className={`flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 ${
          isReversed ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className={theme.label}>
            <EventMedallion eventId={event.id} className="h-11 w-11" />
          </div>
          <div>
            <p className={`text-xs font-medium tracking-[0.2em] ${theme.label}`}>
              {event.number}. {event.sanskritTitle}
            </p>
            <h3 className="mt-0.5 font-display text-2xl sm:text-4xl font-semibold text-[#FAF3E3]">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Clean unboxed metadata strip with typographic separators */}
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-[#D4AF37]/20 py-3.5 text-xs sm:text-sm text-[#EAD18A] tabular-nums">
          <span className="font-medium text-[#FAF3E3]">{event.date}</span>
          <span aria-hidden="true" className="text-[#D4AF37]/70">·</span>
          <span>{event.time}</span>
          <span aria-hidden="true" className="text-[#D4AF37]/70">·</span>
          <span>{event.venue}</span>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F5E6CC]/82">
          {event.description}
        </p>

        <p className="mt-5 text-xs sm:text-sm text-[#EAD18A]/85">
          <span className="text-[#F5E6CC]/60">Suggested Attire:</span> {event.dressCode}
        </p>
      </div>
    </motion.article>
  );
};

export const WeddingEvents: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState('all');

  const filteredEvents =
    selectedDay === 'all'
      ? weddingConfig.events
      : weddingConfig.events.filter((ev) => ev.date.includes(selectedDay));

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#19050B] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#D4AF37]">
            Royal Wedding Itinerary
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-gold-foil text-balance">
            Celebrations &amp; Sacred Ceremonies
          </h2>
          <RoyalDivider className="mx-auto mt-4 w-56 text-[#D4AF37]/80" />
          <p className="mt-4 text-sm sm:text-base text-[#F5E6CC]/75">
            Four days of turmeric, henna, music, sacred vows, and regal hospitality in Jaipur.
          </p>
        </motion.div>

        {/* Functional Day Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter wedding ceremonies by day"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {DAY_FILTERS.map((tab) => {
            const active = selectedDay === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(tab.id)}
                className={`min-h-[40px] cursor-pointer rounded-sm px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'border border-[#E5C469] bg-[#D4AF37] text-[#22050C]'
                    : 'border border-[#D4AF37]/30 bg-[#270811] text-[#EAD18A] hover:border-[#D4AF37]/65 hover:text-[#FAF3E3]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Ceremony Cards List */}
        <div className="mt-12 flex flex-col gap-8">
          {filteredEvents.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
