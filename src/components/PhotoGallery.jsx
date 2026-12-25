import React from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';

export default function PhotoGallery({ config, photos, onOpenLightbox }) {
  return (
    <section
      id="gallery"
      className="relative px-4 py-24 sm:px-8 sm:py-32 lg:px-12"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-20">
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
            id="gallery-heading"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl font-normal tracking-tight text-ivory sm:text-5xl"
          >
            {config.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="mt-4 text-sm font-light text-muted sm:text-base"
          >
            {config.description}
          </motion.p>
        </div>

        {/* True responsive CSS multi-column masonry layout: 2 / 3 / 4 columns */}
        <div className="columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
          {photos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.7,
                delay: (index % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <button
                type="button"
                onClick={(event) => onOpenLightbox(index, event.currentTarget)}
                aria-label={`Open photo ${index + 1}: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-ivory/[0.08] bg-charcoal text-left transition-colors duration-500 hover:border-champagne/40 focus-visible:border-champagne"
              >
                <div
                  className="w-full overflow-hidden"
                  style={{ aspectRatio: photo.aspect }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: photo.position || '50% 25%' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                {/* Hover overlay & expand affordance */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/55 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand size={13} aria-hidden="true" />
                </div>

                <figcaption className="px-3 py-3 sm:px-4 sm:py-3.5">
                  <p className="font-serif text-xs leading-snug text-ivory/95 sm:text-sm">
                    {photo.caption}
                  </p>
                  {(photo.date || photo.category) && (
                    <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-muted/80">
                      <span>{photo.date || '\u00A0'}</span>
                      {photo.category && (
                        <span className="hidden text-champagne/70 sm:inline">
                          {photo.category}
                        </span>
                      )}
                    </div>
                  )}
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
