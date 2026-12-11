import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Link2,
  MessageCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { undanganData } from '../data/undanganData.js';
import { IslamicDivider } from './IslamicOrnaments';

interface GuestGeneratorViewProps {
  onBackToInvitation: () => void;
}

function getDefaultBaseUrl(): string {
  if (typeof window === 'undefined') {
    return 'https://undangan-khitan.example.com';
  }
  const cleanPath = window.location.pathname.replace(/\/generator\/?$/, '') || '/';
  return `${window.location.origin}${cleanPath === '/' ? '' : cleanPath}`;
}

function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

const SAMPLE_GUESTS = [
  'Bapak H. Sutrisno & Keluarga',
  'Ibu Hj. Aminah Hidayati',
  'Sdr. Reza Pratama, S.Kom.',
].join('\n');

export function GuestGeneratorView({ onBackToInvitation }: GuestGeneratorViewProps) {
  const [baseUrl, setBaseUrl] = useState<string>(getDefaultBaseUrl);
  const [guestListText, setGuestListText] = useState<string>(SAMPLE_GUESTS);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const guestEntries = useMemo(() => {
    const normalizedBase = baseUrl.trim().replace(/\/+$/, '') || getDefaultBaseUrl();
    return guestListText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((namaTamu, index) => {
        const encodedName = encodeURIComponent(namaTamu);
        const separator = normalizedBase.includes('?') ? '&' : '?';
        const linkUndangan = `${normalizedBase}${separator}to=${encodedName}`;
        const pesanWa = undanganData.templatePesanWa({ namaTamu, linkUndangan });
        const waShareUrl = `https://wa.me/?text=${encodeURIComponent(pesanWa)}`;
        return {
          key: `${index}-${namaTamu}`,
          namaTamu,
          linkUndangan,
          pesanWa,
          waShareUrl,
        };
      });
  }, [baseUrl, guestListText]);

  const handleCopy = async (key: string, text: string) => {
    await copyText(text);
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#064E3B] pb-12">
      {/* Header */}
      <header className="bg-[#064E3B] text-[#FFFBEB] px-5 py-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToInvitation}
            className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#04392B] hover:bg-[#03251C] text-[#FDE68A] text-xs font-semibold px-3 py-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">Lihat Undangan</span>
          </button>
          <span className="text-xs font-medium text-[#FDE68A]/85">
            Mode Tuan Rumah
          </span>
        </div>

        <div className="mt-5 text-center">
          <h1 className="font-display text-3xl font-bold text-[#FFFBEB] text-balance">
            Generator Link Tamu
          </h1>
          <p className="mt-1.5 text-xs text-[#FFFBEB]/80 leading-relaxed">
            Buat tautan personal &amp; pesan undangan WhatsApp untuk setiap tamu
            secara otomatis.
          </p>
        </div>
      </header>

      <main className="px-5 pt-6 space-y-6">
        {/* Form Konfigurasi */}
        <section className="rounded-2xl border border-[#D97706]/30 bg-white p-4 shadow-sm space-y-4">
          <div>
            <label
              htmlFor="base-url-input"
              className="block text-xs font-semibold text-[#064E3B] mb-1.5"
            >
              URL Dasar Undangan
            </label>
            <input
              id="base-url-input"
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://domainanda.com"
              className="w-full min-h-[44px] rounded-xl border border-[#064E3B]/20 bg-[#FFFBEB]/60 px-3.5 py-2 text-xs font-mono text-[#064E3B] focus:outline-none focus:border-[#064E3B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="guest-names-textarea"
                className="text-xs font-semibold text-[#064E3B]"
              >
                Daftar Nama Tamu (1 nama per baris)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuestListText(SAMPLE_GUESTS)}
                  className="text-[11px] font-semibold text-[#92400E] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Contoh</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGuestListText('')}
                  className="text-[11px] font-semibold text-[#064E3B]/65 hover:text-[#991B1B] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Kosongkan</span>
                </button>
              </div>
            </div>
            <textarea
              id="guest-names-textarea"
              rows={5}
              value={guestListText}
              onChange={(e) => setGuestListText(e.target.value)}
              placeholder={'Bapak Ahmad Fauzi & Keluarga\nIbu Siti Aminah\nMas Budi Santoso'}
              className="w-full rounded-xl border border-[#064E3B]/20 bg-[#FFFBEB]/60 px-3.5 py-2.5 text-sm text-[#064E3B] placeholder:text-[#064E3B]/40 focus:outline-none focus:border-[#064E3B] resize-y"
            />
          </div>
        </section>

        <IslamicDivider />

        {/* Daftar Hasil Link Personal */}
        <section>
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-display text-2xl font-bold text-[#064E3B]">
              Daftar Tautan Tamu
            </h2>
            <span className="text-xs font-semibold text-[#92400E] tabular-nums">
              {guestEntries.length} Tamu
            </span>
          </div>

          {guestEntries.length === 0 ? (
            <div className="rounded-2xl border border-[#064E3B]/15 bg-white p-6 text-center text-xs text-[#064E3B]/70">
              Tempelkan minimal satu nama tamu pada kolom di atas untuk membuat
              tautan undangan.
            </div>
          ) : (
            <div className="space-y-3.5">
              {guestEntries.map((entry, idx) => {
                const msgCopied = copiedKey === `msg-${entry.key}`;
                const linkCopied = copiedKey === `link-${entry.key}`;

                return (
                  <article
                    key={entry.key}
                    className="rounded-2xl border border-[#064E3B]/15 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-medium text-[#92400E] tabular-nums">
                          Tamu #{idx + 1}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#064E3B] leading-snug">
                          {entry.namaTamu}
                        </h3>
                      </div>
                      <a
                        href={entry.linkUndangan}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buka pratinjau undangan untuk ${entry.namaTamu}`}
                        className="min-h-[36px] min-w-[36px] rounded-lg border border-[#064E3B]/15 hover:bg-[#FFFBEB] flex items-center justify-center text-[#064E3B]"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="mt-2 rounded-lg bg-[#FFFBEB] border border-[#D97706]/25 px-3 py-2">
                      <p className="font-mono text-[11px] text-[#064E3B]/85 break-all">
                        {entry.linkUndangan}
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(`msg-${entry.key}`, entry.pesanWa)
                        }
                        className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          msgCopied
                            ? 'bg-[#064E3B] text-[#FFFBEB] border-[#064E3B]'
                            : 'bg-[#FEF3C7]/60 hover:bg-[#FEF3C7] text-[#064E3B] border-[#D97706]/40'
                        }`}
                      >
                        {msgCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>Pesan Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 shrink-0" />
                            <span>Salin Pesan</span>
                          </>
                        )}
                      </button>

                      <a
                        href={entry.waShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-[#FFFBEB] px-3 py-2 text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
                        <span className="whitespace-nowrap">
                          Kirim ke WhatsApp
                        </span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(`link-${entry.key}`, entry.linkUndangan)
                      }
                      className="mt-2 w-full min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-lg text-[11px] font-medium text-[#064E3B]/75 hover:text-[#064E3B] hover:bg-[#064E3B]/5 transition-colors cursor-pointer"
                    >
                      {linkCopied ? (
                        <>
                          <Check className="w-3 h-3 text-[#059669]" />
                          <span>Link berhasil disalin!</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3 h-3" />
                          <span>Salin Link Saja</span>
                        </>
                      )}
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
