import React, { useState } from 'react';

export function RubElHizbStar({ className = 'w-5 h-5 text-[#D97706]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="7"
        y="7"
        width="18"
        height="18"
        transform="rotate(45 16 16)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function IslamicDivider({ light = false }: { light?: boolean }) {
  const lineColor = light ? 'bg-[#F59E0B]/35' : 'bg-[#D97706]/30';
  const iconColor = light ? 'text-[#FDE68A]' : 'text-[#D97706]';

  return (
    <div className="flex items-center justify-center gap-3 my-5" aria-hidden="true">
      <span className={`h-px flex-1 max-w-[80px] ${lineColor}`} />
      <RubElHizbStar className={`w-5 h-5 ${iconColor}`} />
      <span className={`h-px flex-1 max-w-[80px] ${lineColor}`} />
    </div>
  );
}

export function CornerOrnament({
  position,
  className = 'text-[#D97706]/55',
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const rotationMap = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  const posMap = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-right': 'bottom-3 right-3',
    'bottom-left': 'bottom-3 left-3',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`w-12 h-12 pointer-events-none absolute ${posMap[position]} ${rotationMap[position]} ${className}`}
    >
      <path
        d="M4 44V16C4 9.37258 9.37258 4 16 4H44"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 34V18C10 13.5817 13.5817 10 18 10H34"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M4 4L16 16M16 4L10 10"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#04392B] text-[#FFFBEB] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <RubElHizbStar className="w-8 h-8 text-[#F59E0B] mb-2" />
        <span className="font-display text-sm font-semibold text-[#FDE68A]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
