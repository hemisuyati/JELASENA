import React from 'react';
import { ArrowLeft, ArrowRight, ScrollText } from 'lucide-react';
import { SectionId, StudentProfile } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';

interface PendahuluanSectionProps {
  student: StudentProfile;
  onNavigate: (id: SectionId) => void;
}

export const PendahuluanSection: React.FC<PendahuluanSectionProps> = ({ student, onNavigate }) => {
  const explorerName = student.name.trim() || 'Penjelajah Muda';

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 3 · Kisah Pembuka Misi</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          📜 Pendahuluan: JELASENA (Jelajah Sejarah Nusantara)
        </h1>
      </div>

      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[260px]">
            <HistoricalVisual
              visualKey="penjelajah"
              alt="Dua penjelajah muda memandang lembah candi Nusantara"
              className="w-full h-full rounded-none border-0"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A4206]">
                <ScrollText className="w-4 h-4" />
                <span>Pesan Resmi Dari Arsip Nusantara</span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10] [text-wrap:balance]">
                Halo {explorerName}! Nusantara Membutuhkan Bantuanmu! 🌍
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-[#3B2314] leading-relaxed">
                <p>
                  Jauh sebelum ada gedung bertingkat dan jalan raya seperti sekarang, kepulauan Indonesia sudah memiliki banyak kerajaan megah bercorak <strong>Hindu, Buddha, dan Islam</strong>. Dari tepi Sungai Mahakam di Kalimantan hingga pesisir Makassar di Sulawesi, para raja, ratu, dan pujangga menuliskan kisah hebat mereka di atas batu prasasti, candi, arca, masjid, dan tradisi daerah.
                </p>
                <p>
                  Namun, catatan waktu di <strong>Peta Kuno JELASENA</strong> kini terpecah-pecah! Kamu diundang bergabung dalam ekspedisi sejarah untuk <strong>mengumpulkan kembali kisah kerajaan di daerah kita</strong>, memecahkan teka-teki peninggalan bersejarah, bertanding di arena permainan, dan membuktikan ketangguhanmu pada 20 Misi Rahasia!
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7ECDA] border border-[#DEC9A6] text-sm text-[#4B2E1B]">
                <p className="font-bold text-[#2C1B10]">🎒 Bekal Misi Penjelajahanmu:</p>
                <p className="mt-1">
                  Rasa ingin tahu, ketelitian membaca peta, dan semangat pantang menyerah seorang pelajar Kelas 4 SD!
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => onNavigate('petunjuk')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#F0E2CB] text-sm font-semibold text-[#3B2314] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Petunjuk</span>
              </button>
              <button
                onClick={() => onNavigate('tujuan')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
              >
                <span>Klik: Terima Misi & Lihat Tujuan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
