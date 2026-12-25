import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Volume2 } from 'lucide-react';
import GoldenParticles from './GoldenParticles';

export default function IntroScreen({ config, onEnter }) {
  return (
    <motion.section
      key="intro-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      aria-label="Birthday Album Introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-obsidian px-6 text-center"
    >
      {/* Subtle ambient champagne glow */}
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-gold-radial sm:h-[680px] sm:w-[680px]"
      />

      {/* Hairline editorial corner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-champagne/10 sm:inset-10"
      />

      <GoldenParticles count={22} />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.34em] text-champagne/85 sm:text-xs"
        >
          {config.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-normal leading-[1.15] tracking-tight text-ivory sm:text-6xl md:text-7xl"
        >
          {config.title}
        </motion.h1>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="gold-divider my-7 w-28 sm:w-36"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md text-sm font-light leading-relaxed text-muted sm:text-base"
        >
          {config.subtitle}
        </motion.p>

        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="group mt-12 inline-flex items-center gap-3 rounded-full border border-champagne/50 bg-champagne/[0.06] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-obsidian sm:px-9 sm:py-4"
        >
          <span>{config.buttonLabel}</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-6 flex items-center gap-2 text-[11px] tracking-[0.14em] text-muted/70"
        >
          <Volume2 size={12} className="text-champagne/70" aria-hidden="true" />
          <span>{config.audioHint}</span>
        </motion.p>
      </div>
    </motion.section>
  );
}
