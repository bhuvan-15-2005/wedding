import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, RoyalDivider, RoyalMandala } from './RoyalOrnaments';

interface PortraitFrameProps {
  src: string;
  alt: string;
  firstName: string;
  fullName: string;
  roleLabel: string;
  title: string;
  parents: string;
  origin: string;
  bio: string;
  direction: 'left' | 'right';
}

const PortraitFrame: React.FC<PortraitFrameProps> = ({
  src,
  alt,
  firstName,
  fullName,
  roleLabel,
  title,
  parents,
  origin,
  bio,
  direction,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, delay: direction === 'left' ? 0.05 : 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center"
    >
      {/* Mughal Arch Framed Portrait Container */}
      <div className="group relative w-full max-w-[340px] p-3">
        <CornerFiligree
          position="top-left"
          className="pointer-events-none absolute left-0 top-0 h-9 w-9 text-[#B88A2E]"
        />
        <CornerFiligree
          position="top-right"
          className="pointer-events-none absolute right-0 top-0 h-9 w-9 text-[#B88A2E]"
        />
        <CornerFiligree
          position="bottom-left"
          className="pointer-events-none absolute bottom-0 left-0 h-9 w-9 text-[#B88A2E]"
        />
        <CornerFiligree
          position="bottom-right"
          className="pointer-events-none absolute bottom-0 right-0 h-9 w-9 text-[#B88A2E]"
        />

        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[170px] rounded-b-[4px] border border-[#C59836]/70 bg-[#2C0811] shadow-[0_24px_50px_-16px_rgba(44,8,17,0.38)]">
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#4A0D1C] to-[#23060D] px-6 text-center text-[#EAD18A]">
              <RoyalMandala className="mb-3 h-20 w-20 opacity-45" />
              <span className="font-display text-3xl font-semibold">{firstName}</span>
              <span className="mt-1 text-xs text-[#F5E6CC]/70">
                Replace portrait in public{src}
              </span>
            </div>
          )}

          {/* Subtle warm champagne inner rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-t-[160px] rounded-b-[2px] border border-[#EAD18A]/40"
          />
        </div>
      </div>

      {/* Editorial Biographical Details */}
      <div className="mt-6 max-w-sm">
        <p className="text-xs font-medium tracking-[0.2em] text-[#8E172E]">
          {roleLabel} · {origin}
        </p>
        <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#2A0710]">
          {fullName}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#6E3B42]">
          <span className="italic">{title}</span> {parents}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#462129]">{bio}</p>
      </div>
    </motion.article>
  );
};

export const CoupleSection: React.FC = () => {
  const { bride, groom, storyHeadline, storyMessage } = weddingConfig.couple;

  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-royal-parchment px-4 py-20 sm:px-8 sm:py-28 text-[#2A0710]"
    >
      {/* Subtle architectural top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C59836]/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] text-[#8E172E]">
            The Royal Union
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#2A0710] text-balance">
            Meet the Bride &amp; Groom
          </h2>
          <RoyalDivider className="mx-auto mt-4 w-56 text-[#B88A2E]" />
        </motion.div>

        {/* Portraits + Animated Ornamental Heart Centerpiece */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
          <PortraitFrame
            src={bride.photo}
            alt={`Portrait of the Bride, ${bride.fullName}`}
            firstName={bride.firstName}
            fullName={bride.fullName}
            roleLabel="The Bride"
            title={bride.title}
            parents={bride.parents}
            origin={bride.origin}
            bio={bride.bio}
            direction="left"
          />

          {/* Center Animated Heart Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center justify-center py-2"
          >
            <div className="relative flex h-28 w-28 items-center justify-center">
              <RoyalMandala className="absolute inset-0 h-28 w-28 text-[#C59836]/55 animate-royal-spin" />
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#C59836]/70 bg-[#FAF3E3] shadow-md"
              >
                <Heart className="h-6 w-6 fill-[#8E172E] text-[#8E172E]" />
              </motion.div>
            </div>
            <span className="mt-2 font-display text-xl italic text-[#8E172E]">
              {weddingConfig.couple.initials}
            </span>
          </motion.div>

          <PortraitFrame
            src={groom.photo}
            alt={`Portrait of the Groom, ${groom.fullName}`}
            firstName={groom.firstName}
            fullName={groom.fullName}
            roleLabel="The Groom"
            title={groom.title}
            parents={groom.parents}
            origin={groom.origin}
            bio={groom.bio}
            direction="right"
          />
        </div>

        {/* Romantic Story Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="mx-auto mt-16 max-w-3xl border-t border-[#C59836]/35 pt-10 text-center"
        >
          <h3 className="font-display text-2xl sm:text-3xl italic font-semibold text-[#5A0E22]">
            {storyHeadline}
          </h3>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A222A]">
            {storyMessage}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
