import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { LEARNING_GOALS } from '../data/historicalData';
import { SectionId } from '../types/jelasena';

interface TujuanSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const TujuanSection: React.FC<TujuanSectionProps> = ({ onNavigate }) => {
  const [acceptedMissions, setAcceptedMissions] = useState<string[]>([]);

  const toggleMission = (code: string) => {
    setAcceptedMissions((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]
    );
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 4 · Target Ekspedisi Kelas 4 (Fase B)</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          🎯 Tujuan Pembelajaran: 3 Misi Tantangan Penjelajah
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24] max-w-2xl">
          Setiap penjelajah tangguh harus menaklukkan tiga misi utama berikut ini. Klik kartu misi untuk menandai kesiapanmu!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {LEARNING_GOALS.map((goal) => {
          const accepted = acceptedMissions.includes(goal.code);
          return (
            <div
              key={goal.code}
              className={`rounded-2xl border p-6 flex flex-col justify-between gap-5 transition-colors ${
                accepted
                  ? 'bg-[#F5E8D0] border-[#9A4206]'
                  : 'bg-[#FFFDF8] border-[#D6C3A5]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden="true">
                    {goal.emoji}
                  </span>
                  <span className="text-xs font-mono-num font-bold text-[#8A5A2B]">
                    {goal.code}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#2C1B10]">{goal.title}</h2>
                <p className="text-sm text-[#3B2314] leading-relaxed">{goal.description}</p>
              </div>

              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-[#FAF4E8] border border-[#E2D1B5] text-xs sm:text-sm text-[#5C3D24]">
                  <strong className="text-[#9A4206] flex items-center gap-1.5 mb-1">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    Tantangan Misi:
                  </strong>
                  <span>{goal.challenge}</span>
                </div>

                <button
                  onClick={() => toggleMission(goal.code)}
                  className={`w-full py-2.5 px-4 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    accepted
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#3B2314] hover:bg-[#5C3A21] text-[#FAF4E8]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{accepted ? 'Misi Siap Dijalankan!' : 'Klik: Saya Siap Taklukkan Misi Ini'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#D6C3A5] bg-[#FFFDF8] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-sm text-[#4B2E1B]">
          <strong>Progres Kesiapan Misi:</strong>{' '}
          <span className="font-mono-num font-bold text-[#9A4206]">
            {acceptedMissions.length} / {LEARNING_GOALS.length}
          </span>{' '}
          misi telah ditandai siap. Mari pemanasan dulu di Pengantar Materi!
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('pendahuluan')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#F0E2CB] text-sm font-semibold text-[#3B2314] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Pendahuluan</span>
          </button>
          <button
            onClick={() => onNavigate('pengantar')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
          >
            <span>Lanjut ke Pengantar Materi</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
