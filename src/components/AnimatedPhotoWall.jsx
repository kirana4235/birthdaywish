import React from 'react';
import { motion } from 'framer-motion';

function MarqueeRow({ items, direction = 'ltr', duration = 40, onSelectPhoto, rowLabel }) {
  // Duplicate sequence exactly twice for seamless CSS translate3d(-50%) looping
  const duplicated = [...items, ...items];
  const directionClass =
    direction === 'ltr' ? 'marquee-track-ltr' : 'marquee-track-rtl';

  return (
    <div
      className="marquee-viewport"
      role="region"
      aria-label={rowLabel}
    >
      <div
        className={`marquee-track ${directionClass}`}
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {duplicated.map((photo, index) => {
          const isDuplicate = index >= items.length;
          return (
            <div
              key={`${photo.id}-${index}`}
              className="shrink-0 pr-3 sm:pr-4 md:pr-5"
              aria-hidden={isDuplicate ? 'true' : undefined}
            >
              <button
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                onClick={() => onSelectPhoto?.(photo)}
                aria-label={isDuplicate ? undefined : `View photograph: ${photo.caption}`}
                className="group relative block h-44 w-auto overflow-hidden rounded-xl border border-ivory/[0.08] bg-charcoal focus-visible:outline-champagne sm:h-56 md:h-64"
                style={{ aspectRatio: photo.aspect }}
              >
                <img
                  src={photo.src}
                  alt={isDuplicate ? '' : photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.position || '50% 25%' }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {/* Subtle bottom gradient caption revealed on hover/focus */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3.5 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="line-clamp-1 font-serif text-xs italic text-ivory sm:text-sm">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AnimatedPhotoWall({ config, tracks, onSelectPhoto }) {
  return (
    <section
      id="photo-wall"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="photo-wall-heading"
    >
      {/* Heading */}
      <div className="mx-auto mb-14 max-w-3xl px-6 text-center sm:mb-20">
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
          id="photo-wall-heading"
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
          transition={{ duration: 0.85, delay: 0.15 }}
          className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-muted sm:text-base"
        >
          {config.description}
        </motion.p>
      </div>

      {/* Three opposing continuous horizontal tracks */}
      <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
        <MarqueeRow
          items={tracks.track1}
          direction="ltr"
          duration={config.speeds.track1}
          onSelectPhoto={onSelectPhoto}
          rowLabel="Memory filmstrip row 1 scrolling left to right"
        />
        <MarqueeRow
          items={tracks.track2}
          direction="rtl"
          duration={config.speeds.track2}
          onSelectPhoto={onSelectPhoto}
          rowLabel="Memory filmstrip row 2 scrolling right to left"
        />
        <MarqueeRow
          items={tracks.track3}
          direction="ltr"
          duration={config.speeds.track3}
          onSelectPhoto={onSelectPhoto}
          rowLabel="Memory filmstrip row 3 scrolling left to right"
        />
      </div>
    </section>
  );
}
