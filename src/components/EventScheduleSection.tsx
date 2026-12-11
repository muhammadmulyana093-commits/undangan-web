import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { buildGoogleCalendarUrl, undanganData } from '../data/undanganData.js';
import { IslamicDivider } from './IslamicOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const difference = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(difference) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isPast: false,
  };
}

export function EventScheduleSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(undanganData.acara.targetIso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(undanganData.acara.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdownUnits = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  const googleCalendarUrl = buildGoogleCalendarUrl();

  return (
    <section
      id="acara"
      className="px-6 py-10 bg-[#064E3B] text-[#FFFBEB] scroll-mt-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase text-[#FDE68A] font-medium">
            Rangkaian Acara
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#FFFBEB] text-balance">
            Waktu &amp; Lokasi Pelaksanaan
          </h2>
          <IslamicDivider light />
        </div>

        {/* Real-Time Countdown Timer */}
        <div className="mt-4">
          <p className="text-center text-xs text-[#FDE68A]/90 mb-3 font-medium">
            {timeLeft.isPast
              ? 'Alhamdulillah, Hari Bahagia Telah Tiba'
              : 'Menuju Hari Bahagia'}
          </p>
          <div className="grid grid-cols-4 gap-2.5">
            {countdownUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl border border-[#F59E0B]/35 bg-[#04392B] py-3 px-2 text-center"
              >
                <div className="font-display text-2xl font-bold text-[#FDE68A] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#FFFBEB]/80">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Date & Sessions Card */}
        <div className="mt-6 rounded-2xl bg-[#FFFBEB] text-[#064E3B] p-5 shadow-lg">
          <div className="text-center pb-4 border-b border-[#064E3B]/10">
            <p className="font-display text-2xl font-bold text-[#064E3B]">
              {undanganData.acara.hariTanggal}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#92400E]">
              {undanganData.acara.tanggalHijriah}
            </p>
          </div>

          <div className="divide-y divide-[#064E3B]/10">
            {undanganData.acara.sesi.map((sesi) => (
              <div key={sesi.id} className="py-4 first:pt-4 last:pb-2">
                <h3 className="font-display text-xl font-bold text-[#064E3B]">
                  {sesi.nama}
                </h3>
                <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#92400E]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span className="tabular-nums">{sesi.waktu}</span>
                </div>
                <p className="mt-1.5 text-xs text-[#064E3B]/80 leading-relaxed">
                  {sesi.keterangan}
                </p>
              </div>
            ))}
          </div>

          {/* Venue Details */}
          <div className="mt-3 pt-4 border-t border-[#064E3B]/10">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#92400E]">
                  {undanganData.acara.namaTempat}
                </p>
                <p className="mt-1 font-semibold text-sm text-[#064E3B] leading-relaxed">
                  {undanganData.acara.alamatLengkap}
                </p>
                <p className="mt-1.5 text-xs text-[#92400E] font-medium">
                  Busana: {undanganData.acara.catatanDresscode}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-[#FFFBEB] text-xs font-semibold px-4 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
            >
              <CalendarPlus className="w-4 h-4 shrink-0 text-[#FDE68A]" />
              <span className="whitespace-nowrap">Simpan ke Google Calendar</span>
            </a>

            <a
              href={undanganData.acara.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#D97706]/50 bg-[#FEF3C7]/60 hover:bg-[#FEF3C7] text-[#064E3B] text-xs font-semibold px-4 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
            >
              <Navigation className="w-4 h-4 shrink-0 text-[#B45309]" />
              <span className="whitespace-nowrap">
                Petunjuk Lokasi (Google Maps)
              </span>
            </a>
          </div>
        </div>

        {/* Embedded Google Maps */}
        <div className="mt-5 rounded-2xl overflow-hidden border border-[#F59E0B]/35 bg-[#04392B] shadow-md">
          <div className="aspect-[16/10] w-full">
            <iframe
              title={`Peta Lokasi ${undanganData.acara.namaTempat}`}
              src={undanganData.acara.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
