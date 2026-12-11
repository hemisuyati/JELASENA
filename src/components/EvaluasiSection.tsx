import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../data/historicalData';
import { EvalQuestion, SectionId } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';
import { soundFx } from '../utils/soundFx';

interface EvaluasiSectionProps {
  results: Record<number, boolean>;
  onRecordResult: (questionId: number, isCorrect: boolean) => void;
  onResetEvaluation: () => void;
  onNavigate: (id: SectionId) => void;
}

export const EvaluasiSection: React.FC<EvaluasiSectionProps> = ({
  results,
  onRecordResult,
  onResetEvaluation,
  onNavigate,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  // Per-question interactive input states
  const [selectedChoice, setSelectedChoice] = useState<Record<number, number>>({});
  const [textInputs, setTextInputs] = useState<Record<number, string>>({});
  const [dragGroups, setDragGroups] = useState<Record<number, Record<string, string>>>({});
  const [activeDragChip, setActiveDragChip] = useState<string | null>(null);
  const [matchPairs, setMatchPairs] = useState<Record<number, Record<string, string>>>({});
  const [activeMatchLeft, setActiveMatchLeft] = useState<string | null>(null);

  const q: EvalQuestion = EVALUATION_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const currentScore = correctCount * 5;
  const currentResult = results[q.id];
  const isAnswered = currentResult !== undefined;

  const evaluateCurrentQuestion = () => {
    let isCorrect = false;

    if (q.type === 'choice') {
      const picked = selectedChoice[q.id];
      if (picked === undefined) return;
      isCorrect = picked === q.correctIndex;
    } else if (q.type === 'text') {
      const raw = (textInputs[q.id] || '').trim().toLowerCase().replace(/\s+/g, ' ');
      if (!raw) return;
      isCorrect = q.acceptedAnswers.some((ans) => raw === ans || raw.includes(ans));
    } else if (q.type === 'drag-group') {
      const placed = dragGroups[q.id] || {};
      if (Object.keys(placed).length < q.items.length) return;
      isCorrect = q.items.every((item) => placed[item.id] === item.targetGroup);
    } else if (q.type === 'matching') {
      const paired = matchPairs[q.id] || {};
      if (Object.keys(paired).length < q.pairs.length) return;
      isCorrect = q.pairs.every((pair) => paired[pair.id] === pair.right);
    }

    onRecordResult(q.id, isCorrect);
    if (isCorrect) {
      soundFx.playApplause();
    } else {
      soundFx.playGentleHint();
    }
  };

  const canSubmit = (() => {
    if (q.type === 'choice') return selectedChoice[q.id] !== undefined;
    if (q.type === 'text') return (textInputs[q.id] || '').trim().length > 0;
    if (q.type === 'drag-group') {
      return Object.keys(dragGroups[q.id] || {}).length === q.items.length;
    }
    if (q.type === 'matching') {
      return Object.keys(matchPairs[q.id] || {}).length === q.pairs.length;
    }
    return false;
  })();

  const handleRestartAll = () => {
    soundFx.playClick();
    onResetEvaluation();
    setSelectedChoice({});
    setTextInputs({});
    setDragGroups({});
    setMatchPairs({});
    setCurrentIdx(0);
  };

  const interactionBadge =
    q.type === 'choice'
      ? 'Klik Pilihan HOTS'
      : q.type === 'text'
      ? 'Input Teks'
      : q.type === 'drag-group'
      ? 'Seret & Lepas (Drag)'
      : 'Menjodohkan (Klik Pasangan)';

  return (
    <div className="space-y-6">
      {/* Header & Score Summary */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#8A5A2B]">
            Pos 9 · Evaluasi Kenaikan Tingkat (20 Soal HOTS)
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
            🛡️ Misi Rahasia Kerajaan Nusantara
          </h1>
          <p className="text-sm text-[#5C3D24]">
            Selesaikan 20 misi rahasia! Jawaban benar mendapat suara tepuk tangan dan tulisan "Hebat!".
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-4 py-2 rounded-xl bg-[#FFFDF8] border border-[#D6C3A5] text-xs sm:text-sm">
            Selesai:{' '}
            <strong className="font-mono-num text-[#2C1B10]">{answeredCount}/20</strong>
            <span className="mx-2 text-[#C7AF89]">·</span>
            Skor:{' '}
            <strong className="font-mono-num text-[#9A4206]">{currentScore}/100</strong>
          </div>
          <button
            onClick={handleRestartAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-xs font-semibold text-[#3B2314] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      {/* 20 Mission Stepper Grid */}
      <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#D6C3A5] flex flex-wrap gap-1.5">
        {EVALUATION_QUESTIONS.map((item, idx) => {
          const res = results[item.id];
          const isCurrent = idx === currentIdx;
          return (
            <button
              key={item.id}
              onClick={() => {
                soundFx.playClick();
                setCurrentIdx(idx);
              }}
              className={`w-9 h-9 rounded-lg text-xs font-mono-num font-bold transition-all cursor-pointer border ${
                isCurrent
                  ? 'bg-[#3B2314] text-[#FDE68A] border-[#3B2314] ring-2 ring-[#F59E0B]/50'
                  : res === true
                  ? 'bg-[#ECFDF5] text-[#15803D] border-[#15803D]'
                  : res === false
                  ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#B91C1C]'
                  : 'bg-[#FAF4E8] text-[#5C3D24] border-[#D6C3A5] hover:bg-[#EFE2CA]'
              }`}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      {/* Active Mission Card */}
      <section className="rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Story Visual + Scenario */}
          <div className="lg:col-span-5 bg-[#F6EBDA] border-b lg:border-b-0 lg:border-r border-[#E2D1B5] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#9A4206]">
                <span className="font-mono-num">Misi {q.id} / 20</span>
                <span>{interactionBadge}</span>
              </div>

              <HistoricalVisual
                visualKey={q.visualKey}
                alt={q.missionTitle}
                className="h-48 sm:h-52"
              />

              <div className="space-y-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#2C1B10]">
                  {q.missionTitle}
                </h2>
                <p className="text-sm text-[#3B2314] leading-relaxed bg-[#FFFDF8] p-3.5 rounded-xl border border-[#E2D1B5]">
                  📜 <strong>Skenario Misi:</strong> {q.storyScenario}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Question & Interactive Response Area */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#2C1B10] leading-snug">
                {q.question}
              </h3>

              {/* TYPE 1: CHOICE (KLIK) */}
              {q.type === 'choice' && (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    const isPicked = selectedChoice[q.id] === idx;
                    return (
                      <button
                        key={opt}
                        disabled={isAnswered}
                        onClick={() => {
                          soundFx.playClick();
                          setSelectedChoice((prev) => ({ ...prev, [q.id]: idx }));
                        }}
                        className={`w-full text-left p-4 rounded-xl border text-sm sm:text-base transition-colors flex items-start justify-between gap-3 ${
                          isPicked
                            ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314]'
                            : 'bg-[#FAF4E8] text-[#2C1B10] border-[#D6C3A5] hover:bg-[#F1E2CA]'
                        } ${isAnswered ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                      >
                        <span>
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                        </span>
                        <span className="text-xs font-semibold shrink-0 opacity-75">Klik</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* TYPE 2: TEXT INPUT (MENGETIK) */}
              {q.type === 'text' && (
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-[#7A5636]">
                    Kotak Input Teks (Ketik jawabanmu di bawah):
                  </label>
                  <input
                    type="text"
                    disabled={isAnswered}
                    value={textInputs[q.id] || ''}
                    onChange={(e) =>
                      setTextInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isAnswered && canSubmit) {
                        evaluateCurrentQuestion();
                      }
                    }}
                    placeholder={q.placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-[#C7AF89] bg-[#FAF4E8] text-sm sm:text-base text-[#2C1B10] focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                  />
                </div>
              )}

              {/* TYPE 3: DRAG-GROUP (SERET & LEPAS) */}
              {q.type === 'drag-group' && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-[#FAF4E8] border border-[#E2D1B5] space-y-2">
                    <p className="text-xs font-semibold text-[#7A5636]">
                      Seret (atau klik) item berikut ke dua kotak kategori di bawah:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {q.items
                        .filter((item) => !(dragGroups[q.id] || {})[item.id])
                        .map((item) => {
                          const isSelected = activeDragChip === item.id;
                          return (
                            <div
                              key={item.id}
                              draggable={!isAnswered}
                              onDragStart={(e) => {
                                e.dataTransfer.setData('text/plain', item.id);
                                setActiveDragChip(item.id);
                              }}
                              onClick={() => {
                                if (isAnswered) return;
                                soundFx.playClick();
                                setActiveDragChip(isSelected ? null : item.id);
                              }}
                              className={`px-3 py-1.5 rounded-lg border text-sm font-semibold cursor-grab select-none ${
                                isSelected
                                  ? 'bg-[#9A4206] text-white border-[#9A4206]'
                                  : 'bg-white text-[#2C1B10] border-[#C7AF89]'
                              }`}
                            >
                              {item.label}
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {q.groups.map((grp) => {
                      const assigned = q.items.filter(
                        (item) => (dragGroups[q.id] || {})[item.id] === grp
                      );
                      return (
                        <div
                          key={grp}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            if (isAnswered) return;
                            const id = e.dataTransfer.getData('text/plain');
                            if (id) {
                              soundFx.playClick();
                              setDragGroups((prev) => ({
                                ...prev,
                                [q.id]: { ...(prev[q.id] || {}), [id]: grp },
                              }));
                              setActiveDragChip(null);
                            }
                          }}
                          onClick={() => {
                            if (isAnswered || !activeDragChip) return;
                            soundFx.playClick();
                            setDragGroups((prev) => ({
                              ...prev,
                              [q.id]: { ...(prev[q.id] || {}), [activeDragChip]: grp },
                            }));
                            setActiveDragChip(null);
                          }}
                          className="min-h-[120px] p-3.5 rounded-xl border-2 border-dashed border-[#C7AF89] bg-[#FAF4E8] space-y-2 cursor-pointer"
                        >
                          <p className="text-xs font-bold text-[#3B2314] border-b border-[#E2D1B5] pb-1.5">
                            📦 {grp}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {assigned.map((item) => (
                              <span
                                key={item.id}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#C7AF89] text-xs font-semibold text-[#2C1B10]"
                              >
                                {item.label}
                                {!isAnswered && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setDragGroups((prev) => {
                                        const nextMap = { ...(prev[q.id] || {}) };
                                        delete nextMap[item.id];
                                        return { ...prev, [q.id]: nextMap };
                                      });
                                    }}
                                    className="text-[#9A4206] font-bold cursor-pointer"
                                  >
                                    ×
                                  </button>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TYPE 4: MATCHING (MENJODOHKAN) */}
              {q.type === 'matching' && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#7A5636]">
                    Cara menjodohkan: Klik 1 kartu kiri, lalu klik pasangannya di kanan!
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      {q.pairs.map((p) => {
                        const pairedRight = (matchPairs[q.id] || {})[p.id];
                        const isActive = activeMatchLeft === p.id;
                        return (
                          <button
                            key={p.id}
                            disabled={isAnswered}
                            onClick={() => {
                              soundFx.playClick();
                              setActiveMatchLeft(isActive ? null : p.id);
                            }}
                            className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-[#9A4206] text-white border-[#9A4206]'
                                : pairedRight
                                ? 'bg-[#F3E5CE] text-[#2C1B10] border-[#B45309]'
                                : 'bg-[#FAF4E8] text-[#2C1B10] border-[#C7AF89]'
                            }`}
                          >
                            <div>{p.left}</div>
                            {pairedRight && (
                              <div className={`text-xs mt-1 ${isActive ? 'text-[#FDE68A]' : 'text-[#9A4206]'}`}>
                                ➔ {pairedRight}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2">
                      {[...q.pairs]
                        .sort((a, b) => a.right.localeCompare(b.right))
                        .map((p) => (
                          <button
                            key={p.right}
                            disabled={isAnswered || !activeMatchLeft}
                            onClick={() => {
                              if (!activeMatchLeft) return;
                              soundFx.playClick();
                              setMatchPairs((prev) => ({
                                ...prev,
                                [q.id]: { ...(prev[q.id] || {}), [activeMatchLeft]: p.right },
                              }));
                              setActiveMatchLeft(null);
                            }}
                            className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                              activeMatchLeft
                                ? 'bg-[#FFFDF8] border-[#B45309] hover:bg-[#F5E8D0] cursor-pointer text-[#2C1B10]'
                                : 'bg-[#FAF4E8] border-[#D6C3A5] text-[#6E4D32] cursor-default'
                            }`}
                          >
                            {p.right}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {/* INSTANT FEEDBACK BANNER */}
              {isAnswered && (
                <div
                  className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                    currentResult
                      ? 'bg-[#ECFDF5] border-[#15803D] text-[#14532D]'
                      : 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-base">
                    {currentResult ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                        <span>👏 Hebat! (+5 Poin)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0" />
                        <span>Belum Tepat — Perhatikan Saran Perbaikan</span>
                      </>
                    )}
                  </div>
                  <p className="leading-relaxed">
                    {currentResult ? q.correctFeedback : q.wrongSuggestion}
                  </p>
                </div>
              )}
            </div>

            {/* Submit & Next Controls */}
            <div className="pt-4 border-t border-[#E5D5BC] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] disabled:opacity-40 text-xs sm:text-sm font-semibold text-[#3B2314] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(EVALUATION_QUESTIONS.length - 1, i + 1))
                  }
                  disabled={currentIdx === EVALUATION_QUESTIONS.length - 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C7AF89] bg-[#FAF4E8] disabled:opacity-40 text-xs sm:text-sm font-semibold text-[#3B2314] cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {!isAnswered ? (
                <button
                  onClick={evaluateCurrentQuestion}
                  disabled={!canSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9A4206] hover:bg-[#78350F] disabled:opacity-45 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Kirim Jawaban Misi</span>
                </button>
              ) : currentIdx < EVALUATION_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setCurrentIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3B2314] hover:bg-[#5C3A21] text-white text-sm font-semibold cursor-pointer"
                >
                  <span>Lanjut Misi {currentIdx + 2}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    soundFx.playApplause();
                    onNavigate('reward');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  <span>Lihat Reward & Sertifikat</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Shortcut to Certificate */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          onClick={() => onNavigate('latihan')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Latihan Terbimbing</span>
        </button>

        <button
          onClick={() => onNavigate('reward')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#3B2314] hover:bg-[#5C3A21] text-sm font-semibold text-[#FDE68A] cursor-pointer"
        >
          <Award className="w-4 h-4" />
          <span>Buka Halaman Reward & Sertifikat ({answeredCount}/20 selesai)</span>
        </button>
      </div>
    </div>
  );
};
