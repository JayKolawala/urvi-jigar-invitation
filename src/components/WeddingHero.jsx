import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown } from 'lucide-react';
import brideImg from '../assets/gallery/bride.jpg';
import groomImg from '../assets/gallery/groom.jpg';
import { BotanicalCorner } from './FloralDecorations';

const coupleProfiles = [
  {
    id: 'bride',
    role: 'Bride',
    name: 'Urvi Kolawala',
    relationLabel: 'Daughter of',
    parents: 'Jagruti Kolawala & Satish Kolawala',
    image: brideImg,
    imageAlt: 'Urvi Kolawala — The Bride',
  },
  {
    id: 'groom',
    role: 'Groom',
    name: 'Jigar Vaghela',
    relationLabel: 'Son of',
    parents: 'Preetiben Vaghela & Dipeshbhai Vaghela',
    image: groomImg,
    imageAlt: 'Jigar Vaghela — The Groom',
  },
];

function CoupleArchCard({ profile, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl sm:rounded-3xl p-5 sm:p-7 bg-gradient-to-b from-ih-ivory-card via-ih-ivory-card to-ih-ivory-alt/70 border border-ih-maroon/25 hover:border-ih-gold shadow-luxury hover:shadow-luxury-hover transition-all duration-500 flex flex-col items-center text-center overflow-hidden"
    >
      {/* Subtle radial glow behind arch */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full bg-ih-gold/15 blur-2xl pointer-events-none group-hover:bg-ih-gold/25 transition-colors duration-500" />

      {/* Double-Gold Arched Portrait Frame */}
      <div className="relative w-40 h-52 sm:w-44 sm:h-60 md:w-48 md:h-[252px] flex items-center justify-center">
        {/* Portrait Window */}
        <div className="relative w-[88%] h-[92%] mt-2 rounded-t-full rounded-b-xl overflow-hidden bg-ih-ivory-alt border border-ih-gold/60 shadow-inner">
          <img
            src={profile.image}
            alt={profile.imageAlt}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ih-velvet/30 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Double Gold Arch Accent Overlay (Outer Apex Dot + Inner Terminal Dots) */}
        <svg
          viewBox="0 0 220 290"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          aria-hidden="true"
        >
          {/* Outer Gold Arch */}
          <path
            d="M 10 276 L 10 112 A 100 100 0 0 1 210 112 L 210 276"
            stroke="#702632"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          {/* Top Center Finial Dot */}
          <circle cx="110" cy="12" r="4.5" fill="#D5A642" stroke="#702632" strokeWidth="1" />

          {/* Inner Gold Arch with Lower Terminal Dots */}
          <path
            d="M 28 240 L 28 114 A 82 82 0 0 1 192 114 L 192 240"
            stroke="#D5A642"
            strokeWidth="1.6"
            strokeOpacity="0.9"
          />
          <circle cx="28" cy="240" r="3.5" fill="#702632" />
          <circle cx="192" cy="240" r="3.5" fill="#702632" />
        </svg>
      </div>

      {/* Name & Parents */}
      <div className="relative z-10 mt-4 sm:mt-5">
        <span className="font-editorial text-[9px] tracking-[0.26em] uppercase text-ih-red font-semibold block mb-1">
          {profile.role}
        </span>
        <h2 className="font-cormorant text-2xl sm:text-3xl tracking-[0.08em] uppercase text-ih-ink font-semibold group-hover:text-ih-maroon transition-colors duration-300">
          {profile.name}
        </h2>
        <span className="font-editorial text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-ih-maroon font-semibold block mt-2">
          {profile.relationLabel}
        </span>
        <p className="font-cormorant text-base sm:text-lg text-ih-ink-muted font-medium mt-0.5">
          {profile.parents}
        </p>
      </div>
    </motion.div>
  );
}

export default function WeddingHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] md:min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 overflow-hidden"
    >
      {/* Corner Filigree Ornaments */}
      <BotanicalCorner position="top-left" className="absolute top-2 left-2 sm:top-4 sm:left-4" />
      <BotanicalCorner position="top-right" className="absolute top-2 right-2 sm:top-4 sm:right-4" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4" />

      {/* Royal Heritage Radial Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(213,166,66,0.2)_0%,rgba(112,38,50,0.07)_45%,transparent_75%)]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-4xl mx-auto flex flex-col items-center z-10 w-full"
      >
        {/* Title & Subtitle Above Couple Cards */}
        <motion.div variants={itemVariants} className="w-full flex flex-col items-center">
          <h1 className="font-cormorant text-3xl sm:text-5xl md:text-6xl tracking-[0.14em] uppercase text-ih-maroon font-semibold">
            The Couple
          </h1>
          <p className="font-cormorant italic text-base sm:text-lg md:text-xl text-ih-ink-muted mt-1.5 max-w-lg mx-auto">
            Two families, many traditions, one timeless celebration.
          </p>
        </motion.div>

        {/* Bride & Groom Arched Portrait Cards — Immediately Visible on Home */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 w-full mt-6 sm:mt-8">
          {coupleProfiles.map((profile, idx) => (
            <CoupleArchCard
              key={profile.id}
              profile={profile}
              delay={0.15 + idx * 0.14}
            />
          ))}
        </div>

        {/* Wedding Announcement & Dates Capsule */}
        <motion.div
          variants={itemVariants}
          className="mt-7 sm:mt-9 flex flex-col items-center gap-3"
        >
          <p className="font-editorial text-xs sm:text-sm tracking-[0.3em] uppercase text-ih-maroon font-semibold">
            ARE GETTING MARRIED
          </p>

          <div className="flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-ih-maroon border border-ih-gold/75 shadow-sm">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-ih-gold" />
            <span className="font-editorial text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-ih-on-maroon">
              2 FEBRUARY 2027
            </span>
          </div>
        </motion.div>

        {/* Call to Scroll */}
        <motion.div variants={itemVariants} className="mt-7 sm:mt-9 flex flex-col items-center">
          <a
            href="#celebrations"
            className="group flex flex-col items-center text-ih-ink-muted hover:text-ih-maroon transition-colors py-1"
            aria-label="Scroll to explore wedding celebrations"
          >
            <span className="font-editorial text-[9px] sm:text-[10px] tracking-[0.25em] uppercase mb-1">
              Scroll to explore festivities
            </span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-ih-maroon group-hover:scale-125 transition-transform" />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
