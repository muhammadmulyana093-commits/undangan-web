import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { undanganData } from '../data/undanganData.js';
import { CornerOrnament, IslamicDivider, SafeImage } from './IslamicOrnaments';

interface CoverOverlayProps {
  isOpen: boolean;
  guestName: string;
  onOpenInvitation: () => void;
}

export function CoverOverlay({
  isOpen,
  guestName,
  onOpenInvitation,
}: CoverOverlayProps) {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const previousOverflow = document.body.style.overflow;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="invitation-cover"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.92,
            transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden pointer-events-auto"
          aria-modal="true"
          role="dialog"
          aria-label="Sampul Undangan Walimatul Khitan"
        >
          <div className="relative w-full max-w-none md:max-w-md mx-auto h-[100svh] max-h-[100svh] min-h-[100svh] bg-[#064E3B] text-[#FFFBEB] md:shadow-2xl flex flex-col justify-between items-center py-4 px-5 pb-6 overflow-y-auto overflow-x-hidden">
            {/* Background Illustration with Measured Scrim */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <SafeImage
                src={undanganData.coverGambar}
                alt="Ornamen Arsitektur Islami Walimatul Khitan"
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#042F24]/92 via-[#064E3B]/84 to-[#03251C]/96" />
            </div>

            {/* Corner Gold Filigree */}
            <CornerOrnament position="top-left" className="text-[#F59E0B]/55" />
            <CornerOrnament position="top-right" className="text-[#F59E0B]/55" />
            <CornerOrnament position="bottom-left" className="text-[#F59E0B]/55" />
            <CornerOrnament position="bottom-right" className="text-[#F59E0B]/55" />

            {/* Top Section: Bismillah & Title (ringkas) */}
            <div className="relative z-10 w-full text-center mt-1">
              <p className="font-arabic text-lg text-[#FDE68A] leading-snug">
                {undanganData.salam.bismillahArab}
              </p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-[#FDE68A]/85 font-medium">
                Undangan {undanganData.judulAcara}
              </p>
              <div className="[&>div]:my-1.5">
                <IslamicDivider light />
              </div>
            </div>

            {/* Center Focal Anchor: Child Portrait Arch & Name */}
            <div className="relative z-10 w-full flex flex-col items-center text-center">
              <div className="relative h-[22svh] max-h-[24svh] min-h-[112px] aspect-[9/11] rounded-t-full rounded-b-2xl p-1.5 border border-[#F59E0B]/70 bg-[#04392B]/60 shadow-xl">
                <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden border border-[#FDE68A]/35">
                  <SafeImage
                    src={undanganData.anak.fotoProfil}
                    alt={undanganData.anak.namaLengkap}
                    fallbackTitle={undanganData.anak.namaPanggilan}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <h1 className="my-1 mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#FFFBEB] tracking-tight leading-tight text-balance">
                {undanganData.anak.namaLengkap}
              </h1>
              <p className="my-1 text-xs sm:text-sm text-[#FDE68A]/90 font-medium">
                {undanganData.acara.hariTanggal} · {undanganData.acara.tanggalHijriah}
              </p>
            </div>

            {/* Bottom Section: Guest Name & Primary Open CTA */}
            <div className="relative z-10 w-full flex flex-col items-center text-center gap-2.5">
              <div className="w-full rounded-2xl border border-[#F59E0B]/35 bg-[#04392B]/75 backdrop-blur-sm px-4 py-2.5">
                <p className="text-[11px] text-[#FDE68A]/80">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 font-display text-xl font-semibold text-[#FFFBEB] break-words leading-snug">
                  {guestName}
                </p>
                <p className="mt-0.5 text-[10px] text-[#FFFBEB]/70">
                  Mohon maaf apabila ada kesalahan penulisan nama atau gelar
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenInvitation}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] active:scale-[0.98] text-[#042F24] font-semibold text-sm px-6 py-2.5 shadow-lg shadow-black/25 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] cursor-pointer"
              >
                <MailOpen className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">Buka Undangan</span>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
