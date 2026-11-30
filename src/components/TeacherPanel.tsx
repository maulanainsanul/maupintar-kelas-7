import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FolderSync,
  ListChecks,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import type { DriveEnvStatus, SubjectData, SubmissionRecord } from '../types/exam';
import { APPS_SCRIPT_CODE_GS } from '../utils/appsScriptTemplate';
import {
  getInMemoryGoogleToken,
  initTeacherGoogleAuth,
  signInTeacherWithGoogle,
  signOutTeacherGoogle,
  syncSubmissionsViaTeacherOAuth,
} from '../utils/firebaseDrive';
import { QuestionTableGraphic } from './QuestionTableGraphic';

interface TeacherPanelProps {
  subjects: SubjectData[];
  onBackHome: () => void;
}

type TeacherTab = 'rekap' | 'questions' | 'drive' | 'settings';

export function TeacherPanel({ subjects, onBackHome }: TeacherPanelProps) {
  // Teacher session token held strictly in JS memory (never localStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [requiresSetup, setRequiresSetup] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<TeacherTab>('rekap');
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [envStatus, setEnvStatus] = useState<DriveEnvStatus | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [recoveredNotice, setRecoveredNotice] = useState(false);

  // Filters & Card Seal Verification
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [sealCheckInput, setSealCheckInput] = useState('');
  const [selectedViolationRecord, setSelectedViolationRecord] =
    useState<SubmissionRecord | null>(null);

  // Question Map & Explanation Explorer
  const [questionSubjectId, setQuestionSubjectId] = useState<SubjectData['id']>(
    subjects[0]?.id ?? 'pabp-7'
  );
  const [questionChapterFilter, setQuestionChapterFilter] = useState<string>('all');
  const [questionSearch, setQuestionSearch] = useState('');

  // Google Workspace OAuth (in-memory token only)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleTokenReady, setGoogleTokenReady] = useState(false);
  const [confirmDriveModalOpen, setConfirmDriveModalOpen] = useState(false);
  const [syncingOAuthDrive, setSyncingOAuthDrive] = useState(false);
  const [oauthSyncResult, setOauthSyncResult] = useState<{
    folderName: string;
    folderUrl?: string;
    sheetsSynced: { title: string; count: number; url?: string }[];
  } | null>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);

  // Settings diagnostics
  const [diagLoading, setDiagLoading] = useState(false);
  const [diagOutput, setDiagOutput] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    const unsub = initTeacherGoogleAuth(
      (user) => {
        setGoogleUser(user);
        setGoogleTokenReady(Boolean(getInMemoryGoogleToken()));
      },
      () => {
        setGoogleUser(null);
        setGoogleTokenReady(false);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/teacher/status')
      .then((r) => r.json())
      .then((data: { ok?: boolean; requiresSetup?: boolean }) => {
        if (!active) return;
        setRequiresSetup(Boolean(data.requiresSetup));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchTeacherData = useCallback(async (token: string) => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/submissions', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setTeacherToken(null);
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        submissions?: SubmissionRecord[];
        recoveredFromDrive?: boolean;
        envStatus?: DriveEnvStatus;
      };
      if (data.ok) {
        setSubmissions(data.submissions || []);
        setRecoveredNotice(Boolean(data.recoveredFromDrive));
        if (data.envStatus) setEnvStatus(data.envStatus);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      if (requiresSetup) {
        if (passcodeInput.trim().length < 6) {
          setAuthError('Sandi guru minimal harus 6 karakter.');
          return;
        }
        if (passcodeInput !== confirmPasscodeInput) {
          setAuthError('Konfirmasi sandi tidak cocok.');
          return;
        }
        const res = await fetch('/api/teacher/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: passcodeInput.trim() }),
        });
        const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
        if (!res.ok || !data.token) {
          setAuthError(data.error || 'Gagal membuat sandi guru.');
          return;
        }
        setRequiresSetup(false);
        setTeacherToken(data.token);
        setPasscodeInput('');
        setConfirmPasscodeInput('');
        await fetchTeacherData(data.token);
      } else {
        const res = await fetch('/api/teacher/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ passcode: passcodeInput.trim() }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          token?: string;
          requiresSetup?: boolean;
          error?: string;
        };
        if (data.requiresSetup) {
          setRequiresSetup(true);
          setAuthError('Silakan buat sandi guru pertama kali.');
          return;
        }
        if (!res.ok || !data.token) {
          setAuthError(data.error || 'Sandi guru salah.');
          return;
        }
        setTeacherToken(data.token);
        setPasscodeInput('');
        await fetchTeacherData(data.token);
      }
    } catch {
      setAuthError('Gagal menghubungi server autentikasi.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions
      .filter((s) => {
        if (subjectFilter !== 'all' && s.subjectId !== subjectFilter) return false;
        if (
          q &&
          !s.studentName.toLowerCase().includes(q) &&
          !(s.sealCode || '').toLowerCase().includes(q) &&
          !s.sessionId.toLowerCase().includes(q)
        ) {
          return false;
        }
        if (dateFilter) {
          const itemDate = new Date(s.submittedAt).toISOString().slice(0, 10);
          if (itemDate !== dateFilter) return false;
        }
        return true;
      })
      .sort((a, b) => a.studentName.localeCompare(b.studentName, 'id', { sensitivity: 'base' }));
  }, [submissions, searchQuery, subjectFilter, dateFilter]);

  const normalizedSealQuery = sealCheckInput.trim().toUpperCase();
  const matchedSealRecord = useMemo(() => {
    if (!normalizedSealQuery || normalizedSealQuery.length < 6) return null;
    return (
      submissions.find(
        (s) =>
          (s.sealCode || '').toUpperCase() === normalizedSealQuery ||
          s.sessionId.toUpperCase() === normalizedSealQuery
      ) ?? null
    );
  }, [submissions, normalizedSealQuery]);

  const subjectAverages = useMemo(() => {
    return subjects.map((subj) => {
      const items = filteredSubmissions.filter((s) => s.subjectId === subj.id);
      const avg =
        items.length > 0
          ? Math.round(items.reduce((sum, x) => sum + x.score, 0) / items.length)
          : 0;
      return {
        id: subj.id,
        label: subj.shortName,
        avg,
        count: items.length,
        color: subj.pixelBlockTheme === 'emerald' ? '#3b8526' : '#c99a14',
      };
    });
  }, [subjects, filteredSubmissions]);

  const trendPoints = useMemo(() => {
    const chronological = [...filteredSubmissions]
      .sort((a, b) => new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime())
      .slice(-10);
    return chronological;
  }, [filteredSubmissions]);

  const mappedSubject = useMemo(
    () => subjects.find((s) => s.id === questionSubjectId) ?? subjects[0],
    [subjects, questionSubjectId]
  );

  const chapterQuestionCounts = useMemo(() => {
    if (!mappedSubject) return new Map<string, number>();
    const map = new Map<string, number>();
    for (const q of mappedSubject.questions) {
      map.set(q.chapterTitle, (map.get(q.chapterTitle) ?? 0) + 1);
    }
    return map;
  }, [mappedSubject]);

  const filteredMappedQuestions = useMemo(() => {
    if (!mappedSubject) return [];
    const kw = questionSearch.trim().toLowerCase();
    return mappedSubject.questions
      .map((q, idx) => ({ q, originalNumber: idx + 1 }))
      .filter(({ q }) => {
        if (questionChapterFilter !== 'all' && q.chapterTitle !== questionChapterFilter) {
          return false;
        }
        if (!kw) return true;
        return (
          q.prompt.toLowerCase().includes(kw) ||
          q.explanation.toLowerCase().includes(kw) ||
          q.chapterTitle.toLowerCase().includes(kw) ||
          q.options.some((o) => o.toLowerCase().includes(kw))
        );
      });
  }, [mappedSubject, questionChapterFilter, questionSearch]);

  const handleExportCsv = () => {
    const headers = [
      'ID Sesi',
      'Kode Segel Foto',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Mode',
      'Nilai',
      'Benar',
      'Total Soal',
      'Percobaan Ke',
      'Kesiapan Ujian Besok',
      'Pelanggaran',
      'Catatan Kejujuran',
      'Waktu Submit',
    ];
    const escapeCsv = (val: string | number) => {
      const str = String(val ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };
    const rows = filteredSubmissions.map((r) => [
      r.sessionId,
      r.sealCode || '-',
      r.studentName,
      r.grade,
      r.subjectName,
      r.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
      r.score,
      r.correctCount,
      r.totalQuestions,
      r.attemptNumber,
      r.readinessStatus,
      r.violationCount,
      r.honestySummary,
      r.submittedAt,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-sas-pintar-kelas7-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGoogleSignIn = async () => {
    setOauthError(null);
    try {
      const res = await signInTeacherWithGoogle();
      setGoogleUser(res.user);
      setGoogleTokenReady(true);
    } catch (err) {
      setOauthError(err instanceof Error ? err.message : 'Login Google dibatalkan atau gagal.');
    }
  };

  const handleConfirmOAuthSync = async () => {
    setConfirmDriveModalOpen(false);
    setSyncingOAuthDrive(true);
    setOauthError(null);
    try {
      const res = await syncSubmissionsViaTeacherOAuth(submissions);
      setOauthSyncResult(res);
    } catch (err) {
      setOauthError(err instanceof Error ? err.message : 'Gagal menyinkronkan ke Google Drive.');
    } finally {
      setSyncingOAuthDrive(false);
    }
  };

  const handleTestConnection = async () => {
    if (!teacherToken) return;
    setDiagLoading(true);
    setDiagOutput(null);
    try {
      const res = await fetch('/api/drive/test-connection', {
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      setDiagOutput(JSON.stringify(data, null, 2));
      if (data.envStatus) setEnvStatus(data.envStatus);
    } catch (err) {
      setDiagOutput(
        JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Gagal' }, null, 2)
      );
    } finally {
      setDiagLoading(false);
    }
  };

  const handleTestWriteDrive = async () => {
    if (!teacherToken) return;
    setDiagLoading(true);
    setDiagOutput(null);
    try {
      const res = await fetch('/api/drive/test-write', {
        method: 'POST',
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      setDiagOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setDiagOutput(
        JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Gagal' }, null, 2)
      );
    } finally {
      setDiagLoading(false);
    }
  };

  // Unauthenticated Teacher Login / First-Run Setup Gate
  if (!teacherToken) {
    return (
      <div className="max-w-md mx-auto py-8">
        <section className="mc-panel p-6 space-y-5">
          <div className="flex items-center gap-3 border-b-2 border-[#cfc6b2] pb-3">
            <div className="w-10 h-10 bg-[#181a1f] flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#ffd84d]" />
            </div>
            <div>
              <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
                Akses Terbatas Guru
              </p>
              <h1 className="font-mc-display text-xl font-bold text-[#181a1f]">
                {requiresSetup ? 'Buat Sandi Panel Guru' : 'Masuk Panel Guru'}
              </h1>
            </div>
          </div>

          {statusLoading ? (
            <p className="text-sm text-[#575043]">Memeriksa status keamanan server...</p>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {requiresSetup ? (
                <p className="text-xs sm:text-sm text-[#4a4337] leading-relaxed">
                  Environment Variable <code>TEACHER_PASSCODE</code> belum diisi. Buat sandi guru
                  pertama kali (minimal 6 karakter) untuk mengunci Panel Guru secara aman di server.
                </p>
              ) : (
                <p className="text-xs sm:text-sm text-[#4a4337] leading-relaxed">
                  Area khusus Guru &amp; Pengawas MauPintar. Siswa tidak diizinkan masuk. Masukkan
                  sandi guru untuk mengakses rekap nilai, peta soal, dan sinkronisasi Drive.
                </p>
              )}

              <div className="space-y-2">
                <label htmlFor="teacher-passcode" className="text-xs font-bold text-[#181a1f] block">
                  {requiresSetup ? 'Sandi Guru Baru' : 'Sandi Panel Guru'}
                </label>
                <input
                  id="teacher-passcode"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Masukkan sandi..."
                  autoComplete="current-password"
                  className="w-full bg-white text-[#181a1f] border-2 border-[#181a1f] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3b8526]"
                />
              </div>

              {requiresSetup && (
                <div className="space-y-2">
                  <label
                    htmlFor="teacher-passcode-confirm"
                    className="text-xs font-bold text-[#181a1f] block"
                  >
                    Ulangi Sandi Guru
                  </label>
                  <input
                    id="teacher-passcode-confirm"
                    type="password"
                    value={confirmPasscodeInput}
                    onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                    placeholder="Ketik ulang sandi..."
                    className="w-full bg-white text-[#181a1f] border-2 border-[#181a1f] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3b8526]"
                  />
                </div>
              )}

              {authError && (
                <div className="bg-[#fdecec] border-2 border-[#b42b2b] p-3 text-xs font-semibold text-[#8c1818]">
                  {authError}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="mc-btn mc-btn-stone px-4 py-2 text-sm"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="mc-btn mc-btn-emerald px-5 py-2 text-sm"
                >
                  {authSubmitting
                    ? 'Memverifikasi...'
                    : requiresSetup
                      ? 'Simpan & Masuk'
                      : 'Masuk Panel Guru'}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    );
  }

  const readyCount = filteredSubmissions.filter(
    (s) => s.readinessStatus === 'Sudah Siap Ujian Besok'
  ).length;
  const totalViolations = filteredSubmissions.reduce((acc, s) => acc + s.violationCount, 0);
  const avgAll =
    filteredSubmissions.length > 0
      ? Math.round(
          filteredSubmissions.reduce((acc, s) => acc + s.score, 0) / filteredSubmissions.length
        )
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Teacher Header & Tabs */}
      <section className="mc-panel p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#cfc6b2] pb-4">
          <div>
            <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
              Panel Guru MauPintar · Kelas 7 SMP
            </p>
            <h1 className="font-mc-display text-2xl font-bold text-[#181a1f]">
              Rekap Nilai, Kejujuran &amp; Google Drive
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fetchTeacherData(teacherToken)}
              disabled={loadingData}
              className="mc-btn mc-btn-stone px-3 py-2 text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Muat Ulang</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTeacherToken(null);
                onBackHome();
              }}
              className="mc-btn mc-btn-dark px-3 py-2 text-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar Panel</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('rekap')}
            className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
              activeTab === 'rekap' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Rekap Nilai &amp; Grafik</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('questions')}
            className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
              activeTab === 'questions' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            <span>Peta Soal &amp; Pembahasan</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('drive')}
            className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
              activeTab === 'drive' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <FolderSync className="w-4 h-4" />
            <span>Sinkron Google Drive</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
              activeTab === 'settings' ? 'mc-btn-emerald' : 'mc-btn-stone'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Pengaturan &amp; Apps Script</span>
          </button>
        </div>

        {recoveredNotice && (
          <p className="text-xs font-mc-mono text-[#3b8526]">
            Data riwayat berhasil dipulihkan otomatis dari Google Drive.
          </p>
        )}
      </section>

      {/* TAB 1: REKAP NILAI & ANALITIK */}
      {activeTab === 'rekap' && (
        <div className="space-y-6">
          {/* 4 Inventory Slot KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="mc-slot p-4">
              <span className="text-xs text-[#b7b2a6] block">Total Data Ujian</span>
              <span className="font-mc-mono text-3xl font-bold text-[#ffd84d] mt-1 block">
                {filteredSubmissions.length}
              </span>
            </div>
            <div className="mc-slot p-4">
              <span className="text-xs text-[#b7b2a6] block">Rata-Rata Nilai</span>
              <span className="font-mc-mono text-3xl font-bold text-white mt-1 block">
                {avgAll}
              </span>
            </div>
            <div className="mc-slot p-4">
              <span className="text-xs text-[#b7b2a6] block">Siap Ujian Besok</span>
              <span className="font-mc-mono text-3xl font-bold text-[#6ee760] mt-1 block">
                {readyCount}
              </span>
            </div>
            <div className="mc-slot p-4">
              <span className="text-xs text-[#b7b2a6] block">Total Catatan Pengawasan</span>
              <span className="font-mc-mono text-3xl font-bold text-[#ff7b7b] mt-1 block">
                {totalViolations}
              </span>
            </div>
          </div>

          {/* Charts: Average per Subject + Score Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="mc-panel p-5 space-y-4">
              <h2 className="font-mc-display text-lg font-bold text-[#181a1f]">
                Grafik Rata-Rata Per Mapel
              </h2>
              <div className="space-y-4">
                {subjectAverages.map((item) => (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                      <span>
                        {item.label} ({item.count} sesi)
                      </span>
                      <span className="font-mc-mono font-bold">{item.avg}/100</span>
                    </div>
                    <div className="w-full h-7 bg-[#20232b] border-2 border-[#181a1f] p-0.5">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${Math.max(item.avg, 2)}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mc-panel p-5 space-y-4">
              <h2 className="font-mc-display text-lg font-bold text-[#181a1f]">
                Tren Nilai Terbaru (10 Sesi Terakhir)
              </h2>
              {trendPoints.length === 0 ? (
                <p className="text-sm text-[#575043]">Belum ada data untuk ditampilkan.</p>
              ) : (
                <div className="bg-[#181a1f] border-2 border-[#0d0e12] p-3">
                  <svg
                    viewBox="0 0 420 150"
                    className="w-full h-36 overflow-visible"
                    role="img"
                    aria-label="Grafik tren nilai siswa"
                  >
                    {[25, 50, 75, 100].map((yVal) => {
                      const y = 130 - (yVal / 100) * 110;
                      return (
                        <g key={yVal}>
                          <line
                            x1="32"
                            y1={y}
                            x2="408"
                            y2={y}
                            stroke="#2f3440"
                            strokeDasharray="3 3"
                          />
                          <text
                            x="4"
                            y={y + 4}
                            fill="#9ca3af"
                            fontSize="10"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {yVal}
                          </text>
                        </g>
                      );
                    })}

                    {trendPoints.length > 1 && (
                      <polyline
                        fill="none"
                        stroke="#ffd84d"
                        strokeWidth="3"
                        points={trendPoints
                          .map((pt, i) => {
                            const x =
                              38 + (i * (360 / Math.max(1, trendPoints.length - 1)));
                            const y = 130 - (pt.score / 100) * 110;
                            return `${x},${y}`;
                          })
                          .join(' ')}
                      />
                    )}

                    {trendPoints.map((pt, i) => {
                      const x =
                        trendPoints.length === 1
                          ? 210
                          : 38 + (i * (360 / Math.max(1, trendPoints.length - 1)));
                      const y = 130 - (pt.score / 100) * 110;
                      return (
                        <g key={pt.sessionId}>
                          <rect
                            x={x - 5}
                            y={y - 5}
                            width="10"
                            height="10"
                            fill={pt.score >= 80 ? '#6ee760' : '#ffd84d'}
                            stroke="#181a1f"
                            strokeWidth="2"
                          />
                          <text
                            x={x}
                            y={y - 10}
                            textAnchor="middle"
                            fill="#f4f1ea"
                            fontSize="9"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {pt.score}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              )}
            </section>
          </div>

          {/* Card Seal Anti-Edit Verification Tool */}
          <section className="mc-panel p-4 sm:p-5 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="font-mc-display text-base sm:text-lg font-bold text-[#181a1f] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#3b8526]" />
                  <span>Verifikasi Keaslian Foto Kartu (.PNG) Siswa</span>
                </h2>
                <p className="text-xs text-[#4a4337]">
                  Ketik Kode Segel (contoh: MP7-XXXX-XXXX-XXXX) yang tertera pada stempel logo MauPintar di foto siswa untuk mengecek apakah nilai dan status kejujurannya asli atau hasil editan AI.
                </p>
              </div>
              <div className="flex items-center gap-2 min-w-[260px]">
                <input
                  type="text"
                  value={sealCheckInput}
                  onChange={(e) => setSealCheckInput(e.target.value)}
                  placeholder="Contoh: MP7-A1B2-C3D4-E5F6"
                  className="w-full bg-white border-2 border-[#181a1f] px-3 py-2 text-xs sm:text-sm font-mc-mono uppercase"
                />
                {sealCheckInput && (
                  <button
                    type="button"
                    onClick={() => setSealCheckInput('')}
                    className="mc-btn mc-btn-stone px-2.5 py-2 text-xs"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {normalizedSealQuery.length >= 6 && (
              matchedSealRecord ? (
                <div className="bg-[#edf9ea] border-2 border-[#3b8526] p-3 text-xs sm:text-sm text-[#181a1f] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong className="text-[#2b6b19]">TERVERIFIKASI ASLI:</strong>{' '}
                    <span>
                      {matchedSealRecord.studentName} · {matchedSealRecord.subjectName} · Nilai Asli{' '}
                      <strong className="font-mc-mono">{matchedSealRecord.score}</strong> ({matchedSealRecord.correctCount}/{matchedSealRecord.totalQuestions}) · Percobaan ke-{matchedSealRecord.attemptNumber} · Pelanggaran: {matchedSealRecord.violationCount}
                    </span>
                  </div>
                  <span className="font-mc-mono text-xs font-bold text-[#1b3b8c]">
                    {matchedSealRecord.sealCode}
                  </span>
                </div>
              ) : (
                <div className="bg-[#fdecec] border-2 border-[#b42b2b] p-3 text-xs sm:text-sm text-[#8c1818] font-semibold">
                  Kode Segel &ldquo;{normalizedSealQuery}&rdquo; tidak ditemukan pada data ujian server. Periksa kembali kode atau waspadai kemungkinan foto telah dimodifikasi.
                </div>
              )
            )}
          </section>

          {/* Filter & Table */}
          <section className="mc-panel p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 flex-1">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#575043] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama siswa atau kode segel MP7-..."
                    className="w-full bg-white border-2 border-[#181a1f] pl-9 pr-3 py-2 text-xs sm:text-sm"
                  />
                </div>

                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="bg-white border-2 border-[#181a1f] px-3 py-2 text-xs sm:text-sm font-medium"
                >
                  <option value="all">Semua Mapel</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortName}
                    </option>
                  ))}
                </select>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  aria-label="Filter tanggal"
                  className="bg-white border-2 border-[#181a1f] px-3 py-2 text-xs sm:text-sm"
                />
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="mc-btn mc-btn-gold px-4 py-2 text-xs sm:text-sm shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Ekspor CSV</span>
              </button>
            </div>

            <div className="overflow-x-auto border-2 border-[#181a1f] bg-white">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#181a1f] text-[#ffd84d] font-mc-display">
                    <th className="p-3">Nama Siswa (A–Z)</th>
                    <th className="p-3">Mapel</th>
                    <th className="p-3 text-right">Nilai</th>
                    <th className="p-3 text-right">Percobaan</th>
                    <th className="p-3">Kesiapan Ujian Besok</th>
                    <th className="p-3">Kejujuran</th>
                    <th className="p-3">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8d0be]">
                  {filteredSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-6 text-center text-[#575043]">
                        Tidak ada data ujian yang sesuai filter.
                      </td>
                    </tr>
                  ) : (
                    filteredSubmissions.map((rec) => (
                      <tr key={rec.sessionId} className="hover:bg-[#faf6ea]">
                        <td className="p-3 font-bold text-[#181a1f]">
                          <div>{rec.studentName}</div>
                          <div className="text-[11px] font-normal text-[#575043]">{rec.grade}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold">{rec.subjectName}</div>
                          <div className="text-[11px] text-[#575043]">
                            {rec.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}
                          </div>
                        </td>
                        <td className="p-3 text-right font-mc-mono font-bold">
                          <span
                            className={
                              rec.score >= 80
                                ? 'text-[#2b6b19]'
                                : rec.score >= 65
                                  ? 'text-[#a37008]'
                                  : 'text-[#9b1c1c]'
                            }
                          >
                            {rec.score}
                          </span>
                          <div className="text-[11px] font-normal text-[#575043]">
                            {rec.correctCount}/{rec.totalQuestions}
                          </div>
                        </td>
                        <td className="p-3 text-right font-mc-mono font-bold">
                          Ke-{rec.attemptNumber}
                        </td>
                        <td className="p-3 font-semibold text-xs">{rec.readinessStatus}</td>
                        <td className="p-3">
                          {rec.violationCount === 0 ? (
                            <span className="text-xs font-bold text-[#2b6b19]">
                              Jujur (0)
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedViolationRecord(rec)}
                              className="text-xs font-bold text-[#9b1c1c] underline inline-flex items-center gap-1"
                            >
                              <AlertTriangle className="w-3.5 h-3.5" />
                              <span>{rec.violationCount} Catatan (Lihat Log)</span>
                            </button>
                          )}
                        </td>
                        <td className="p-3 font-mc-mono text-xs text-[#575043] whitespace-nowrap">
                          <div>
                            {new Date(rec.submittedAt).toLocaleString('id-ID', {
                              dateStyle: 'short',
                              timeStyle: 'short',
                            })}
                          </div>
                          {rec.sealCode && (
                            <div className="text-[11px] font-bold text-[#1b3b8c] mt-0.5">
                              {rec.sealCode}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: PETA SOAL & PEMBAHASAN LENGKAP PER BAB */}
      {activeTab === 'questions' && mappedSubject && (
        <div className="space-y-5">
          <section className="mc-panel p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b-2 border-[#cfc6b2] pb-4">
              <div>
                <h2 className="font-mc-display text-xl font-bold text-[#181a1f] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#3b8526]" />
                  <span>Peta Soal &amp; Pembahasan Lengkap ({mappedSubject.shortName})</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#4a4337] mt-1">
                  Soal dipetakan per Bab agar guru mudah meninjau kunci jawaban dan pembahasan lengkap
                  (saat ujian siswa, urutan soal dan opsi A/B/C/D diacak otomatis).
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {subjects.map((subj) => (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => {
                      setQuestionSubjectId(subj.id);
                      setQuestionChapterFilter('all');
                      setQuestionSearch('');
                    }}
                    className={`mc-btn px-2.5 py-1.5 text-xs ${
                      mappedSubject.id === subj.id ? 'mc-btn-gold' : 'mc-btn-stone'
                    }`}
                  >
                    {subj.shortName} ({subj.questions.length})
                  </button>
                ))}
              </div>
            </div>

            {/* Pemetaan Jumlah Soal per Bab */}
            <div className="space-y-2">
              <p className="text-xs font-mc-mono font-bold text-[#575043]">
                Pemetaan Distribusi Soal Per Bab:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setQuestionChapterFilter('all')}
                  className={`mc-btn px-3 py-1.5 text-xs ${
                    questionChapterFilter === 'all' ? 'mc-btn-emerald' : 'mc-btn-stone'
                  }`}
                >
                  Semua Bab ({mappedSubject.questions.length} soal)
                </button>
                {Array.from(chapterQuestionCounts.entries()).map(([chapTitle, count]) => (
                  <button
                    key={chapTitle}
                    type="button"
                    onClick={() => setQuestionChapterFilter(chapTitle)}
                    className={`mc-btn px-3 py-1.5 text-xs text-left ${
                      questionChapterFilter === chapTitle ? 'mc-btn-emerald' : 'mc-btn-stone'
                    }`}
                  >
                    <span>
                      {chapTitle} ({count})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pencarian Soal / Kata Kunci */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#575043] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={questionSearch}
                onChange={(e) => setQuestionSearch(e.target.value)}
                placeholder="Cari teks soal, kata kunci materi, opsi jawaban, atau pembahasan..."
                className="w-full bg-white border-2 border-[#181a1f] pl-9 pr-3 py-2 text-xs sm:text-sm"
              />
            </div>
          </section>

          {/* Daftar Soal Terpetakan */}
          <div className="space-y-4">
            {filteredMappedQuestions.length === 0 ? (
              <section className="mc-panel p-6 text-center text-sm text-[#575043]">
                Tidak ada soal yang cocok dengan filter bab atau kata kunci pencarian.
              </section>
            ) : (
              filteredMappedQuestions.map(({ q, originalNumber }) => (
                <article key={q.id} className="mc-panel p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#cfc6b2] pb-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mc-mono">
                      <span className="bg-[#181a1f] text-[#ffd84d] font-bold px-2.5 py-1">
                        Soal #{originalNumber}
                      </span>
                      <span className="font-bold text-[#3b8526]">{q.chapterTitle}</span>
                    </div>
                    <span className="text-xs font-mc-mono font-bold text-[#2b6b19]">
                      Kunci Asli: {String.fromCharCode(65 + q.correctIndex)}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-[#181a1f] leading-relaxed whitespace-pre-line">
                    {q.prompt}
                  </p>

                  {q.questionTable && <QuestionTableGraphic table={q.questionTable} compact />}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const letter = String.fromCharCode(65 + oIdx);
                      return (
                        <div
                          key={oIdx}
                          className={`p-2.5 border-2 text-xs sm:text-sm flex items-start gap-2 ${
                            isCorrect
                              ? 'bg-[#edf9ea] border-[#3b8526] text-[#143d09] font-semibold'
                              : 'bg-white border-[#cfc6b2] text-[#3b362d]'
                          }`}
                        >
                          <span
                            className={`font-mc-mono font-bold px-1.5 py-0.5 text-xs shrink-0 ${
                              isCorrect
                                ? 'bg-[#3b8526] text-white'
                                : 'bg-[#e5dfd1] text-[#181a1f]'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="flex-1 leading-relaxed">{opt}</span>
                          {isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-[#2b6b19] shrink-0 mt-0.5" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mc-panel-subtle p-3.5 space-y-1">
                    <p className="text-xs font-mc-mono font-bold text-[#181a1f]">
                      Pembahasan Lengkap:
                    </p>
                    <p className="text-xs sm:text-sm text-[#2c2922] leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SINKRONISASI GOOGLE DRIVE (24 JAM + OAUTH GURU) */}
      {activeTab === 'drive' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mode 24 Jam Tanpa Login */}
          <section className="mc-panel p-5 space-y-4">
            <h2 className="font-mc-display text-xl font-bold text-[#181a1f] flex items-center gap-2">
              <CloudUpload className="w-5 h-5 text-[#3b8526]" />
              <span>Mode 24 Jam Tanpa Login Guru</span>
            </h2>
            <p className="text-sm text-[#4a4337] leading-relaxed">
              Setiap kali siswa menyelesaikan ujian, <code>/api/submit-exam</code> otomatis
              meneruskan data ke Google Drive melalui <code>APPS_SCRIPT_URL</code> atau{' '}
              <code>GOOGLE_SERVICE_ACCOUNT_JSON</code> dengan timeout aman 20 detik, anti-duplikat
              ID Sesi, dan pengurutan otomatis A–Z.
            </p>
            <div className="mc-slot p-4 space-y-2 text-xs font-mc-mono">
              <p>
                Status Apps Script:{' '}
                <span className={envStatus?.appsScriptValidHttps ? 'text-[#6ee760]' : 'text-[#ffd84d]'}>
                  {envStatus?.appsScriptValidHttps ? 'AKTIF (HTTPS Valid)' : 'Belum diatur'}
                </span>
              </p>
              <p>
                Status Service Account:{' '}
                <span
                  className={
                    envStatus?.serviceAccountConfigured && envStatus?.driveFolderIdConfigured
                      ? 'text-[#6ee760]'
                      : 'text-[#ffd84d]'
                  }
                >
                  {envStatus?.serviceAccountConfigured && envStatus?.driveFolderIdConfigured
                    ? 'AKTIF'
                    : 'Belum diatur'}
                </span>
              </p>
            </div>
          </section>

          {/* Mode OAuth Guru */}
          <section className="mc-panel p-5 space-y-4">
            <h2 className="font-mc-display text-xl font-bold text-[#181a1f] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#3b8526]" />
              <span>Mode OAuth Guru (Sign in with Google)</span>
            </h2>
            <p className="text-sm text-[#4a4337] leading-relaxed">
              Guru dapat langsung masuk dengan akun Google sekolah/pribadi untuk membuat folder{' '}
              <strong>SAS Pintar - MauPintar Kelas 7</strong> dan 1 Spreadsheet per Mapel yang
              tersusun A–Z. Token akses disimpan hanya di memori sementara halaman.
            </p>

            {!googleTokenReady ? (
              <div>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="gsi-material-button"
                >
                  <div className="gsi-material-button-content-wrapper">
                    <div className="gsi-material-button-icon">
                      <svg
                        version="1.1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 48 48"
                        style={{ display: 'block' }}
                      >
                        <path
                          fill="#EA4335"
                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                        />
                        <path
                          fill="#4285F4"
                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                        />
                        <path
                          fill="#34A853"
                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                        />
                      </svg>
                    </div>
                    <span className="gsi-material-button-contents">Sign in with Google</span>
                  </div>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="mc-panel-subtle p-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs">
                    <p className="font-bold text-[#181a1f]">
                      Terhubung: {googleUser?.displayName || googleUser?.email}
                    </p>
                    <p className="text-[#575043]">{googleUser?.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => signOutTeacherGoogle()}
                    className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
                  >
                    Putuskan Akun
                  </button>
                </div>

                <button
                  type="button"
                  disabled={syncingOAuthDrive || submissions.length === 0}
                  onClick={() => setConfirmDriveModalOpen(true)}
                  className="mc-btn mc-btn-emerald w-full py-2.5 text-sm"
                >
                  <FolderSync className="w-4 h-4" />
                  <span>
                    {syncingOAuthDrive
                      ? 'Menyinkronkan ke Google Drive...'
                      : `Sinkronkan ${submissions.length} Data ke Google Drive (A–Z)`}
                  </span>
                </button>
              </div>
            )}

            {oauthError && (
              <div className="bg-[#fdecec] border-2 border-[#b42b2b] p-3 text-xs text-[#8c1818] font-semibold">
                {oauthError}
              </div>
            )}

            {oauthSyncResult && (
              <div className="bg-[#edf9ea] border-2 border-[#3b8526] p-3.5 space-y-2 text-xs">
                <p className="font-bold text-[#2b6b19]">
                  Sinkronisasi Selesai — Folder: {oauthSyncResult.folderName}
                </p>
                {oauthSyncResult.folderUrl && (
                  <a
                    href={oauthSyncResult.folderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline font-bold text-[#181a1f]"
                  >
                    <span>Buka Folder di Google Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <ul className="space-y-1 pt-1">
                  {oauthSyncResult.sheetsSynced.map((sh, i) => (
                    <li key={i} className="flex items-center justify-between gap-2">
                      <span>
                        {sh.title} ({sh.count} baris A–Z)
                      </span>
                      {sh.url && (
                        <a
                          href={sh.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-semibold text-[#3b8526]"
                        >
                          Buka Sheet
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: PENGATURAN & APPS SCRIPT */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <section className="mc-panel p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-mc-display text-xl font-bold text-[#181a1f] flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#3b8526]" />
                <span>Diagnostik Environment Variables &amp; Uji Koneksi Drive</span>
              </h2>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={diagLoading}
                  onClick={handleTestConnection}
                  className="mc-btn mc-btn-gold px-3.5 py-2 text-xs"
                >
                  Uji Koneksi (Cek JSON)
                </button>
                <button
                  type="button"
                  disabled={diagLoading}
                  onClick={handleTestWriteDrive}
                  className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs"
                >
                  Kirim Tes Tulis ke Drive
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs font-mc-mono">
              {[
                {
                  name: 'TEACHER_PASSCODE',
                  ok: Boolean(envStatus?.teacherPasscodeConfigured),
                  note: envStatus?.teacherPasscodeConfigured
                    ? 'Terpasang di Env'
                    : envStatus?.hasClaimedPasscode
                      ? 'Memakai Sandi Terdaftar'
                      : 'Belum diatur',
                },
                {
                  name: 'APPS_SCRIPT_URL',
                  ok: Boolean(envStatus?.appsScriptValidHttps),
                  note: envStatus?.appsScriptValidHttps ? 'HTTPS Publik Valid' : 'Belum diisi',
                },
                {
                  name: 'GOOGLE_SERVICE_ACCOUNT_JSON',
                  ok: Boolean(envStatus?.serviceAccountConfigured),
                  note: envStatus?.serviceAccountConfigured ? 'Terpasang' : 'Opsional',
                },
                {
                  name: 'GOOGLE_DRIVE_FOLDER_ID',
                  ok: Boolean(envStatus?.driveFolderIdConfigured),
                  note: envStatus?.driveFolderIdConfigured ? 'Terpasang' : 'Opsional',
                },
                {
                  name: 'GEMINI_API_KEY',
                  ok: Boolean(envStatus?.geminiConfigured),
                  note: envStatus?.geminiConfigured ? 'Asisten AI Aktif' : 'Belum diisi',
                },
                {
                  name: 'Penyimpanan Server',
                  ok: true,
                  note:
                    envStatus?.storageMode === 'tmp_fallback'
                      ? 'Serverless /tmp + Drive'
                      : 'File data/submissions.json',
                },
              ].map((item) => (
                <div key={item.name} className="mc-slot p-3 space-y-1">
                  <p className="text-[#ffd84d] font-bold">{item.name}</p>
                  <p className={item.ok ? 'text-[#6ee760]' : 'text-[#cbd5e1]'}>{item.note}</p>
                </div>
              ))}
            </div>

            {diagOutput && (
              <pre className="bg-[#181a1f] text-[#6ee760] p-4 border-2 border-[#0d0e12] text-xs font-mc-mono overflow-x-auto">
                {diagOutput}
              </pre>
            )}
          </section>

          {/* Copyable Google Apps Script */}
          <section className="mc-panel p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-mc-display text-lg font-bold text-[#181a1f]">
                  Kode Google Apps Script Web App Siap Salin (Code.gs)
                </h3>
                <p className="text-xs text-[#575043]">
                  Tempel di script.google.com, lalu Deploy &rarr; Web App &rarr; Execute as: Me
                  &rarr; Who has access: Anyone, lalu masukkan URL ke <code>APPS_SCRIPT_URL</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(APPS_SCRIPT_CODE_GS);
                  setCopiedScript(true);
                  setTimeout(() => setCopiedScript(false), 2000);
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs"
              >
                {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedScript ? 'Tersalin!' : 'Salin Kode Apps Script'}</span>
              </button>
            </div>

            <pre className="bg-[#181a1f] text-[#f4f1ea] p-4 border-2 border-[#0d0e12] text-xs font-mc-mono overflow-x-auto max-h-96">
              {APPS_SCRIPT_CODE_GS}
            </pre>
          </section>
        </div>
      )}

      {/* Violation Log Modal */}
      {selectedViolationRecord && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="mc-panel max-w-lg w-full p-5 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-[#cfc6b2] pb-2">
              <h3 className="font-mc-display text-lg font-bold text-[#181a1f]">
                Log Pengawasan: {selectedViolationRecord.studentName}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedViolationRecord(null)}
                className="mc-btn mc-btn-stone p-1.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#575043]">{selectedViolationRecord.honestySummary}</p>
            {selectedViolationRecord.violations.length > 0 ? (
              <ul className="space-y-2 max-h-64 overflow-y-auto text-xs font-mc-mono bg-white border-2 border-[#181a1f] p-3">
                {selectedViolationRecord.violations.map((v, i) => (
                  <li key={i} className="text-[#8c1818]">
                    [{v.timestamp}] ({v.type}) {v.detail}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#575043]">
                Ringkasan tersimpan: {selectedViolationRecord.honestySummary}
              </p>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedViolationRecord(null)}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Explicit Confirmation Modal before Drive Folder/Spreadsheet Mutation */}
      {confirmDriveModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="mc-panel max-w-lg w-full p-5 space-y-4">
            <h3 className="font-mc-display text-xl font-bold text-[#181a1f]">
              Konfirmasi Penulisan Google Drive
            </h3>
            <div className="mc-panel-subtle p-3.5 text-xs sm:text-sm space-y-2 text-[#181a1f]">
              <p>
                Aplikasi akan membuat atau memperbarui folder{' '}
                <strong>&quot;SAS Pintar - MauPintar Kelas 7&quot;</strong> di Google Drive Anda:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>1 Spreadsheet per Mata Pelajaran (PABP &amp; Bahasa Indonesia Kelas 7)</li>
                <li>Menyinkronkan total {submissions.length} rekaman nilai siswa</li>
                <li>Anti-duplikat berdasarkan ID Sesi &amp; otomatis diurutkan A–Z Nama Siswa</li>
              </ul>
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDriveModalOpen(false)}
                className="mc-btn mc-btn-stone px-4 py-2 text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmOAuthSync}
                className="mc-btn mc-btn-emerald px-4 py-2 text-sm"
              >
                Ya, Buat Folder &amp; Sinkronkan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
