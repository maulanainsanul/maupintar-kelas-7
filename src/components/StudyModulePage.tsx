import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileDown,
  Layers,
  Lightbulb,
  Play,
  Printer,
  Sparkles,
  Square,
  Table2,
  Volume2,
} from 'lucide-react';
import type { StudyChapter, SubjectData } from '../types/exam';
import {
  isSpeechSupported,
  playBlockSound,
  speakQuestionText,
  stopSpeech,
} from '../utils/sound';
import { downloadPrintableStudyHtml, getPixelBlockThemeClass } from '../utils/themeHelper';
import { ChapterIllustration } from './ChapterIllustration';

interface StudyModulePageProps {
  subjects: SubjectData[];
  selectedSubject: SubjectData;
  activeChapterId: string;
  soundMuted: boolean;
  onDownloadAllMaterials: () => number;
  onSelectSubject: (subjectId: SubjectData['id']) => void;
  onSelectChapter: (chapterId: string) => void;
  onStartExam: (subjectId: SubjectData['id']) => void;
  onBackHome: () => void;
}

function StructuredStudyText({
  text,
  dark = false,
  compact = false,
}: {
  text: string;
  dark?: boolean;
  compact?: boolean;
}) {
  const lines = text.split('\n');
  return (
    <div className={compact ? 'space-y-0.5 text-[11pt] leading-tight' : 'space-y-1 text-[11pt] leading-snug'}>
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={idx} className="h-1" aria-hidden="true" />;
        }

        // Sub-heading ending with colon, e.g., "Ciri-ciri:", "Pengertian:", "Perbedaan:"
        if (/^[A-Za-zÀ-ÿ0-9\s/()&,'’\-+–]+:$/.test(line) && line.length <= 65) {
          return (
            <p
              key={idx}
              className={`font-bold pt-0.5 ${
                dark ? 'text-[#ffd84d]' : 'text-[#1c4b14]'
              }`}
            >
              {line}
            </p>
          );
        }

        // Inline label prefix like "Pengertian: ..." or "Ciri-ciri: ..."
        const inlineLabelMatch = line.match(
          /^(Pengertian(?:\s+[A-Za-z0-9/()]+)?|Ciri-ciri(?:\s+[A-Za-z0-9/()]+)?|Perbedaan(?:\s+[A-Za-z0-9/()]+)?|Syarat(?:\s+[A-Za-z0-9/()]+)?|Jenis(?:-jenis)?|Langkah(?:-langkah)?|Rumus(?:\s+[A-Za-z0-9/()]+)?|Contoh(?:\s+[A-Za-z0-9/()]+)?|Fungsi|Tujuan|Kaidah|Hikmah|Struktur)\s*:\s+(.+)$/i
        );
        if (inlineLabelMatch) {
          return (
            <p key={idx} className={dark ? 'text-[#f4f1ea]' : 'text-[#2c2922]'}>
              <strong className={dark ? 'text-[#ffd84d]' : 'text-[#181a1f]'}>
                {inlineLabelMatch[1]}:
              </strong>{' '}
              {inlineLabelMatch[2]}
            </p>
          );
        }

        // Numbered list item: "1. ...", "2. ..."
        const numMatch = line.match(/^(\d+[.)])\s+(.+)$/);
        if (numMatch) {
          return (
            <div
              key={idx}
              className={`flex items-start gap-1.5 pl-1 ${
                dark ? 'text-[#f4f1ea]' : 'text-[#2c2922]'
              }`}
            >
              <span
                className={`font-mc-mono font-bold shrink-0 ${
                  dark ? 'text-[#ffd84d]' : 'text-[#235715]'
                }`}
              >
                {numMatch[1]}
              </span>
              <span className="flex-1">{numMatch[2]}</span>
            </div>
          );
        }

        // Bullet item: "- ..." or "• ..."
        const bulletMatch = line.match(/^[-•]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div
              key={idx}
              className={`flex items-start gap-1.5 pl-1 ${
                dark ? 'text-[#f4f1ea]' : 'text-[#2c2922]'
              }`}
            >
              <span
                className={`font-bold shrink-0 ${
                  dark ? 'text-[#ffd84d]' : 'text-[#3b8526]'
                }`}
              >
                •
              </span>
              <span className="flex-1">{bulletMatch[1]}</span>
            </div>
          );
        }

        return (
          <p key={idx} className={dark ? 'text-[#f4f1ea]' : 'text-[#2c2922]'}>
            {line}
          </p>
        );
      })}
    </div>
  );
}

