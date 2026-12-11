import React, { useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LearningVideoChapter } from '../types/jelasena';
import { AnimatedHistoryCanvas } from './AnimatedHistoryCanvas';
import { soundFx } from '../utils/soundFx';

interface LearningVideoPlayerProps {
  chapter: LearningVideoChapter;
  onSelectChapter?: (chapterId: LearningVideoChapter['id']) => void;
  allChapters: LearningVideoChapter[];
}

export const LearningVideoPlayer: React.FC<LearningVideoPlayerProps> = ({
  chapter,
  onSelectChapter,
  allChapters,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedInScene, setElapsedInScene] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.25>(1);
  const timerRef = useRef<number | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const safeSceneIndex = Math.min(sceneIndex, chapter.scenes.length - 1);
  const currentScene = chapter.scenes[safeSceneIndex];
  const sceneDuration = currentScene.durationSec;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakNarration = (text: string) => {
    if (
      !voiceEnabled ||
      soundFx.muted ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = speed === 1.25 ? 1.15 : 0.96;
    utter.pitch = 1.03;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utter.voice = idVoice;
    }
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    stopSpeech();
    setIsPlaying(false);
    setSceneIndex(0);
    setElapsedInScene(0);
  }, [chapter.id]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      speakNarration(`${currentScene.title}. ${currentScene.narration}`);
    } else {
      stopSpeech();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, safeSceneIndex, chapter.id, voiceEnabled, speed]);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setElapsedInScene((prev) => {
        const step = 0.2 * speed;
        if (prev + step >= sceneDuration) {
          if (safeSceneIndex < chapter.scenes.length - 1) {
            setSceneIndex((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return sceneDuration;
          }
        }
        return prev + step;
      });
    }, 200);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, safeSceneIndex, sceneDuration, chapter.scenes.length, speed]);

  const totalDuration = chapter.scenes.reduce((acc, s) => acc + s.durationSec, 0);
  const completedBefore = chapter.scenes
    .slice(0, safeSceneIndex)
    .reduce((acc, s) => acc + s.durationSec, 0);
  const totalElapsed = Math.min(totalDuration, completedBefore + elapsedInScene);

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${rem.toString().padStart(2, '0')}`;
  };

  const handleTogglePlay = () => {
    soundFx.playClick();
    if (
      !isPlaying &&
      safeSceneIndex === chapter.scenes.length - 1 &&
      elapsedInScene >= sceneDuration
    ) {
      setSceneIndex(0);
      setElapsedInScene(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleJumpScene = (idx: number) => {
    soundFx.playClick();
    setSceneIndex(idx);
    setElapsedInScene(0);
  };

  const handleScrub = (targetSeconds: number) => {
    let acc = 0;
    for (let i = 0; i < chapter.scenes.length; i++) {
      const dur = chapter.scenes[i].durationSec;
      if (targetSeconds <= acc + dur || i === chapter.scenes.length - 1) {
        setSceneIndex(i);
        setElapsedInScene(Math.max(0, Math.min(dur, targetSeconds - acc)));
        break;
      }
      acc += dur;
    }
  };

  const handleRestart = () => {
    soundFx.playClick();
    setSceneIndex(0);
    setElapsedInScene(0);
    setIsPlaying(true);
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      ref={playerContainerRef}
      className="rounded-2xl border border-[#C7AF89] bg-[#2C1B10] text-[#FAF4E8] overflow-hidden shadow-md"
    >
      {/* Header Bar */}
      <div className="px-5 py-3.5 bg-[#3B2314] border-b border-[#5C3A21] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Video className="w-5 h-5 text-[#F59E0B] shrink-0" />
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#FDE68A]">
              {chapter.title}
            </h2>
            <p className="text-xs text-[#EBD9BC]">
              {chapter.subtitle} · Video Animasi Ilustrasi ({chapter.durationLabel})
            </p>
          </div>
        </div>

        {onSelectChapter && (
          <div className="flex flex-wrap items-center gap-1.5">
            {allChapters.map((ch) => {
              const active = ch.id === chapter.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => onSelectChapter(ch.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#F59E0B] text-[#2C1B10]'
                      : 'bg-[#4B2E1B] text-[#EBD9BC] hover:bg-[#5C3A21]'
                  }`}
                >
                  Video {ch.id}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Animated Video Stage + Playlist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-8 flex flex-col bg-[#1D110A]">
          {/* 16:9 Animated Canvas */}
          <div className="relative aspect-video w-full overflow-hidden">
            <AnimatedHistoryCanvas
              chapterId={chapter.id}
              sceneIndex={safeSceneIndex}
              sceneId={currentScene.id}
              sceneTitle={currentScene.title}
              highlightNote={currentScene.highlightNote}
              visualKey={currentScene.visualKey}
              progress={Math.min(1, elapsedInScene / sceneDuration)}
              isPlaying={isPlaying}
            />

            {!isPlaying && (
              <button
                onClick={handleTogglePlay}
                aria-label="Putar Video Pembelajaran Animasi"
                className="absolute inset-0 flex items-center justify-center bg-[#1A0F08]/35 hover:bg-[#1A0F08]/20 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] text-[#2C1B10] flex items-center justify-center shadow-xl transition-transform hover:scale-105">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
              </button>
            )}
          </div>

          {/* Subtitle / Transcript Bar cleanly below Canvas */}
          <div className="px-4 py-3 bg-[#24150C] border-t border-[#5C3A21]">
            <p className="text-xs sm:text-sm text-[#FAF4E8] leading-relaxed">
              <strong className="text-[#FDE68A]">Narasi Video:</strong> {currentScene.narration}
            </p>
          </div>
        </div>

        {/* Right Side: Scene Playlist & Media Controls */}
        <div className="lg:col-span-4 p-5 bg-[#331E11] border-t lg:border-t-0 lg:border-l border-[#5C3A21] flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Daftar Adegan Animasi (Klik untuk pilih):
            </p>
            <div className="space-y-2">
              {chapter.scenes.map((sc, idx) => {
                const isCurrent = idx === safeSceneIndex;
                return (
                  <button
                    key={sc.id}
                    onClick={() => handleJumpScene(idx)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isCurrent
                        ? 'bg-[#4B2E1B] border-[#F59E0B] text-white'
                        : 'bg-[#2C1B10] border-[#5C3A21] text-[#EBD9BC] hover:bg-[#3E2617]'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-semibold leading-snug">
                      {sc.title}
                    </span>
                    <span className="text-[11px] font-mono-num text-[#FDE68A] shrink-0">
                      {sc.durationSec}d
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Timeline & Controls */}
          <div className="space-y-3 pt-3 border-t border-[#5C3A21]">
            <div className="space-y-1">
              <input
                type="range"
                min={0}
                max={totalDuration}
                step={0.5}
                value={totalElapsed}
                onChange={(e) => handleScrub(Number(e.target.value))}
                aria-label="Garis Waktu Video"
                className="w-full accent-[#F59E0B] cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] font-mono-num text-[#D6B88D]">
                <span>{formatTime(totalElapsed)}</span>
                <span>{formatTime(totalDuration)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleJumpScene(Math.max(0, safeSceneIndex - 1))}
                  disabled={safeSceneIndex === 0}
                  title="Adegan Sebelumnya"
                  className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] disabled:opacity-40 text-[#FAF4E8] cursor-pointer disabled:cursor-not-allowed"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  onClick={handleTogglePlay}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#2C1B10] text-xs font-bold cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                </button>
                <button
                  onClick={() =>
                    handleJumpScene(Math.min(chapter.scenes.length - 1, safeSceneIndex + 1))
                  }
                  disabled={safeSceneIndex === chapter.scenes.length - 1}
                  title="Adegan Berikutnya"
                  className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] disabled:opacity-40 text-[#FAF4E8] cursor-pointer disabled:cursor-not-allowed"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
                <button
                  onClick={handleRestart}
                  title="Putar Ulang"
                  className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] text-[#FAF4E8] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setSpeed((s) => (s === 1 ? 1.25 : 1))}
                  title="Kecepatan Putar"
                  className="px-2.5 py-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] text-[11px] font-mono-num font-bold text-[#FDE68A] cursor-pointer"
                >
                  {speed}x
                </button>
                <button
                  onClick={() => setVoiceEnabled((v) => !v)}
                  title={voiceEnabled ? 'Matikan Suara Narator' : 'Aktifkan Suara Narator'}
                  className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] text-[#FDE68A] cursor-pointer"
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleFullscreen}
                  title="Layar Penuh"
                  className="p-2 rounded-lg bg-[#4B2E1B] hover:bg-[#5C3A21] text-[#FDE68A] cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
