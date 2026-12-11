import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, RotateCcw, Trophy } from 'lucide-react';
import { TUG_OF_WAR_QUESTIONS } from '../data/historicalData';
import { SectionId } from '../types/jelasena';
import { GENERATED_IMAGES } from './HistoricalVisual';
import { soundFx } from '../utils/soundFx';

interface GameSectionProps {
  onNavigate: (id: SectionId) => void;
}

type ActiveGameTab = 'tug' | 'puzzle';

// Solvable 3x3 sliding puzzle helper (0 represents empty tile)
function createSolvableBoard(): number[] {
  const board = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  let emptyIdx = 8;
  let lastIdx = -1;
  // Perform 45 random valid slides from solved state so it is guaranteed solvable
  for (let step = 0; step < 45; step++) {
    const row = Math.floor(emptyIdx / 3);
    const col = emptyIdx % 3;
    const neighbors: number[] = [];
    if (row > 0) neighbors.push(emptyIdx - 3);
    if (row < 2) neighbors.push(emptyIdx + 3);
    if (col > 0) neighbors.push(emptyIdx - 1);
    if (col < 2) neighbors.push(emptyIdx + 1);
    const filtered = neighbors.filter((n) => n !== lastIdx);
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    board[emptyIdx] = board[pick];
    board[pick] = 0;
    lastIdx = emptyIdx;
    emptyIdx = pick;
  }
  return board;
}

function isBoardSolved(board: number[]): boolean {
  for (let i = 0; i < 8; i++) {
    if (board[i] !== i + 1) return false;
  }
  return board[8] === 0;
}

