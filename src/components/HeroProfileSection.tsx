import React from 'react';
import { motion } from 'motion/react';
import { undanganData } from '../data/undanganData.js';
import { CornerOrnament, IslamicDivider, SafeImage } from './IslamicOrnaments';

export function HeroProfileSection() {
  return (
    <section id="profil" className="relative scroll-mt-4">
      {/* Top Emerald Arch Banner */}
      <div className="relative bg-[#064E3B] text-[#FFFBEB] px-6 pt-12 pb-14 text-center overflow-hidden">
        <CornerOrnament position="top-left" className="text-[#F59E0B]/50" />
        <CornerOrnament position="top-right" className="text-[#F59E0B]/50" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <p className="text-xs tracking-[0.22em] uppercase text-[#FDE68A] font-medium">
            {undanganData.judulAcara}
          </p>
          <p className="mt-3 font-arabic text-2xl text-[#FFFBEB] leading-relaxed">
            {undanganData.salam.pembukaArab}
          </p>
          <p className="mt-2 text-xs font-medium text-[#FDE68A]/90">
            {undanganData.salam.pembukaSalam}
          </p>

          <IslamicDivider light />

          <p className="text-sm text-[#FFFBEB]/90 leading-relaxed max-w-sm mx-auto">
            {undanganData.salam.pengantar}
          </p>
        </motion.div>

        {/* Bottom Arch Curve Divider */}
        <div
          className="absolute bottom-0 left-0 right-0 h-7 bg-[#FFFBEB] rounded-t-[32px]"
          aria-hidden="true"
        />
      </div>

      {/* Child Profile & Parents Card */}
      <div className="px-6 pt-2 pb-10 cream-paper-pattern text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center"
        >
          {/* Framed Portrait with Pointed Islamic Arch Feel */}
          <div className="relative w-44 h-56 rounded-t-full rounded-b-2xl p-2 border-2 border-[#D97706]/55 bg-[#FFFBEB] shadow-md">
            <div className="w-full h-full rounded-t-full rounded-b-xl overflow-hidden border border-[#064E3B]/20">
              <SafeImage
                src={undanganData.anak.fotoProfil}
                alt={`Foto ${undanganData.anak.namaLengkap}`}
                fallbackTitle={undanganData.anak.namaPanggilan}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <h2 className="mt-6 font-display text-3xl font-bold text-[#064E3B] leading-tight text-balance">
            {undanganData.anak.namaLengkap}
          </h2>

          <p className="mt-2.5 text-sm font-medium text-[#92400E]">
            {undanganData.anak.anakKe}
          </p>
        </motion.div>

        <IslamicDivider />

        {/* Hadith Quote & Doa Restu */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="space-y-5"
        >
          <blockquote className="rounded-2xl border border-[#D97706]/30 bg-[#FEF3C7]/45 px-5 py-5 text-center">
            {undanganData.salam.hadis.pengantar && (
              <p className="text-xs font-medium text-[#064E3B]/80 leading-relaxed mb-3">
                {undanganData.salam.hadis.pengantar}
              </p>
            )}
            {undanganData.salam.hadis.arab && (
              <p className="font-arabic text-xl text-[#064E3B] leading-[2] mb-3">
                {undanganData.salam.hadis.arab}
              </p>
            )}
            <p className="font-display text-base sm:text-lg italic font-medium text-[#064E3B] leading-relaxed">
              {undanganData.salam.hadis.teks}
            </p>
            <footer className="mt-2.5 text-xs font-semibold text-[#92400E]">
              ({undanganData.salam.hadis.riwayat})
            </footer>
          </blockquote>

          <p className="text-sm text-[#064E3B]/85 leading-relaxed">
            {undanganData.salam.doaRestu}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
