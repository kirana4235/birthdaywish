import React, { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const closeButtonRef = useRef(null);
  const touchStartX = useRef(null);

  const handlePrev = useCallback(() => {
    if (!isOpen) return;
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, isOpen, onChangeIndex, photos.length]);

  const handleNext = useCallback(() => {
    if (!isOpen) return;
    onChangeIndex((activeIndex + 1) % photos.length);
  }, [activeIndex, isOpen, onChangeIndex, photos.length]);

  // Keyboard navigation + body scroll lock + focus close button
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [handleNext, handlePrev, isOpen, onClose]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
  };

  const currentPhoto = isOpen ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph ${activeIndex + 1} of ${photos.length}: ${currentPhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-obsidian/95 px-4 py-6 backdrop-blur-md sm:px-10"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top bar */}
          <div
            className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/85">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-charcoal/80 text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Previous button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/70 text-ivory backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          {/* Centered image stage */}
          <div
            className="relative flex max-h-[76vh] w-full max-w-4xl flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentPhoto.id}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[70vh] w-auto max-w-full rounded-lg border border-ivory/10 object-contain shadow-2xl"
              />
            </AnimatePresence>

            {/* Caption */}
            <div className="mt-5 max-w-xl px-4 text-center">
              <p className="font-serif text-base italic text-ivory sm:text-lg">
                {currentPhoto.caption}
              </p>
              {(currentPhoto.date || currentPhoto.category) && (
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.22em] text-muted">
                  {[currentPhoto.date, currentPhoto.category]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/70 text-ivory backdrop-blur-sm transition-colors hover:border-champagne hover:text-champagne sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          {/* Subtle keyboard hint */}
          <p className="pointer-events-none absolute bottom-4 hidden text-[10px] uppercase tracking-[0.24em] text-muted/55 sm:block">
            Arrow keys to navigate · Esc to close
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