export function StudyModulePage({
  subjects,
  selectedSubject,
  activeChapterId,
  soundMuted,
  onDownloadAllMaterials,
  onSelectSubject,
  onSelectChapter,
  onStartExam,
  onBackHome,
}: StudyModulePageProps) {
  const [viewAllChapters, setViewAllChapters] = useState(false);
  const [contentMode, setContentMode] = useState<'all' | 'tables_only' | 'narrative_only'>('all');
  const [tableCardMode, setTableCardMode] = useState<boolean>(false);
  const [printBarOpen, setPrintBarOpen] = useState(false);
  const [speakingChapterId, setSpeakingChapterId] = useState<string | null>(null);
  const speechAvailable = isSpeechSupported();

  const handleOpenPrintout = () => {
    playBlockSound('select', soundMuted);
    setViewAllChapters(true);
    setPrintBarOpen(true);
    window.setTimeout(() => {
      try {
        window.print();
      } catch {
        // Fallback bar remains open for HTML download or manual print
      }
    }, 180);
  };

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    setSpeakingChapterId(null);
  }, [selectedSubject.id, activeChapterId]);

  const handleToggleChapterVoice = (chap: StudyChapter) => {
    if (speakingChapterId === chap.id) {
      stopSpeech();
      setSpeakingChapterId(null);
      return;
    }
    playBlockSound('click', soundMuted);
    const pointHeadings = chap.numberedPoints
      .map((p) => p.heading)
      .slice(0, 4)
      .join('. ');
    const script = `Bab ${chap.number}: ${chap.title}. ${chap.summary}. Poin inti yang perlu dipahami: ${pointHeadings}. ${chap.goldenRuleTitle}: ${chap.goldenRuleText}`;
    setSpeakingChapterId(chap.id);
    speakQuestionText(
      script,
      selectedSubject.audioLang,
      () => setSpeakingChapterId(null)
    );
  };

  const currentIdx = Math.max(
    0,
    selectedSubject.chapters.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter = selectedSubject.chapters[currentIdx] ?? selectedSubject.chapters[0];

  const handlePrevChapter = () => {
    if (currentIdx > 0) {
      playBlockSound('click', soundMuted);
      onSelectChapter(selectedSubject.chapters[currentIdx - 1].id);
    }
  };

  const handleNextChapter = () => {
    if (currentIdx < selectedSubject.chapters.length - 1) {
      playBlockSound('click', soundMuted);
      onSelectChapter(selectedSubject.chapters[currentIdx + 1].id);
    }
  };

  const chaptersToRender: StudyChapter[] = viewAllChapters
    ? selectedSubject.chapters
    : [currentChapter];

  return (
    <div className="space-y-6">
      {/* Top Subject Bar & Mode Switch */}
      <section className="mc-panel p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            onClick={() => {
              playBlockSound('click', soundMuted);
              onBackHome();
            }}
            className="mc-btn mc-btn-stone px-3 py-2 text-xs sm:text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {subjects.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  onSelectSubject(subj.id);
                }}
                className={`mc-btn px-2.5 py-1.5 text-xs whitespace-nowrap ${
                  subj.id === selectedSubject.id ? 'mc-btn-gold' : 'mc-btn-stone'
                }`}
              >
                {subj.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className={`p-4 sm:p-5 text-white ${getPixelBlockThemeClass(selectedSubject.pixelBlockTheme)}`}>
          <p className="text-xs font-mc-mono text-[#fff4c2]">
            Modul Belajar Resmi · {selectedSubject.grade} · {selectedSubject.curriculum}
          </p>
          <h1 className="font-mc-display text-2xl sm:text-3xl font-bold mt-1">
            Materi Inti: {selectedSubject.name}
          </h1>
          <p className="text-xs sm:text-sm text-[#f7f4ec] mt-1.5 max-w-3xl">
            {selectedSubject.description}
          </p>
        </div>

        {/* Chapter Tabs, Focus/All Toggle & Printout Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1 no-print">
          <div className="flex flex-wrap items-center gap-2">
            {selectedSubject.chapters.map((chap) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setViewAllChapters(false);
                  onSelectChapter(chap.id);
                }}
                className={`mc-btn px-3 py-2 text-xs sm:text-sm whitespace-nowrap ${
                  !viewAllChapters && chap.id === currentChapter.id
                    ? 'mc-btn-emerald'
                    : 'mc-btn-stone'
                }`}
              >
                <span>Bab {chap.number}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-none border-2 border-[#181a1f] bg-[#e3decb] p-0.5">
              <button
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setContentMode('tables_only');
                }}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  contentMode === 'tables_only'
                    ? 'bg-[#181a1f] text-[#ffd84d]'
                    : 'text-[#3b362d] hover:bg-[#d4cdb7]'
                }`}
              >
                Tabel Hafalan SAS (Fokus 1 Tarikan Napas)
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setContentMode('all');
                }}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  contentMode === 'all'
                    ? 'bg-[#181a1f] text-[#ffd84d]'
                    : 'text-[#3b362d] hover:bg-[#d4cdb7]'
                }`}
              >
                Semua (Tabel + Uraian)
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlockSound('click', soundMuted);
                  setContentMode('narrative_only');
                }}
                className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                  contentMode === 'narrative_only'
                    ? 'bg-[#181a1f] text-[#ffd84d]'
                    : 'text-[#3b362d] hover:bg-[#d4cdb7]'
                }`}
              >
                Hanya Uraian Teks
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                setViewAllChapters((v) => !v);
              }}
              className={`mc-btn px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap ${
                viewAllChapters ? 'mc-btn-gold' : 'mc-btn-dark'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{viewAllChapters ? 'Mode Fokus Per Bab' : 'Lihat Semua Bab'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenPrintout}
              className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap"
            >
              <Printer className="w-4 h-4" />
              <span>Printout {selectedSubject.shortName}</span>
            </button>

            <button
              type="button"
              onClick={() => onDownloadAllMaterials()}
              className="mc-btn mc-btn-gold px-3.5 py-2 text-xs sm:text-sm whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              <span>Unduh Semua ({subjects.length} Mapel · PDF)</span>
            </button>
          </div>
        </div>

        {printBarOpen && (
          <div className="bg-[#fff9e3] border-2 border-[#181a1f] p-3.5 flex flex-wrap items-center justify-between gap-3 no-print">
            <div className="text-xs sm:text-sm text-[#181a1f]">
              <strong>Mode Printout Aktif:</strong> Seluruh {selectedSubject.chapters.length} bab materi{' '}
              <strong>{selectedSubject.shortName}</strong> ditampilkan lengkap agar siap dicetak ke kertas atau PDF.
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak / Simpan PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlockSound('select', soundMuted);
                  downloadPrintableStudyHtml(selectedSubject);
                }}
                className="mc-btn mc-btn-gold px-3 py-1.5 text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Unduh Printout (.HTML)</span>
              </button>
              <button
                type="button"
                onClick={() => setPrintBarOpen(false)}
                className="mc-btn mc-btn-stone px-2.5 py-1.5 text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Rendered Chapters */}
      <div className="space-y-6">
        {chaptersToRender.map((chap) => (
          <article key={chap.id} className="mc-panel p-5 sm:p-7 space-y-6">
            <header className="border-b-2 border-[#cfc6b2] pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
                  Bab {chap.number} dari {selectedSubject.chapters.length}
                </p>
                <h2 className="font-mc-display text-xl sm:text-2xl font-bold text-[#181a1f] mt-1">
                  {chap.title}
                </h2>
                <p className="text-sm text-[#575043] mt-1">{chap.subtitle}</p>
              </div>

              {speechAvailable && (
                <button
                  type="button"
                  onClick={() => handleToggleChapterVoice(chap)}
                  className={`mc-btn px-3.5 py-2 text-xs shrink-0 no-print ${
                    speakingChapterId === chap.id ? 'mc-btn-gold' : 'mc-btn-emerald'
                  }`}
                >
                  {speakingChapterId === chap.id ? (
                    <>
                      <Square className="w-3.5 h-3.5" />
                      <span>Hentikan Suara Bab</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Bacakan Ringkasan Bab</span>
                    </>
                  )}
                </button>
              )}
            </header>

            {/* 1. Ringkasan Bab */}
            <section className="mc-panel-subtle p-4 space-y-1.5">
              <h3 className="font-mc-display text-sm sm:text-base font-bold text-[#181a1f]">
                Ringkasan Bab {chap.number}
              </h3>
              <p className="text-sm text-[#2c2922] leading-relaxed">{chap.summary}</p>
            </section>

            {/* 2. TABEL LENGKAP MATERI (Pengertian, Ciri-Ciri, Kaidah & Contoh Kasus) */}
            {contentMode !== 'narrative_only' && chap.visualTables && chap.visualTables.length > 0 && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#181a1f] pb-2">
                  <h3 className="font-mc-display text-base sm:text-lg font-bold text-[#181a1f] flex items-center gap-2">
                    <Table2 className="w-5 h-5 text-[#3b8526]" />
                    <span>Tabel Inti Materi SAS (Pengertian, Ciri &amp; Penerapan 1 Tarikan Napas)</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      playBlockSound('click', soundMuted);
                      setTableCardMode((v) => !v);
                    }}
                    className="mc-btn mc-btn-stone px-2.5 py-1 text-xs no-print"
                  >
                    {tableCardMode ? 'Tampilkan Mode Tabel Grid' : 'Tampilkan Mode Kartu Rinci'}
                  </button>
                </div>

                <div className="bg-[#f0ede4] border-l-4 border-[#3b8526] p-2.5 text-xs text-[#2b271f] flex items-center justify-between gap-2 no-print">
                  <div>
                    <span className="font-bold text-[#235715]">Standar SAS (Font 11pt · Spasi 1):</span> Rangkuman komparatif padat hafalan cepat mengacu Buku Edisi Revisi Kemendikdasmen, Modul Pendamping Siswa, &amp; Arahan Dindikbud Sidoarjo TA 2026/2027 tanpa bertele-tele.
                  </div>
                  <span className="hidden sm:inline font-mono font-bold text-[10px] bg-[#181a1f] text-[#ffd84d] px-2 py-0.5 whitespace-nowrap">
                    BEKAL 30 SOAL SAS
                  </span>
                </div>

                {chap.visualTables.map((vt, vIdx) => (
                  <div key={vIdx} className="mc-panel-subtle p-3 sm:p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="font-mc-display text-sm sm:text-base font-bold text-[#181a1f]">
                          {vt.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#4a4337] mt-0.5">{vt.caption}</p>
                      </div>
                      <span className="text-[11px] font-mc-mono bg-[#181a1f] text-[#ffd84d] px-2 py-0.5 font-bold">
                        Buku Edisi Revisi Kemendikdasmen &amp; Dindik Sidoarjo 2026–2027
                      </span>
                    </div>

                    <ChapterIllustration type={vt.illustrationType} />

                    {/* Mode Kartu (Sangat Nyaman di Layar HP / Ringkas Dipahami) */}
                    {tableCardMode ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        {vt.rows.map((row, rIdx) => (
                          <div
                            key={rIdx}
                            className="bg-white border-2 border-[#181a1f] p-3 space-y-2 shadow-sm"
                          >
                            <div className="bg-[#181a1f] text-[#ffd84d] px-2.5 py-1 font-mc-display font-bold text-[11pt] leading-tight">
                              {row[0] || 'Materi Pokok'}
                            </div>
                            <div className="space-y-1.5 text-[11pt] leading-tight">
                              {vt.headers.slice(1).map((header, hIdx) => {
                                const val = row[hIdx + 1];
                                if (!val) return null;
                                const isPengertian =
                                  header.toLowerCase().includes('pengertian') ||
                                  header.toLowerCase().includes('makna') ||
                                  header.toLowerCase().includes('aturan') ||
                                  hIdx === 0;
                                const isCiri =
                                  header.toLowerCase().includes('ciri') ||
                                  header.toLowerCase().includes('sifat') ||
                                  header.toLowerCase().includes('kaidah') ||
                                  header.toLowerCase().includes('karakteristik');

                                return (
                                  <div key={hIdx} className="border-t border-[#e5decb] pt-1.5">
                                    <div className="flex items-center gap-1.5 font-bold text-[#181a1f] mb-0.5">
                                      <span
                                        className={`px-1.5 py-0.2 text-[9.5pt] uppercase font-mc-mono ${
                                          isPengertian
                                            ? 'bg-[#d8ebfa] text-[#0d548f]'
                                            : isCiri
                                            ? 'bg-[#fef2cd] text-[#936605]'
                                            : 'bg-[#daf0d8] text-[#1c6918]'
                                        }`}
                                      >
                                        {header}
                                      </span>
                                    </div>
                                    <div className="pl-1">
                                      <StructuredStudyText text={val} compact />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      /* Mode Tabel Grid Tradisional: 11pt, Spasi 1 */
                      <div className="overflow-x-auto border-2 border-[#181a1f] bg-white">
                        <table className="w-full text-left border-collapse text-[11pt] leading-tight min-w-[580px]">
                          <thead>
                            <tr className="bg-[#181a1f] text-[#ffd84d] font-mc-display">
                              {vt.headers.map((col, cIdx) => (
                                <th
                                  key={cIdx}
                                  className="p-2 sm:p-2.5 border-r border-[#2d313b] last:border-r-0 font-bold text-[11pt] leading-tight"
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#d8d0be]">
                            {vt.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className={rIdx % 2 === 1 ? 'bg-[#faf7ef]' : 'bg-white'}
                              >
                                {row.map((cell, cellIdx) => (
                                    <td
                                      key={cellIdx}
                                      className={`p-2 sm:p-2.5 border-r border-[#e4decb] last:border-r-0 text-[11pt] leading-tight align-top ${
                                        cellIdx === 0
                                          ? 'font-bold text-[#181a1f] bg-[#f5f1e5]'
                                          : 'text-[#2c2922]'
                                      }`}
                                    >
                                      {cellIdx === 0 ? (
                                        <span className="whitespace-pre-line">{cell}</span>
                                      ) : (
                                        <StructuredStudyText text={cell} compact />
                                      )}
                                    </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* 3. Uraian Materi Lengkap (Poin-Poin Pendalaman) */}
            {contentMode !== 'tables_only' && (
              <section className="space-y-3">
                <h3 className="font-mc-display text-base sm:text-lg font-bold text-[#181a1f] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#3b8526]" />
                  <span>Uraian Materi &amp; Pendalaman Buku Teks</span>
                </h3>
                <div className="space-y-3">
                  {chap.numberedPoints.map((pt, idx) => (
                    <div
                      key={idx}
                      className="bg-white border-2 border-[#c7beaa] p-4 space-y-1.5"
                    >
                      <h4 className="font-bold text-sm sm:text-base text-[#181a1f]">
                        {pt.heading}
                      </h4>
                      <StructuredStudyText text={pt.detail} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. Contoh Nyata & Penerapan Soal SAS */}
            <section className="space-y-3">
              <h3 className="font-mc-display text-base sm:text-lg font-bold text-[#181a1f] flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#b78512]" />
                <span>Contoh Nyata &amp; Penerapan Soal SAS</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {chap.examples.map((ex, idx) => (
                  <div key={idx} className="mc-panel-subtle p-4 space-y-2">
                    <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
                      {ex.caseTitle}
                    </p>
                    <p className="text-sm text-[#181a1f] font-medium leading-relaxed">
                      {ex.exampleText}
                    </p>
                    <p className="text-xs text-[#4a4337] pt-1 border-t border-[#c7beaa]">
                      <strong className="text-[#181a1f]">Kunci Soal SAS:</strong> {ex.sasApplication}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Kotak Rumus / Kaidah Emas Bab */}
            <section className="mc-slot p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-mc-mono font-bold text-[#ffd84d]">
                {chap.goldenRuleTitle}
              </p>
              <StructuredStudyText text={chap.goldenRuleText} dark compact />
            </section>
          </article>
        ))}
      </div>

      {/* Chapter Prev / Next Navigation (when in Focus Mode) */}
      {!viewAllChapters && (
        <div className="mc-panel p-4 flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={handlePrevChapter}
            className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bab Sebelumnya</span>
          </button>

          <span className="text-xs sm:text-sm font-mc-mono font-bold text-[#4a4337]">
            Bab {currentChapter.number} / {selectedSubject.chapters.length}
          </span>

          {currentIdx < selectedSubject.chapters.length - 1 ? (
            <button
              type="button"
              onClick={handleNextChapter}
              className="mc-btn mc-btn-emerald px-4 py-2.5 text-sm"
            >
              <span>Lanjut Bab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                onStartExam(selectedSubject.id);
              }}
              className="mc-btn mc-btn-gold px-4 py-2.5 text-sm"
            >
              <Play className="w-4 h-4" />
              <span>Siap, Mulai Ujian!</span>
            </button>
          )}
        </div>
      )}

      {/* Bottom Summary: Rangkuman Kilat, Rumus & Aturan Inti, Trik SAS, Sumber Resmi */}
      <section className="mc-panel p-5 sm:p-7 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rangkuman Kilat Poin Wajib Hafal */}
          <div className="space-y-3">
            <h2 className="font-mc-display text-lg sm:text-xl font-bold text-[#181a1f] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#3b8526]" />
              <span>Rangkuman Kilat Poin Wajib Hafal</span>
            </h2>
            <ul className="space-y-2">
              {selectedSubject.quickReviewPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="bg-white border-2 border-[#c7beaa] px-3.5 py-2.5 text-sm text-[#2c2922] leading-relaxed"
                >
                  <span className="font-mc-mono font-bold text-[#3b8526] mr-2">
                    0{idx + 1}.
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Rumus & Aturan Inti + Trik Menjawab Soal SAS */}
          <div className="space-y-5">
            <div className="space-y-3">
              <h2 className="font-mc-display text-lg sm:text-xl font-bold text-[#181a1f]">
                Rumus &amp; Aturan Inti
              </h2>
              <div className="space-y-2.5">
                {selectedSubject.coreRules.map((item, idx) => (
                  <div key={idx} className="mc-slot p-3.5 space-y-1">
                    <p className="text-xs font-mc-mono font-bold text-[#ffd84d]">
                      {item.title}
                    </p>
                    <StructuredStudyText text={item.rule} dark compact />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-mc-display text-lg sm:text-xl font-bold text-[#181a1f]">
                Pola Pikir &amp; Trik Menjawab Soal SAS
              </h2>
              <div className="space-y-2.5">
                {selectedSubject.sasTips.map((item, idx) => (
                  <div key={idx} className="mc-panel-subtle p-3.5 space-y-1">
                    <p className="text-sm font-bold text-[#181a1f]">{item.title}</p>
                    <p className="text-xs sm:text-sm text-[#4a4337] leading-relaxed">
                      {item.tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tautan Sumber Resmi Kemendikbud (SIBI) & Artikel Pendamping */}
        <div className="pt-4 border-t-2 border-[#cfc6b2] space-y-3">
          <h2 className="font-mc-display text-base sm:text-lg font-bold text-[#181a1f]">
            Sumber Buku Paket Kemendikbud (SIBI) &amp; Artikel Pendamping (Ruangguru, Zenius, dll.)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {selectedSubject.officialSources.map((src, idx) => (
              <a
                key={idx}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-[#181a1f] p-3.5 hover:bg-[#fff9e3] transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-mc-mono text-[#3b8526] font-bold">
                    {src.publisher}
                  </p>
                  <p className="text-sm font-bold text-[#181a1f] mt-1">{src.title}</p>
                  <p className="text-xs text-[#575043] mt-1 leading-relaxed">
                    {src.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#181a1f] underline">
                  <span>Buka Tautan Resmi</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="pt-2 flex flex-wrap justify-end gap-3 no-print">
          <button
            type="button"
            onClick={() => onDownloadAllMaterials()}
            className="mc-btn mc-btn-stone px-4 py-3 text-sm sm:text-base"
          >
            <FileDown className="w-4 h-4" />
            <span>Unduh Semua ({subjects.length} Mapel · PDF)</span>
          </button>
          <button
            type="button"
            onClick={handleOpenPrintout}
            className="mc-btn mc-btn-gold px-5 py-3 text-sm sm:text-base"
          >
            <Printer className="w-4 h-4" />
            <span>Printout {selectedSubject.shortName}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playBlockSound('click', soundMuted);
              onStartExam(selectedSubject.id);
            }}
            className="mc-btn mc-btn-emerald px-6 py-3 text-sm sm:text-base"
          >
            <Play className="w-4 h-4" />
            <span>Mulai Ujian {selectedSubject.shortName}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
