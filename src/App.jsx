import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { websiteConfig } from './data/websiteConfig';
import { photoWallTracks, photos } from './data/photos';
import { messages } from './data/messages';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useAudioPlayer } from './hooks/useAudioPlayer';

import IntroScreen from './components/IntroScreen';
import CinematicBackground from './components/CinematicBackground';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import BirthdayHero from './components/BirthdayHero';
import EmotionalIntro from './components/EmotionalIntro';
import AnimatedPhotoWall from './components/AnimatedPhotoWall';
import PhotoGallery from './components/PhotoGallery';
import Lightbox from './components/Lightbox';
import MessageSection from './components/MessageSection';
import BirthdayLetter from './components/BirthdayLetter';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const lastTriggerRef = useRef(null);

  const { progress, showBackToTop } = useScrollProgress();
  const audio = useAudioPlayer({
    src: websiteConfig.music.src,
    defaultVolume: websiteConfig.music.defaultVolume,
  });

  const handleEnterExperience = useCallback(() => {
    setHasEntered(true);
    // Start music only after explicit user interaction (Enter Experience click)
    audio.play();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [audio]);

  const handleOpenLightbox = useCallback((index, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setLightboxIndex(index);
  }, []);

  const handleSelectPhotoObject = useCallback(
    (photo) => {
      const idx = photos.findIndex((p) => p.id === photo.id);
      if (idx !== -1) {
        handleOpenLightbox(idx, document.activeElement);
      }
    },
    [handleOpenLightbox]
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    // Restore focus to the triggering element when closing
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.();
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-obsidian text-ivory">
        {/* Upgraded 6-layer Midnight Memories cinematic background (no aurora waves) */}
        <CinematicBackground />

        {/* Subtle atmospheric film grain */}
        <div className="film-grain" aria-hidden="true" />

        {/* Section 01 — Full-screen Introduction */}
        <AnimatePresence>
          {!hasEntered && (
            <IntroScreen
              config={websiteConfig.intro}
              onEnter={handleEnterExperience}
            />
          )}
        </AnimatePresence>

        {/* Main experience */}
        <ScrollProgress progress={progress} />

        {hasEntered && (
          <Navbar
            albumTitle={websiteConfig.albumTitle}
            links={websiteConfig.navigation}
          />
        )}

        <main className="relative z-10" aria-hidden={!hasEntered}>
          {/* Section 02 — Birthday Hero */}
          <BirthdayHero
            config={websiteConfig.hero}
            personName={websiteConfig.personName}
          />

          <div className="gold-divider mx-auto max-w-4xl opacity-45" aria-hidden="true" />

          {/* Message 01 */}
          <MessageSection message={messages.afterHero} />

          {/* Section 03 — Emotional Introduction */}
          <EmotionalIntro config={websiteConfig.emotionalIntro} />

          <div className="gold-divider mx-auto max-w-5xl opacity-40" aria-hidden="true" />

          {/* Message 02 */}
          <MessageSection message={messages.beforePhotoWall} />

          {/* Section 04 — Infinite Horizontal Photo Wall (3 rows) */}
          <AnimatedPhotoWall
            config={websiteConfig.photoWall}
            tracks={photoWallTracks}
            onSelectPhoto={handleSelectPhotoObject}
          />

          {/* Message 03 */}
          <MessageSection message={messages.afterPhotoWall} />

          <div className="gold-divider mx-auto max-w-5xl opacity-40" aria-hidden="true" />

          {/* Section 05 — Captured Moments Responsive Masonry Grid */}
          <PhotoGallery
            config={websiteConfig.gallery}
            photos={photos}
            onOpenLightbox={handleOpenLightbox}
          />

          {/* Message 04 */}
          <MessageSection message={messages.afterGallery} />

          <div className="gold-divider mx-auto max-w-4xl opacity-40" aria-hidden="true" />

          {/* Section 07 — Interactive Secret Birthday Letter */}
          <BirthdayLetter
            config={websiteConfig.letter}
            personName={websiteConfig.personName}
          />

          {/* Message 05 */}
          <MessageSection message={messages.afterLetter} />

          <div className="gold-divider mx-auto max-w-4xl opacity-40" aria-hidden="true" />

          {/* Message 06 */}
          <MessageSection message={messages.beforeSurprise} />

          {/* Section 08 — Final Surprise Gift Box */}
          <FinalSurprise config={websiteConfig.surprise} />
        </main>

        {/* Minimal Editorial Footer */}
        <footer className="relative z-10 border-t border-ivory/[0.08] px-6 py-12 text-center">
          <p className="font-serif text-base italic text-champagne/90">
            {websiteConfig.albumTitle}
          </p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.26em] text-muted/70">
            {websiteConfig.yearLabel} · Crafted with thought
          </p>
        </footer>

        {/* Floating persistent controls */}
        {hasEntered && (
          <>
            <MusicPlayer
              config={websiteConfig.music}
              isPlaying={audio.isPlaying}
              volume={audio.volume}
              isMuted={audio.isMuted}
              isUnavailable={audio.isUnavailable}
              onTogglePlay={audio.togglePlay}
              onChangeVolume={audio.setVolume}
              onToggleMute={audio.toggleMute}
            />
            <BackToTop visible={showBackToTop} />
          </>
        )}

        {/* Accessible full-screen lightbox */}
        <Lightbox
          photos={photos}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
