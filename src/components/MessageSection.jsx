import React from 'react';
import { motion } from 'framer-motion';

export default function MessageSection({ message }) {
  const alignmentClasses =
    message.layout === 'left'
      ? 'text-left items-start'
      : message.layout === 'right'
        ? 'text-right items-end ml-auto'
        : 'text-center items-center mx-auto';

  const dividerAlign =
    message.layout === 'left'
      ? 'mr-auto'
      : message.layout === 'right'
        ? 'ml-auto'
        : 'mx-auto';

  return (
    <section
      aria-label={`Reflection ${message.number}`}
      className="relative overflow-hidden px-6 py-20 sm:px-10 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className={`flex max-w-2xl flex-col ${alignmentClasses}`}
        >
          <span className="mb-4 text-[10px] font-medium uppercase tracking-[0.34em] text-champagne/70">
            Note {message.number}
          </span>
          <p className="font-serif text-2xl font-normal leading-[1.35] tracking-tight text-ivory/95 sm:text-3xl md:text-4xl">
            {message.before}
            <span className="italic text-champagne">{message.highlight}</span>
            {message.after}
          </p>
          <div
            aria-hidden="true"
            className={`mt-6 h-px w-16 bg-champagne/40 ${dividerAlign}`}
          />
        </motion.div>
      </div>
    </section>
  );
}
