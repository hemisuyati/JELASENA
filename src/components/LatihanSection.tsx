import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { DRAG_KINGDOM_ITEMS, TYPING_PRACTICE_ITEMS } from '../data/historicalData';
import { KingdomTradition, SectionId } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';
import { soundFx } from '../utils/soundFx';

interface LatihanSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const LatihanSection: React.FC<LatihanSectionProps> = ({ onNavigate }) => {
  // --- AKTIVITAS 1: DRAG & DROP KERAJAAN ---
  const [placements, setPlacements] = useState<Record<string, KingdomTradition>>({});
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const [dragChecked, setDragChecked] = useState(false);

  const unplacedItems = DRAG_KINGDOM_ITEMS.filter((item) => !placements[item.id]);

  const handleAssignToZone = (itemId: string, zone: KingdomTradition) => {
    soundFx.playClick();
    setPlacements((prev) => ({ ...prev, [itemId]: zone }));
    setSelectedChipId(null);
    setDragChecked(false);
  };

  const handleRemovePlacement = (itemId: string) => {
    soundFx.playClick();
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    setDragChecked(false);
  };

  const handleDropOnZone = (e: React.DragEvent<HTMLDivElement>, zone: KingdomTradition) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    if (itemId) {
      handleAssignToZone(itemId, zone);
    }
  };

  const dragCorrectCount = DRAG_KINGDOM_ITEMS.filter(
    (item) => placements[item.id] === item.correctTradition
  ).length;

  const checkDragResults = () => {
    setDragChecked(true);
    if (dragCorrectCount === DRAG_KINGDOM_ITEMS.length) {
      soundFx.playApplause();
    } else {
      soundFx.playGentleHint();
    }
  };

  const resetDrag = () => {
    soundFx.playClick();
    setPlacements({});
    setSelectedChipId(null);
    setDragChecked(false);
  };

  // --- AKTIVITAS 2: MENGETIK (INPUT TEKS) ---
  const [typingInputs, setTypingInputs] = useState<Record<string, string>>({});
  const [typingStatus, setTypingStatus] = useState<Record<string, 'correct' | 'wrong' | null>>({});
  const [showClues, setShowClues] = useState<Record<string, boolean>>({});

  const checkTypingAnswer = (id: string, accepted: string[]) => {
    const raw = (typingInputs[id] || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!raw) return;
    const isCorrect = accepted.some((ans) => raw === ans || raw.includes(ans));
    setTypingStatus((prev) => ({ ...prev, [id]: isCorrect ? 'correct' : 'wrong' }));
    if (isCorrect) {
      soundFx.playApplause();
    } else {
      soundFx.playGentleHint();
    }
  };

  const zones: { id: KingdomTradition; title: string; emoji: string }[] = [
    { id: 'Hindu', title: 'Kerajaan Bercorak Hindu', emoji: '🕉️' },
    { id: 'Buddha', title: 'Kerajaan Bercorak Buddha', emoji: '☸️' },
    { id: 'Islam', title: 'Kerajaan Bercorak Islam', emoji: '🕌' },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 8 · Pemantapan Pemahaman</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          ✍️ Latihan Terbimbing: Seret-Lepas & Mengetik
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24] max-w-3xl">
          Asah ingatanmu sebelum masuk ke Evaluasi 20 Soal! Ada dua latihan seru: mengelompokkan kerajaan dengan cara Seret & Lepas, lalu mengetik nama peninggalan sejarah.
        </p>
      </div>

      {/* AKTIVITAS 1: SERET & LEPAS (DRAG & DROP) */}
      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D5BC] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#9A4206]">Aktivitas 1 · Seret & Lepas (Drag & Drop)</p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
              ✋ Cocokkan Jenis Kerajaan di Indonesia
            </h2>
            <p className="text-sm text-[#5C3D24] mt-1">
              Seret setiap kartu nama kerajaan ke kotak corak Hindu, Buddha, atau Islam (atau klik kartu lalu klik kotak tujuan!).
            </p>
          </div>
          <button
            onClick={resetDrag}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#F0E2CB] text-xs font-semibold text-[#3B2314] shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Latihan</span>
          </button>
        </div>

        {/* Pool of Unplaced Kingdom Chips */}
        <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E2D1B5] space-y-3">
          <p className="text-xs font-semibold text-[#6E4D32]">
            Kartu Kerajaan Tersedia ({unplacedItems.length} tersisa) — Seret atau Klik Kartu:
          </p>
          {unplacedItems.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {unplacedItems.map((item) => {
                const isSelected = selectedChipId === item.id;
                return (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedChipId(item.id);
                    }}
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedChipId(isSelected ? null : item.id);
                    }}
                    className={`px-3.5 py-2 rounded-lg border text-sm font-semibold cursor-grab active:cursor-grabbing select-none transition-all ${
                      isSelected
                        ? 'bg-[#9A4206] text-white border-[#9A4206] ring-2 ring-[#F59E0B]'
                        : 'bg-[#FFFDF8] text-[#2C1B10] border-[#C7AF89] hover:border-[#9A4206]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className={`ml-1.5 text-xs font-normal ${isSelected ? 'text-[#FDE68A]' : 'text-[#7A5636]'}`}>
                      ({item.region})
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm font-medium text-[#15803D]">
              Semua kartu kerajaan sudah ditempatkan! Klik "Periksa Jawaban" di bawah untuk melihat hasilnya.
            </p>
          )}
        </div>

        {/* 3 Drop Zones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {zones.map((zone) => {
            const placedInZone = DRAG_KINGDOM_ITEMS.filter((i) => placements[i.id] === zone.id);
            return (
              <div
                key={zone.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDropOnZone(e, zone.id)}
                onClick={() => {
                  if (selectedChipId) {
                    handleAssignToZone(selectedChipId, zone.id);
                  }
                }}
                className={`min-h-[210px] p-4 rounded-xl border-2 border-dashed transition-colors flex flex-col gap-3 ${
                  selectedChipId
                    ? 'border-[#B45309] bg-[#FDF6E9] cursor-pointer'
                    : 'border-[#C7AF89] bg-[#FAF4E8]'
                }`}
              >
                <div className="pb-2 border-b border-[#E2D1B5] flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#2C1B10]">
                    {zone.emoji} {zone.title}
                  </h3>
                  <span className="text-xs font-mono-num text-[#7A5636]">{placedInZone.length}</span>
                </div>

                {placedInZone.length === 0 ? (
                  <p className="text-xs text-[#8A5A2B] my-auto text-center py-6">
                    {selectedChipId ? 'Klik di sini untuk meletakkan kartu' : 'Lepaskan kartu kerajaan di kotak ini'}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {placedInZone.map((item) => {
                      const isRight = item.correctTradition === zone.id;
                      return (
                        <div
                          key={item.id}
                          className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 ${
                            dragChecked
                              ? isRight
                                ? 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]'
                                : 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]'
                              : 'bg-[#FFFDF8] border-[#C7AF89] text-[#2C1B10]'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            {dragChecked &&
                              (isRight ? (
                                <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />
                              ))}
                            <span>{item.name}</span>
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemovePlacement(item.id);
                            }}
                            className="text-xs underline opacity-75 hover:opacity-100 cursor-pointer"
                          >
                            Lepas
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            onClick={checkDragResults}
            disabled={Object.keys(placements).length === 0}
            className="px-5 py-2.5 rounded-xl bg-[#9A4206] hover:bg-[#78350F] disabled:opacity-45 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            Klik: Periksa Pengelompokan
          </button>

          {dragChecked && (
            <div
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold ${
                dragCorrectCount === DRAG_KINGDOM_ITEMS.length
                  ? 'bg-[#ECFDF5] text-[#14532D] border border-[#15803D]'
                  : 'bg-[#FEF3C7] text-[#92400E] border border-[#D97706]'
              }`}
            >
              {dragCorrectCount === DRAG_KINGDOM_ITEMS.length
                ? `🎉 Hebat! Semua ${dragCorrectCount}/${DRAG_KINGDOM_ITEMS.length} kerajaan tepat!`
                : `Benar ${dragCorrectCount} dari ${DRAG_KINGDOM_ITEMS.length} kartu. Kartu bertanda merah bisa dilepas dan dipindah lagi!`}
            </div>
          )}
        </div>
      </section>

      {/* AKTIVITAS 2: MENGETIK PENINGGALAN SEJARAH */}
      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#E5D5BC] pb-4">
          <p className="text-xs font-semibold text-[#9A4206]">Aktivitas 2 · Mengetik Jawaban (Input Teks)</p>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
            ⌨️ Tebak & Ketik Nama Peninggalan Sejarah
          </h2>
          <p className="text-sm text-[#5C3D24] mt-1">
            Amati gambar peninggalan sejarah di bawah ini, lalu ketikkan jawaban yang kamu temukan di kotak input teks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TYPING_PRACTICE_ITEMS.map((item, idx) => {
            const status = typingStatus[item.id];
            const val = typingInputs[item.id] || '';
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#D6C3A5] bg-[#FAF4E8] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-num font-bold text-[#8A5A2B]">
                    <span>Soal Ketik {idx + 1}</span>
                    <span>Input Teks</span>
                  </div>
                  <HistoricalVisual
                    visualKey={item.visualKey}
                    alt={`Gambar soal peninggalan ${idx + 1}`}
                    className="h-44"
                  />
                  <p className="text-sm font-semibold text-[#2C1B10] leading-relaxed">
                    {item.prompt}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        setTypingInputs((prev) => ({ ...prev, [item.id]: e.target.value }));
                        if (status) {
                          setTypingStatus((prev) => ({ ...prev, [item.id]: null }));
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') checkTypingAnswer(item.id, item.acceptedAnswers);
                      }}
                      placeholder="Ketik jawabanmu di sini..."
                      className="flex-1 px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-white text-sm text-[#2C1B10] focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                    />
                    <button
                      onClick={() => checkTypingAnswer(item.id, item.acceptedAnswers)}
                      className="px-4 py-2 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-white text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      Periksa
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      setShowClues((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A4206] hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showClues[item.id] ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk? Klik'}</span>
                  </button>

                  {showClues[item.id] && (
                    <p className="text-xs text-[#5C3D24] bg-[#F3E5CE] p-2.5 rounded-lg">
                      💡 Petunjuk: {item.clue}
                    </p>
                  )}

                  {status === 'correct' && (
                    <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#15803D] text-xs sm:text-sm text-[#14532D]">
                      <strong>🎉 Hebat!</strong> Jawaban benar: <strong>{item.displayAnswer}</strong>. {item.explanation}
                    </div>
                  )}

                  {status === 'wrong' && (
                    <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#B91C1C] text-xs sm:text-sm text-[#7F1D1D]">
                      <strong>💡 Saran Perbaikan:</strong> Ejaan atau jawabanmu belum tepat. Coba buka petunjuk di atas atau cek kembali Materi Interaktif!
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('game')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Game Petualangan</span>
        </button>
        <button
          onClick={() => onNavigate('evaluasi')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Mulai Evaluasi 20 Misi Rahasia</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
