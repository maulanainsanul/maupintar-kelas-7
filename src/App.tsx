import { useCallback, useEffect, useState } from 'react';
import type {
  AnsweredQuestionDetail,
  AppRoute,
  ExamMode,
  LocalExamSessionResult,
  SubjectData,
  ViolationEntry,
} from './types/exam';
import { SUBJECTS, computeReadinessStatus, getSubjectById } from './data/subjects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LearningAssistant } from './components/LearningAssistant';
import { HomePage } from './components/HomePage';
import { StudyModulePage } from './components/StudyModulePage';
import { HonestyModal } from './components/HonestyModal';
import { ExamView } from './components/ExamView';
import { ResultView } from './components/ResultView';
import { TeacherPanel } from './components/TeacherPanel';
import { computeCardSealDigest } from './utils/securitySeal';
import { downloadAllSubjectsStudyPdf } from './utils/printoutPdf';
import { playBlockSound } from './utils/sound';
import { McpeHotbar } from './components/McpeHotbar';
import { McpeToast, type McpeToastData } from './components/McpeToast';

const LS_NAME_KEY = 'sas_mp7_student_name';
const LS_HISTORY_KEY = 'sas_mp7_local_history';
const LS_MUTED_KEY = 'sas_mp7_sound_muted';
const LS_BG_THEME_KEY = 'sas_mp7_bg_theme';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [bgTheme, setBgTheme] = useState<'world' | 'dirt'>(() => {
    try {
      return (localStorage.getItem(LS_BG_THEME_KEY) as 'world' | 'dirt') || 'world';
    } catch {
      return 'world';
    }
  });
  const [toastData, setToastData] = useState<McpeToastData | null>(null);
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      return localStorage.getItem(LS_NAME_KEY) || '';
    } catch {
      return '';
    }
  });
  const [soundMuted, setSoundMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LS_MUTED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [localHistory, setLocalHistory] = useState<LocalExamSessionResult[]>(() => {
    try {
      const raw = localStorage.getItem(LS_HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectData['id']>('pabp-7');
  const [activeChapterId, setActiveChapterId] = useState<string>('bab-1');
  const [honestyModalSubjectId, setHonestyModalSubjectId] = useState<SubjectData['id'] | null>(
    null
  );
  const [activeExamConfig, setActiveExamConfig] = useState<{
    subjectId: SubjectData['id'];
    mode: ExamMode;
    useFullscreen: boolean;
  } | null>(null);
  const [examProgress, setExamProgress] = useState({ current: 0, total: 0 });
  const [activeResult, setActiveResult] = useState<{
    record: LocalExamSessionResult;
    autoDownload: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LS_NAME_KEY, studentName);
    } catch {
      // ignore
    }
  }, [studentName]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_MUTED_KEY, String(soundMuted));
    } catch {
      // ignore
    }
  }, [soundMuted]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_BG_THEME_KEY, bgTheme);
    } catch {
      // ignore
    }
  }, [bgTheme]);

  const saveHistoryRecord = useCallback((record: LocalExamSessionResult) => {
    setLocalHistory((prev) => {
      const filtered = prev.filter((item) => item.sessionId !== record.sessionId);
      const next = [record, ...filtered].slice(0, 40);
      try {
        localStorage.setItem(LS_HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const selectedSubject = getSubjectById(selectedSubjectId);
  const activeChapter =
    selectedSubject.chapters.find((c) => c.id === activeChapterId) ??
    selectedSubject.chapters[0];

  const handleOpenStudy = (subjectId: SubjectData['id'], chapterId?: string) => {
    const subj = getSubjectById(subjectId);
    setSelectedSubjectId(subjectId);
    setActiveChapterId(chapterId || subj.chapters[0].id);
    setRoute('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartExamConfirmed = (mode: ExamMode, useFullscreen: boolean) => {
    if (!honestyModalSubjectId) return;
    if (useFullscreen && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    setSelectedSubjectId(honestyModalSubjectId);
    setActiveExamConfig({
      subjectId: honestyModalSubjectId,
      mode,
      useFullscreen,
    });
    setHonestyModalSubjectId(null);
    setRoute('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishExam = async (payload: {
    score: number;
    correctCount: number;
    totalQuestions: number;
    durationSeconds: number;
    violations: ViolationEntry[];
    details: AnsweredQuestionDetail[];
  }) => {
    if (!activeExamConfig) return;
    const subj = getSubjectById(activeExamConfig.subjectId);
    const cleanName = studentName.trim() || 'Siswa Kelas 7';

    const priorLocalCount = localHistory.filter(
      (h) =>
        h.studentName.trim().toLowerCase() === cleanName.toLowerCase() &&
        h.subjectId === subj.id
    ).length;

    const sessionId = `mp7-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const violationCount = payload.violations.length;
    const honestySummary =
      violationCount === 0
        ? 'Jujur (0 pelanggaran)'
        : `${violationCount} catatan pengawasan`;

    const submittedAt = new Date().toISOString();
    const attemptNumber = priorLocalCount + 1;
    const sealDigest = computeCardSealDigest({
      sessionId,
      studentName: cleanName,
      subjectId: subj.id,
      score: payload.score,
      correctCount: payload.correctCount,
      totalQuestions: payload.totalQuestions,
      attemptNumber,
      violationCount,
      submittedAt,
    });

    const draftRecord: LocalExamSessionResult = {
      sessionId,
      studentName: cleanName,
      grade: 'Kelas 7',
      subjectId: subj.id,
      subjectName: subj.name,
      mode: activeExamConfig.mode,
      score: payload.score,
      correctCount: payload.correctCount,
      totalQuestions: payload.totalQuestions,
      durationSeconds: payload.durationSeconds,
      attemptNumber,
      readinessStatus: computeReadinessStatus(payload.score, violationCount),
      violationCount,
      violations: payload.violations,
      honestySummary,
      submittedAt,
      sealCode: sealDigest.sealCode,
      driveSyncStatus: 'pending',
      driveSyncMessage: 'Mengirim ke server...',
      details: payload.details,
    };

    // Show results immediately while also persisting to server & Drive
    setActiveResult({ record: draftRecord, autoDownload: true });
    saveHistoryRecord(draftRecord);
    setActiveExamConfig(null);
    setRoute('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      const res = await fetch('/api/submit-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...draftRecord,
          details: undefined,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        submission?: LocalExamSessionResult;
      };
      if (res.ok && data.ok && data.submission) {
        const merged: LocalExamSessionResult = {
          ...draftRecord,
          ...data.submission,
          details: payload.details,
        };
        setActiveResult((prev) =>
          prev && prev.record.sessionId === merged.sessionId
            ? { record: merged, autoDownload: prev.autoDownload }
            : prev
        );
        saveHistoryRecord(merged);
      }
    } catch {
      const offlineRecord: LocalExamSessionResult = {
        ...draftRecord,
        driveSyncStatus: 'local_only',
        driveSyncMessage: 'Tersimpan di perangkat (server sedang offline).',
      };
      setActiveResult((prev) =>
        prev && prev.record.sessionId === offlineRecord.sessionId
          ? { record: offlineRecord, autoDownload: prev.autoDownload }
          : prev
      );
      saveHistoryRecord(offlineRecord);
    }
  };

  const triedSubjectsCount = new Set(
    localHistory
      .filter((r) =>
        studentName.trim()
          ? r.studentName.trim().toLowerCase() === studentName.trim().toLowerCase()
          : true
      )
      .map((r) => r.subjectId)
  ).size;

  const examActive = route === 'exam';

  return (
    <div className="min-h-screen flex flex-col">
      <div className="mc-world-backdrop" aria-hidden="true" />
      <div className="mc-world-scrim" aria-hidden="true" />

      <Header
        currentRoute={route}
        examActive={examActive}
        onDownloadAllMaterials={() => {
          if (examActive) return;
          playBlockSound('complete', soundMuted);
          downloadAllSubjectsStudyPdf(SUBJECTS);
        }}
        onNavigate={(nextRoute) => {
          if (examActive) return;
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 pt-5 pb-8">
        <LearningAssistant
          route={route}
          studentName={studentName}
          selectedSubject={selectedSubject}
          activeChapter={activeChapter}
          examResult={activeResult?.record}
          triedSubjectsCount={triedSubjectsCount}
          totalSubjectsCount={SUBJECTS.length}
          currentExamQuestionIndex={examProgress.current}
          totalExamQuestions={examProgress.total}
          onGoStudy={(subjId, chapId) => handleOpenStudy(subjId, chapId)}
        />

        {route === 'home' && (
          <HomePage
            subjects={SUBJECTS}
            studentName={studentName}
            onChangeStudentName={setStudentName}
            localHistory={localHistory}
            soundMuted={soundMuted}
            onDownloadAllMaterials={() => {
              playBlockSound('complete', soundMuted);
              return downloadAllSubjectsStudyPdf(SUBJECTS);
            }}
            onOpenStudy={(subjId) => handleOpenStudy(subjId)}
            onRequestStartExam={(subjId) => {
              setSelectedSubjectId(subjId);
              setHonestyModalSubjectId(subjId);
            }}
            onOpenSavedResult={(rec) => {
              setSelectedSubjectId(rec.subjectId as SubjectData['id']);
              setActiveResult({ record: rec, autoDownload: false });
              setRoute('result');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'study' && (
          <StudyModulePage
            subjects={SUBJECTS}
            selectedSubject={selectedSubject}
            activeChapterId={activeChapter.id}
            soundMuted={soundMuted}
            onDownloadAllMaterials={() => {
              playBlockSound('complete', soundMuted);
              return downloadAllSubjectsStudyPdf(SUBJECTS);
            }}
            onSelectSubject={(subjId) => {
              const subj = getSubjectById(subjId);
              setSelectedSubjectId(subjId);
              setActiveChapterId(subj.chapters[0].id);
            }}
            onSelectChapter={setActiveChapterId}
            onStartExam={(subjId) => setHonestyModalSubjectId(subjId)}
            onBackHome={() => setRoute('home')}
          />
        )}

        {route === 'exam' && activeExamConfig && (
          <ExamView
            subject={getSubjectById(activeExamConfig.subjectId)}
            studentName={studentName.trim() || 'Siswa Kelas 7'}
            mode={activeExamConfig.mode}
            useFullscreen={activeExamConfig.useFullscreen}
            soundMuted={soundMuted}
            onToggleSoundMuted={() => setSoundMuted((m) => !m)}
            onQuestionProgress={(current, total) => setExamProgress({ current, total })}
            onFinishExam={handleFinishExam}
          />
        )}

        {route === 'result' && activeResult && (
          <ResultView
            result={activeResult.record}
            autoDownloadOnMount={activeResult.autoDownload}
            soundMuted={soundMuted}
            onFinishAndSwitchSubject={() => {
              setRoute('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'teacher' && (
          <TeacherPanel
            subjects={SUBJECTS}
            onBackHome={() => {
              setRoute('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      <Footer
        examActive={examActive}
        onNavigate={(nextRoute) => {
          if (examActive) return;
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <McpeHotbar
        currentRoute={route}
        soundMuted={soundMuted}
        onToggleSound={() => setSoundMuted((m) => !m)}
        onNavigate={(nextRoute) => {
          if (examActive) return;
          setRoute(nextRoute);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onDownloadAllMaterials={() => {
          if (examActive) return;
          playBlockSound('complete', soundMuted);
          const pages = downloadAllSubjectsStudyPdf(SUBJECTS);
          setToastData({
            title: 'Berhasil Print Out!',
            subtitle: `PDF seluruh 15 mapel (${pages} hal) terunduh.`,
          });
        }}
        onRequestHonesty={() => {
          if (examActive) return;
          setHonestyModalSubjectId(selectedSubjectId);
        }}
        onScrollToHistory={() => {
          const el = document.getElementById('student-history-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else setRoute('home');
        }}
        onFocusStudentProfile={() => {
          setRoute('home');
          window.setTimeout(() => {
            const input = document.getElementById('student-fullname-input');
            if (input) input.focus();
          }, 150);
        }}
        examActive={examActive}
      />

      <McpeToast toast={toastData} onClose={() => setToastData(null)} />

      {honestyModalSubjectId && (
        <HonestyModal
          subject={getSubjectById(honestyModalSubjectId)}
          studentName={studentName}
          onChangeStudentName={setStudentName}
          soundMuted={soundMuted}
          onClose={() => setHonestyModalSubjectId(null)}
          onReadStudyFirst={() => {
            const id = honestyModalSubjectId;
            setHonestyModalSubjectId(null);
            handleOpenStudy(id);
          }}
          onConfirmStart={handleStartExamConfirmed}
        />
      )}
    </div>
  );
}
