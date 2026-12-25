import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ChevronDown, Sparkles } from 'lucide-react';
import GoldenParticles from './GoldenParticles';

function fireBirthdayConfetti() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const colors = ['#D6B879', '#E8D3A2', '#F4EFE6', '#9A814E'];

  confetti({
    particleCount: 55,
    spread: 68,
    startVelocity: 32,
    gravity: 0.85,
    origin: { y: 0.62 },
    colors,
    scalar: 0.85,
    ticks: 180,
  });

  setTimeout(() => {
    confetti({
      particleCount: 28,
      angle: 60,
      spread: 52,
      origin: { x: 0.25, y: 0.65 },
      colors,
      scalar: 0.8,
    });
    confetti({
      particleCount: 28,
      angle: 120,
      spread: 52,
      origin: { x: 0.75, y: 0.65 },
      colors,
      scalar: 0.8,
    });
  }, 180);
}

function MinimalBirthdayCake({ candleLit }) {
  return (
    <div
      className="relative mx-auto flex h-36 w-44 flex-col items-center justify-end sm:h-40 sm:w-48"
      aria-hidden="true"
    >
      {/* Subtle aura behind candle */}
      <div
        className={`pointer-events-none absolute top-0 h-28 w-28 rounded-full transition-opacity duration-700 ${
          candleLit ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(214,184,121,0.34) 0%, rgba(214,184,121,0.08) 48%, transparent 72%)',
        }}
      />

      {/* Minimal SVG cake illustration */}
      <svg
        viewBox="0 0 180 140"
        className="relative z-10 h-full w-full overflow-visible"
        fill="none"
      >
        {/* Candle flame */}
        {candleLit && (
          <g className="candle-flame">
            <path
              d="M90 10C96 19 98 25 90 31C82 25 84 19 90 10Z"
              fill="#E8D3A2"
            />
            <path
              d="M90 17C93 22 94 25.5 90 29C86 25.5 87 22 90 17Z"
              fill="#FFF8EB"
            />
          </g>
        )}

        {/* Wick */}
        <line
          x1="90"
          y1="30"
          x2="90"
          y2="37"
          stroke="#A8A29E"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Taper candle */}
        <rect
          x="86"
          y="37"
          width="8"
          height="27"
          rx="2"
          fill="#F4EFE6"
          fillOpacity="0.92"
        />
        <rect
          x="86"
          y="37"
          width="8"
          height="5"
          rx="1.5"
          fill="#D6B879"
          fillOpacity="0.65"
        />

        {/* Top tier */}
        <rect
          x="52"
          y="64"
          width="76"
          height="28"
          rx="6"
          fill="#1B1917"
          stroke="#D6B879"
          strokeOpacity="0.6"
          strokeWidth="1.1"
        />
        {/* Delicate frosting wave */}
        <path
          d="M52 72C60 76 68 70 76 74C84 78 92 70 100 74C108 78 118 71 128 73"
          stroke="#D6B879"
          strokeOpacity="0.8"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Bottom tier */}
        <rect
          x="32"
          y="91"
          width="116"
          height="32"
          rx="6"
          fill="#141312"
          stroke="#D6B879"
          strokeOpacity="0.48"
          strokeWidth="1.1"
        />
        {/* Subtle gold bead dots */}
        {[46, 61, 76, 90, 104, 119, 134].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy="107"
            r="1.4"
            fill="#D6B879"
            fillOpacity="0.72"
          />
        ))}

        {/* Plate */}
        <path
          d="M16 125H164"
          stroke="#D6B879"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="90"
          cy="128"
          rx="58"
          ry="3.5"
          fill="#D6B879"
          fillOpacity="0.14"
        />
      </svg>
    </div>
  );
}

export default function BirthdayHero({ config, personName }) {
  const [hasWished, setHasWished] = useState(false);

  const handleWish = useCallback(() => {
    setHasWished(true);
    fireBirthdayConfetti();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center"
    >
      {/* Atmospheric layered glows */}
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-gold-radial sm:h-[680px] sm:w-[680px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
      />

      <GoldenParticles count={20} />

      <div className="relative z-10 flex max-w-4xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.34em] text-champagne sm:text-xs"
        >
          {config.eyebrow}
        </motion.p>

        {/* Animated minimal birthday cake */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5"
        >
          <MinimalBirthdayCake candleLit={true} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          <span className="block">{config.greetingPrefix}</span>
          <span className="mt-2 block italic">
            {personName.includes('❤️') ? (
              <>
                <span className="text-gold-gradient">
                  {personName.replace('❤️', '').trim()}
                </span>{' '}
                <span className="not-italic text-rose-500/95" aria-hidden="true">
                  ❤️
                </span>
              </>
            ) : (
              <span className="text-gold-gradient">{personName}</span>
            )}
          </span>
        </motion.h1>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="gold-divider my-7 w-28 sm:w-40"
        />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.78 }}
          className="max-w-lg text-base font-light leading-relaxed text-muted sm:text-lg"
        >
          {config.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.95 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={handleWish}
            className="group inline-flex items-center gap-2.5 rounded-full border border-champagne/45 bg-charcoal/70 px-7 py-3 text-xs font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-champagne hover:text-obsidian hover:shadow-gold"
          >
            <Sparkles
              size={14}
              className="text-champagne transition-colors duration-300 group-hover:text-obsidian"
              aria-hidden="true"
            />
            <span>{config.celebrateButton}</span>
          </button>

          <p
            aria-live="polite"
            className={`min-h-[1.25rem] font-serif text-sm italic text-champagne-light transition-opacity duration-500 ${
              hasWished ? 'opacity-90' : 'opacity-0'
            }`}
          >
            {config.wishedMessage}
          </p>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <motion.a
        href="#emotional-intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        aria-label={config.scrollLabel}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-muted/70 transition-colors hover:text-champagne"
      >
        <span className="hidden sm:inline">{config.scrollLabel}</span>
        <ChevronDown size={16} className="scroll-cue" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
