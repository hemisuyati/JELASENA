import React from 'react';
import { ArrowLeft, Award, Printer, RotateCcw, Sparkles } from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../data/historicalData';
import { SectionId, StudentProfile } from '../types/jelasena';

interface RewardSectionProps {
  student: StudentProfile;
  onUpdateStudent: (profile: StudentProfile) => void;
  results: Record<number, boolean>;
  onNavigate: (id: SectionId) => void;
}

export const RewardSection: React.FC<RewardSectionProps> = ({
  student,
  onUpdateStudent,
  results,
  onNavigate,
}) => {
  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const score = correctCount * 5;

  // Level rubric: 0-60 Pemula, 65-90 Senior, 95-100 Master
  const levelInfo =
    score >= 95
      ? {
          level: 'Master',
          title: '🏆 Mahaguru Penjelajah Sejarah Nusantara',
          badgeColor: 'bg-[#FEF3C7] text-[#92400E] border-[#D97706]',
          motivation:
            'Luar biasa sekali! Kamu berhasil menguasai seluruh jejak kerajaan Hindu, Buddha, dan Islam beserta peninggalan dan maknanya di masa kini dengan ketelitian seorang Master Sejarah. Teruslah jadi pelestari budaya Indonesia yang cerdas dan membanggakan!',
        }
      : score >= 65
      ? {
          level: 'Senior',
          title: '🎖️ Ksatria Senior Penjelajah Nusantara',
          badgeColor: 'bg-[#ECFDF5] text-[#14532D] border-[#15803D]',
          motivation:
            'Keren banget! Kemampuan analisis sejarahmu sudah sangat baik dan mantap di tingkat Senior. Sedikit lagi menuju gelar Master—kamu hebat, berani berpikir kritis, dan siap menjaga warisan daerahmu!',
        }
      : {
          level: 'Pemula',
          title: '🧭 Penjelajah Pemula Nusantara',
          badgeColor: 'bg-[#F3E5CE] text-[#4B2E1B] border-[#9A4206]',
          motivation:
            'Terima kasih sudah berani memulai petualangan sejarah Nusantara! Setiap ahli sejarah hebat berawal dari langkah pertama. Yuk baca lagi Materi Interaktif atau coba ulangi Misi Rahasia agar skormu melesat naik ke level Senior dan Master!',
        };

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const displayName = student.name.trim() || 'Nama Penjelajah Belum Diisi';
  const displayClass = student.kelas.trim() || 'Kelas 4 SD';

  return (
    <div className="space-y-8">
      <div className="no-print space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 10 · Apresiasi Penjelajah Nusantara</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          🏆 Reward, Level Pencapaian & Sertifikat
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24]">
          Selamat telah berpetualang bersama JELASENA! Cek level pencapaianmu dan cetak sertifikat penghargaanmu di bawah ini.
        </p>
      </div>

      {/* Ringkasan Skor & Level + Motivasi */}
      <section className="no-print grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#8A5A2B]">Hasil Evaluasi Kenaikan Tingkat</p>
            <div className="flex items-baseline gap-3">
              <span className="font-mono-num text-5xl font-bold text-[#9A4206]">{score}</span>
              <span className="text-sm text-[#6E4D32]">/ 100 Poin</span>
            </div>
            <p className="text-xs text-[#5C3D24]">
              Jawaban benar: <strong className="font-mono-num">{correctCount}</strong> dari{' '}
              <strong className="font-mono-num">{EVALUATION_QUESTIONS.length}</strong> soal (
              {answeredCount} soal telah dijawab)
            </p>
          </div>

          <div className={`p-4 rounded-xl border ${levelInfo.badgeColor} space-y-1`}>
            <p className="text-xs font-semibold">Level Pencapaianmu:</p>
            <p className="font-display text-xl font-bold">
              Level {levelInfo.level}
            </p>
            <p className="text-xs font-medium">{levelInfo.title}</p>
          </div>

          <div className="space-y-1.5 text-xs text-[#5C3D24] border-t border-[#EADBC3] pt-4">
            <p className="font-bold text-[#3B2314]">Panduan Sistem Level JELASENA:</p>
            <p>• Skor 0 – 60 : Pemula (Penjelajah Muda)</p>
            <p>• Skor 65 – 90 : Senior (Ksatria Sejarah)</p>
            <p>• Skor 95 – 100 : Master (Mahaguru Nusantara)</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#2C1B10] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B45309]" />
              <span>Pesan Motivasi Untukmu</span>
            </h2>
            <p className="text-sm sm:text-base text-[#3B2314] leading-relaxed bg-[#FAF4E8] p-4 rounded-xl border border-[#E3D2B6]">
              “{levelInfo.motivation}”
            </p>

            {/* Quick Identity Editor if student wants to adjust name/class before printing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-[#5C3D24] mb-1">
                  Nama di Sertifikat (Input Teks)
                </label>
                <input
                  type="text"
                  value={student.name}
                  onChange={(e) => onUpdateStudent({ ...student, name: e.target.value })}
                  placeholder="Tulis nama lengkapmu..."
                  className="w-full px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] text-sm text-[#2C1B10]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5C3D24] mb-1">
                  Kelas di Sertifikat (Input Teks)
                </label>
                <input
                  type="text"
                  value={student.kelas}
                  onChange={(e) => onUpdateStudent({ ...student, kelas: e.target.value })}
                  placeholder="Contoh: 4A"
                  className="w-full px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] text-sm text-[#2C1B10]"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9A4206] hover:bg-[#78350F] text-white text-sm font-semibold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan Sertifikat</span>
            </button>
            <button
              onClick={() => onNavigate('evaluasi')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#EFE2CA] text-sm font-semibold text-[#3B2314] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Kembali ke Evaluasi</span>
            </button>
          </div>
        </div>
      </section>

      {/* PRINTABLE DIGITAL CERTIFICATE */}
      <section className="rounded-2xl border-4 border-double border-[#8A5A2B] bg-[#FFFDF6] p-6 sm:p-10 shadow-md">
        <div className="border-2 border-[#C7AF89] rounded-xl p-6 sm:p-10 text-center space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-widest text-[#9A4206] uppercase">
              Piagam Apresiasi Jelajah Sejarah Nusantara (JELASENA)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2C1B10]">
              📜 SERTIFIKAT PENJELAJAH
            </h2>
            <p className="text-xs sm:text-sm text-[#6E4D32]">
              Mata Pelajaran IPAS SD Kelas 4 (Fase B) · Topik: Cerita Tentang Daerahku
            </p>
          </div>

          <div className="space-y-2 py-2">
            <p className="text-sm text-[#5C3D24]">Diberikan dengan bangga kepada:</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#3B2314] underline decoration-[#D97706] decoration-2 underline-offset-8">
              {displayName}
            </p>
            <p className="text-sm font-semibold text-[#7A5636] pt-1">
              Siswa Kelas: {displayClass}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#3B2314] max-w-2xl mx-auto leading-relaxed">
            Telah berhasil menyelesaikan misi pembelajaran interaktif sejarah Kerajaan Hindu, Buddha, dan Islam di Indonesia beserta peninggalannya dengan pencapaian skor{' '}
            <strong className="font-mono-num text-[#9A4206]">{score}/100</strong> dan meraih gelar:
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3B2314] text-[#FDE68A] font-display text-lg font-bold">
            <Award className="w-5 h-5" />
            <span>Level {levelInfo.level} — {levelInfo.title}</span>
          </div>

          <div className="pt-6 border-t border-[#E5D5BC] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#5C3D24]">
            <div className="text-center sm:text-left">
              <p>Tanggal Pencapaian:</p>
              <p className="font-semibold text-[#2C1B10]">{todayFormatted}</p>
            </div>
            <div className="text-center sm:text-right">
              <p>Penyusun Media Pembelajaran:</p>
              <p className="font-display font-bold text-[#2C1B10] text-base">
                Clara Puspita Negara
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="no-print flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('evaluasi')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Evaluasi</span>
        </button>
        <button
          onClick={() => onNavigate('beranda')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Kembali ke Peta Beranda</span>
        </button>
      </div>
    </div>
  );
};
