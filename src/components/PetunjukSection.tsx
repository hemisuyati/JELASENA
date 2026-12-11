import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react';
import { ANCIENT_GUIDE_ICONS, NAV_MAP_ITEMS } from '../data/historicalData';
import { SectionId } from '../types/jelasena';

interface PetunjukSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const PetunjukSection: React.FC<PetunjukSectionProps> = ({ onNavigate }) => {
  const [selectedId, setSelectedId] = useState<string>(ANCIENT_GUIDE_ICONS[0].id);
  const activeRelic = ANCIENT_GUIDE_ICONS.find((i) => i.id === selectedId) || ANCIENT_GUIDE_ICONS[0];

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 2 · Panduan & Peta Menu</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          🧭 Petunjuk Penggunaan & Peta Navigasi Menu
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24] max-w-3xl">
          Klik salah satu artefak kuno untuk memahami cara kerja tombol interaktif, serta lihat fungsi setiap pos pada Peta Navigasi JELASENA di bawahnya.
        </p>
      </div>

      {/* Interactive Split: Ancient Relics Grid + Detail Scroll */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {ANCIENT_GUIDE_ICONS.map((relic) => {
            const isSelected = relic.id === selectedId;
            return (
              <button
                key={relic.id}
                onClick={() => setSelectedId(relic.id)}
                className={`p-5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314] shadow-md'
                    : 'bg-[#FFFDF8] text-[#2C1B10] border-[#D6C3A5] hover:bg-[#F7ECDA] hover:border-[#B45309]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden="true">
                    {relic.emoji}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isSelected ? 'text-[#FDE68A]' : 'text-[#9A4206]'
                    }`}
                  >
                    Klik
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-base font-bold leading-snug">{relic.relicName}</h2>
                  <p className={`text-xs mt-1 ${isSelected ? 'text-[#EBD9BC]' : 'text-[#6E4D32]'}`}>
                    {relic.actionType}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Relic Detail */}
        <div className="lg:col-span-5 rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#F3E5CE] border border-[#D6C3A5] flex items-center justify-center text-4xl shrink-0">
                {activeRelic.emoji}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#9A4206]">
                  Jenis Interaksi: {activeRelic.actionType}
                </p>
                <h2 className="font-display text-xl font-bold text-[#2C1B10]">
                  {activeRelic.relicName}
                </h2>
                <p className="text-xs text-[#6E4D32]">{activeRelic.subtitle}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EADBC3] space-y-3">
              <p className="text-sm sm:text-base text-[#3B2314] leading-relaxed">
                {activeRelic.description}
              </p>
              <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] text-sm text-[#4B2E1B]">
                <strong className="text-[#9A4206]">💡 Tips Penjelajah:</strong> {activeRelic.tip}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EADBC3] text-xs text-[#6E4D32] flex items-center gap-2">
            <MousePointerClick className="w-4 h-4 text-[#9A4206] shrink-0" />
            <span>Coba klik ikon kuno lainnya di sebelah kiri untuk membaca semua petunjuk.</span>
          </div>
        </div>
      </div>

      {/* Ringkasan 3 Tombol Interaktif */}
      <section className="rounded-xl border border-[#D6C3A5] bg-[#F7ECDA] p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-[#2C1B10] mb-3">
          🔑 Mengenal 3 Jenis Aksi Interaktif di Layar
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#FFFDF8] border border-[#DFCDAE]">
            <p className="font-bold text-[#9A4206]">1. Tombol [Klik] 👆</p>
            <p className="text-[#4B2E1B] mt-1">
              Digunakan untuk memilih menu, membuka kisah kerajaan, memilih opsi A/B/C/D, dan bermain Tarik Tambang.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#FFFDF8] border border-[#DFCDAE]">
            <p className="font-bold text-[#9A4206]">2. Area [Seret / Drag] ✋</p>
            <p className="text-[#4B2E1B] mt-1">
              Digunakan untuk menyeret kartu kerajaan atau peninggalan sejarah ke kotak pengelompokan yang tepat.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#FFFDF8] border border-[#DFCDAE]">
            <p className="font-bold text-[#9A4206]">3. Kotak [Input Teks] ⌨️</p>
            <p className="text-[#4B2E1B] mt-1">
              Digunakan untuk mengetikkan pendapat pada Pengantar Materi serta nama peninggalan/tokoh saat Latihan & Evaluasi.
            </p>
          </div>
        </div>
      </section>

      {/* Peta Navigasi & Fungsi Setiap Menu (Ringkas dalam 1 Tempat) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
              🗺️ Peta Navigasi & Fungsi Setiap Menu
            </h2>
            <p className="text-sm text-[#5C3D24] mt-1">
              Berikut urutan pos belajar beserta fungsinya. Kamu bisa klik pos mana saja untuk langsung menuju ke sana.
            </p>
          </div>
          <span className="text-xs font-medium text-[#7A5636]">
            10 Pos Penjelajahan · Klik untuk membuka
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {NAV_MAP_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="group text-left p-4 rounded-xl border border-[#D6C3A5] bg-[#FFFDF8] hover:bg-[#F9EFE0] hover:border-[#B45309] transition-all cursor-pointer flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="text-xs font-mono-num font-semibold text-[#8A5A2B]">
                    Pos {item.orderLabel} · Klik
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#2C1B10] group-hover:text-[#9A4206] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-[#8A5A2B]">{item.shortDesc}</p>
                <p className="text-xs sm:text-sm text-[#4B2E1B] leading-relaxed">
                  {item.functionDesc}
                </p>
              </div>
              <div className="pt-2 border-t border-[#EFE3CE] flex items-center justify-between text-xs font-semibold text-[#9A4206]">
                <span>Buka {item.title}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </button>
        <button
          onClick={() => onNavigate('pendahuluan')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Lanjut ke Pendahuluan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
