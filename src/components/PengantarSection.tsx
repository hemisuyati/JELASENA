import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { INTRO_OPEN_QUESTIONS } from '../data/historicalData';
import { SectionId } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';
import { soundFx } from '../utils/soundFx';

interface PengantarSectionProps {
  answers: Record<string, string>;
  onSaveAnswer: (id: string, value: string) => void;
  onNavigate: (id: SectionId) => void;
}

export const PengantarSection: React.FC<PengantarSectionProps> = ({
  answers,
  onSaveAnswer,
  onNavigate,
}) => {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const handleCheckReflection = (id: string) => {
    const val = (answers[id] || '').trim();
    if (!val) return;
    soundFx.playClick();
    if (!checkedIds.includes(id)) {
      setCheckedIds((prev) => [...prev, id]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 5 · Apersepsi & Pengamatan Awal</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          🔍 Pengantar Materi: Jejak Sejarah di Sekitar Kita
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24] max-w-3xl">
          Sebelum memulai perjalanan ke kerajaan-kerajaan Nusantara, amati gambar peninggalan sejarah berikut dan hubungkan dengan aktivitas manusia di masa lalu hingga kini!
        </p>
      </div>

      {/* Gambaran Awal Berupa Gambar & Informasi Sejarah */}
      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <HistoricalVisual
              visualKey="prasasti_arca"
              alt="Prasasti batu, arca kuno, dan naskah lontar Nusantara"
              className="aspect-[4/3]"
              caption="Prasasti, Arca & Lontar"
            />
            <HistoricalVisual
              visualKey="demak"
              alt="Masjid Agung bersejarah beratap tumpang tiga"
              className="aspect-[4/3]"
              caption="Arsitektur Masjid Nusantara"
            />
          </div>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
              Dari Aktivitas Masa Lalu Menjadi Cerita Daerahku
            </h2>
            <p className="text-sm sm:text-base text-[#3B2314] leading-relaxed">
              Setiap benda tua seperti <strong>batu bertulis (prasasti), candi, patung (arca), masjid tua, keraton,</strong> hingga <strong>tradisi rakyat</strong> bukanlah sekadar benda mati. Benda-benda itu lahir dari aktivitas nyata masyarakat zaman dahulu: berdagang di sungai dan laut, bertani dengan saluran air, beribadah, menulis cerita, dan bekerja sama membangun daerahnya.
            </p>
            <p className="text-sm text-[#5C3D24] leading-relaxed">
              Nah, sebelum masuk ke peta materi kerajaan, tuliskan jawabanmu untuk <strong>3 pertanyaan terbuka</strong> di bawah ini sesuai pengamatan dan pendapatmu sendiri!
            </p>
          </div>
        </div>
      </section>

      {/* 3 Pertanyaan Terbuka (Input Teks) */}
      <section className="space-y-5">
        {INTRO_OPEN_QUESTIONS.map((q) => {
          const textVal = answers[q.id] || '';
          const isSubmitted = checkedIds.includes(q.id);
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono-num font-bold text-[#9A4206]">
                    Pertanyaan Terbuka {q.number} dari 3 · Input Teks
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#2C1B10] leading-snug">
                    {q.prompt}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#6E4D32] flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0" />
                <span>Petunjuk berpikir: {q.clue}</span>
              </p>

              <div className="space-y-3">
                <textarea
                  rows={3}
                  value={textVal}
                  onChange={(e) => onSaveAnswer(q.id, e.target.value)}
                  placeholder="Ketik jawaban pendapatmu di kotak ini..."
                  className="w-full p-3.5 rounded-xl border border-[#C7AF89] bg-[#FAF4E8] text-sm text-[#2C1B10] placeholder-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => handleCheckReflection(q.id)}
                    disabled={!textVal.trim()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] disabled:opacity-45 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Klik: Simpan & Lihat Tanggapan</span>
                  </button>
                  {textVal.trim() && (
                    <span className="text-xs text-[#6E4D32]">
                      Tersimpan otomatis di catatan penjelajah
                    </span>
                  )}
                </div>
              </div>

              {isSubmitted && (
                <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#14532D]">
                  <strong>💬 Catatan Pemandu JELASENA:</strong> {q.sampleInsight}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('tujuan')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tujuan Pembelajaran</span>
        </button>
        <button
          onClick={() => onNavigate('materi')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Jelajahi Materi Interaktif</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
