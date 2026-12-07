import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Phone, Plane } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, RoyalDivider } from './RoyalOrnaments';

export const VenueSection: React.FC = () => {
  const { venue } = weddingConfig;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-royal-velvet px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#D4AF37]">
            The Royal Destination
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-gold-foil text-balance">
            {venue.name}
          </h2>
          <RoyalDivider className="mx-auto mt-4 w-56 text-[#D4AF37]/80" />
        </motion.div>

        {/* Two-Column Balanced Venue Showcase & Map */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left: Palace Venue Photography + Address Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="relative flex flex-col overflow-hidden rounded-[4px] border border-[#D4AF37]/45 bg-[#26060F] lg:col-span-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1D050B]">
              {!imgFailed ? (
                <img
                  src={venue.image}
                  alt={venue.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#4A0D1C] to-[#1A050A] p-8 text-center">
                  <span className="font-display text-2xl text-[#EAD18A]">{venue.name}</span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#26060F] via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                  {venue.wing}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#FAF3E3]">
                  {venue.name}
                </h3>

                <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-[#F5E6CC]/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <p>
                    {venue.addressLine1}
                    <br />
                    {venue.addressLine2}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5 border-t border-[#D4AF37]/20 pt-5 text-xs sm:text-sm text-[#EAD18A]/85">
                  <p className="flex items-center gap-2.5">
                    <Plane className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{venue.nearestAirport}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>Royal Hospitality Desk: {venue.hospitalityDesk}</span>
                  </p>
                </div>

                <p className="mt-4 text-xs sm:text-sm italic text-[#F5E6CC]/70">
                  {venue.conciergeNote}
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] to-[#B08324] px-7 py-3 text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#22050C] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Navigation className="h-4 w-4" />
                  <span>GET DIRECTIONS</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Google Maps Embed inside Royal Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[4px] border border-[#D4AF37]/45 bg-[#26060F] p-3 lg:col-span-6"
          >
            <CornerFiligree
              position="top-left"
              className="pointer-events-none absolute left-1 top-1 z-10 h-9 w-9 text-[#D4AF37]"
            />
            <CornerFiligree
              position="top-right"
              className="pointer-events-none absolute right-1 top-1 z-10 h-9 w-9 text-[#D4AF37]"
            />
            <CornerFiligree
              position="bottom-left"
              className="pointer-events-none absolute bottom-1 left-1 z-10 h-9 w-9 text-[#D4AF37]"
            />
            <CornerFiligree
              position="bottom-right"
              className="pointer-events-none absolute bottom-1 right-1 z-10 h-9 w-9 text-[#D4AF37]"
            />

            <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-[2px] border border-[#D4AF37]/30 bg-[#1B060C]">
              <iframe
                title={`Google Maps location for ${venue.name}`}
                src={venue.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
