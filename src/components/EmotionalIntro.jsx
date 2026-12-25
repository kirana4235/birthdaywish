import React from 'react';
import { motion } from 'framer-motion';

export default function EmotionalIntro({ config }) {
  return (
    <section
      id="emotional-intro"
      className="relative overflow-hidden px-6 py-28 sm:py-36 md:py-44"
    >
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-[11px] font-medium uppercase tracking-[0.34em] text-champagne/80"
        >
          {config.eyebrow}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-3xl font-normal leading-[1.2] tracking-tight text-ivory sm:text-5xl md:text-6xl"
        >
          {config.heading}
        </motion.h2>

        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="gold-divider mx-auto my-8 w-24 sm:w-32"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-lg font-normal italic leading-relaxed text-champagne-light/90 sm:text-2xl"
        >
          {config.message}
        </motion.p>
      </div>
    </section>
  );
}
