import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { undanganData } from '../data/undanganData.js';
import { IslamicDivider, SafeImage } from './IslamicOrnaments';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = undanganData.galeri;

  const closeModal = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="galeri"
      className="px-6 py-10 cream-paper-pattern scroll-mt-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase text-[#92400E] font-medium">
            Momen Kebahagiaan
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold text-[#064E3B] text-balance">
            Galeri Ananda
          </h2>
          <IslamicDivider />
        </div>

        {/* 2-Column Photo Grid */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative rounded-2xl overflow-hidden border border-[#D97706]/30 bg-white shadow-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] cursor-pointer"
              aria-label={`Lihat foto: ${item.caption}`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.caption}
                  className={`w-full h-full object-cover ${
                    'objectPosition' in item && item.objectPosition
                      ? item.objectPosition
                      : 'object-top'
                  } transition-transform duration-300 group-hover:scale-105`}
                />
              </div>
              <div className="px-3 py-2.5 bg-[#FFFBEB]">
                <p className="text-xs font-medium text-[#064E3B] line-clamp-2 leading-snug">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] rounded-2xl overflow-hidden bg-[#042F24] border border-[#F59E0B]/40 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup galeri"
                className="absolute top-3 right-3 z-10 min-h-[44px] min-w-[44px] rounded-full bg-black/55 hover:bg-black/75 text-[#FFFBEB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative bg-black flex items-center justify-center">
                <SafeImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fallbackTitle={activeItem.caption}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-[#064E3B] text-[#FFFBEB]">
                <p className="text-xs sm:text-sm font-medium leading-snug">
                  {activeItem.caption}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Foto sebelumnya"
                    className="min-h-[40px] min-w-[40px] rounded-lg bg-[#04392B] hover:bg-[#042F24] text-[#FDE68A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Foto berikutnya"
                    className="min-h-[40px] min-w-[40px] rounded-lg bg-[#04392B] hover:bg-[#042F24] text-[#FDE68A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
