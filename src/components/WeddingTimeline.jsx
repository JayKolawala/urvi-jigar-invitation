import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Calendar,
  Clock,
  Navigation as NavigationIcon,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import SectionDivider from './SectionDivider';
import { CeremonyArchIllustration, HangingBellIcon } from './CeremonyIllustrations';

const venues = {
  home: {
    name: 'Swapna Shrushti Residency (Home)',
    shortName: 'Swapna Shrushti Residency',
    address: 'B/1 - 201, Swapna Shrushti Residency, Opp. Raj Corner, Pal, Surat - 395009',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d946.2463344381458!2d72.77403508792493!3d21.199856998098046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04c4ea6bec233%3A0x84c8c3f4d5e4b72a!2sSwapna%20Shrusti%20Residency!5e1!3m2!1sen!2sin!4v1794236007865!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Swapna+Shrusti+Residency,+Opp.+Raj+Corner,+Pal,+Surat+-+395009',
  },
  farmhouse: {
    name: 'Viththalbapa Farm House',
    shortName: 'Viththalbapa Farm House',
    address:
      'Block no. 10, Skyline road, Northern skyline, T.P. 15, aa &10/B, Gaurav Path Road, near Bagban circle, Surat - 394510',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d591.6261422025128!2d72.77073447354867!3d21.19194303322173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04d003484d257%3A0xb8430e8086c7d947!2sViththalbapa%20Farm%20House!5e1!3m2!1sen!2sin!4v1794235424065!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Viththalbapa+Farm+House,+Block+no.+10,+Skyline+road,+Northern+skyline,+T.P.+15,+aa+%2610/B,+Gaurav+Path+Road,+near+Bagban+circle,+Surat,+Gujarat+394510',
  },
  shukan: {
    name: 'Shukan Party Plot',
    shortName: 'Shukan Party Plot, Dabholi',
    address:
      'Shukan Party Plot, Brahmand Rd, near brahmand residency, Nani Ved, Pramukh Darshan Society, Dabholi, Surat - 395004',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m17!1m11!1m3!1d237.46690765563446!2d72.81207154576313!3d21.241624585608868!2m2!1f63.52915064461218!2f45!3m2!1i1024!2i768!4f35!3m3!1m2!1s0x3be04f70f72f861f%3A0x2c31ae1246b0a3f7!2sShukan%20Party%20Plot!5e1!3m2!1sen!2sin!4v1794236667704!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shukan+Party+Plot,+Brahmand+Rd,+near+brahmand+residency,+Nani+Ved,+Pramukh+Darshan+Society,+Dabholi,+Surat,+Gujarat+395004',
  },
};

