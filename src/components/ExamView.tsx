import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Maximize2,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AnsweredQuestionDetail,
  ExamMode,
  QuestionItem,
  SubjectData,
  ViolationEntry,
} from '../types/exam';
import { playBlockSound, speakQuestionText, stopSpeech } from '../utils/sound';
import { preloadMauPintarLogo } from '../utils/pngCard';
import { QuestionTableGraphic } from './QuestionTableGraphic';

interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

interface ShuffledQuestion {
  original: QuestionItem;
  shuffledOptions: ShuffledOption[];
}

function cryptoRandomInt(maxExclusive: number): number {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptionsDistinct(options: ShuffledOption[]): ShuffledOption[] {
  let shuffled = shuffleArray(options);
  // Guarantee option sequence does not remain identical to raw input order
  const sameAsInput = shuffled.every((item, idx) => item.text === options[idx]?.text);
  if (sameAsInput && options.length > 1) {
    shuffled = [...shuffled.slice(1), shuffled[0]];
  }
  return shuffled;
}

interface ExamViewProps {
  subject: SubjectData;
  studentName: string;
  mode: ExamMode;
  useFullscreen: boolean;
  soundMuted: boolean;
  onToggleSoundMuted: () => void;
  onQuestionProgress: (currentIndex: number, total: number) => void;
  onFinishExam: (payload: {
    score: number;
    correctCount: number;
    totalQuestions: number;
    durationSeconds: number;
    violations: ViolationEntry[];
    details: AnsweredQuestionDetail[];
  }) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ExamView({
  subject,
  studentName,
  mode,
  useFullscreen,
  soundMuted,
  onToggleSoundMuted,
  onQuestionProgress,
  onFinishExam,
}: ExamViewProps) {
  const preparedQuestions = useMemo<ShuffledQuestion[]>(() => {
    const count = mode === 'quick' ? Math.min(10, subject.questions.length) : subject.questions.length;
    const picked = shuffleArray(subject.questions).slice(0, count);
    return picked.map((q) => {
      const opts: ShuffledOption[] = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex,
      }));
      return {
        original: q,
        shuffledOptions: shuffleOptionsDistinct(opts),
      };
    });
  }, [subject, mode]);

  const initialSeconds = mode === 'quick' ? 15 * 60 : 45 * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [autoDubbing, setAutoDubbing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [violations, setViolations] = useState<ViolationEntry[]>([]);
  const [warningNotice, setWarningNotice] = useState<string | null>(null);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);

  const submittedRef = useRef(false);
  const violationsRef = useRef<ViolationEntry[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });
  const lastViolationTimeRef = useRef<Record<string, number>>({});

  useEffect(() => {
    preloadMauPintarLogo().catch(() => {});
  }, []);

  useEffect(() => {
    onQuestionProgress(currentIndex, preparedQuestions.length);
  }, [currentIndex, preparedQuestions.length, onQuestionProgress]);

  const recordViolation = useCallback(
    (type: ViolationEntry['type'], detail: string) => {
      if (submittedRef.current) return;
      const nowMs = Date.now();
      const last = lastViolationTimeRef.current[type] || 0;
      if (nowMs - last < 1500) return;
      lastViolationTimeRef.current[type] = nowMs;

      const entry: ViolationEntry = {
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        isoTime: new Date().toISOString(),
        type,
        detail,
      };
      violationsRef.current = [...violationsRef.current, entry];
      setViolations(violationsRef.current);
      setWarningNotice(`${entry.timestamp} — ${detail}`);
      playBlockSound('warning', soundMuted);
    },
    [soundMuted]
  );

  const submitFinal = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    stopSpeech();

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    const details: AnsweredQuestionDetail[] = preparedQuestions.map((item) => {
      const chosenIdx = selectedAnswers[item.original.id];
      const chosenOpt =
        typeof chosenIdx === 'number' ? item.shuffledOptions[chosenIdx] : undefined;
      const correctOpt = item.shuffledOptions.find((o) => o.isCorrect);
      const isCorrect = Boolean(chosenOpt?.isCorrect);
      return {
        questionId: item.original.id,
        questionNumber: item.original.number,
        chapterId: item.original.chapterId,
        chapterTitle: item.original.chapterTitle,
        prompt: item.original.prompt,
        questionTable: item.original.questionTable,
        selectedOptionText: chosenOpt ? chosenOpt.text : null,
        correctOptionText: correctOpt ? correctOpt.text : item.original.options[0],
        isCorrect,
        explanation: item.original.explanation,
      };
    });

    const correctCount = details.filter((d) => d.isCorrect).length;
    const totalQuestions = details.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startTimeRef.current) / 1000)
    );

    playBlockSound('complete', soundMuted);
    onFinishExam({
      score,
      correctCount,
      totalQuestions,
      durationSeconds,
      violations: violationsRef.current,
      details,
    });
  }, [preparedQuestions, selectedAnswers, soundMuted, onFinishExam]);

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          submitFinal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [submitFinal]);

  // Pengawas Kejujuran (Anti-Cheat listeners)
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        recordViolation('tab_switch', 'Siswa berpindah tab atau keluar dari halaman ujian.');
      }
    };
    const onBlur = () => {
      recordViolation('window_blur', 'Jendela ujian kehilangan fokus atau beralih ke aplikasi lain.');
    };
    const onFullscreenChange = () => {
      if (useFullscreen && !document.fullscreenElement && !submittedRef.current) {
        recordViolation('fullscreen_exit', 'Siswa keluar dari mode layar penuh (fullscreen).');
      }
    };
    const onResize = () => {
      const w = window.innerWidth;
      const baseW = baselineSizeRef.current.w;
      if (baseW >= 900 && w < baseW * 0.65) {
        recordViolation('split_screen', 'Terdeteksi perubahan ukuran layar menyerupai split-screen.');
      }
    };
    const onCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      recordViolation('copy_paste', `Percobaan ${e.type} teks pada soal diblokir.`);
    };
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      recordViolation('context_menu', 'Klik kanan diblokir selama ujian.');
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      if (
        (ctrlOrMeta && ['c', 'v', 'x', 'u', 's', 'p', 'a'].includes(key)) ||
        (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        e.key === 'F12' ||
        e.key === 'PrintScreen'
      ) {
        e.preventDefault();
        recordViolation(
          'shortcut_blocked',
          `Pintasan keyboard (${e.ctrlKey ? 'Ctrl+' : ''}${e.key}) diblokir.`
        );
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    document.addEventListener('copy', onCopyPaste);
    document.addEventListener('cut', onCopyPaste);
    document.addEventListener('paste', onCopyPaste);
    document.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      stopSpeech();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('copy', onCopyPaste);
      document.removeEventListener('cut', onCopyPaste);
      document.removeEventListener('paste', onCopyPaste);
      document.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [useFullscreen, recordViolation]);

  const currentItem = preparedQuestions[currentIndex];

  const readCurrentQuestion = useCallback(() => {
    if (!currentItem) return;
    const isEnglish = subject.audioLang === 'en-US';
    const optsText = currentItem.shuffledOptions
      .map((o, idx) =>
        isEnglish
          ? `Option ${OPTION_LETTERS[idx]}: ${o.text}`
          : `Pilihan ${OPTION_LETTERS[idx]}: ${o.text}`
      )
      .join('. ');
    const tableNotice = currentItem.original.questionTable
      ? isEnglish
        ? `Look at the table titled ${currentItem.original.questionTable.title}. `
        : `Perhatikan tabel berjudul ${currentItem.original.questionTable.title}. `
      : '';
    const fullText = isEnglish
      ? `Question number ${currentIndex + 1}. ${tableNotice}${currentItem.original.prompt}. ${optsText}`
      : `Soal nomor ${currentIndex + 1}. ${tableNotice}${currentItem.original.prompt}. ${optsText}`;
    setIsSpeaking(true);
    const ok = speakQuestionText(fullText, subject.audioLang, () => setIsSpeaking(false));
    if (!ok) setIsSpeaking(false);
  }, [currentItem, currentIndex, subject.audioLang]);

  useEffect(() => {
    if (autoDubbing) {
      readCurrentQuestion();
    } else {
      stopSpeech();
      setIsSpeaking(false);
    }
  }, [currentIndex, autoDubbing, readCurrentQuestion]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const flaggedCount = Object.values(flaggedIds).filter(Boolean).length;

  return (
    <div className="space-y-4 select-none">
      {/* Exam Top Bar Status */}
      <section className="mc-panel-dark p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mc-mono text-[#ffd84d]">
            {studentName} · Kelas 7 · {subject.shortName}
          </p>
          <p className="text-xs text-[#d6d1c4] mt-0.5">
            {mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'} · Terjawab {answeredCount}/
            {preparedQuestions.length} · Acak Soal &amp; Opsi A/B/C/D Aktif
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (isSpeaking) {
                stopSpeech();
                setIsSpeaking(false);
              } else {
                readCurrentQuestion();
              }
            }}
            className={`mc-btn px-3 py-1.5 text-xs ${
              isSpeaking ? 'mc-btn-gold' : 'mc-btn-dark'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan Soal'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoDubbing((v) => !v)}
            className={`mc-btn px-3 py-1.5 text-xs ${
              autoDubbing ? 'mc-btn-emerald' : 'mc-btn-dark'
            }`}
          >
            <span>Auto-Dubbing: {autoDubbing ? 'Aktif' : 'Mati'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSoundMuted}
            aria-label={soundMuted ? 'Aktifkan efek suara' : 'Bisukan efek suara'}
            className="mc-btn mc-btn-dark px-2.5 py-1.5 text-xs"
          >
            {soundMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{soundMuted ? 'Efek Bisukan' : 'Efek Suara'}</span>
          </button>

          {useFullscreen && !document.fullscreenElement && (
            <button
              type="button"
              onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}
              className="mc-btn mc-btn-stone px-2.5 py-1.5 text-xs"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Layar Penuh</span>
            </button>
          )}

          <div
            className={`mc-slot px-3 py-1.5 flex items-center gap-1.5 ${
              secondsLeft <= 120 ? 'text-[#ff7b7b]' : 'text-[#ffd84d]'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span className="font-mc-mono text-sm sm:text-base font-bold">
              {formatTimer(secondsLeft)}
            </span>
          </div>
        </div>
      </section>

      {/* Anti-Cheat Live Warning Banner */}
      {warningNotice && (
        <div
          role="alert"
          className="bg-[#7b1d1d] text-white border-2 border-[#181a1f] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <AlertTriangle className="w-4 h-4 text-[#ffd84d] shrink-0" />
            <span>
              Pengawas Kejujuran ({violations.length} catatan): {warningNotice}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWarningNotice(null)}
            className="text-xs underline text-[#ffd84d]"
          >
            Tutup Peringatan
          </button>
        </div>
      )}

      {/* Main Question + Navigator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Card */}
        <section className="lg:col-span-8 mc-panel p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#cfc6b2] pb-3">
            <div>
              <span className="text-xs font-mc-mono font-bold text-[#3b8526]">
                Soal {currentIndex + 1} dari {preparedQuestions.length}
              </span>
              <p className="text-xs text-[#575043] mt-0.5">
                {currentItem.original.chapterTitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playBlockSound('flag', soundMuted);
                setFlaggedIds((prev) => ({
                  ...prev,
                  [currentItem.original.id]: !prev[currentItem.original.id],
                }));
              }}
              className={`mc-btn px-3 py-1.5 text-xs ${
                flaggedIds[currentItem.original.id] ? 'mc-btn-gold' : 'mc-btn-stone'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>
                {flaggedIds[currentItem.original.id] ? 'Ditandai Ragu' : 'Tandai Ragu-Ragu'}
              </span>
            </button>
          </div>

          <div className="bg-white border-2 border-[#c7beaa] p-4 sm:p-5 space-y-4">
            <p className="text-sm sm:text-base text-[#181a1f] leading-relaxed whitespace-pre-line font-medium">
              {currentItem.original.prompt}
            </p>
            {currentItem.original.questionTable && (
              <QuestionTableGraphic table={currentItem.original.questionTable} />
            )}
          </div>

          <div className="space-y-2.5">
            {currentItem.shuffledOptions.map((opt, idx) => {
              const isSelected = selectedAnswers[currentItem.original.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playBlockSound('select', soundMuted);
                    setSelectedAnswers((prev) => ({
                      ...prev,
                      [currentItem.original.id]: idx,
                    }));
                  }}
                  className={`w-full text-left border-2 p-3.5 sm:p-4 flex items-start gap-3 transition-colors ${
                    isSelected
                      ? 'bg-[#e6f5e1] border-[#3b8526] text-[#181a1f]'
                      : 'bg-white border-[#8a816e] text-[#181a1f] hover:bg-[#faf6ea]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 flex items-center justify-center font-mc-mono text-xs font-bold border-2 shrink-0 ${
                      isSelected
                        ? 'bg-[#3b8526] text-white border-[#181a1f]'
                        : 'bg-[#e7e1d3] text-[#181a1f] border-[#8a816e]'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed pt-0.5">{opt.text}</span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t-2 border-[#cfc6b2]">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                playBlockSound('click', soundMuted);
                setCurrentIndex((i) => Math.max(0, i - 1));
              }}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIndex < preparedQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setCurrentIndex((i) => Math.min(preparedQuestions.length - 1, i + 1));
                }}
                className="mc-btn mc-btn-emerald px-5 py-2.5 text-sm"
              >
                <span>Selanjutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setConfirmFinishOpen(true);
                }}
                className="mc-btn mc-btn-gold px-5 py-2.5 text-sm"
              >
                <Send className="w-4 h-4" />
                <span>Selesai &amp; Kumpulkan</span>
              </button>
            )}
          </div>
        </section>

        {/* Right Question Grid Navigator */}
        <aside className="lg:col-span-4 mc-panel p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-mc-display text-base font-bold text-[#181a1f]">
              Navigasi Nomor Soal
            </h2>
            <span className="text-xs font-mc-mono text-[#575043]">
              {answeredCount}/{preparedQuestions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {preparedQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = typeof selectedAnswers[q.original.id] === 'number';
              const isFlagged = Boolean(flaggedIds[q.original.id]);

              let cls = 'mc-btn-stone';
              if (isFlagged) cls = 'mc-btn-gold';
              else if (isAnswered) cls = 'mc-btn-emerald';

              return (
                <button
                  key={q.original.id}
                  type="button"
                  onClick={() => {
                    playBlockSound('click', soundMuted);
                    setCurrentIndex(idx);
                  }}
                  className={`mc-btn py-2 text-xs font-mc-mono ${cls} ${
                    isCurrent ? 'ring-2 ring-[#181a1f] ring-offset-2' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#4a4337] space-y-1 border-t border-[#cfc6b2] pt-3">
            <p>Hijau = Terjawab · Kuning = Ragu-Ragu ({flaggedCount}) · Abu = Belum dijawab</p>
            <p className="font-mc-mono text-[#9b1c1c]">
              Catatan Kejujuran: {violations.length} pelanggaran
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playBlockSound('click', soundMuted);
              setConfirmFinishOpen(true);
            }}
            className="mc-btn mc-btn-gold w-full py-2.5 text-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Kumpulkan Jawaban</span>
          </button>
        </aside>
      </div>

      {/* Confirm Submit Dialog */}
      {confirmFinishOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="mc-panel max-w-md w-full p-5 space-y-4">
            <h3 className="font-mc-display text-xl font-bold text-[#181a1f]">
              Kumpulkan Jawaban Sekarang?
            </h3>
            <div className="mc-panel-subtle p-3.5 text-sm space-y-1">
              <p>
                Terjawab: <strong>{answeredCount}</strong> dari{' '}
                <strong>{preparedQuestions.length}</strong> soal
              </p>
              {answeredCount < preparedQuestions.length && (
                <p className="text-[#9b1c1c] font-semibold">
                  Masih ada {preparedQuestions.length - answeredCount} soal yang belum diisi!
                </p>
              )}
              {flaggedCount > 0 && (
                <p className="text-[#996d08] font-semibold">
                  Masih ada {flaggedCount} soal ditandai ragu-ragu.
                </p>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmFinishOpen(false)}
                className="mc-btn mc-btn-stone px-4 py-2 text-sm"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmFinishOpen(false);
                  submitFinal();
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
              >
                Ya, Selesai &amp; Lihat Nilai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
