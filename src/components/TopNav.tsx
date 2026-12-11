import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { NAV_MAP_ITEMS } from '../data/historicalData';
import { SectionId, StudentProfile } from '../types/jelasena';

interface TopNavProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  student: StudentProfile;
  muted: boolean;
  onToggleMute: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  muted,
  onToggleMute,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSelectSection = (id: SectionId) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <div className="no-print sticky top-0 z-40 bg-[#3B2314] text-[#FAF4E8] border-b border-[#5C3A21] shadow-sm">
      <header className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Kiri: Brand Wordmark */}
        <button
          onClick={() => handleSelectSection('beranda')}
          className="font-display text-xl font-bold tracking-tight text-[#FDE68A] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          JELASENA
        </button>

        {/* Pojok Kanan Atas: Kontrol Suara & Menu */}
        <div className="flex items-center gap-2.5 shrink-0" ref={menuRef}>
          <button
            onClick={onToggleMute}
            title={muted ? 'Aktifkan Suara' : 'Matikan Suara'}
            aria-label={muted ? 'Aktifkan Suara' : 'Matikan Suara'}
            className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] border border-[#6B442A] text-[#FDE68A] transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#2C1B10] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Menu</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-xl bg-[#FFFDF8] text-[#2C1B10] border border-[#C7AF89] shadow-xl overflow-hidden z-50"
              >
                <div className="py-1.5 max-h-[75vh] overflow-y-auto divide-y divide-[#F3E9D7]">
                  {NAV_MAP_ITEMS.map((item) => {
                    const isCurrent = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        role="menuitem"
                        onClick={() => handleSelectSection(item.id)}
                        className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isCurrent
                            ? 'bg-[#3B2314] text-[#FDE68A]'
                            : 'hover:bg-[#F7ECDA] text-[#2C1B10]'
                        }`}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};
