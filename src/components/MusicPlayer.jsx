import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({
  config,
  isPlaying,
  volume,
  isMuted,
  isUnavailable,
  onTogglePlay,
  onChangeVolume,
  onToggleMute,
}) {
  const [showVolume, setShowVolume] = useState(false);

  return (
    <div
      className="fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-champagne/30 bg-obsidian/85 px-3 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md">
        <button
          type="button"
          onClick={onTogglePlay}
          disabled={isUnavailable}
          aria-label={
            isUnavailable
              ? config.unavailableLabel
              : isPlaying
                ? `Pause ${config.trackTitle}`
                : `Play ${config.trackTitle}`
          }
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isUnavailable
              ? 'cursor-not-allowed border-muted/30 text-muted/50'
              : isPlaying
                ? 'border-champagne bg-champagne text-obsidian'
                : 'border-champagne/40 bg-charcoal text-champagne hover:border-champagne hover:bg-champagne/15'
          }`}
        >
          {isUnavailable ? (
            <Music2 size={14} aria-hidden="true" />
          ) : isPlaying ? (
            <Pause size={14} aria-hidden="true" />
          ) : (
            <Play size={14} className="translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        {/* Track info & animated equalizer */}
        <div className="flex min-w-0 items-center gap-2.5 pr-1">
          <div className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
            <span
              className={`eq-bar h-3.5 w-[2px] rounded-full bg-champagne ${
                isPlaying && !isUnavailable ? '' : 'eq-bar-paused'
              }`}
            />
            <span
              className={`eq-bar eq-bar-2 h-3.5 w-[2px] rounded-full bg-champagne ${
                isPlaying && !isUnavailable ? '' : 'eq-bar-paused'
              }`}
            />
            <span
              className={`eq-bar eq-bar-3 h-3.5 w-[2px] rounded-full bg-champagne ${
                isPlaying && !isUnavailable ? '' : 'eq-bar-paused'
              }`}
            />
          </div>

          <div className="hidden max-w-[130px] flex-col leading-tight sm:flex">
            <span className="truncate text-[11px] font-medium text-ivory">
              {isUnavailable ? config.unavailableLabel : config.trackTitle}
            </span>
            <span className="truncate text-[9px] uppercase tracking-[0.16em] text-muted">
              {isUnavailable
                ? 'Add audio file'
                : isPlaying
                  ? 'Playing'
                  : 'Paused'}
            </span>
          </div>
        </div>

        {/* Volume toggle & slider */}
        {!isUnavailable && (
          <div className="flex items-center gap-1.5 border-l border-ivory/10 pl-2">
            <button
              type="button"
              onClick={() => {
                onToggleMute();
                setShowVolume(true);
              }}
              onFocus={() => setShowVolume(true)}
              aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="flex h-7 w-7 items-center justify-center rounded-full text-muted transition-colors hover:text-champagne"
            >
              {isMuted || volume === 0 ? (
                <VolumeX size={14} aria-hidden="true" />
              ) : (
                <Volume2 size={14} aria-hidden="true" />
              )}
            </button>

            <AnimatePresence>
              {showVolume && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 72, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="hidden overflow-hidden sm:flex sm:items-center"
                >
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                    aria-label="Music volume"
                    className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-ivory/20 accent-[#D6B879]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
