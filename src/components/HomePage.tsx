import { useState } from 'react';
import { BookOpen, CheckCircle2, FileDown, Play, ShieldCheck, UserCheck } from 'lucide-react';
import type { LocalExamSessionResult, SubjectData } from '../types/exam';
import { playBlockSound } from '../utils/sound';
import { getPixelBlockThemeClass } from '../utils/themeHelper';

interface HomePageProps {
  subjects: SubjectData[];
  studentName: string;
  onChangeStudentName: (name: string) => void;
  localHistory: LocalExamSessionResult[];
  soundMuted: boolean;
  onDownloadAllMaterials: () => number;
  onOpenStudy: (subjectId: SubjectData['id']) => void;
  onRequestStartExam: (subjectId: SubjectData['id']) => void;
  onOpenSavedResult: (result: LocalExamSessionResult) => void;
}

export function HomePage({
  subjects,
  studentName,
  onChangeStudentName,
  localHistory,
  soundMuted,
  onDownloadAllMaterials,
  onOpenStudy,
  onRequestStartExam,
  onOpenSavedResult,
}: HomePageProps) {
  const [pdfMessage, setPdfMessage] = useState<string | null>(null);
  const normalizedName = studentName.trim().toLowerCase();
  const studentRecords = normalizedName
    ? localHistory.filter((item) => item.studentName.trim().toLowerCase() === normalizedName)
    : localHistory;

  const triedSubjectIds = new Set(studentRecords.map((r) => r.subjectId));
  const totalQuestionsAll = subjects.reduce((acc, s) => acc + s.questions.length, 0);

  const getSubjectStats = (subjectId: string) => {
    const matches = studentRecords.filter((r) => r.subjectId === subjectId);
    const attempts = matches.length;
    const bestScore = attempts > 0 ? Math.max(...matches.map((m) => m.score)) : null;
    return { attempts, bestScore };
  };

  const bestScores = subjects
    .map((s) => getSubjectStats(s.id).bestScore)
    .filter((v): v is number => v !== null);
  const avgBest =
    bestScores.length > 0
      ? Math.round(bestScores.reduce((a, b) => a + b, 0) / bestScores.length)
      : null;

  return (
    <div className="space-y-6">
      {/* Welcome & Student Profile Panel */}
      <section className="mc-panel p-5 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <p className="text-xs font-mc-mono font-bold text-[#3b8526] tracking-wide">
                MauPintar Bimbingan Belajar · Kurikulum Merdeka TA 2026/2027
              </p>
              <h1 className="font-mc-display text-2xl sm:text-4xl font-bold text-[#181a1f] mt-1 leading-tight">
                Persiapan SAS Ganjil Kelas 7 SMP
              </h1>
              <p className="text-sm sm:text-base text-[#4e483c] mt-2 leading-relaxed max-w-2xl">
                Pelajari modul materi inti per bab, uji kemampuan dengan soal acak berbatas waktu,
                dan cetak kartu bukti nilai resmi lengkap dengan catatan kejujuran.
              </p>
            </div>

            <div className="mc-panel-subtle p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="student-fullname-input"
                  className="text-xs sm:text-sm font-bold text-[#181a1f] flex items-center gap-2"
                >
                  <UserCheck className="w-4 h-4 text-[#3b8526]" />
                  <span>Nama Lengkap Siswa</span>
                </label>
                <span className="text-xs font-mc-mono font-bold text-[#3b8526]">
                  Jenjang Otomatis: Kelas 7 SMP
                </span>
              </div>
              <input
                id="student-fullname-input"
                type="text"
                value={studentName}
                onChange={(e) => onChangeStudentName(e.target.value)}
                placeholder="Ketik nama lengkapmu (contoh: Ahmad Fauzan Pratama)"
                maxLength={80}
                className="w-full bg-white text-[#181a1f] border-2 border-[#181a1f] px-3.5 py-2.5 text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#3b8526]"
              />
              <p className="text-xs text-[#575043]">
                Nama otomatis tersimpan di perangkat ini saat kamu berpindah antar mata pelajaran.
              </p>
            </div>
          </div>

          {/* 4 Dark Inventory-Slot Summary Boxes */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="mc-slot p-4 flex flex-col justify-between">
              <span className="text-xs text-[#b7b2a6]">Jumlah Mapel</span>
              <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#ffd84d] mt-2">
                {subjects.length}
              </span>
              <span className="text-xs text-[#918c80] mt-1">Kelas 7 SMP</span>
            </div>

            <div className="mc-slot p-4 flex flex-col justify-between">
              <span className="text-xs text-[#b7b2a6]">Total Bank Soal</span>
              <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#6ee760] mt-2">
                {totalQuestionsAll}
              </span>
              <span className="text-xs text-[#918c80] mt-1">Lengkap Pembahasan</span>
            </div>

            <div className="mc-slot p-4 flex flex-col justify-between">
              <span className="text-xs text-[#b7b2a6]">Mapel Dicoba</span>
              <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-white mt-2">
                {triedSubjectIds.size}/{subjects.length}
              </span>
              <span className="text-xs text-[#918c80] mt-1">
                {normalizedName ? 'Sesuai namamu' : 'Di perangkat ini'}
              </span>
            </div>

            <div className="mc-slot p-4 flex flex-col justify-between">
              <span className="text-xs text-[#b7b2a6]">Rata-Rata Terbaik</span>
              <span className="font-mc-mono text-3xl sm:text-4xl font-bold text-[#ffd84d] mt-2">
                {avgBest !== null ? avgBest : '—'}
              </span>
              <span className="text-xs text-[#918c80] mt-1">Target siap &ge; 80</span>
            </div>
          </div>
        </div>
      </section>

      {/* Subject Cards Grid */}
      <section aria-label="Daftar Mata Pelajaran Kelas 7" className="space-y-4">
        <div className="mc-panel-dark px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-mc-display text-lg sm:text-xl font-bold text-[#ffd84d]">
              Pilih Mata Pelajaran SAS Kelas 7
            </h2>
            <p className="text-xs text-[#d6d1c4]">
              Disusun sesuai Buku Paket Edisi Revisi Terbaru Kemendikdasmen &amp; Arahan Dindikbud Sidoarjo 2026–2027
            </p>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-1">
            <button
              type="button"
              onClick={() => {
                const pages = onDownloadAllMaterials();
                setPdfMessage(
                  `1 file PDF seluruh ${subjects.length} mapel (${pages} halaman, maks. 2 hal/mapel) berhasil diunduh!`
                );
              }}
              className="mc-btn mc-btn-gold px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              <span>Print Out Seluruh Materi (PDF)</span>
            </button>
            {pdfMessage && (
              <span className="text-[11px] font-mc-mono text-[#6ee760]">{pdfMessage}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((subject) => {
            const stats = getSubjectStats(subject.id);
            return (
              <article
                key={subject.id}
                className="mc-panel mc-card-lift flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Pixel Block Texture Header */}
                  <div
                    className={`px-5 py-4 text-white ${getPixelBlockThemeClass(
                      subject.pixelBlockTheme
                    )}`}
                  >
                    <p className="text-xs font-mc-mono text-[#fff4c2]">
                      {subject.code} · {subject.grade} · {subject.curriculum}
                    </p>
                    <h3 className="font-mc-display text-xl sm:text-2xl font-bold mt-1 leading-snug">
                      {subject.name}
                    </h3>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-[#4a4337] leading-relaxed">
                      {subject.description}
                    </p>

                    {/* Unboxed clean metadata line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#575043] border-y border-[#cfc6b2] py-2.5">
                      <span>{subject.chapters.length} Bab Modul</span>
                      <span aria-hidden="true">·</span>
                      <span>{subject.questions.length} Soal SAS</span>
                      <span aria-hidden="true">·</span>
                      <span>Audio {subject.audioLabel}</span>
                    </div>

                    {/* Inventory slot mini stats */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="mc-slot px-3 py-2.5">
                        <span className="text-[11px] text-[#b7b2a6] block">Jumlah Percobaan</span>
                        <span className="font-mc-mono text-lg font-bold text-white">
                          {stats.attempts}x
                        </span>
                      </div>
                      <div className="mc-slot px-3 py-2.5">
                        <span className="text-[11px] text-[#b7b2a6] block">Nilai Terbaik</span>
                        <span
                          className={`font-mc-mono text-lg font-bold ${
                            stats.bestScore !== null && stats.bestScore >= 80
                              ? 'text-[#6ee760]'
                              : 'text-[#ffd84d]'
                          }`}
                        >
                          {stats.bestScore !== null ? `${stats.bestScore}/100` : 'Belum ada'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      playBlockSound('click', soundMuted);
                      onOpenStudy(subject.id);
                    }}
                    className="mc-btn mc-btn-stone flex-1 px-4 py-2.5 text-sm whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Materi Inti</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playBlockSound('click', soundMuted);
                      onRequestStartExam(subject.id);
                    }}
                    className="mc-btn mc-btn-emerald flex-1 px-4 py-2.5 text-sm whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>Mulai Ujian</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Local Backup History */}
      {studentRecords.length > 0 && (
        <section className="mc-panel p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mc-display text-lg font-bold text-[#181a1f] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#3b8526]" />
              <span>Riwayat Ujian Tersimpan di Perangkat Ini</span>
            </h2>
            <span className="text-xs text-[#575043]">
              Klik hasil untuk membuka kembali kartu nilai &amp; pembahasan
            </span>
          </div>

          <div className="divide-y divide-[#cfc6b2] border-t border-[#cfc6b2]">
            {studentRecords.slice(0, 6).map((rec) => (
              <div
                key={rec.sessionId}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#181a1f] truncate">
                    {rec.studentName} · {rec.subjectName}
                  </p>
                  <p className="text-xs text-[#575043] font-mc-mono">
                    Percobaan ke-{rec.attemptNumber} · Nilai {rec.score} ({rec.correctCount}/
                    {rec.totalQuestions}) · {rec.readinessStatus}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playBlockSound('click', soundMuted);
                    onOpenSavedResult(rec);
                  }}
                  className="mc-btn mc-btn-gold px-3 py-1.5 text-xs shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Lihat Hasil &amp; PNG</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
