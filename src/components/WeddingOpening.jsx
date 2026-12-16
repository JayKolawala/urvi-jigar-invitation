import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, ChevronsRight } from 'lucide-react';
import ujLogo from '../assets/uj-logo-gold.png';
import { GaneshMotif } from './FloralDecorations';

const CONFETTI_COLORS = ['#D5A642', '#702632', '#A83D3D', '#FFF8E9', '#3D684A', '#C77752'];

function PalaceDoorPanel({ side, stage, dragProgress }) {
  const isLeft = side === 'left';
  const isOpen = stage === 'open';

  const peekOffset = useTransform(
    dragProgress,
    [0, 1],
    [0, isLeft ? -14 : 14]
  );

  return (
    <motion.div
      style={{ x: stage === 'closed' ? peekOffset : 0 }}
      className="w-1/2 h-full preserve-3d"
    >
      <motion.div
        style={{
          transformOrigin: isLeft ? 'left center' : 'right center',
        }}
        animate={
          isOpen
            ? {
                x: isLeft ? '-92%' : '92%',
                rotateY: isLeft ? 58 : -58,
                opacity: 0.25,
              }
            : {
                x: 0,
                rotateY: 0,
                opacity: 1,
              }
        }
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full h-full overflow-hidden border-ih-gold/65 shadow-2xl ${
          isLeft
            ? 'rounded-tl-[110px] sm:rounded-tl-[140px] border-r border-ih-gold/70 bg-gradient-to-br from-[#702632] via-[#4F1721] to-[#2A1414]'
            : 'rounded-tr-[110px] sm:rounded-tr-[140px] border-l border-ih-gold/70 bg-gradient-to-bl from-[#702632] via-[#4F1721] to-[#2A1414]'
        }`}
      >
        {/* Subtle palace velvet sheen */}
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(213,166,66,0.3) 0%, transparent 65%)',
          }}
        />

        {/* Inner gold molding border */}
        <div
          className={`absolute inset-2 sm:inset-2.5 border border-ih-gold/40 pointer-events-none ${
            isLeft
              ? 'rounded-tl-[100px] sm:rounded-tl-[130px] rounded-bl-md'
              : 'rounded-tr-[100px] sm:rounded-tr-[130px] rounded-br-md'
          }`}
        />

        {/* Ornate Jali / Lattice & Palace Arch SVG Carving */}
        <svg
          viewBox="0 0 180 340"
          fill="none"
          className="w-full h-full opacity-80 pointer-events-none select-none"
          preserveAspectRatio="none"
        >
          <path
            d={
              isLeft
                ? 'M180 36 C125 36, 60 72, 34 126 L34 316 L180 316'
                : 'M0 36 C55 36, 120 72, 146 126 L146 316 L0 316'
            }
            stroke="#D5A642"
            strokeWidth="1.1"
            strokeOpacity="0.5"
          />

          <rect
            x={isLeft ? 34 : 26}
            y="148"
            width="120"
            height="144"
            rx="6"
            stroke="#D5A642"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            fill="#4F1721"
            fillOpacity="0.45"
          />

          <path
            d={
              isLeft
                ? 'M94 162 L140 220 L94 278 L48 220 Z'
                : 'M86 162 L132 220 L86 278 L40 220 Z'
            }
            stroke="#F1DFB9"
            strokeWidth="0.9"
            strokeOpacity="0.5"
          />
          <circle
            cx={isLeft ? 94 : 86}
            cy="220"
            r="14"
            stroke="#D5A642"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <circle
            cx={isLeft ? 94 : 86}
            cy="220"
            r="4"
            fill="#D5A642"
            fillOpacity="0.7"
          />

          <line
            x1={isLeft ? 172 : 8}
            y1="24"
            x2={isLeft ? 172 : 8}
            y2="324"
            stroke="#F1DFB9"
            strokeWidth="0.8"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Brass / Gold Door Knocker Ring */}
        <div
          className={`absolute top-[56%] -translate-y-1/2 flex flex-col items-center pointer-events-none ${
            isLeft ? 'right-4 sm:right-6' : 'left-4 sm:left-6'
          }`}
        >
          <div className="w-3 h-3 rounded-full bg-gradient-to-b from-[#F1DFB9] to-ih-gold border border-ih-velvet shadow-sm" />
          <div className="w-6 h-6 sm:w-7 sm:h-7 -mt-1 rounded-full border-2 border-ih-gold/90 shadow-[0_2px_8px_rgba(213,166,66,0.5)]" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WeddingOpening({ onOpenComplete }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'unlocking' | 'open'
  const timeoutsRef = useRef([]);
  const trackRef = useRef(null);
  const [maxDrag, setMaxDrag] = useState(200);

  const sliderX = useMotionValue(0);
  const dragProgress = useTransform(sliderX, [0, Math.max(maxDrag, 1)], [0, 1]);
  const mandalaDragRotation = useTransform(dragProgress, [0, 1], [0, 90]);
  const seamGlowOpacity = useTransform(dragProgress, [0, 1], [0.28, 0.95]);
  const trackFillWidth = useTransform(dragProgress, [0, 1], ['0%', '100%']);
  const hintOpacity = useTransform(dragProgress, [0, 0.45], [1, 0]);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearPendingTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearPendingTimeouts();
  }, [clearPendingTimeouts]);

  useEffect(() => {
    const updateMaxDrag = () => {
      if (!trackRef.current) return;
      const width = trackRef.current.offsetWidth;
      setMaxDrag(Math.max(width - 56, 120));
    };
    updateMaxDrag();
    window.addEventListener('resize', updateMaxDrag);
    return () => window.removeEventListener('resize', updateMaxDrag);
  }, []);

  // Lock background page scroll while the opening overlay is active
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  const triggerOpen = useCallback(() => {
    if (stage !== 'closed') return;
    setStage('unlocking');

    animate(sliderX, maxDrag, { duration: 0.25, ease: 'easeOut' });

    try {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.55 },
        colors: CONFETTI_COLORS,
        disableForReducedMotion: true,
      });
    } catch {
      // safe fallback
    }

    if (reducedMotion) {
      setStage('open');
      const t = setTimeout(() => onOpenComplete(), 900);
      timeoutsRef.current.push(t);
      return;
    }

    const t1 = setTimeout(() => {
      setStage('open');
    }, 550);

    const t2 = setTimeout(() => {
      onOpenComplete();
    }, 3600);

    timeoutsRef.current.push(t1, t2);
  }, [stage, maxDrag, sliderX, reducedMotion, onOpenComplete]);

  const handleSkip = () => {
    clearPendingTimeouts();
    onOpenComplete();
  };

  const handleSliderDragEnd = () => {
    if (stage !== 'closed') return;
    const ratio = sliderX.get() / Math.max(maxDrag, 1);
    if (ratio >= 0.7) {
      triggerOpen();
    } else {
      animate(sliderX, 0, { type: 'spring', stiffness: 360, damping: 28 });
    }
  };

  const handleCrestKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpen();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key="royal-palace-opening"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.85, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto overflow-x-hidden overscroll-contain bg-gradient-to-b from-[#4F1721]/95 via-[#702632]/95 to-[#2A1414]/95 backdrop-blur-md"
      >
        {/* Ambient Palace Radial Starlight Glow */}
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center -z-10">
          <div className="w-[360px] sm:w-[560px] h-[360px] sm:h-[560px] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(213,166,66,0.28)_0%,rgba(168,61,61,0.18)_50%,transparent_75%)] blur-2xl" />
        </div>

        {/* Skip Action */}
        <div className="fixed top-3 right-3 sm:top-6 sm:right-6 z-50">
          <button
            onClick={handleSkip}
            type="button"
            className="px-3.5 py-1.5 rounded-full bg-ih-velvet/90 hover:bg-ih-gold hover:text-ih-on-gold border border-ih-gold/55 text-ih-on-maroon text-[10px] sm:text-xs font-editorial uppercase tracking-[0.2em] transition-all backdrop-blur-sm cursor-pointer active:scale-95"
            aria-label="Skip wedding invitation opening"
          >
            Skip to Website &rarr;
          </button>
        </div>

        {/* Main Royal Jharokha Archway Presentation */}
        <div className="relative w-full max-w-[330px] sm:max-w-[420px] md:max-w-[450px] flex flex-col items-center my-auto py-8 sm:py-4">
          {/* Auspicious Ganesh Invocation & Title */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="text-center mb-3 sm:mb-5 flex flex-col items-center"
          >
            <GaneshMotif className="w-8 h-8 sm:w-10 sm:h-10 mb-1.5 opacity-95" />
            <span className="font-script text-2xl sm:text-3xl md:text-4xl text-ih-gold block leading-tight">
              Shubh Vivah
            </span>
            <p className="font-editorial text-[9px] sm:text-xs tracking-[0.26em] text-ih-on-maroon/90 uppercase mt-0.5">
              A Royal Invitation &bull; Urvi &amp; Jigar
            </p>
          </motion.div>

          {/* Ornate Jharokha Palace Frame */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="relative w-full aspect-[4/5] max-h-[410px] sm:max-h-[460px] rounded-t-[130px] sm:rounded-t-[165px] rounded-b-2xl p-2 sm:p-2.5 bg-gradient-to-b from-ih-gold via-ih-gold/45 to-ih-gold/80 shadow-[0_25px_60px_-15px_rgba(42,20,20,0.65)]"
          >
            {/* Inner Sanctum & Door Stage */}
            <div className="relative w-full h-full rounded-t-[122px] sm:rounded-t-[155px] rounded-b-xl overflow-hidden bg-ih-ivory-card border border-ih-gold/60 perspective-1000">
              {/* Revealed Inner Sanctuary Ivory Invitation Plaque (Behind the Doors) */}
              <div className="absolute inset-0 flex flex-col items-center justify-between text-center px-5 py-7 sm:px-8 sm:py-9 bg-[radial-gradient(circle_at_50%_40%,#FFFAF0_0%,#F9EED8_65%,#F1DFB9_100%)]">
                {/* Inner filigree border */}
                <div className="absolute inset-2.5 sm:inset-3 rounded-t-[112px] sm:rounded-t-[144px] rounded-b-lg border border-ih-maroon/25 pointer-events-none" />

                {/* Top sanctuary emblem */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={stage === 'open' ? { opacity: 1, y: 0 } : { opacity: 0.25 }}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  className="relative z-10 pt-2"
                >
                  <span className="inline-flex items-center gap-1.5 font-editorial text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-ih-maroon font-semibold">
                    <Sparkles className="w-3 h-3 text-ih-gold" />
                    Save The Dates
                    <Sparkles className="w-3 h-3 text-ih-gold" />
                  </span>
                </motion.div>

                {/* Couple Names Revealed Inside the Palace */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={
                    stage === 'open'
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0.15, scale: 0.94 }
                  }
                  transition={{ delay: 0.45, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 my-auto"
                >
                  <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold tracking-tight text-ih-ink leading-none">
                    Urvi
                  </h2>
                  <span className="font-script text-3xl sm:text-4xl text-ih-maroon block my-1">
                    &amp;
                  </span>
                  <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold tracking-tight text-ih-ink leading-none">
                    Jigar
                  </h2>
                  <p className="font-cormorant italic text-sm sm:text-base text-ih-ink-muted mt-3">
                    &ldquo;Welcome to our wedding celebration&rdquo;
                  </p>
                </motion.div>

                {/* Dates & Venue Footer */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={stage === 'open' ? { opacity: 1, y: 0 } : { opacity: 0.15 }}
                  transition={{ delay: 0.65, duration: 0.6 }}
                  className="relative z-10 w-full border-t border-ih-maroon/20 pt-3"
                >
                  <p className="font-editorial text-[10px] sm:text-xs tracking-[0.2em] text-ih-maroon font-semibold">
                    31 JAN &ndash; 2 FEB 2027
                  </p>
                  <p className="font-sans text-[10px] sm:text-xs text-ih-ink-muted mt-0.5">
                    Surat &bull; Three Days of Joy &amp; Tradition
                  </p>
                </motion.div>
              </div>

              {/* Dual Palace Doors Layer */}
              <div className="relative z-20 flex w-full h-full preserve-3d pointer-events-none">
                <PalaceDoorPanel
                  side="left"
                  stage={stage}
                  dragProgress={dragProgress}
                />
                <PalaceDoorPanel
                  side="right"
                  stage={stage}
                  dragProgress={dragProgress}
                />
              </div>

              {/* Golden Light Seam Glow Between Doors */}
              {stage !== 'open' && (
                <motion.div
                  style={{ opacity: seamGlowOpacity }}
                  className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-transparent via-ih-gold-bright to-transparent blur-[1px] z-20 pointer-events-none"
                />
              )}

              {/* Hanging Top Diya / Lantern Accent inside Arch */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center">
                <div className="w-[1px] h-3 sm:h-4 bg-ih-gold/75" />
                <div className="w-2.5 h-2.5 rounded-full bg-ih-gold shadow-[0_0_12px_4px_rgba(213,166,66,0.75)] animate-pulse" />
              </div>

              {/* Central Interactive Rotating Mandala & U & J Crest Lock */}
              <AnimatePresence>
                {stage !== 'open' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.35 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
                  >
                    <motion.div
                      style={{
                        rotate: stage === 'closed' ? mandalaDragRotation : 0,
                      }}
                      className="flex items-center justify-center"
                    >
                      <motion.div
                        role="button"
                        tabIndex={0}
                        aria-label="Unlock royal palace doors to view wedding invitation"
                        onClick={triggerOpen}
                        onKeyDown={handleCrestKeyDown}
                        animate={
                          stage === 'unlocking'
                            ? { rotate: 180, scale: 1.12 }
                            : { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.55, ease: 'easeInOut' }}
                        className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center cursor-pointer pointer-events-auto group focus:outline-none"
                      >
                        {/* Soft pulsing halo */}
                        <div className="absolute inset-2 rounded-full bg-ih-gold/30 blur-md group-hover:bg-ih-gold/45 transition-colors" />

                        {/* Outer Mandala Ring SVG */}
                        <motion.svg
                          viewBox="0 0 160 160"
                          className="absolute inset-0 w-full h-full drop-shadow-[0_0_10px_rgba(213,166,66,0.5)]"
                          animate={reducedMotion ? {} : { rotate: 360 }}
                          transition={{
                            duration: 28,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        >
                          <circle
                            cx="80"
                            cy="80"
                            r="74"
                            fill="none"
                            stroke="#D5A642"
                            strokeWidth="1.3"
                            strokeDasharray="4 4"
                          />
                          <circle
                            cx="80"
                            cy="80"
                            r="66"
                            fill="none"
                            stroke="#F1DFB9"
                            strokeWidth="0.9"
                            strokeOpacity="0.7"
                          />
                          {Array.from({ length: 12 }).map((_, idx) => {
                            const angle = idx * 30;
                            return (
                              <path
                                key={angle}
                                d="M80 6 L84 15 L80 20 L76 15 Z"
                                fill="#D5A642"
                                fillOpacity="0.9"
                                transform={`rotate(${angle} 80 80)`}
                              />
                            );
                          })}
                        </motion.svg>

                        {/* Inner Counter-Rotating Ring */}
                        <motion.svg
                          viewBox="0 0 120 120"
                          className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)]"
                          animate={reducedMotion ? {} : { rotate: -360 }}
                          transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: 'linear',
                          }}
                        >
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="#4F1721"
                            fillOpacity="0.92"
                            stroke="#D5A642"
                            strokeWidth="1.4"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="48"
                            fill="none"
                            stroke="#F1DFB9"
                            strokeWidth="0.7"
                            strokeDasharray="2 3"
                          />
                        </motion.svg>

                        {/* Center U & J Monogram Crest */}
                        <img
                          src={ujLogo}
                          alt="U & J Royal Seal"
                          className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-full drop-shadow-[0_4px_14px_rgba(42,20,20,0.8)] transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Interactive Slide-to-Unveil Control / Enter CTA */}
          <div className="mt-5 sm:mt-6 w-full max-w-[300px] sm:max-w-[320px] flex flex-col items-center">
            {stage === 'closed' ? (
              <>
                {/* Tactile Slide-to-Open Track */}
                <div
                  ref={trackRef}
                  className="relative w-full h-14 rounded-full bg-ih-velvet/95 border border-ih-gold/60 shadow-[0_14px_30px_rgba(42,20,20,0.5)] p-1 flex items-center overflow-hidden select-none"
                >
                  {/* Dynamic Gold Progress Fill */}
                  <motion.div
                    style={{ width: trackFillWidth }}
                    className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-ih-gold/30 via-ih-gold/45 to-ih-gold-bright/55 pointer-events-none rounded-full"
                  />

                  {/* Track Prompt Label */}
                  <motion.div
                    style={{ opacity: hintOpacity }}
                    className="absolute inset-0 flex items-center justify-center pl-9 pr-4 pointer-events-none"
                  >
                    <span className="font-editorial text-[10px] sm:text-xs tracking-[0.2em] uppercase text-ih-on-maroon flex items-center gap-1.5">
                      Slide to Open Gates
                      <ChevronsRight className="w-4 h-4 text-ih-gold animate-pulse" />
                    </span>
                  </motion.div>

                  {/* Draggable Golden Knob */}
                  <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: maxDrag }}
                    dragElastic={0.04}
                    dragMomentum={false}
                    style={{ x: sliderX }}
                    onDragEnd={handleSliderDragEnd}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-ih-gold-bright via-ih-gold to-[#B9892B] text-ih-on-gold shadow-[0_0_15px_rgba(213,166,66,0.6)] border border-ih-ivory-card/70 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
                    aria-label="Drag right to open the palace gates"
                  >
                    <span className="font-cormorant font-bold text-sm tracking-tight">
                      U&amp;J
                    </span>
                  </motion.div>
                </div>

                {/* Accessible Tap Alternative */}
                <button
                  onClick={triggerOpen}
                  type="button"
                  className="mt-3 text-[11px] font-editorial uppercase tracking-[0.22em] text-ih-on-maroon/80 hover:text-ih-gold transition-colors cursor-pointer py-1"
                >
                  Or tap the royal crest to enter
                </button>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                <button
                  onClick={handleSkip}
                  type="button"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#E8BF63] via-ih-gold to-[#C79634] text-ih-on-gold font-editorial text-xs sm:text-sm font-bold tracking-[0.2em] uppercase shadow-luxury hover:brightness-105 transition-all active:scale-95 cursor-pointer"
                >
                  Enter Celebration &rarr;
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
