import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'midnight-memories-audio-prefs';

function readInitialPrefs(defaultVolume) {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { volume: defaultVolume, isMuted: false };
    const parsed = JSON.parse(raw);
    return {
      volume:
        typeof parsed.volume === 'number'
          ? Math.min(Math.max(parsed.volume, 0), 1)
          : defaultVolume,
      isMuted: Boolean(parsed.isMuted),
    };
  } catch {
    return { volume: defaultVolume, isMuted: false };
  }
}

export function useAudioPlayer({ src, defaultVolume = 0.42 }) {
  const initialPrefs = useRef(readInitialPrefs(defaultVolume));
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(initialPrefs.current.volume);
  const [isMuted, setIsMuted] = useState(initialPrefs.current.isMuted);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!src) {
      setIsUnavailable(true);
      return undefined;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = initialPrefs.current.isMuted ? 0 : initialPrefs.current.volume;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setIsUnavailable(true);
      setIsPlaying(false);
    };
    const handleCanPlay = () => {
      setIsUnavailable(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.pause();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.src = '';
      audioRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ volume, isMuted }));
    } catch {
      // Ignore storage errors in private contexts
    }
  }, [volume, isMuted]);

  const play = useCallback(async () => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio || isUnavailable) return false;
    try {
      audio.volume = isMuted ? 0 : volume;
      await audio.play();
      return true;
    } catch {
      // Gracefully ignore autoplay blocks or missing sources without throwing
      setIsPlaying(false);
      return false;
    }
  }, [isMuted, isUnavailable, volume]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  }, [isPlaying, pause, play]);

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.min(Math.max(nextVolume, 0), 1);
    setVolumeState(clamped);
    setIsMuted(clamped === 0);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.volume = next ? 0 : volume || defaultVolume;
      }
      if (!next && volume === 0) {
        setVolumeState(defaultVolume);
      }
      return next;
    });
  }, [defaultVolume, volume]);

  return {
    isPlaying,
    volume,
    isMuted,
    isUnavailable,
    hasInteracted,
    play,
    pause,
    togglePlay,
    setVolume,
    toggleMute,
  };
}