export const GameSection: React.FC<GameSectionProps> = ({ onNavigate }) => {
  const [activeGame, setActiveGame] = useState<ActiveGameTab>('tug');

  // --- GAME 1: TARIK TAMBANG (2 KELOMPOK) ---
  const [teamAName, setTeamAName] = useState('Tim Garuda');
  const [teamBName, setTeamBName] = useState('Tim Rajawali');
  // ropePos ranges from -4 (Team A wins) to +4 (Team B wins)
  const [ropePos, setRopePos] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [roundFeedback, setRoundFeedback] = useState<string | null>(null);
  const [activeTurn, setActiveTurn] = useState<'A' | 'B'>('A');

  const winner = ropePos <= -4 ? 'A' : ropePos >= 4 ? 'B' : null;
  const currentQ = TUG_OF_WAR_QUESTIONS[qIndex % TUG_OF_WAR_QUESTIONS.length];

  const handleTeamAnswer = (team: 'A' | 'B', optIndex: number) => {
    if (winner) return;
    const isCorrect = optIndex === currentQ.correctIndex;
    if (isCorrect) {
      soundFx.playRopePull();
      const delta = team === 'A' ? -1 : 1;
      const nextPos = Math.max(-4, Math.min(4, ropePos + delta));
      setRopePos(nextPos);
      if (nextPos === -4 || nextPos === 4) {
        soundFx.playApplause();
      }
      setRoundFeedback(
        `🎉 ${team === 'A' ? teamAName : teamBName} benar! Tali tertarik mendekati garis finish! (${currentQ.fact})`
      );
      setQIndex((prev) => prev + 1);
      setActiveTurn(team === 'A' ? 'B' : 'A');
    } else {
      soundFx.playGentleHint();
      setRoundFeedback(
        `💡 Jawaban ${team === 'A' ? teamAName : teamBName} belum tepat. Giliran berganti ke ${
          team === 'A' ? teamBName : teamAName
        }!`
      );
      setActiveTurn(team === 'A' ? 'B' : 'A');
    }
  };

  const resetTugGame = () => {
    soundFx.playClick();
    setRopePos(0);
    setQIndex(0);
    setRoundFeedback(null);
    setActiveTurn('A');
  };

  // --- GAME 2: PUZZLE ARTEFAK HINDU-BUDDHA ---
  const [artifactChoice, setArtifactChoice] = useState<'borobudur' | 'prambanan'>('borobudur');
  const [board, setBoard] = useState<number[]>(() => createSolvableBoard());
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  const solved = useMemo(() => isBoardSolved(board), [board]);
  const puzzleImageSrc = GENERATED_IMAGES[artifactChoice];

  const handleTileClick = (index: number) => {
    if (solved) return;
    const emptyIdx = board.indexOf(0);
    const row = Math.floor(index / 3);
    const col = index % 3;
    const emptyRow = Math.floor(emptyIdx / 3);
    const emptyCol = emptyIdx % 3;
    const isAdjacent = Math.abs(row - emptyRow) + Math.abs(col - emptyCol) === 1;

    if (!isAdjacent) return;

    const next = [...board];
    next[emptyIdx] = next[index];
    next[index] = 0;
    setBoard(next);
    setMoves((m) => m + 1);

    if (isBoardSolved(next)) {
      soundFx.playApplause();
    } else {
      soundFx.playClick();
    }
  };

  const resetPuzzle = (choice?: 'borobudur' | 'prambanan') => {
    soundFx.playClick();
    if (choice) setArtifactChoice(choice);
    setBoard(createSolvableBoard());
    setMoves(0);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#8A5A2B]">Pos 7 · Arena Bermain Sambil Belajar</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
          🎮 Game Petualangan Nusantara (2 Permainan)
        </h1>
        <p className="text-sm sm:text-base text-[#5C3D24] max-w-2xl">
          Pilih salah satu dari 2 game interaktif di bawah ini: adu cepat 2 kelompok di Tarik Tambang Sejarah atau susun Puzzle Artefak Candi Hindu-Buddha!
        </p>
      </div>

      {/* Switcher 2 Games */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveGame('tug');
          }}
          className={`px-5 py-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
            activeGame === 'tug'
              ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314]'
              : 'bg-[#FFFDF8] text-[#3B2314] border-[#D6C3A5] hover:bg-[#F7ECDA]'
          }`}
        >
          🪢 Game 1: Tarik Tambang 2 Kelompok
        </button>
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveGame('puzzle');
          }}
          className={`px-5 py-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
            activeGame === 'puzzle'
              ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314]'
              : 'bg-[#FFFDF8] text-[#3B2314] border-[#D6C3A5] hover:bg-[#F7ECDA]'
          }`}
        >
          🧩 Game 2: Puzzle Artefak Candi Hindu-Buddha
        </button>
      </div>

      {/* GAME 1: TARIK TAMBANG */}
      {activeGame === 'tug' ? (
        <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D5BC] pb-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
                🪢 Lomba Tarik Tambang Sejarah Nusantara
              </h2>
              <p className="text-sm text-[#5C3D24]">
                Bentuk 2 kelompok di kelas! Kelompok yang gilirannya menjawab benar akan menarik bendera tambang 1 langkah ke wilayahnya. Capai 4 langkah untuk menang!
              </p>
            </div>
            <button
              onClick={resetTugGame}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#F0E2CB] text-xs font-semibold text-[#3B2314] shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Pertandingan</span>
            </button>
          </div>

          {/* Editable Team Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#F59E0B] flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#92400E] whitespace-nowrap">Kelompok Kiri:</span>
              <input
                type="text"
                value={teamAName}
                onChange={(e) => setTeamAName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#D97706] text-sm font-semibold text-[#2C1B10]"
              />
            </div>
            <div className="p-3 rounded-xl bg-[#E0F2FE] border border-[#0284C7] flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#075985] whitespace-nowrap">Kelompok Kanan:</span>
              <input
                type="text"
                value={teamBName}
                onChange={(e) => setTeamBName(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#0284C7] text-sm font-semibold text-[#2C1B10]"
              />
            </div>
          </div>

          {/* Visual Tug-Of-War Track */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#F4E7CF] border border-[#D6C3A5] space-y-4">
            <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
              <span className="text-[#92400E]">🏁 FINISH {teamAName}</span>
              <span className="font-mono-num text-[#4B2E1B]">
                Posisi Tali: {ropePos === 0 ? 'Seimbang (0)' : ropePos < 0 ? `${teamAName} +${Math.abs(ropePos)}` : `${teamBName} +${ropePos}`}
              </span>
              <span className="text-[#075985]">FINISH {teamBName} 🏁</span>
            </div>

            {/* Rope Track with 9 steps (-4..+4) */}
            <div className="relative h-20 flex items-center">
              {/* Finish Lines */}
              <div className="absolute left-4 top-2 bottom-2 w-1 bg-[#B45309] rounded" />
              <div className="absolute right-4 top-2 bottom-2 w-1 bg-[#0284C7] rounded" />
              <div className="absolute left-1/2 top-3 bottom-3 w-0.5 bg-[#8A5A2B]/40 -translate-x-1/2" />

              {/* Rope Line */}
              <div className="w-full h-3 bg-[#8B5A2B] rounded-full border-y border-[#5C3A21]" />

              {/* Moving Center Flag + Team Pullers */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300 flex items-center gap-2"
                style={{ left: `${50 + ropePos * 10}%` }}
              >
                <span className="text-2xl" aria-hidden="true">🦁</span>
                <div className="px-2.5 py-1 rounded-lg bg-[#B91C1C] text-white text-xs font-bold shadow">
                  🚩 TALI
                </div>
                <span className="text-2xl" aria-hidden="true">🦅</span>
              </div>
            </div>
          </div>

          {winner ? (
            <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#15803D] text-center space-y-3">
              <Trophy className="w-10 h-10 text-[#B45309] mx-auto" />
              <h3 className="font-display text-2xl font-bold text-[#14532D]">
                🎉 Selamat! {winner === 'A' ? teamAName : teamBName} Menang Tarik Tambang!
              </h3>
              <p className="text-sm text-[#166534]">
                Kerja sama tim yang hebat! Klik tombol di bawah untuk bertanding ulang dengan soal baru.
              </p>
              <button
                onClick={resetTugGame}
                className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
              >
                Main Lagi
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FAF4E8] border border-[#D6C3A5] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono-num font-bold text-[#9A4206]">
                    Pertanyaan #{qIndex + 1}
                  </span>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-lg ${
                      activeTurn === 'A'
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : 'bg-[#E0F2FE] text-[#075985]'
                    }`}
                  >
                    Giliran Menjawab: {activeTurn === 'A' ? teamAName : teamBName}
                  </span>
                </div>
                <p className="font-display text-lg sm:text-xl font-bold text-[#2C1B10]">
                  {currentQ.question}
                </p>
              </div>

              {roundFeedback && (
                <div className="p-3.5 rounded-xl bg-[#F7ECDA] border border-[#D6C3A5] text-sm text-[#3B2314]">
                  {roundFeedback}
                </div>
              )}

              {/* Answer Options for Active Team */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={opt}
                    onClick={() => handleTeamAnswer(activeTurn, idx)}
                    className="p-4 rounded-xl border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#3B2314] hover:text-[#FAF4E8] text-left font-semibold text-sm sm:text-base transition-colors cursor-pointer flex items-center justify-between gap-3"
                  >
                    <span>
                      {String.fromCharCode(65 + idx)}. {opt}
                    </span>
                    <span className="text-xs opacity-75">Klik</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        /* GAME 2: PUZZLE ARTEFAK HINDU-BUDDHA */
        <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5D5BC] pb-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2C1B10]">
                🧩 Puzzle Artefak Candi Kerajaan Hindu-Buddha
              </h2>
              <p className="text-sm text-[#5C3D24]">
                Klik kepingan gambar di sebelah kotak kosong untuk menggeser dan menyusun kembali artefak bersejarah Indonesia!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => resetPuzzle('borobudur')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                  artifactChoice === 'borobudur'
                    ? 'bg-[#9A4206] text-white border-[#9A4206]'
                    : 'bg-[#FAF4E8] text-[#3B2314] border-[#C7AF89]'
                }`}
              >
                Candi Borobudur (Buddha)
              </button>
              <button
                onClick={() => resetPuzzle('prambanan')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                  artifactChoice === 'prambanan'
                    ? 'bg-[#9A4206] text-white border-[#9A4206]'
                    : 'bg-[#FAF4E8] text-[#3B2314] border-[#C7AF89]'
                }`}
              >
                Candi Prambanan (Hindu)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 3x3 Puzzle Board */}
            <div className="lg:col-span-6 flex flex-col items-center gap-4">
              <div className="w-full max-w-[360px] aspect-square grid grid-cols-3 gap-1.5 p-2.5 rounded-2xl bg-[#3B2314] border-2 border-[#784B24] shadow-md">
                {board.map((tileValue, idx) => {
                  if (tileValue === 0) {
                    return (
                      <div
                        key="empty"
                        className="rounded-lg bg-[#24140B] border border-dashed border-[#6E4726] flex items-center justify-center text-xs text-[#A88B6E]"
                      >
                        Kosong
                      </div>
                    );
                  }
                  const origIdx = tileValue - 1;
                  const origRow = Math.floor(origIdx / 3);
                  const origCol = origIdx % 3;

                  const emptyIdx = board.indexOf(0);
                  const canMove =
                    Math.abs(Math.floor(idx / 3) - Math.floor(emptyIdx / 3)) +
                      Math.abs((idx % 3) - (emptyIdx % 3)) ===
                    1;

                  return (
                    <button
                      key={tileValue}
                      onClick={() => handleTileClick(idx)}
                      aria-label={`Kepingan nomor ${tileValue}`}
                      className={`relative rounded-lg overflow-hidden border transition-transform ${
                        canMove && !solved
                          ? 'border-[#F59E0B] ring-2 ring-[#F59E0B]/40 hover:scale-[0.98] cursor-pointer'
                          : 'border-[#5C3A21] cursor-default'
                      }`}
                      style={{
                        backgroundImage: `url(${puzzleImageSrc})`,
                        backgroundSize: '300% 300%',
                        backgroundPosition: `${origCol * 50}% ${origRow * 50}%`,
                      }}
                    >
                      <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#2C1B10]/75 text-[#FDE68A] text-[10px] font-mono-num font-bold">
                        {tileValue}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="text-sm font-mono-num font-semibold text-[#4B2E1B]">
                  Langkah: {moves}
                </span>
                <button
                  onClick={() => setShowPreview((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] hover:bg-[#F0E2CB] text-xs font-semibold text-[#3B2314] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{showPreview ? 'Tutup Contoh Gambar' : 'Lihat Gambar Utuh'}</span>
                </button>
                <button
                  onClick={() => resetPuzzle()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-xs font-semibold text-white cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Acak Ulang</span>
                </button>
              </div>
            </div>

            {/* Info & Preview Panel */}
            <div className="lg:col-span-6 space-y-4">
              {solved ? (
                <div className="p-6 rounded-2xl bg-[#ECFDF5] border border-[#15803D] space-y-3">
                  <h3 className="font-display text-xl font-bold text-[#14532D]">
                    🎉 Hebat! Puzzle Artefak Berhasil Tersusun dalam {moves} Langkah!
                  </h3>
                  <p className="text-sm text-[#166534] leading-relaxed">
                    {artifactChoice === 'borobudur'
                      ? 'Kamu baru saja menyusun Candi Borobudur, peninggalan Kerajaan Mataram Buddha (Wangsa Sailendra) yang diakui dunia sebagai candi Buddha terbesar!'
                      : 'Kamu baru saja menyusun Candi Prambanan, kompleks candi Hindu termegah peninggalan Kerajaan Mataram Kuno di Jawa Tengah!'}
                  </p>
                </div>
              ) : (
                <div className="p-5 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#2C1B10]">
                    Cara Bermain Puzzle (Klik)
                  </h3>
                  <p className="text-sm text-[#4B2E1B] leading-relaxed">
                    Kepingan yang memiliki garis tepi berwarna keemasan berada tepat di sebelah kotak kosong. Klik kepingan tersebut untuk menggesernya hingga urutan nomor 1 sampai 8 membentuk gambar candi yang utuh!
                  </p>
                </div>
              )}

              {(showPreview || solved) && (
                <div className="rounded-xl overflow-hidden border border-[#D6C3A5] bg-[#EFE3CC]">
                  <img
                    src={puzzleImageSrc}
                    alt={`Contoh gambar utuh ${artifactChoice}`}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-64 object-cover"
                  />
                  <p className="px-3 py-2 text-xs font-medium text-[#5C3D24] bg-[#F7ECDA]">
                    Pratinjau Utuh:{' '}
                    {artifactChoice === 'borobudur'
                      ? 'Candi Borobudur (Corak Buddha)'
                      : 'Candi Prambanan (Corak Hindu)'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('materi')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Materi Interaktif</span>
        </button>
        <button
          onClick={() => onNavigate('latihan')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Lanjut ke Latihan Terbimbing</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
