import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Compass,
  HelpCircle,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppRoute, LocalExamSessionResult, StudyChapter, SubjectData } from '../types/exam';
import { isSpeechSupported, speakQuestionText, stopSpeech } from '../utils/sound';

interface LearningAssistantProps {
  route: AppRoute;
  studentName: string;
  selectedSubject: SubjectData;
  activeChapter?: StudyChapter;
  examResult?: LocalExamSessionResult | null;
  triedSubjectsCount: number;
  totalSubjectsCount: number;
  currentExamQuestionIndex?: number;
  totalExamQuestions?: number;
  onGoStudy?: (subjectId: SubjectData['id'], chapterId?: string) => void;
}

export function LearningAssistant({
  route,
  studentName,
  selectedSubject,
  activeChapter,
  examResult,
  triedSubjectsCount,
  totalSubjectsCount,
  currentExamQuestionIndex = 0,
  totalExamQuestions = 0,
  onGoStudy,
}: LearningAssistantProps) {
  const [expanded, setExpanded] = useState(true);
  const [voiceDubbingOn, setVoiceDubbingOn] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [waitingUserGesture, setWaitingUserGesture] = useState(false);
  const [showAskBox, setShowAskBox] = useState(false);
  const [userQuestion, setUserQuestion] = useState('');
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const pendingAutoTextRef = useRef<string | null>(null);
  const voiceStartedRef = useRef(false);

  const getStepInfo = useCallback(() => {
    if (route === 'home') {
      if (!studentName.trim()) {
        return {
          stepIndex: 1,
          stepNumber: 'Langkah 1 dari 4',
          title: 'Kenalan Dulu, Yuk!',
          guide:
            'Ketik Nama Lengkapmu di kotak profil Kelas 7 di bawah agar nilai ujian dan kartu bukti PNG tercatat atas namamu.',
          actionTip: 'Setelah mengisi nama, baca dulu "Materi Inti" sebelum mencoba simulasi ujian!',
        };
      }
      if (triedSubjectsCount === 0) {
        return {
          stepIndex: 1,
          stepNumber: 'Langkah 1 dari 4',
          title: `Halo ${studentName.split(' ')[0]}! Pilih Mapel Pertamamu`,
          guide:
            `Mulailah dari tombol "Materi Inti" pada mata pelajaran pilihanmu dari ${totalSubjectsCount} mapel Kelas 7 agar kamu memahami Kaidah Emas tiap bab sebelum ujian.`,
          actionTip: 'Target minimal nilai aman besok: 80 dengan 0 catatan pelanggaran.',
        };
      }
      return {
        stepIndex: 2,
        stepNumber: 'Langkah Lanjutan',
        title: `Mantap, ${studentName.split(' ')[0]}! Lanjutkan Persiapanmu`,
        guide: `Kamu sudah mencoba ${triedSubjectsCount} dari ${totalSubjectsCount} mata pelajaran Kelas 7. Cek nilai terbaikmu atau ulangi materi bab yang masih terasa sulit.`,
        actionTip: 'Klik "Materi Inti" untuk mengulas rangkuman kilat, lalu uji diri dengan Simulasi Penuh.',
      };
    }

    if (route === 'study') {
      return {
        stepIndex: 2,
        stepNumber: 'Langkah 2 dari 4 · Pendalaman Materi',
        title: activeChapter
          ? `Fokus Bab ${activeChapter.number}: ${activeChapter.title}`
          : `Belajar ${selectedSubject.shortName}`,
        guide: activeChapter
          ? activeChapter.goldenRuleText
          : selectedSubject.description,
        actionTip:
          'Baca Uraian Bernomor, cermati Tabel Berilustrasi, pahami Contoh Nyata SAS, lalu lanjut ke bab berikutnya!',
      };
    }

    if (route === 'exam') {
      return {
        stepIndex: 3,
        stepNumber: 'Langkah 3 dari 4 · Mode Ujian Jujur',
        title: `Soal ${currentExamQuestionIndex + 1} dari ${totalExamQuestions}`,
        guide:
          'Baca pertanyaan dengan tenang dan teliti setiap kata kunci. Jika masih bimbang, gunakan tombol "Tandai Ragu-Ragu" dan cek lagi sebelum selesai.',
        actionTip:
          'Pengawas Kejujuran aktif dan opsi jawaban diacak tiap siswa. Tetap berada di layar ujian ini tanpa berpindah tab.',
      };
    }

    if (examResult) {
      const wrongChapters = Array.from(
        new Set(examResult.details.filter((d) => !d.isCorrect).map((d) => d.chapterTitle))
      );
      return {
        stepIndex: 4,
        stepNumber: 'Langkah 4 dari 4 · Evaluasi & Rencana Belajar',
        title: `Status: ${examResult.readinessStatus}`,
        guide:
          wrongChapters.length > 0
            ? `Fokus ulang materi pada: ${wrongChapters.slice(0, 2).join(' dan ')}. Pelajari pembahasan soal yang salah di bawah.`
            : 'Luar biasa! Seluruh soal terjawab benar. Pertahankan kejujuran dan ketelitian untuk ujian SAS besok!',
        actionTip:
          'Pastikan foto kartu bukti (.PNG) sudah tersimpan di perangkatmu sebagai cadangan resmi.',
      };
    }

    return {
      stepIndex: 1,
      stepNumber: 'Pemandu Belajar',
      title: 'Siap Belajar SAS Kelas 7',
      guide: 'Ikuti alur Materi Inti -> Ikrar Kejujuran -> Ujian -> Evaluasi.',
      actionTip: 'Tetap semangat!',
    };
  }, [
    route,
    studentName,
    triedSubjectsCount,
    totalSubjectsCount,
    activeChapter,
    selectedSubject,
    currentExamQuestionIndex,
    totalExamQuestions,
    examResult,
  ]);

  const stepInfo = getStepInfo();
  const latestTextRef = useRef('');
  latestTextRef.current = `${stepInfo.stepNumber}. ${stepInfo.title}. ${stepInfo.guide}. Tips: ${stepInfo.actionTip}`;

  const speakGuidance = useCallback(
    (customText?: string, isAutoAttempt = false) => {
      if (!isSpeechSupported()) return;
      const textToRead = customText || latestTextRef.current;
      voiceStartedRef.current = false;
      if (isAutoAttempt) {
        pendingAutoTextRef.current = textToRead;
      }

      const queued = speakQuestionText(
        textToRead,
        selectedSubject.audioLang,
        () => {
          setIsSpeaking(false);
        },
        () => {
          voiceStartedRef.current = true;
          pendingAutoTextRef.current = null;
          setWaitingUserGesture(false);
          setIsSpeaking(true);
        },
        (errCode) => {
          setIsSpeaking(false);
          if (errCode === 'not-allowed' && isAutoAttempt) {
            setWaitingUserGesture(true);
          }
        }
      );

      if (!queued) {
        setIsSpeaking(false);
      }
    },
    [selectedSubject.audioLang]
  );

  // Trigger automatic voice dubbing when app opens or route/subject/chapter changes
  useEffect(() => {
    if (!voiceDubbingOn || route === 'teacher' || route === 'exam') return;

    const timer = window.setTimeout(() => {
      speakGuidance(undefined, true);
    }, 250);

    return () => {
      window.clearTimeout(timer);
      stopSpeech();
      setIsSpeaking(false);
    };
  }, [voiceDubbingOn, route, selectedSubject.id, activeChapter?.id, speakGuidance]);

  // Resume pending initial dubbing on first user interaction if browser autoplay policy blocked initial speech
  useEffect(() => {
    if (!voiceDubbingOn) return;

    const handleFirstInteraction = () => {
      if (pendingAutoTextRef.current && !voiceStartedRef.current && route !== 'teacher' && route !== 'exam') {
        const text = pendingAutoTextRef.current;
        speakGuidance(text, false);
        pendingAutoTextRef.current = null;
      }
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [voiceDubbingOn, route, speakGuidance]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  if (route === 'teacher') {
    return null;
  }

  const handleToggleVoiceDubbing = () => {
    if (voiceDubbingOn) {
      pendingAutoTextRef.current = null;
      setWaitingUserGesture(false);
      stopSpeech();
      setIsSpeaking(false);
      setVoiceDubbingOn(false);
    } else {
      setVoiceDubbingOn(true);
      speakGuidance(undefined, false);
    }
  };

  const handleAskAssistant = async (presetPrompt?: string) => {
    const query = (presetPrompt ?? userQuestion).trim();
    if (!query || loadingAi) return;

    setLoadingAi(true);
    setAiError(null);
    setAiReply(null);

    const chapterContext = activeChapter
      ? `${activeChapter.summary}\n${activeChapter.goldenRuleText}`
      : selectedSubject.quickReviewPoints.join('\n');

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          step: route,
          subjectName: selectedSubject.name,
          chapterTitle: activeChapter ? `Bab ${activeChapter.number}: ${activeChapter.title}` : '',
          chapterContext,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; reply?: string; error?: string };
      if (!res.ok || !data.ok) {
        setAiError(data.error || 'Asisten AI belum dapat dihubungi saat ini.');
      } else {
        const replyText = data.reply || 'Tetap semangat belajar!';
        setAiReply(replyText);
        if (!presetPrompt) setUserQuestion('');
        if (voiceDubbingOn) {
          speakGuidance(replyText);
        }
      }
    } catch {
      setAiError('Koneksi ke server asisten terganggu. Coba lagi sebentar.');
    } finally {
      setLoadingAi(false);
    }
  };

  const firstWrongChapterId =
    route === 'result' && examResult
      ? examResult.details.find((d) => !d.isCorrect)?.chapterId
      : undefined;

  return (
    <section
      aria-label="Asisten Pemandu Belajar MauPintar"
      className="mc-panel-dark p-3.5 sm:p-4 mb-5 no-print"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 bg-[#3b8526] border-2 border-[#0e1014] flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-[#ffd84d]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#ffd84d] font-mc-mono">
              <span>Asisten Suara &amp; Pemandu Belajar</span>
              <span aria-hidden="true">·</span>
              <span>{stepInfo.stepNumber}</span>
            </div>
            <h2 className="font-mc-display text-sm sm:text-base font-bold text-white mt-0.5">
              {stepInfo.title}
            </h2>
            {/* MCPE Segmented XP Progress Bar */}
            <div className="mc-xp-track mt-2 max-w-xs" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`mc-xp-seg ${n <= stepInfo.stepIndex ? 'mc-xp-seg-active' : ''}`}
                />
              ))}
            </div>
            {waitingUserGesture && voiceDubbingOn && (
              <p className="text-[11px] text-[#ffd84d] mt-1.5 font-medium">
                Ketuk layar atau tekan tombol mana saja untuk memutar suara pendamping otomatis.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isSpeaking) {
                stopSpeech();
                setIsSpeaking(false);
              } else {
                speakGuidance();
              }
            }}
            className={`mc-btn px-2.5 py-1.5 text-xs ${
              isSpeaking ? 'mc-btn-gold' : 'mc-btn-emerald'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isSpeaking ? 'Stop Suara' : 'Pandu Lewat Suara'}</span>
          </button>

          {route !== 'exam' && (
            <button
              type="button"
              onClick={handleToggleVoiceDubbing}
              className={`mc-btn px-2.5 py-1.5 text-xs ${
                voiceDubbingOn ? 'mc-btn-gold' : 'mc-btn-dark'
              }`}
            >
              <span>Dubbing Otomatis: {voiceDubbingOn ? 'Aktif' : 'Mati'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mc-btn mc-btn-dark px-2.5 py-1.5 text-xs"
            aria-expanded={expanded}
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span className="hidden sm:inline">Tutup</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span className="hidden sm:inline">Buka</span>
              </>
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-[#2f3440] space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="mc-slot p-3">
              <p className="text-[#ffd84d] font-semibold mb-1">Arahan Langkah Ini</p>
              <p className="text-[#e6e1d5] leading-relaxed">{stepInfo.guide}</p>
            </div>
            <div className="mc-slot p-3">
              <p className="text-[#6ee760] font-semibold mb-1">Tips Target Belajar</p>
              <p className="text-[#e6e1d5] leading-relaxed">{stepInfo.actionTip}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {route === 'result' && firstWrongChapterId && onGoStudy && (
                <button
                  type="button"
                  onClick={() => onGoStudy(selectedSubject.id, firstWrongChapterId)}
                  className="mc-btn mc-btn-gold px-3 py-1.5 text-xs"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Ulas Bab yang Perlu Diperkuat</span>
                </button>
              )}

              {route !== 'exam' && (
                <button
                  type="button"
                  onClick={() => setShowAskBox((v) => !v)}
                  className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{showAskBox ? 'Sembunyikan Tanya Kak Pintar' : 'Tanya Kak Pintar (AI)'}</span>
                </button>
              )}
            </div>

            {route === 'study' && activeChapter && (
              <button
                type="button"
                onClick={() => {
                  setShowAskBox(true);
                  handleAskAssistant(
                    `Jelaskan contoh soal SAS yang sering keluar dari Bab ${activeChapter.number} (${activeChapter.title}) dengan bahasa singkat!`
                  );
                }}
                className="mc-btn mc-btn-dark px-3 py-1.5 text-xs"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#ffd84d]" />
                <span>Contoh Soal Bab Ini</span>
              </button>
            )}
          </div>

          {showAskBox && route !== 'exam' && (
            <div className="mc-slot p-3 space-y-2.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAskAssistant();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={userQuestion}
                  onChange={(e) => setUserQuestion(e.target.value)}
                  placeholder="Tulis pertanyaan tentang materi atau trik SAS Kelas 7..."
                  className="flex-1 bg-[#12141a] text-white border-2 border-[#3a3f4c] px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-[#ffd84d]"
                />
                <button
                  type="submit"
                  disabled={loadingAi || !userQuestion.trim()}
                  className="mc-btn mc-btn-gold px-3 py-2 text-xs shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loadingAi ? 'Memproses...' : 'Tanya'}</span>
                </button>
              </form>

              {aiReply && (
                <div className="bg-[#152814] border border-[#3b8526] p-3 text-xs sm:text-sm text-[#e8f5e6] leading-relaxed whitespace-pre-line space-y-2">
                  <p>{aiReply}</p>
                  <button
                    type="button"
                    onClick={() => speakGuidance(aiReply)}
                    className="mc-btn mc-btn-dark px-2.5 py-1 text-[11px]"
                  >
                    <Volume2 className="w-3 h-3 text-[#ffd84d]" />
                    <span>Bacakan Jawaban</span>
                  </button>
                </div>
              )}

              {aiError && (
                <div className="bg-[#2c1515] border border-[#b42b2b] p-3 text-xs text-[#ffd2d2]">
                  {aiError}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
