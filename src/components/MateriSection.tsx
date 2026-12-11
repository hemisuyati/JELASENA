import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Coins,
  Crown,
  Landmark,
  Sparkles,
  Trophy,
  Video,
} from 'lucide-react';
import {
  HERITAGE_CATEGORIES,
  KINGDOMS,
  LEARNING_VIDEO_CHAPTERS,
} from '../data/historicalData';
import { KingdomTradition, SectionId } from '../types/jelasena';
import { HistoricalVisual } from './HistoricalVisual';
import { LearningVideoPlayer } from './LearningVideoPlayer';
import { soundFx } from '../utils/soundFx';

interface MateriSectionProps {
  studiedIds: string[];
  onToggleStudied: (id: string) => void;
  onNavigate: (id: SectionId) => void;
}

type MateriTab = KingdomTradition | 'Peninggalan';

export const MateriSection: React.FC<MateriSectionProps> = ({
  studiedIds,
  onToggleStudied,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<MateriTab>('Hindu');
  const [selectedKingdomId, setSelectedKingdomId] = useState<string>('kutai');
  const [selectedHeritageId, setSelectedHeritageId] = useState<string>('prasasti');
  const [showVideo, setShowVideo] = useState<boolean>(true);

  const hinduKingdoms = KINGDOMS.filter((k) => k.tradition === 'Hindu');
  const buddhaKingdoms = KINGDOMS.filter((k) => k.tradition === 'Buddha');
  const islamKingdoms = KINGDOMS.filter((k) => k.tradition === 'Islam');

  const currentKingdomList =
    activeTab === 'Hindu'
      ? hinduKingdoms
      : activeTab === 'Buddha'
      ? buddhaKingdoms
      : activeTab === 'Islam'
      ? islamKingdoms
      : [];

  const activeKingdom =
    currentKingdomList.find((k) => k.id === selectedKingdomId) || currentKingdomList[0];

  const activeHeritage =
    HERITAGE_CATEGORIES.find((h) => h.id === selectedHeritageId) || HERITAGE_CATEGORIES[0];

  const activeVideoChapter =
    LEARNING_VIDEO_CHAPTERS.find((c) => c.id === activeTab) || LEARNING_VIDEO_CHAPTERS[0];

  const handleTabChange = (tab: MateriTab) => {
    soundFx.playClick();
    setActiveTab(tab);
    if (tab === 'Hindu') setSelectedKingdomId(hinduKingdoms[0].id);
    if (tab === 'Buddha') setSelectedKingdomId(buddhaKingdoms[0].id);
    if (tab === 'Islam') setSelectedKingdomId(islamKingdoms[0].id);
  };

  const totalTopics = KINGDOMS.length + HERITAGE_CATEGORIES.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#8A5A2B]">Pos 6 · Kitab Jelajah Nusantara</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#2C1B10]">
            🏛️ Materi Lengkap & Video Pembelajaran
          </h1>
          <p className="text-sm sm:text-base text-[#5C3D24] max-w-2xl">
            Tonton video pembelajaran sesuai topik, lalu jelajahi kisah lengkap setiap kerajaan Hindu, Buddha, Islam, beserta peninggalan dan pengaruhnya di masa kini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => {
              soundFx.playClick();
              setShowVideo((v) => !v);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#3B2314] hover:bg-[#5C3A21] text-[#FDE68A] text-xs font-semibold cursor-pointer"
          >
            <Video className="w-4 h-4" />
            <span>{showVideo ? 'Sembunyikan Video' : 'Tampilkan Video'}</span>
          </button>
          <div className="px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#D6C3A5] text-xs sm:text-sm text-[#4B2E1B]">
            Dipelajari:{' '}
            <strong className="font-mono-num text-[#9A4206]">
              {studiedIds.length} / {totalTopics}
            </strong>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#EFE3CC] border border-[#D6C3A5]">
        {(
          [
            { id: 'Hindu', label: '🕉️ Kerajaan Hindu (7)' },
            { id: 'Buddha', label: '☸️ Kerajaan Buddha (2)' },
            { id: 'Islam', label: '🕌 Kerajaan Islam (6)' },
            { id: 'Peninggalan', label: '🗿 Peninggalan & Tradisi (4)' },
          ] as { id: MateriTab; label: string }[]
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#3B2314] text-[#FAF4E8] shadow-sm'
                  : 'text-[#4B2E1B] hover:bg-[#E5D3B3]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Video Pembelajaran Interaktif Sesuai Bab Aktif */}
      {showVideo && (
        <LearningVideoPlayer
          chapter={activeVideoChapter}
          allChapters={LEARNING_VIDEO_CHAPTERS}
          onSelectChapter={(chId) => handleTabChange(chId)}
        />
      )}

      {/* Content Area */}
      {activeTab !== 'Peninggalan' && activeKingdom ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Selector List */}
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#7A5636] px-1">
              Klik Nama Kerajaan ({currentKingdomList.length}):
            </p>
            {currentKingdomList.map((k, index) => {
              const isSelected = k.id === activeKingdom.id;
              const isStudied = studiedIds.includes(k.id);
              return (
                <button
                  key={k.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedKingdomId(k.id);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314]'
                      : 'bg-[#FFFDF8] text-[#2C1B10] border-[#D6C3A5] hover:bg-[#F7ECDA]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-mono-num ${
                        isSelected ? 'text-[#FDE68A]' : 'text-[#8A5A2B]'
                      }`}
                    >
                      {index + 1}. {k.region}
                    </p>
                    <p className="font-display text-base font-bold mt-0.5">{k.name}</p>
                  </div>
                  {isStudied && (
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        isSelected ? 'text-[#86EFAC]' : 'text-[#15803D]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Kingdom Spotlight Card (Materi Lengkap) */}
          <div className="lg:col-span-8 rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-b border-[#E5D5BC]">
              <div className="md:col-span-5 min-h-[240px]">
                <HistoricalVisual
                  visualKey={activeKingdom.visualKey}
                  alt={`Ilustrasi sejarah ${activeKingdom.name}`}
                  className="w-full h-full rounded-none border-0"
                />
              </div>
              <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#9A4206] flex flex-wrap items-center gap-2">
                    <span>Corak {activeKingdom.tradition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeKingdom.era}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#2C1B10]">
                    {activeKingdom.name}
                  </h2>
                  <p className="text-xs font-medium text-[#6E4D32]">
                    📍 Wilayah: {activeKingdom.region}
                  </p>
                  <p className="text-sm sm:text-base text-[#3B2314] leading-relaxed pt-1">
                    {activeKingdom.highlights}
                  </p>
                </div>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    onToggleStudied(activeKingdom.id);
                  }}
                  className={`self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    studiedIds.includes(activeKingdom.id)
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#F3E5CE] hover:bg-[#E7D1AE] text-[#3B2314]'
                  }`}
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>
                    {studiedIds.includes(activeKingdom.id)
                      ? 'Sudah Dipelajari ✓'
                      : 'Klik: Tandai Sudah Dipelajari'}
                  </span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Materi Naratif Lengkap */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#9A4206] flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span>Awal Berdiri</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">
                    {activeKingdom.backgroundStory}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#9A4206] flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 shrink-0" />
                    <span>Masa Kejayaan</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">
                    {activeKingdom.goldenAgeStory}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#9A4206] flex items-center gap-1.5">
                    <Coins className="w-4 h-4 shrink-0" />
                    <span>Ekonomi & Budaya</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">
                    {activeKingdom.economyAndCulture}
                  </p>
                </div>
              </div>

              {/* Tokoh & Peran */}
              <div className="space-y-3 pt-2 border-t border-[#EFE3CE]">
                <h3 className="font-display text-lg font-bold text-[#2C1B10] flex items-center gap-2">
                  <Crown className="w-5 h-5 text-[#B45309]" />
                  <span>Tokoh Penting & Peranannya</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeKingdom.keyFigures.map((fig) => (
                    <div
                      key={fig.name}
                      className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6]"
                    >
                      <p className="font-bold text-sm text-[#2C1B10]">{fig.name}</p>
                      <p className="text-xs sm:text-sm text-[#4B2E1B] mt-1 leading-relaxed">
                        {fig.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Peninggalan & Pengaruh Masa Kini */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#EFE3CE]">
                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-[#2C1B10] flex items-center gap-2">
                    <Landmark className="w-5 h-5 text-[#B45309]" />
                    <span>Peninggalan Sejarah</span>
                  </h3>
                  <ul className="space-y-2 text-sm text-[#3B2314]">
                    {activeKingdom.relics.map((relic) => (
                      <li key={relic} className="flex items-start gap-2">
                        <span className="text-[#9A4206] font-bold">•</span>
                        <span>{relic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F7ECDA] border border-[#DEC9A6] space-y-2">
                  <h3 className="font-display text-base font-bold text-[#2C1B10] flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#9A4206]" />
                    <span>Pengaruh di Masa Kini</span>
                  </h3>
                  <p className="text-sm text-[#3B2314] leading-relaxed">
                    {activeKingdom.modernImpact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Peninggalan Sejarah & Tradisi Lokal */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#7A5636] px-1">
              Klik Jenis Peninggalan Sejarah:
            </p>
            {HERITAGE_CATEGORIES.map((item) => {
              const isSelected = item.id === activeHeritage.id;
              const isStudied = studiedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedHeritageId(item.id);
                  }}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#3B2314] text-[#FAF4E8] border-[#3B2314]'
                      : 'bg-[#FFFDF8] text-[#2C1B10] border-[#D6C3A5] hover:bg-[#F7ECDA]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <p className="font-display text-base font-bold">{item.title}</p>
                      <p className={`text-xs ${isSelected ? 'text-[#FDE68A]' : 'text-[#8A5A2B]'}`}>
                        {item.traditionSpan}
                      </p>
                    </div>
                  </div>
                  {isStudied && (
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        isSelected ? 'text-[#86EFAC]' : 'text-[#15803D]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-[#D6C3A5] bg-[#FFFDF8] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-b border-[#E5D5BC]">
              <div className="md:col-span-5 min-h-[240px]">
                <HistoricalVisual
                  visualKey={activeHeritage.visualKey}
                  alt={activeHeritage.title}
                  className="w-full h-full rounded-none border-0"
                />
              </div>
              <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#9A4206]">
                    {activeHeritage.traditionSpan}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#2C1B10]">
                    {activeHeritage.emoji} {activeHeritage.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#3B2314] leading-relaxed">
                    {activeHeritage.description}
                  </p>
                </div>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    onToggleStudied(activeHeritage.id);
                  }}
                  className={`self-start inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    studiedIds.includes(activeHeritage.id)
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#F3E5CE] hover:bg-[#E7D1AE] text-[#3B2314]'
                  }`}
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>
                    {studiedIds.includes(activeHeritage.id)
                      ? 'Sudah Dipelajari ✓'
                      : 'Klik: Tandai Sudah Dipelajari'}
                  </span>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#9A4206]">
                    📜 Penjelasan Sejarah Lengkap
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">
                    {activeHeritage.detailedHistory}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF4E8] border border-[#E3D2B6] space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#9A4206]">
                    💡 Makna Budaya & Nilai Luhur
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">
                    {activeHeritage.culturalMeaning}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#EFE3CE]">
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-[#2C1B10]">
                    Contoh Terkenal di Nusantara
                  </h3>
                  <ul className="space-y-2 text-sm text-[#3B2314]">
                    {activeHeritage.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-2">
                        <span className="text-[#9A4206] font-bold">•</span>
                        <span>{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#F7ECDA] border border-[#DEC9A6] space-y-2">
                  <h3 className="font-display text-base font-bold text-[#2C1B10]">
                    🌏 Pengaruh Bagi Masyarakat Masa Kini
                  </h3>
                  <p className="text-sm text-[#3B2314] leading-relaxed">
                    {activeHeritage.modernImpact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => onNavigate('pengantar')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#C7AF89] bg-[#FFFDF8] hover:bg-[#F5EBD9] text-sm font-semibold text-[#3B2314] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Pengantar Materi</span>
        </button>
        <button
          onClick={() => onNavigate('game')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A4206] hover:bg-[#78350F] text-sm font-semibold text-white cursor-pointer"
        >
          <span>Lanjut ke Game Petualangan</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
