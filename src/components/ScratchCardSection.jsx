import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Flame, Music, Utensils, Heart, MapPin, Home } from 'lucide-react';
import SectionDivider from './SectionDivider';
import ScratchCard from './ScratchCard';

export default function ScratchCardSection() {
  return (
    <section id="surprises" className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden scroll-mt-16 sm:scroll-mt-20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-ih-gold/15 rounded-full blur-3xl pointer-events-none -z-10" />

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
            Interactive Experience
          </span>
          <h2 className="font-cormorant text-3xl sm:text-5xl md:text-6xl text-ih-ink font-normal">
            A Little Surprise For You
          </h2>
          <p className="font-cormorant italic text-base sm:text-xl text-ih-ink-muted mt-2 max-w-lg mx-auto">
            &ldquo;Every celebration holds a special moment. Scratch to reveal the festivities!&rdquo;
          </p>
        </motion.div>

        <SectionDivider className="my-6 sm:my-8" />

        {/* 3 Interactive Scratch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start mt-6">
          {/* Card 1: Day 1 — Auspicious Beginning & Haldi */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
          >
            <ScratchCard
              dayTitle="Day 1 &bull; Auspicious Beginning"
              dateString="31 Jan 2027"
            >
              <div className="w-12 h-12 rounded-full bg-ih-maroon border border-ih-gold/60 flex items-center justify-center text-ih-gold mb-2 shadow-inner">
                <Flame className="w-6 h-6 text-ih-gold" />
              </div>
              <h3 className="font-cormorant text-2xl font-semibold text-ih-ink">
                Sacred Mornings
              </h3>

              <div className="w-full space-y-1.5 mt-2.5 text-left text-xs font-sans">
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-semibold text-ih-ink flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-ih-maroon" /> Ganesh Pooja
                  </span>
                  <span className="text-ih-maroon font-editorial font-semibold">8:00 AM</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-semibold text-ih-ink flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-ih-terracotta" /> Haldi Ceremony
                  </span>
                  <span className="text-ih-maroon font-editorial font-semibold">10:00 AM</span>
                </div>
              </div>

              <div className="mt-2.5 px-2.5 py-1 rounded-full bg-ih-gold/30 border border-ih-gold text-ih-on-gold text-[10px] font-editorial uppercase tracking-wider font-bold">
                Haldi Dress Code: Yellow
              </div>

              <div className="mt-2.5 text-[10px] text-ih-ink-muted flex items-center justify-center gap-1.5 font-sans">
                <Home className="w-3 h-3 text-ih-maroon flex-shrink-0" />
                <span className="truncate max-w-[220px]">Home (Swapna Shrushti)</span>
              </div>
            </ScratchCard>
          </motion.div>

          {/* Card 2: Day 2 — Grah Shanti & Sangeet */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.22, duration: 0.7 }}
          >
            <ScratchCard
              dayTitle="Day 2 &bull; Celebration Begins"
              dateString="1 Feb 2027"
            >
              <div className="w-12 h-12 rounded-full bg-ih-maroon border border-ih-gold/60 flex items-center justify-center text-ih-gold mb-2 shadow-inner">
                <Music className="w-6 h-6 text-ih-gold" />
              </div>
              <h3 className="font-cormorant text-2xl font-semibold text-ih-ink">
                Evening Festivities
              </h3>

              {/* Event Stack */}
              <div className="w-full space-y-1.5 mt-2.5 text-left text-xs font-sans">
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-medium text-ih-ink">Grah Shanti Pooja</span>
                  <span className="text-ih-maroon font-editorial font-semibold">4:00 PM</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-medium text-ih-ink flex items-center gap-1.5">
                    <Music className="w-3 h-3 text-ih-maroon" /> Sangeet Night
                  </span>
                  <span className="text-ih-maroon font-editorial font-semibold">9:00 PM</span>
                </div>
              </div>

              <p className="font-cormorant italic text-sm text-ih-ink-muted mt-3 max-w-[210px]">
                Sacred planetary harmony followed by a starlit night of music and dance.
              </p>

              <div className="mt-2.5 text-[10px] text-ih-ink-muted flex items-center justify-center gap-1.5 font-sans">
                <MapPin className="w-3 h-3 text-ih-maroon flex-shrink-0" />
                <span>4 PM Onwards &bull; Viththalbapa Farm House</span>
              </div>
            </ScratchCard>
          </motion.div>

          {/* Card 3: Day 3 — The Big Day & Royal Dinner */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.34, duration: 0.7 }}
          >
            <ScratchCard
              dayTitle="Day 3 &bull; The Big Day"
              dateString="2 Feb 2027"
            >
              <div className="w-12 h-12 rounded-full bg-ih-maroon border border-ih-gold/60 flex items-center justify-center text-ih-gold mb-2 shadow-inner">
                <Heart className="w-6 h-6 text-ih-gold" />
              </div>
              <h3 className="font-cormorant text-2xl font-semibold text-ih-ink">
                Grand Wedding &amp; Feast
              </h3>

              <div className="w-full space-y-1.5 mt-2.5 text-left text-xs font-sans">
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-semibold text-ih-ink flex items-center gap-1.5">
                    <Heart className="w-3 h-3 text-ih-maroon" /> Wedding Ceremony
                  </span>
                  <span className="text-ih-maroon font-editorial font-semibold">7:00 PM</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded-lg bg-ih-ivory-alt/70 border border-ih-maroon/15">
                  <span className="font-medium text-ih-ink flex items-center gap-1.5">
                    <Utensils className="w-3 h-3 text-ih-maroon" /> Royal Dinner Feast
                  </span>
                  <span className="text-ih-maroon font-editorial font-semibold">7:00 PM</span>
                </div>
              </div>

              <p className="font-cormorant italic text-sm text-ih-ink-muted mt-3 max-w-[210px]">
                The sacred vows, joyful pheras, and royal wedding feast.
              </p>
              <div className="mt-2.5 text-[10px] text-ih-ink-muted flex items-center justify-center gap-1.5 font-sans">
                <MapPin className="w-3 h-3 text-ih-maroon flex-shrink-0" />
                <span className="truncate max-w-[220px]">Shukan Party Plot, Surat</span>
              </div>
            </ScratchCard>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          <p className="font-sans text-xs text-ih-ink-muted">
            ✨ Don&apos;t worry if you haven&apos;t scratched yet — the full comprehensive schedule and venue details are also available in the celebration timeline below.
          </p>
        </div>
      </div>
    </section>
  );
}
