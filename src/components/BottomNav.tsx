import React, { useEffect, useState } from 'react';
import { CalendarDays, Images, UserRound } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'profil', label: 'Profil', icon: UserRound },
  { id: 'acara', label: 'Acara', icon: CalendarDays },
  { id: 'galeri', label: 'Galeri', icon: Images },
] as const;

export function BottomNav() {
  const [activeSection, setActiveSection] = useState<string>('profil');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.15, 0.35] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Navigasi Undangan"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-none md:max-w-md z-40 bg-[#042F24]/95 backdrop-blur-md border-t border-[#F59E0B]/35 shadow-[0_-6px_24px_rgba(0,0,0,0.22)]"
    >
      <div className="grid grid-cols-3 items-center h-[58px] px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`min-h-[46px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FDE68A] ${
                isActive
                  ? 'text-[#FDE68A]'
                  : 'text-[#FFFBEB]/70 hover:text-[#FFFBEB]'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] shrink-0 ${
                  isActive ? 'text-[#F59E0B]' : ''
                }`}
              />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
