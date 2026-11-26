import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, MapPin, Heart } from 'lucide-react';
import ujLogo from '../assets/uj-logo-gold.png';
import { useCountdown } from '../hooks/useCountdown';
import SectionDivider from './SectionDivider';
import { BotanicalCorner } from './FloralDecorations';

export default function ComingSoon() {
  const { days, hours, minutes, seconds } = useCountdown("2027-01-31T08:00:00+05:30");

  const timeUnits = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 sm:px-6 md:px-8 overflow-hidden bg-gradient-to-b from-[#061418] via-[#0A1E24] to-[#061418]">
      {/* Ambient Royal Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-sage/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-gold-light/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Viewport Framing Botanical Corner Flourishes */}
      <BotanicalCorner position="top-left" className="fixed top-2 left-2 z-10 opacity-70" />
      <BotanicalCorner position="top-right" className="fixed top-2 right-2 z-10 opacity-70" />
      <BotanicalCorner position="bottom-left" className="fixed bottom-2 left-2 z-10 opacity-70" />
      <BotanicalCorner position="bottom-right" className="fixed bottom-2 right-2 z-10 opacity-70" />

      {/* Main Single Page Luxury Announcement Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl rounded-3xl p-6 sm:p-10 md:p-12 bg-pearl-light/90 border-2 border-gold/45 shadow-[0_25px_60px_-15px_rgba(3,10,12,0.85),0_0_1px_1px_rgba(203,161,76,0.4)] backdrop-blur-md text-center deckle-card overflow-hidden my-auto"
      >
        {/* Inner Gilded Inset Frame */}
        <div className="absolute inset-2 sm:inset-3 border border-gold/25 rounded-2xl pointer-events-none" />

        {/* Monogram Seal Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative inline-block mx-auto mb-3 sm:mb-4"
        >
          <div className="relative">
            <img
              src={ujLogo}
              alt="U & J Royal Monogram"
              className="h-20 sm:h-24 md:h-28 w-auto object-contain mx-auto drop-shadow-[0_4px_20px_rgba(203,161,76,0.45)] hover:scale-105 transition-transform duration-300"
            />
          </div>
        </motion.div>

        {/* Tagline Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <span className="font-editorial text-[10px] sm:text-xs tracking-[0.32em] uppercase text-gold-deep font-semibold block mb-1">
            The Wedding Celebration
          </span>
          <span className="font-script text-xl sm:text-2xl text-gold-dark block">
            A New Chapter Begins
          </span>
        </motion.div>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="my-3 sm:my-5"
        >
          <h1 className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-semibold text-charcoal tracking-tight leading-none">
            <span>Urvi</span>
            <span className="font-script text-3xl sm:text-5xl md:text-6xl text-gold-dark mx-2 sm:mx-3 inline-block">
              &amp;
            </span>
            <span>Jigar</span>
          </h1>
        </motion.div>

        {/* Coming Soon Glowing Luxury Pill Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="my-4 sm:my-5 inline-block"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-gold/15 via-[#CBA14C]/25 to-gold/15 border border-gold/60 shadow-[0_0_20px_rgba(203,161,76,0.25)]">
            <Sparkles className="w-4 h-4 text-gold-dark animate-pulse" />
            <span className="font-editorial text-xs sm:text-sm tracking-[0.25em] uppercase font-bold text-gold-light">
              Invitation Coming Soon
            </span>
            <Sparkles className="w-4 h-4 text-gold-dark animate-pulse" />
          </div>
          <p className="font-cormorant italic text-sm sm:text-base text-charcoal-light mt-2 max-w-md mx-auto">
            We are crafting our digital wedding invitation experience for you.
          </p>
        </motion.div>

        <SectionDivider className="my-4 sm:my-6" />

        {/* Wedding Date & Location Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 my-4"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pearl-muted/80 border border-gold/40 text-xs font-editorial uppercase tracking-wider text-charcoal">
            <Calendar className="w-3.5 h-3.5 text-gold-dark" />
            <span>31 Jan &ndash; 2 Feb 2027</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pearl-muted/80 border border-gold/40 text-xs font-editorial uppercase tracking-wider text-charcoal">
            <MapPin className="w-3.5 h-3.5 text-gold-dark" />
            <span>Surat, Gujarat</span>
          </div>
        </motion.div>

        {/* Romantic Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="font-cormorant italic text-base sm:text-xl text-charcoal-light max-w-md mx-auto leading-relaxed my-3"
        >
          &ldquo;Two hearts, one journey, a lifetime of togetherness.&rdquo;
        </motion.p>

        {/* Live Countdown Timer Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="my-6 pt-2"
        >
          <span className="font-editorial text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-gold-deep font-semibold block mb-3">
            Countdown To The Auspicious Beginning
          </span>

          <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md mx-auto">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center p-2.5 sm:p-3.5 rounded-2xl bg-pearl-muted/80 border border-gold/40 shadow-sm relative overflow-hidden group hover:border-gold/70 transition-all duration-300"
              >
                <div className="absolute inset-1 border border-gold/15 rounded-xl pointer-events-none" />
                <span className="font-cormorant text-2xl sm:text-4xl md:text-5xl font-bold text-gold-light leading-none">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-editorial text-[8px] sm:text-[10px] tracking-[0.22em] uppercase text-charcoal-muted mt-1.5 font-medium">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Family Blessings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 pt-5 border-t border-gold/25"
        >
          <span className="font-script text-xl sm:text-2xl text-gold-dark block">
            With love and blessings,
          </span>
          <p className="font-editorial text-xs sm:text-sm tracking-[0.2em] uppercase text-charcoal font-semibold mt-1">
            Jagruti Kolawala &bull; Satish Kolawala &amp; Family
          </p>
        </motion.div>

        {/* Developer Credit */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-5 pt-4 border-t border-gold/20"
        >
          <p className="text-[10px] sm:text-[11px] font-sans text-charcoal-muted tracking-wider">
            Developed with love by{' '}
            <a
              href="https://jaykolawala.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-deep hover:text-gold-light font-medium underline underline-offset-4 decoration-gold/40 hover:decoration-gold transition-colors duration-200"
            >
              Jay Kolawala
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