const ceremonies = [
  {
    id: 'ganesh-pooja',
    scene: 'SCENE I',
    dayLabel: 'Day 1 • Sunday',
    illustration: 'ganesh',
    title: 'Ganesh Pooja',
    date: '31 January 2027',
    time: '08:00 AM',
    subtitle: 'Invoking Lord Ganesha for Blessings & Prosperity',
    description:
      'A sacred Vedic ceremony invoking Lord Ganesha to remove all obstacles and bestow divine blessings upon the couple and their families.',
    boxLabel: 'CEREMONY HIGHLIGHT',
    boxValue: 'Sacred Morning Prayers & Auspicious Beginnings',
    venue: venues.home,
  },
  {
    id: 'haldi',
    scene: 'SCENE II',
    dayLabel: 'Day 1 • Sunday',
    illustration: 'haldi',
    title: 'Haldi Ceremony',
    date: '31 January 2027',
    time: '10:00 AM',
    subtitle: 'A Splash of Yellow & Happiness',
    description:
      'A cheerful, joyous morning of turmeric paste, fragrant marigolds, singing, and celebration.',
    boxLabel: 'DRESS CODE',
    boxValue: 'Yellow',
    venue: venues.home,
  },
  {
    id: 'grah-shanti',
    scene: 'SCENE III',
    dayLabel: 'Day 2 • Monday',
    illustration: 'grahshanti',
    title: 'Grah Shanti Pooja',
    date: '1 February 2027',
    time: '04:00 PM',
    subtitle: 'Universal Peace & Harmony',
    description:
      'Sacred rituals performed to bring auspicious planetary harmony, peace, and long-lasting prosperity to the new home.',
    boxLabel: 'CEREMONY HIGHLIGHT',
    boxValue: 'Vedic Peace Rituals & Family Blessings',
    venue: venues.farmhouse,
  },
  {
    id: 'sangeet',
    scene: 'SCENE IV',
    dayLabel: 'Day 2 • Monday',
    illustration: 'sangeet',
    title: 'Sangeet Night',
    date: '1 February 2027',
    time: '09:00 PM',
    subtitle: 'Rhythms, Dance & Festive Beats',
    description:
      'An electric evening of music, dance performances, and celebration under the starlit sky.',
    boxLabel: 'CELEBRATION',
    boxValue: 'Music, Dance Performances & Starlit Festivities',
    venue: venues.farmhouse,
  },
  {
    id: 'wedding',
    scene: 'SCENE V',
    dayLabel: 'Day 3 • Tuesday',
    illustration: 'wedding',
    title: 'Wedding Ceremony',
    date: '2 February 2027',
    time: '07:00 PM',
    subtitle: 'Hastamelap, Varmala & Sacred Pheras',
    description:
      'The sacred culmination where Urvi & Jigar unite their lives, take their seven vows around the holy fire, and begin their lifetime of forever.',
    boxLabel: 'THE GRAND CELEBRATION',
    boxValue: 'Hastamelap • Varmala • Sacred Pheras • Dinner',
    venue: venues.shukan,
  },
  {
    id: 'dinner',
    scene: 'SCENE VI',
    dayLabel: 'Day 3 • Tuesday',
    illustration: 'dinner',
    title: 'Royal Dinner Feast',
    date: '2 February 2027',
    time: '07:00 PM',
    subtitle: 'Culinary Delights & Gathering',
    description:
      'An extravagant culinary spread of traditional and gourmet delicacies shared with loved ones.',
    boxLabel: 'EXPERIENCE',
    boxValue: 'Traditional & Gourmet Culinary Spread',
    venue: venues.shukan,
  },
];

