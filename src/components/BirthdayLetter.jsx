import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, RotateCcw } from 'lucide-react';

function renderFormattedText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#171512]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="font-serif text-[1.03em] italic text-[#2a241d]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export default function BirthdayLetter({ config, personName }) {
  const [isOpen, setIsOpen] = useState(false);

  const salutation = config.salutation.includes('[PERSON_NAME]')
    ? config.salutation.replace('[PERSON_NAME]', personName)
    : config.salutation;

  return (
    <section
      id="letter"
      className="relative overflow-hidden px-6 py-24 sm:py-36"
      aria-labelledby="letter-heading"
    >
      {/* Subtle warm radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-radial opacity-70"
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
          id="letter-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-normal tracking-tight text-ivory sm:text-5xl"
        >
          {config.initialTitle}
        </motion.h2>

        <div className="mt-14 sm:mt-16">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope-closed"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  aria-label="Open the birthday letter envelope"
                  className="group relative flex h-56 w-full max-w-[400px] items-center justify-center rounded-xl border border-champagne/30 bg-gradient-to-b from-[#1e1b18] to-[#121110] shadow-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/65 hover:shadow-gold sm:h-64"
                >
                  {/* Envelope inner fold lines */}
                  <svg
                    viewBox="0 0 400 260"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    {/* Top triangular flap */}
                    <path
                      d="M0 0 L200 142 L400 0"
                      fill="#231f1b"
                      fillOpacity="0.95"
                      stroke="rgba(214,184,121,0.38)"
                      strokeWidth="1"
                    />
                    {/* Bottom side folds */}
                    <path
                      d="M0 260 L155 130"
                      stroke="rgba(214,184,121,0.16)"
                      strokeWidth="1"
                    />
                    <path
                      d="M400 260 L245 130"
                      stroke="rgba(214,184,121,0.16)"
                      strokeWidth="1"
                    />
                    <path
                      d="M0 260 L200 120 L400 260"
                      fill="#171513"
                      fillOpacity="0.45"
                    />
                  </svg>

                  {/* Champagne wax seal */}
                  <motion.span
                    whileHover={{ scale: 1.08 }}
                    className="relative z-10 mt-6 flex h-16 w-16 items-center justify-center rounded-full border border-champagne-light/60 bg-gradient-to-br from-[#e2c98d] via-[#d6b879] to-[#8f743e] text-obsidian shadow-[0_8px_24px_rgba(0,0,0,0.55),0_0_24px_rgba(214,184,121,0.35)] transition-shadow duration-300 group-hover:shadow-[0_8px_28px_rgba(0,0,0,0.6),0_0_36px_rgba(214,184,121,0.55)] sm:h-[4.5rem] sm:w-[4.5rem]"
                  >
                    <Mail size={22} strokeWidth={1.6} aria-hidden="true" />
                  </motion.span>

                  {/* Subtle bottom label */}
                  <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-serif text-xs italic tracking-wide text-champagne/80">
                    For {personName}
                  </span>
                </button>

                <p className="mt-6 text-xs uppercase tracking-[0.24em] text-muted/80">
                  {config.openHint}
                </p>
              </motion.div>
            ) : (
              <motion.article
                key="letter-open"
                initial={{ opacity: 0, y: 38, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.97 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-2xl rounded-2xl border border-champagne/30 bg-[#f6f1e7] px-6 py-10 text-left text-[#1d1a17] shadow-[0_24px_80px_rgba(0,0,0,0.65),0_0_50px_rgba(214,184,121,0.14)] sm:px-12 sm:py-14"
              >
                {/* Delicate inner editorial border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#c8a96a]/30 sm:inset-4"
                />

                <div className="relative z-10">
                  <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#c8a96a]/35 pb-5">
                    <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#8a6f39]">
                      {config.dateLabel}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[#c8a96a]"
                    />
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#171512] sm:text-3xl">
                    {salutation}
                  </h3>

                  <div className="mt-6 space-y-5 font-sans text-sm font-normal leading-[1.85] text-[#3a342e] sm:text-[15.5px]">
                    {config.paragraphs.map((paragraph, index) => {
                      const isSubheading = paragraph.startsWith('## ');
                      const delay = Math.min(0.12 + index * 0.035, 0.55);

                      if (isSubheading) {
                        return (
                          <motion.h4
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay }}
                            className="border-t border-[#c8a96a]/30 pt-6 font-serif text-xl font-semibold text-[#171512] sm:text-2xl"
                          >
                            {paragraph.slice(3)}
                          </motion.h4>
                        );
                      }

                      return (
                        <motion.p
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.55, delay }}
                        >
                          {renderFormattedText(paragraph)}
                        </motion.p>
                      );
                    })}
                  </div>

                  <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#c8a96a]/30 pt-6 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-[#7c6a4a]">
                        {config.closing}
                      </p>
                      <p className="mt-1 font-serif text-xl italic text-[#171512]">
                        {config.senderName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#8a6f39]/40 bg-transparent px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5e4b26] transition-colors hover:bg-[#8a6f39] hover:text-[#f6f1e7]"
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      <span>{config.closeLabel}</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
