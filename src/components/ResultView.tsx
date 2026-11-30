import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  Eye,
  Share2,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import type { LocalExamSessionResult } from '../types/exam';
import {
  canShareScoreCardFile,
  generateBackupScoreCardPng,
  shareScoreCardToPhone,
  triggerPngDownload,
  type GeneratedScoreCard,
} from '../utils/pngCard';
import { playBlockSound } from '../utils/sound';
import { QuestionTableGraphic } from './QuestionTableGraphic';

interface ResultViewProps {
  result: LocalExamSessionResult;
  autoDownloadOnMount: boolean;
  soundMuted: boolean;
  onFinishAndSwitchSubject: () => void;
}

export function ResultView({
  result,
  autoDownloadOnMount,
  soundMuted,
  onFinishAndSwitchSubject,
}: ResultViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'wrong'>('all');
  const [scoreCard, setScoreCard] = useState<GeneratedScoreCard | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const downloadedSessionRef = useRef<string>('');
  const latestResultRef = useRef(result);
  latestResultRef.current = result;

  useEffect(() => {
    let active = true;
    const snap = latestResultRef.current;
    generateBackupScoreCardPng(snap).then((card) => {
      if (!active || !card.dataUrl) return;
      setScoreCard(card);
      if (autoDownloadOnMount && downloadedSessionRef.current !== snap.sessionId) {
        downloadedSessionRef.current = snap.sessionId;
        const ok = triggerPngDownload(card);
        if (ok) {
          setDownloadStatus(
            `Kartu bukti (.PNG) berstempel MauPintar otomatis diunduh (${card.filename}). Jika di HP tidak langsung masuk Unduhan/Galeri, ketuk tombol Simpan/Unduh di bawah.`
          );
        } else {
          setDownloadStatus('Kartu bukti berstempel siap diunduh secara manual.');
        }
      }
    });
    return () => {
      active = false;
    };
  }, [result.sessionId, result.score, result.attemptNumber, result.sealCode, autoDownloadOnMount]);

  const canShareOnPhone = canShareScoreCardFile(scoreCard);

  const wrongCount = result.totalQuestions - result.correctCount;
  const filteredDetails =
    filterMode === 'wrong'
      ? result.details.filter((d) => !d.isCorrect)
      : result.details;

  const isReady = result.readinessStatus === 'Sudah Siap Ujian Besok';
  const isMid = result.readinessStatus === 'Nilai Cukup, Jaga Kejujuran Besok';

  return (
    <div className="space-y-6">
      {/* Main Score & Readiness Summary */}
      <section className="mc-panel p-5 sm:p-7 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#cfc6b2] pb-5">
          <div>
            <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
              Hasil Ujian SAS · {result.studentName} ({result.grade})
            </p>
            <h1 className="font-mc-display text-2xl sm:text-3xl font-bold text-[#181a1f] mt-1">
              {result.subjectName}
            </h1>
            <p className="text-xs sm:text-sm text-[#575043] mt-1 font-mc-mono">
              Percobaan ke-{result.attemptNumber} ·{' '}
              {result.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'} · Durasi{' '}
              {Math.floor(result.durationSeconds / 60)}m {result.durationSeconds % 60}d
            </p>
          </div>

          <div
            className={`px-4 py-3 border-2 border-[#181a1f] text-white shrink-0 ${
              isReady ? 'bg-[#3b8526]' : isMid ? 'bg-[#b47d12]' : 'bg-[#a82c2c]'
            }`}
          >
            <p className="text-[11px] font-mc-mono uppercase tracking-wide opacity-90">
              Keterangan Kesiapan Ujian Besok
            </p>
            <p className="font-mc-display text-base sm:text-lg font-bold text-[#ffd84d] mt-0.5">
              {result.readinessStatus}
            </p>
          </div>
        </div>

        {/* 4 Inventory Slot Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="mc-slot p-4">
            <span className="text-xs text-[#b7b2a6] block">Nilai Akhir</span>
            <span
              className={`font-mc-mono text-3xl sm:text-4xl font-bold mt-1 block ${
                result.score >= 80
                  ? 'text-[#6ee760]'
                  : result.score >= 65
                    ? 'text-[#ffd84d]'
                    : 'text-[#ff7b7b]'
              }`}
            >
              {result.score}
            </span>
          </div>

          <div className="mc-slot p-4">
            <span className="text-xs text-[#b7b2a6] block">Jawaban Benar</span>
            <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#6ee760] mt-1 block">
              {result.correctCount}
            </span>
          </div>

          <div className="mc-slot p-4">
            <span className="text-xs text-[#b7b2a6] block">Jawaban Salah</span>
            <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#ff7b7b] mt-1 block">
              {wrongCount}
            </span>
          </div>

          <div className="mc-slot p-4">
            <span className="text-xs text-[#b7b2a6] block">Percobaan Mapel Ini</span>
            <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#ffd84d] mt-1 block">
              Ke-{result.attemptNumber}
            </span>
          </div>
        </div>

        {/* Honesty Report */}
        <div className="mc-panel-subtle p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mc-display text-base font-bold text-[#181a1f] flex items-center gap-2">
              {result.violationCount === 0 ? (
                <ShieldCheck className="w-5 h-5 text-[#3b8526]" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#b42b2b]" />
              )}
              <span>Laporan Pengawas Kejujuran</span>
            </h2>
            <span className="text-xs font-mc-mono font-bold text-[#181a1f]">
              {result.honestySummary}
            </span>
          </div>

          {result.violations.length > 0 ? (
            <ul className="space-y-1 text-xs font-mc-mono text-[#7a1616] pt-1">
              {result.violations.map((v, i) => (
                <li key={i}>
                  [{v.timestamp}] {v.detail}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs sm:text-sm text-[#2b6b19] font-medium">
              Tidak ada perpindahan tab, kehilangan fokus, atau aktivitas mencurigakan selama ujian.
            </p>
          )}
        </div>

        {/* Backup PNG Card & Action Buttons */}
        <div className="bg-white border-2 border-[#181a1f] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#181a1f]">
              Kartu Bukti Nilai &amp; Kejujuran (.PNG) — Stempel Resmi MauPintar
            </p>
            <p className="text-xs text-[#575043]">
              {downloadStatus ||
                'Simpan gambar kartu bukti berstempel MauPintar sebagai cadangan resmi apabila data server terganggu.'}
              {result.driveSyncMessage ? ` · Server: ${result.driveSyncMessage}` : ''}
            </p>
            {scoreCard?.sealCode && (
              <p className="text-[11px] font-mc-mono font-bold text-[#1b3b8c]">
                Segel Anti-Edit AI: {scoreCard.sealCode} (tertanam pada stempel &amp; watermark foto)
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={!scoreCard?.dataUrl}
              onClick={() => {
                playBlockSound('click', soundMuted);
                setPreviewOpen(true);
              }}
              className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
            >
              <Eye className="w-4 h-4" />
              <span>Pratinjau Kartu Nilai</span>
            </button>

            <button
              type="button"
              disabled={!scoreCard?.dataUrl}
              onClick={() => {
                if (!scoreCard) return;
                playBlockSound('select', soundMuted);
                const ok = triggerPngDownload(scoreCard);
                if (ok) {
                  setDownloadStatus(`Foto kartu (.PNG) diunduh ulang: ${scoreCard.filename}`);
                }
              }}
              className="mc-btn mc-btn-gold px-3.5 py-2 text-xs sm:text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Foto (.PNG)</span>
            </button>

            {canShareOnPhone && scoreCard && (
              <button
                type="button"
                onClick={async () => {
                  playBlockSound('select', soundMuted);
                  const outcome = await shareScoreCardToPhone(scoreCard, result);
                  if (outcome === 'shared') {
                    setDownloadStatus('Kartu bukti berhasil dibagikan / disimpan melalui menu HP.');
                  }
                }}
                className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
              >
                <Share2 className="w-4 h-4" />
                <span>Simpan / Kirim (HP)</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                onFinishAndSwitchSubject();
              }}
              className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Selesai / Ganti Mapel</span>
            </button>
          </div>
        </div>
      </section>

      {/* Per-Question Explanation Review */}
      <section className="mc-panel p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#cfc6b2] pb-3">
          <h2 className="font-mc-display text-xl font-bold text-[#181a1f]">
            Pembahasan Lengkap Per Soal
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                setFilterMode('all');
              }}
              className={`mc-btn px-3 py-1.5 text-xs ${
                filterMode === 'all' ? 'mc-btn-emerald' : 'mc-btn-stone'
              }`}
            >
              Semua ({result.details.length})
            </button>
            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                setFilterMode('wrong');
              }}
              className={`mc-btn px-3 py-1.5 text-xs ${
                filterMode === 'wrong' ? 'mc-btn-danger' : 'mc-btn-stone'
              }`}
            >
              Hanya Salah ({wrongCount})
            </button>
          </div>
        </div>

        {filteredDetails.length === 0 ? (
          <div className="mc-panel-subtle p-6 text-center text-sm font-semibold text-[#2b6b19]">
            Tidak ada jawaban salah. Semua soal berhasil dijawab dengan benar!
          </div>
        ) : (
          <div className="space-y-4">
            {filteredDetails.map((item, idx) => (
              <article
                key={item.questionId}
                className="bg-white border-2 border-[#c7beaa] p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mc-mono font-bold text-[#575043]">
                    Soal #{item.questionNumber} (Urutan {idx + 1}) · {item.chapterTitle}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      item.isCorrect ? 'text-[#2b6b19]' : 'text-[#9b1c1c]'
                    }`}
                  >
                    {item.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Benar</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>Salah</span>
                      </>
                    )}
                  </span>
                </div>

                <p className="text-sm text-[#181a1f] font-medium whitespace-pre-line leading-relaxed">
                  {item.prompt}
                </p>

                {item.questionTable && (
                  <QuestionTableGraphic table={item.questionTable} compact />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm pt-1">
                  <div
                    className={`p-2.5 border ${
                      item.isCorrect
                        ? 'bg-[#edf9ea] border-[#3b8526]'
                        : 'bg-[#fdecec] border-[#b42b2b]'
                    }`}
                  >
                    <span className="font-bold block text-xs mb-0.5">Jawabanmu:</span>
                    <span>{item.selectedOptionText || '(Tidak dijawab)'}</span>
                  </div>
                  <div className="p-2.5 border bg-[#edf9ea] border-[#3b8526]">
                    <span className="font-bold block text-xs mb-0.5 text-[#2b6b19]">
                      Kunci Jawaban Benar:
                    </span>
                    <span>{item.correctOptionText}</span>
                  </div>
                </div>

                <div className="mc-panel-subtle p-3 text-xs sm:text-sm text-[#363128]">
                  <strong className="text-[#181a1f]">Pembahasan:</strong> {item.explanation}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* PNG Preview Modal */}
      {previewOpen && scoreCard?.dataUrl && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div className="mc-panel max-w-4xl w-full p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-mc-display text-lg font-bold text-[#181a1f]">
                Pratinjau Kartu Bukti Nilai Berstempel (.PNG)
              </h3>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="mc-btn mc-btn-stone p-2"
                aria-label="Tutup pratinjau"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={scoreCard.dataUrl}
              alt="Kartu Bukti Nilai UJIAN MAU PINTAR"
              className="w-full h-auto border-2 border-[#181a1f]"
            />
            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="mc-btn mc-btn-stone px-4 py-2 text-sm"
              >
                Tutup
              </button>
              {canShareOnPhone && (
                <button
                  type="button"
                  onClick={() => shareScoreCardToPhone(scoreCard, result)}
                  className="mc-btn mc-btn-gold px-4 py-2 text-sm"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Simpan / Kirim (HP)</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => triggerPngDownload(scoreCard)}
                className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Foto (.PNG)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
