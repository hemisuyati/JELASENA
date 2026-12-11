import React from 'react';
import { ArrowRight, Compass, UserCheck } from 'lucide-react';
import { SectionId, StudentProfile } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';

interface BerandaSectionProps {
  student: StudentProfile;
  onUpdateStudent: (profile: StudentProfile) => void;
  onNavigate: (id: SectionId) => void;
}

export const BerandaSection: React.FC<BerandaSectionProps> = ({
  student,
  onUpdateStudent,
  onNavigate,
}) => {
  const isProfileReady = student.name.trim().length > 0 && student.kelas.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Hero Peta Kuno & Identitas Siswa */}
      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Ancient Map Visual */}
          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[460px]">
            <HistoricalVisual
              visualKey="peta_kuno"
              alt="Peta Kuno Penjelajahan Sejarah Nusantara"
              className="w-full h-full rounded-none border-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C1B10]/85 via-[#2C1B10]/25 to-transparent flex flex-col justify-end p-6 sm:p-8 text-[#FAF4E8]">
              <p className="text-xs sm:text-sm font-medium text-[#FDE68A] mb-1">
                IPAS SD Kelas 4 (Fase B) · Topik: Cerita Tentang Daerahku
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight max-w-xl [text-wrap:balance]">
                🗺️ JELASENA: Peta Kuno Jelajah Sejarah Nusantara
              </h1>
              <p className="text-sm sm:text-base text-[#EFE2CC] mt-2 max-w-xl">
                Selamat datang, Penjelajah Muda! Mari menelusuri jejak kerajaan Hindu, Buddha, dan Islam serta peninggalannya di Indonesia.
              </p>
            </div>
          </div>

          {/* Right: Student Name & Class Input Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFDF8] border-t lg:border-t-0 lg:border-l border-[#E4D5BC]">
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10] flex items-center gap-2">
                  <span aria-hidden="true">🪪</span> Daftar Kartu Penjelajah
                </h2>
                <p className="text-sm text-[#5C3D24] mt-1">
                  Tulis nama dan kelasmu terlebih dahulu agar namamu terukir otomatis di Sertifikat Penghargaan nanti.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="student-name" className="block text-sm font-semibold text-[#3B2314] mb-1.5">
                    Nama Lengkap Siswa (Input Teks)
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={student.name}
                    onChange={(e) => onUpdateStudent({ ...student, name: e.target.value })}
                    placeholder="Ketik namamu di sini, contoh: Budi Santoso"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] text-[#2C1B10] placeholder-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B45309] text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="student-class" className="block text-sm font-semibold text-[#3B2314] mb-1.5">
                    Kelas (Input Teks)
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={student.kelas}
                    onChange={(e) => onUpdateStudent({ ...student, kelas: e.target.value })}
                    placeholder="Contoh: 4A / SD Nusantara"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] text-[#2C1B10] placeholder-[#8C6D4F] focus:outline-none focus:ring-2 focus:ring-[#B45309] text-sm"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F5EBD9] border border-[#DEC9A6] text-xs sm:text-sm text-[#4B2E1B] flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 mt-0.5 text-[#9A4206] shrink-0" />
                <span>
                  {isProfileReady
                    ? `Kartu aktif untuk ${student.name} (${student.kelas}). Kamu siap memulai penjelajahan!`
                    : 'Isi Nama dan Kelas di atas, lalu klik tombol di bawah untuk mulai belajar.'}
                </span>
              </div>
            </div>

            <div className="pt-6 space-y-2.5">
              <button
                onClick={() => onNavigate('petunjuk')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#9A4206] hover:bg-[#78350F] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Klik: Buka Petunjuk & Peta Navigasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('pendahuluan')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#EFE2CA] text-[#3B2314] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Langsung ke Pendahuluan JELASENA</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Author Credit at Bottom of Beranda */}
      <footer className="pt-6 border-t border-[#D6C3A5] text-center space-y-1 pb-4">
        <p className="font-display text-base sm:text-lg font-bold text-[#3B2314]">
          By: Clara Puspita Negara
        </p>
        <p className="text-xs text-[#6E4D32]">
          Media Pembelajaran Interaktif IPAS SD Kelas 4 (Fase B) · Topik: Cerita Tentang Daerahku
        </p>
      </footer>
    </div>
  );
};
