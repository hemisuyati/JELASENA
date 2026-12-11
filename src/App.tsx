/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BerandaSection } from './components/BerandaSection';
import { EvaluasiSection } from './components/EvaluasiSection';
import { GameSection } from './components/GameSection';
import { LatihanSection } from './components/LatihanSection';
import { MateriSection } from './components/MateriSection';
import { PendahuluanSection } from './components/PendahuluanSection';
import { PengantarSection } from './components/PengantarSection';
import { PetunjukSection } from './components/PetunjukSection';
import { RewardSection } from './components/RewardSection';
import { TopNav } from './components/TopNav';
import { TujuanSection } from './components/TujuanSection';
import { SectionId, StudentProfile } from './types/jelasena';
import { soundFx } from './utils/soundFx';

const STORAGE_KEY = 'jelasena_ipas4_state_v1';

interface SavedAppState {
  student: StudentProfile;
  studiedIds: string[];
  introAnswers: Record<string, string>;
  evalResults: Record<number, boolean>;
}

function loadInitialState(): SavedAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedAppState>;
      return {
        student: parsed.student ?? { name: '', kelas: '' },
        studiedIds: Array.isArray(parsed.studiedIds) ? parsed.studiedIds : [],
        introAnswers: parsed.introAnswers ?? {},
        evalResults: parsed.evalResults ?? {},
      };
    }
  } catch {
    // Ignore malformed storage
  }
  return {
    student: { name: '', kelas: '' },
    studiedIds: [],
    introAnswers: {},
    evalResults: {},
  };
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('beranda');
  const [muted, setMuted] = useState(false);

  const [savedState, setSavedState] = useState<SavedAppState>(() => loadInitialState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
    } catch {
      // Ignore quota errors
    }
  }, [savedState]);

  const handleNavigate = (id: SectionId) => {
    soundFx.playClick();
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    soundFx.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      soundFx.playClick();
    }
  };

  const handleUpdateStudent = (student: StudentProfile) => {
    setSavedState((prev) => ({ ...prev, student }));
  };

  const handleSaveIntroAnswer = (id: string, value: string) => {
    setSavedState((prev) => ({
      ...prev,
      introAnswers: { ...prev.introAnswers, [id]: value },
    }));
  };

  const handleToggleStudied = (id: string) => {
    setSavedState((prev) => {
      const exists = prev.studiedIds.includes(id);
      return {
        ...prev,
        studiedIds: exists
          ? prev.studiedIds.filter((item) => item !== id)
          : [...prev.studiedIds, id],
      };
    });
  };

  const handleRecordEvalResult = (questionId: number, isCorrect: boolean) => {
    setSavedState((prev) => ({
      ...prev,
      evalResults: { ...prev.evalResults, [questionId]: isCorrect },
    }));
  };

  const handleResetEvaluation = () => {
    setSavedState((prev) => ({ ...prev, evalResults: {} }));
  };

  return (
    <div className="min-h-screen parchment-surface text-[#2C1B10] flex flex-col">
      <TopNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        student={savedState.student}
        muted={muted}
        onToggleMute={handleToggleMute}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeSection === 'beranda' && (
          <BerandaSection
            student={savedState.student}
            onUpdateStudent={handleUpdateStudent}
            onNavigate={handleNavigate}
          />
        )}
        {activeSection === 'petunjuk' && <PetunjukSection onNavigate={handleNavigate} />}
        {activeSection === 'pendahuluan' && (
          <PendahuluanSection student={savedState.student} onNavigate={handleNavigate} />
        )}
        {activeSection === 'tujuan' && <TujuanSection onNavigate={handleNavigate} />}
        {activeSection === 'pengantar' && (
          <PengantarSection
            answers={savedState.introAnswers}
            onSaveAnswer={handleSaveIntroAnswer}
            onNavigate={handleNavigate}
          />
        )}
        {activeSection === 'materi' && (
          <MateriSection
            studiedIds={savedState.studiedIds}
            onToggleStudied={handleToggleStudied}
            onNavigate={handleNavigate}
          />
        )}
        {activeSection === 'game' && <GameSection onNavigate={handleNavigate} />}
        {activeSection === 'latihan' && <LatihanSection onNavigate={handleNavigate} />}
        {activeSection === 'evaluasi' && (
          <EvaluasiSection
            results={savedState.evalResults}
            onRecordResult={handleRecordEvalResult}
            onResetEvaluation={handleResetEvaluation}
            onNavigate={handleNavigate}
          />
        )}
        {activeSection === 'reward' && (
          <RewardSection
            student={savedState.student}
            onUpdateStudent={handleUpdateStudent}
            results={savedState.evalResults}
            onNavigate={handleNavigate}
          />
        )}
      </main>
    </div>
  );
}
