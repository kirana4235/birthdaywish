import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';

function fireSurpriseConfetti() {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const colors = ['#D6B879', '#E8D3A2', '#F4EFE6', '#B39252'];

  confetti({
    particleCount: 70,
    spread: 76,
    startVelocity: 36,
    origin: { y: 0.58 },
    colors,
    scalar: 0.9,
    ticks: 210,
  });

  setTimeout(() => {
    confetti({
      particleCount: 35,
      angle: 55,
      spread: 55,
      origin: { x: 0.18, y: 0.65 },
      colors,
      scalar: 0.85,
    });
    confetti({
      particleCount: 35,
      angle: 125,
      spread: 55,
      origin: { x: 0.82, y: 0.65 },
      colors,
      scalar: 0.85,
    });
  }, 240);
}

export default function FinalSurprise({ config }) {
  const [isUnwrapped, setIsUnwrapped] = useState(false);

  const handleUnwrap = useCallback(() => {
    setIsUnwrapped(true);
    fireSurpriseConfetti();
  }, []);

  return (
    <section
      id="surprise"
      className="relative overflow-hidden px-6 pb-32 pt-24 sm:pb-40 sm:pt-32"
      aria-labelledby="surprise-heading"
    >
      <div
        aria-hidden="true"
        className="glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-radial"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mb-4 text-[11px] font-medium uppercase tracking-[0.34em] text-champagne/85"
        >
          {config.eyebrow}
        </motion.p>

        <motion.h2
          id="surprise-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-normal tracking-tight text-ivory sm:text-5xl"
        >
          {config.heading}
        </motion.h2>

        <div className="mt-14 flex min-h-[280px] flex-col items-center justify-center sm:mt-16">
          <AnimatePresence mode="wait">
            {!isUnwrapped ? (
              <motion.div
                key="gift-box-closed"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.08, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={handleUnwrap}
                  aria-label="Open the final birthday gift surprise"
                  className="group relative flex h-48 w-48 flex-col items-center justify-center rounded-2xl border border-champagne/30 bg-gradient-to-b from-[#1e1b17] to-[#11100f] shadow-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/70 hover:shadow-gold-lg sm:h-56 sm:w-56"
                >
                  {/* Animated custom gift box illustration */}
                  <div className="relative flex flex-col items-center">
                    {/* Lid */}
                    <div className="relative z-20 flex h-8 w-32 items-center justify-center rounded-md border border-champagne/65 bg-gradient-to-r from-[#1c1916] via-[#28221a] to-[#1c1916] shadow-md transition-transform duration-500 group-hover:-translate-y-3 group-hover:-rotate-3 sm:w-36">
                      {/* Bow */}
                      <div className="absolute -top-5 flex items-center gap-0.5">
                        <span className="h-5 w-5 -rotate-45 rounded-full border-2 border-champagne bg-obsidian/40" />
                        <span className="h-5 w-5 rotate-45 rounded-full border-2 border-champagne bg-obsidian/40" />
                      </div>
                      <span className="h-full w-4 bg-champagne/75" />
                    </div>

                    {/* Base */}
                    <div className="relative -mt-0.5 flex h-20 w-28 items-center justify-center overflow-hidden rounded-b-lg border border-champagne/45 bg-gradient-to-b from-[#1a1815] to-[#0f0e0d] sm:h-24 sm:w-32">
                      <span className="h-full w-4 bg-champagne/75" />
                      <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-champagne/25" />
                    </div>
                  </div>
                </button>

                <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted/85">
                  <Gift size={13} className="text-champagne" aria-hidden="true" />
                  <span>{config.hint}</span>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="gift-box-opened"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full max-w-2xl flex-col items-center rounded-2xl border border-champagne/35 bg-charcoal/75 px-6 py-10 backdrop-blur-sm sm:px-10 sm:py-12"
              >
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-champagne/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.28em] text-champagne">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>Unwrapped</span>
                </span>

                {config.revealImage?.src && (
                  <motion.figure
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="mb-8 w-full max-w-xs overflow-hidden rounded-xl border border-champagne/25 bg-obsidian p-2 shadow-2xl"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
                      <img
                        src={config.revealImage.src}
                        alt={config.revealImage.alt}
                        loading="lazy"
                        style={{ objectPosition: '50% 22%' }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {config.revealImage.caption && (
                      <figcaption className="py-3 font-serif text-xs italic text-champagne-light/85 sm:text-sm">
                        {config.revealImage.caption}
                      </figcaption>
                    )}
                  </motion.figure>
                )}

                <h3 className="font-serif text-2xl font-normal leading-[1.35] text-ivory sm:text-4xl">
                  {config.finalWish}
                </h3>

                {config.subWish && (
                  <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-muted sm:text-base">
                    {config.subWish}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setIsUnwrapped(false)}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-ivory/20 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:border-champagne hover:text-champagne"
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>{config.replayLabel}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
