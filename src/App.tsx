import React, { useMemo, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CoverOverlay } from './components/CoverOverlay';
import { EventScheduleSection } from './components/EventScheduleSection';
import { FloatingAudioPlayer } from './components/FloatingAudioPlayer';
import { GallerySection } from './components/GallerySection';
import { GuestGeneratorView } from './components/GuestGeneratorView';
import { HeroProfileSection } from './components/HeroProfileSection';
import { IslamicDivider } from './components/IslamicOrnaments';
import { undanganData } from './data/undanganData.js';

function parseRouteState() {
  if (typeof window === 'undefined') {
    return { guestName: 'Bapak/Ibu/Saudara/i', isGenerator: false };
  }
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get('to');
  const guestName =
    rawGuest && rawGuest.trim().length > 0
      ? rawGuest.trim()
      : 'Bapak/Ibu/Saudara/i';
  const isGenerator =
    params.get('generator') === 'true' ||
    window.location.pathname.replace(/\/+$/, '') === '/generator';

  return { guestName, isGenerator };
}

export default function App() {
  const initialRoute = useMemo(() => parseRouteState(), []);
  const [isGeneratorMode, setIsGeneratorMode] = useState(
    initialRoute.isGenerator,
  );
  const [isCoverOpen, setIsCoverOpen] = useState(!initialRoute.isGenerator);
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = async () => {
    setIsPlaying(true);
    if (useFallbackSynth) return;

    const audio = audioRef.current;
    if (!audio) {
      setUseFallbackSynth(true);
      return;
    }

    try {
      await audio.play();
    } catch {
      // Fallback gracefully to gentle Web Audio ambient chime if external stream fails or is blocked
      setUseFallbackSynth(true);
    }
  };

  const toggleMusic = async () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
    } else {
      await startMusic();
    }
  };

  const handleOpenInvitation = () => {
    setIsCoverOpen(false);
    void startMusic();
  };

  const switchToGenerator = () => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('generator', 'true');
      window.history.pushState({}, '', url.toString());
    }
    setIsCoverOpen(false);
    setIsGeneratorMode(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchToInvitation = () => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('generator');
      if (url.pathname.replace(/\/+$/, '') === '/generator') {
        url.pathname = '/';
      }
      window.history.pushState({}, '', url.toString());
    }
    setIsGeneratorMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen desktop-islamic-backdrop">
      {/* Full-Bleed Mobile Frame, Centered Card on Desktop */}
      <div className="w-full max-w-none md:max-w-md mx-auto min-h-screen md:shadow-2xl relative overflow-x-hidden bg-[#FFFBEB]">
        {isGeneratorMode ? (
          <GuestGeneratorView onBackToInvitation={switchToInvitation} />
        ) : (
          <>
            <CoverOverlay
              isOpen={isCoverOpen}
              guestName={initialRoute.guestName}
              onOpenInvitation={handleOpenInvitation}
            />

            <FloatingAudioPlayer
              isPlaying={isPlaying}
              onToggle={toggleMusic}
              audioRef={audioRef}
              useFallbackSynth={useFallbackSynth}
              onAudioError={() => setUseFallbackSynth(true)}
              showButton={!isCoverOpen}
            />

            <main className="pb-16">
              <HeroProfileSection />
              <EventScheduleSection />
              <GallerySection />

              {/* Closing Footer */}
              <footer className="px-6 py-10 pb-12 bg-[#064E3B] text-[#FFFBEB] text-center">
                <p className="text-xs leading-relaxed text-[#FFFBEB]/85 max-w-xs mx-auto">
                  Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami
                  ucapkan terima kasih.
                </p>
                <p className="mt-3 text-xs font-semibold text-[#FDE68A]">
                  {undanganData.salam.penutupSalam}
                </p>

                <IslamicDivider light />

                <p className="text-[11px] text-[#FFFBEB]/75">
                  Hormat kami yang berbahagia,
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#FFFBEB]">
                  {undanganData.orangTua.ayah} &amp; {undanganData.orangTua.ibu}
                </p>

                <div className="mt-6 pt-5 border-t border-[#F59E0B]/25">
                  <button
                    type="button"
                    onClick={switchToGenerator}
                    className="text-[11px] font-medium text-[#FDE68A]/80 hover:text-[#FDE68A] underline underline-offset-4 cursor-pointer"
                  >
                    Mode Tuan Rumah: Buat Link Tamu WhatsApp
                  </button>
                </div>
              </footer>
            </main>

            {!isCoverOpen && <BottomNav />}
          </>
        )}
      </div>
    </div>
  );
}
