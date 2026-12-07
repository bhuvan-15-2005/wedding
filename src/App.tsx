import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Share2, X, MailOpen } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import { Envelope } from './components/Envelope';
import { PalaceEntrance } from './components/PalaceEntrance';
import { CoupleSection } from './components/CoupleSection';
import { InvitationDetails } from './components/InvitationDetails';
import { WeddingEvents } from './components/WeddingEvents';
import { Countdown } from './components/Countdown';
import { VenueSection } from './components/VenueSection';
import { RSVP } from './components/RSVP';
import { MusicPlayer } from './components/MusicPlayer';
import { AmbientPetals } from './components/AmbientPetals';
import { RoyalDivider } from './components/RoyalOrnaments';
import { royalAudioEngine } from './utils/royalAudioEngine';

const NAV_LINKS = [
  { href: '#couple', label: 'Couple' },
  { href: '#invitation', label: 'Invitation' },
  { href: '#events', label: 'Events' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(weddingConfig.music.defaultVolume);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    return () => {
      royalAudioEngine.dispose();
    };
  }, []);

  const handleStartMusic = () => {
    void royalAudioEngine.start().then((started) => {
      setIsMusicPlaying(started);
    });
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      royalAudioEngine.stop();
      setIsMusicPlaying(false);
    } else {
      handleStartMusic();
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    royalAudioEngine.setVolume(nextVol);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHasEntered(false);
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${weddingConfig.rsvp.shareMessagePrefix}\n\nExplore the Royal Wedding Invitation: ${
      typeof window !== 'undefined' ? window.location.href : ''
    }`,
  )}`;

  return (
    <div className="relative min-h-screen bg-[#1A050A] text-[#FAF3E3]">
      {/* Subtle Ambient Floating Rose/Marigold Petals & Golden Dust */}
      <AmbientPetals density={hasEntered ? 'page' : 'intro'} />

      {/* Stage 1: Full-Screen Luxury Velvet Envelope Introduction */}
      <AnimatePresence>
        {!hasEntered && (
          <Envelope
            onStartMusic={handleStartMusic}
            onOpenComplete={() => setHasEntered(true)}
          />
        )}
      </AnimatePresence>

      {/* Clean 3-Zone Top Bar Contract (Shown after entering the invitation) */}
      {hasEntered && (
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="fixed inset-x-0 top-0 z-30 border-b border-[#D4AF37]/25 bg-[#1B050B]/92"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-8">
            {/* Zone 1: Single-line Couple Wordmark */}
            <a
              href="#palace-entrance"
              className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-gold-foil whitespace-nowrap shrink-0"
            >
              {weddingConfig.couple.bride.firstName} &amp; {weddingConfig.couple.groom.firstName}
            </a>

            {/* Zone 2: 5 Concise Single-Line Nav Links */}
            <nav
              aria-label="Primary invitation navigation"
              className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-[#F5E6CC]/85"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#EAD18A] hover:underline underline-offset-8 decoration-[#D4AF37]/70 whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: 1 Primary Action (+ Mobile Menu Toggle on small viewports) */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#rsvp"
                className="hidden sm:inline-flex min-h-[40px] items-center rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] to-[#B08324] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#22050C] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Confirm RSVP
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#D4AF37]/40 text-[#EAD18A] md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                aria-label="Mobile invitation navigation"
                className="border-t border-[#D4AF37]/20 bg-[#1B050B] px-6 py-4 md:hidden"
              >
                <div className="flex flex-col gap-3">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center text-sm font-medium text-[#FAF3E3] hover:text-[#EAD18A]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}

      {/* Main Wedding Invitation Journey */}
      <main>
        <PalaceEntrance isEntered={hasEntered} />
        <CoupleSection />
        <InvitationDetails />
        <WeddingEvents />
        <Countdown />
        <VenueSection />
        <RSVP />
      </main>

      {/* Quiet Royal Footer */}
      <footer className="border-t border-[#D4AF37]/25 bg-[#140408] px-4 py-14 sm:px-8 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-gold-foil">
            {weddingConfig.couple.bride.firstName} &amp; {weddingConfig.couple.groom.firstName}
          </p>
          <p className="mt-2 text-xs sm:text-sm tracking-[0.2em] text-[#EAD18A]/80">
            {weddingConfig.templateMeta.hashtag} · {weddingConfig.ceremony.shortDate}
          </p>

          <RoyalDivider className="mx-auto my-6 w-52 text-[#D4AF37]/60" />

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#D4AF37]/45 bg-[#24060E] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FAF3E3] transition-colors hover:border-[#EAD18A] hover:bg-[#350A16] whitespace-nowrap shrink-0"
            >
              <Share2 className="h-4 w-4 text-[#EAD18A]" />
              <span>Share Invitation on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleReplayEnvelope}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#D4AF37]/30 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#EAD18A] transition-colors hover:border-[#EAD18A] hover:text-[#FAF3E3] whitespace-nowrap shrink-0"
            >
              <MailOpen className="h-4 w-4" />
              <span>Replay Envelope Intro</span>
            </button>
          </div>

          <p className="mt-8 text-xs text-[#F5E6CC]/50">
            {weddingConfig.templateMeta.collectionName} · Template {weddingConfig.templateMeta.templateNumber} of 12
          </p>
        </div>
      </footer>

      {/* Persistent Background Music Controller */}
      {hasEntered && (
        <MusicPlayer
          isPlaying={isMusicPlaying}
          volume={volume}
          onTogglePlay={handleToggleMusic}
          onVolumeChange={handleVolumeChange}
        />
      )}
    </div>
  );
}
