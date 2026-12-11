import React, { useEffect, useRef } from 'react';
import { Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { undanganData } from '../data/undanganData.js';

interface FloatingAudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  useFallbackSynth: boolean;
  onAudioError: () => void;
  showButton?: boolean;
}

/**
 * Fallback ambient Islamic pentatonic chime synthesizer using Web Audio API
 * when remote MP3 stream is blocked or unavailable offline.
 */
function useAmbientChimeSynth(active: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (ctxRef.current && ctxRef.current.state === 'running') {
        ctxRef.current.suspend().catch(() => {});
      }
      return;
    }

    const AudioCtx =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext
        : undefined;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Gentle Hijaz-inspired soft oud/chime frequencies (D4, Eb4, F#4, G4, A4, Bb4, D5)
    const scale = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 587.33];
    let step = 0;

    const playNote = () => {
      if (!ctxRef.current || ctxRef.current.state !== 'running') return;
      const now = ctxRef.current.currentTime;
      const osc = ctxRef.current.createOscillator();
      const gain = ctxRef.current.createGain();
      const pattern = [0, 2, 3, 4, 3, 1, 0, 4, 6, 4, 3, 2];
      const freq = scale[pattern[step % pattern.length]];
      step += 1;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(ctxRef.current.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    };

    playNote();
    timerRef.current = window.setInterval(playNote, 1300);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [active]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);
}

export function FloatingAudioPlayer({
  isPlaying,
  onToggle,
  audioRef,
  useFallbackSynth,
  onAudioError,
  showButton = true,
}: FloatingAudioPlayerProps) {
  useAmbientChimeSynth(isPlaying && useFallbackSynth);

  return (
    <>
      <audio
        ref={audioRef}
        src={undanganData.audio.url}
        loop
        preload="auto"
        onError={onAudioError}
      />

      {showButton && (
        <div className="fixed top-3.5 left-1/2 -translate-x-1/2 w-full max-w-none md:max-w-md z-40 pointer-events-none flex justify-end px-3.5">
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
            title={undanganData.audio.judul}
            className="pointer-events-auto min-h-[44px] min-w-[44px] inline-flex items-center gap-2 rounded-full bg-[#042F24]/90 hover:bg-[#064E3B] text-[#FDE68A] border border-[#F59E0B]/55 px-3 py-2 shadow-lg backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Disc3
              className={`w-5 h-5 text-[#F59E0B] shrink-0 ${
                isPlaying ? 'animate-disc-spin' : ''
              }`}
            />
            <span className="text-[11px] font-semibold text-[#FFFBEB] whitespace-nowrap">
              {isPlaying ? 'Musik Aktif' : 'Putar Musik'}
            </span>
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
            )}
            <span className="sr-only">
              {isPlaying ? <Volume2 /> : <VolumeX />}
            </span>
          </button>
        </div>
      )}
    </>
  );
}