function CeremonyModal({ ceremonyIndex, onClose, onSelectIndex }) {
  const ceremony = ceremonyIndex !== null ? ceremonies[ceremonyIndex] : null;

  useEffect(() => {
    if (!ceremony) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onSelectIndex((ceremonyIndex - 1 + ceremonies.length) % ceremonies.length);
      }
      if (e.key === 'ArrowRight') {
        onSelectIndex((ceremonyIndex + 1) % ceremonies.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [ceremony, ceremonyIndex, onClose, onSelectIndex]);

  const handlePrev = () => {
    onSelectIndex((ceremonyIndex - 1 + ceremonies.length) % ceremonies.length);
  };

  const handleNext = () => {
    onSelectIndex((ceremonyIndex + 1) % ceremonies.length);
  };

  return (
    <AnimatePresence>
      {ceremony && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-ih-ink/75 backdrop-blur-sm"
          aria-hidden="true"
        />

        {/* Modal Card */}
        <motion.div
          key={ceremony.id}
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: 'spring', damping: 26, stiffness: 300 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-ih-ivory-card border-2 border-ih-gold rounded-3xl p-5 sm:p-8 shadow-[0_24px_70px_rgba(42,20,20,0.45)] z-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${ceremony.title} Ceremony Details`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            type="button"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full border border-ih-maroon/30 bg-ih-ivory-alt text-ih-maroon hover:bg-ih-maroon hover:text-ih-on-maroon transition-all cursor-pointer z-20"
            aria-label="Close ceremony details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center pr-8 sm:pr-0">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="px-3 py-0.5 rounded-full bg-ih-maroon text-ih-on-maroon font-editorial text-[10px] tracking-[0.22em] uppercase font-semibold">
                {ceremony.scene} &bull; {ceremony.dayLabel}
              </span>
            </div>

            <div className="my-3 max-w-[200px] mx-auto">
              <CeremonyArchIllustration type={ceremony.illustration} />
            </div>

            <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-ih-maroon">
              {ceremony.title}
            </h3>
            <p className="font-editorial text-[10px] sm:text-xs tracking-[0.2em] uppercase text-ih-red font-semibold mt-1">
              {ceremony.subtitle}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            <div className="p-3.5 rounded-2xl bg-ih-ivory border border-ih-maroon/20 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-ih-maroon text-ih-gold flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-editorial text-[9px] tracking-[0.2em] uppercase text-ih-ink-muted block">
                  Date &amp; Timing
                </span>
                <p className="font-sans text-xs sm:text-sm font-semibold text-ih-ink">
                  {ceremony.date} &bull; {ceremony.time}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-ih-ivory border border-ih-maroon/20 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-ih-maroon text-ih-gold flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="font-editorial text-[9px] tracking-[0.2em] uppercase text-ih-ink-muted block">
                  {ceremony.boxLabel}
                </span>
                <p className="font-sans text-xs sm:text-sm font-semibold text-ih-maroon">
                  {ceremony.boxValue}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="font-cormorant italic text-base sm:text-lg text-ih-ink-muted text-center mt-5 leading-relaxed max-w-xl mx-auto">
            &ldquo;{ceremony.description}&rdquo;
          </p>

          {/* Venue & Map */}
          <div className="mt-5 p-4 rounded-2xl bg-ih-ivory-alt/65 border border-ih-maroon/20">
            <div className="flex items-start gap-2.5 mb-3">
              <MapPin className="w-4 h-4 text-ih-maroon flex-shrink-0 mt-0.5" />
              <div className="text-left">
                <h4 className="font-cormorant text-lg sm:text-xl font-semibold text-ih-ink leading-tight">
                  {ceremony.venue.name}
                </h4>
                <p className="font-sans text-xs text-ih-ink-muted mt-0.5 leading-relaxed">
                  {ceremony.venue.address}
                </p>
              </div>
            </div>

            <div className="w-full h-52 sm:h-60 rounded-xl overflow-hidden border border-ih-gold/70 bg-ih-ivory">
              <iframe
                src={ceremony.venue.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={`${ceremony.venue.name} Map`}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* Footer Navigation & Directions */}
          <div className="mt-5 pt-4 border-t border-ih-maroon/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                type="button"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-ih-maroon/30 bg-ih-ivory hover:bg-ih-maroon hover:text-ih-on-maroon text-ih-maroon text-[11px] font-editorial uppercase tracking-wider transition-colors cursor-pointer"
                aria-label="Previous ceremony"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                onClick={handleNext}
                type="button"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-ih-maroon/30 bg-ih-ivory hover:bg-ih-maroon hover:text-ih-on-maroon text-ih-maroon text-[11px] font-editorial uppercase tracking-wider transition-colors cursor-pointer"
                aria-label="Next ceremony"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href={ceremony.venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-ih-maroon hover:bg-ih-red text-ih-on-maroon border border-ih-gold/70 font-editorial text-xs tracking-[0.16em] uppercase font-bold shadow-sm hover:shadow-luxury transition-all active:scale-95 group"
            >
              <NavigationIcon className="w-3.5 h-3.5 text-ih-gold group-hover:rotate-45 transition-transform" />
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </div>
        </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function WeddingTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container || window.innerWidth >= 768) return;
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;
    cardRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveSlide(closestIdx);
  };

  const scrollToSlide = (idx) => {
    const targetIdx = (idx + ceremonies.length) % ceremonies.length;
    setActiveSlide(targetIdx);
    const el = cardRefs.current[targetIdx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section
      id="celebrations"
      className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-5 w-80 h-80 bg-ih-gold/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-5 w-96 h-96 bg-ih-maroon/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Ceremony Details Modal */}
      <CeremonyModal
        ceremonyIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelectIndex={setSelectedIndex}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-editorial text-[10px] sm:text-xs md:text-sm tracking-[0.3em] uppercase text-ih-maroon font-semibold block mb-2">
            Wedding Itinerary
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl md:text-6xl text-ih-ink font-normal">
            Three Days of Love &amp; Celebration
          </h2>
          <p className="font-cormorant italic text-base sm:text-xl text-ih-ink-muted mt-2 max-w-lg mx-auto">
            &ldquo;Tap any ceremony arch to explore timing, attire, and venue directions.&rdquo;
          </p>
        </motion.div>

        <SectionDivider className="my-6 sm:my-10" />

        {/* Mobile: Horizontal Swipeable Arch Carousel | Desktop: 3-Column Grid */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:gap-8 px-[9vw] md:px-0 pb-4 md:pb-0 -mx-4 md:mx-0 mt-6 items-stretch no-scrollbar"
        >
          {ceremonies.map((ceremony, idx) => {
            const isActiveMobile = activeSlide === idx;
            return (
              <motion.button
                key={ceremony.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -36 : 36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: (idx % 3) * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className={`group relative flex-shrink-0 w-[78vw] max-w-[310px] md:w-auto md:max-w-none snap-center text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ih-gold rounded-t-[200px] rounded-b-2xl p-[5px] bg-gradient-to-b from-ih-gold/90 via-ih-gold/65 to-ih-gold/90 shadow-luxury hover:shadow-luxury-hover transition-all duration-300 flex flex-col ${
                  isActiveMobile ? 'scale-100 opacity-100' : 'scale-[0.95] opacity-90 md:scale-100 md:opacity-100'
                }`}
                aria-label={`View details for ${ceremony.title} on ${ceremony.date}`}
              >
                {/* Inner Ivory Arch Card */}
                <div className="relative w-full h-full flex-grow rounded-t-[196px] rounded-b-[13px] bg-ih-ivory-card border border-ih-maroon/25 px-5 pt-7 pb-5 sm:px-6 sm:pt-8 sm:pb-6 flex flex-col items-center justify-between overflow-hidden">
                  {/* Top Hanging Bell + Scene Label */}
                  <div className="flex flex-col items-center">
                    <HangingBellIcon className="w-4 h-5 mb-2.5 transition-transform duration-300 group-hover:rotate-6" />
                    <span className="font-editorial text-[10px] tracking-[0.26em] uppercase text-ih-ink-muted font-semibold">
                      {ceremony.scene}
                    </span>
                  </div>

                  {/* Custom Arch Illustration */}
                  <div className="w-full my-4 px-1 transition-transform duration-500 group-hover:scale-[1.03]">
                    <CeremonyArchIllustration type={ceremony.illustration} />
                  </div>

                  {/* Ceremony Title, Date/Time & Venue */}
                  <div className="w-full">
                    <h3 className="font-cormorant text-2xl sm:text-[26px] font-bold text-ih-maroon leading-tight group-hover:text-ih-red transition-colors">
                      {ceremony.title}
                    </h3>
                    <p className="font-sans text-xs font-semibold text-ih-red mt-1.5 flex items-center justify-center gap-1.5">
                      <span>{ceremony.date}</span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 opacity-80" />
                        {ceremony.time}
                      </span>
                    </p>
                    <p className="font-sans text-xs text-ih-ink-muted mt-0.5">
                      {ceremony.venue.shortName}
                    </p>

                    {/* Highlight / Dress Code Box */}
                    <div className="mt-4 px-3 py-2.5 rounded-xl bg-ih-ivory border border-ih-maroon/20">
                      <span className="font-editorial text-[9px] tracking-[0.24em] uppercase text-ih-ink-muted font-bold block">
                        {ceremony.boxLabel}
                      </span>
                      <p className="font-sans text-xs text-ih-ink mt-0.5 leading-snug">
                        {ceremony.boxValue}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Strip */}
                  <div className="w-full mt-4 pt-3.5 border-t border-ih-maroon/15 flex items-center justify-center">
                    <span className="font-editorial text-[10px] tracking-[0.22em] uppercase text-ih-maroon font-bold inline-flex items-center gap-1.5 group-hover:text-ih-red transition-colors">
                      <span>View Ceremony Details</span>
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile Swipe Controls & Scene Pills */}
        <div className="mt-4 flex flex-col items-center gap-2.5 md:hidden">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              className="p-2 rounded-full border border-ih-maroon/30 bg-ih-ivory-card text-ih-maroon active:scale-95 transition-transform cursor-pointer"
              aria-label="Previous ceremony"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {ceremonies.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={`min-w-[28px] h-7 px-2 rounded-full font-editorial text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'bg-ih-maroon text-ih-on-maroon border border-ih-gold shadow-sm scale-105'
                      : 'bg-ih-ivory-card text-ih-ink-muted border border-ih-maroon/20'
                  }`}
                  aria-label={`Jump to ${c.title}`}
                >
                  {romanNumerals[idx]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              className="p-2 rounded-full border border-ih-maroon/30 bg-ih-ivory-card text-ih-maroon active:scale-95 transition-transform cursor-pointer"
              aria-label="Next ceremony"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="font-editorial text-[9px] tracking-[0.22em] uppercase text-ih-ink-muted">
            Swipe sideways &bull; Tap arch for details
          </span>
        </div>
      </div>
    </section>
  );
}
