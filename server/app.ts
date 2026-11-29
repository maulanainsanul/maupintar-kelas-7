import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import type { DriveEnvStatus, SubmissionRecord, ViolationEntry } from '../src/types/exam.ts';
import { computeCardSealDigest } from '../src/utils/securitySeal.ts';
import {
  fetchSubmissionsFromDriveFallback,
  forwardToAppsScript,
  getServiceAccountAccessToken,
  queryAppsScript,
  syncToServiceAccountDrive,
  validatePublicHttpsUrl,
} from './driveSync.ts';

const app = express();
app.use(express.json({ limit: '1mb' }));

const DATA_DIR = path.resolve(process.cwd(), 'data');
const PRIMARY_SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');
const TMP_SUBMISSIONS_FILE = '/tmp/sas-pintar-submissions.json';
const PRIMARY_AUTH_FILE = path.resolve(DATA_DIR, 'teacher-auth.json');
const TMP_AUTH_FILE = '/tmp/sas-pintar-teacher-auth.json';

const SESSION_SECRET =
  process.env.TEACHER_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface StoredAuthRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

let inMemorySubmissions: SubmissionRecord[] | null = null;
let inMemoryAuth: StoredAuthRecord | null = null;
let usingTmpFallback = false;

function readInitialSubmissions(): SubmissionRecord[] {
  if (inMemorySubmissions) {
    return inMemorySubmissions;
  }

  for (const candidate of [TMP_SUBMISSIONS_FILE, PRIMARY_SUBMISSIONS_FILE]) {
    try {
      if (fs.existsSync(candidate)) {
        const raw = fs.readFileSync(candidate, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          inMemorySubmissions = parsed as SubmissionRecord[];
          if (candidate === TMP_SUBMISSIONS_FILE) {
            usingTmpFallback = true;
          }
          return inMemorySubmissions;
        }
      }
    } catch {
      // Try next file
    }
  }

  inMemorySubmissions = [];
  return inMemorySubmissions;
}

function persistSubmissions(records: SubmissionRecord[]): void {
  inMemorySubmissions = records;
  const serialized = JSON.stringify(records, null, 2);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(PRIMARY_SUBMISSIONS_FILE, serialized, 'utf-8');
    usingTmpFallback = false;
  } catch {
    try {
      fs.writeFileSync(TMP_SUBMISSIONS_FILE, serialized, 'utf-8');
      usingTmpFallback = true;
    } catch {
      usingTmpFallback = true;
    }
  }
}

function readStoredTeacherAuth(): StoredAuthRecord | null {
  if (inMemoryAuth) return inMemoryAuth;
  for (const candidate of [PRIMARY_AUTH_FILE, TMP_AUTH_FILE]) {
    try {
      if (fs.existsSync(candidate)) {
        const parsed = JSON.parse(fs.readFileSync(candidate, 'utf-8')) as Partial<StoredAuthRecord>;
        if (parsed.salt && parsed.hash) {
          inMemoryAuth = {
            salt: parsed.salt,
            hash: parsed.hash,
            createdAt: parsed.createdAt || new Date().toISOString(),
          };
          return inMemoryAuth;
        }
      }
    } catch {
      // Continue
    }
  }
  return null;
}

function saveStoredTeacherAuth(record: StoredAuthRecord): void {
  inMemoryAuth = record;
  const payload = JSON.stringify(record, null, 2);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(PRIMARY_AUTH_FILE, payload, 'utf-8');
  } catch {
    try {
      fs.writeFileSync(TMP_AUTH_FILE, payload, 'utf-8');
    } catch {
      // Kept in memory
    }
  }
}

function hashPasscode(passcode: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash: derived };
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function createTeacherToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'teacher',
      iat: Date.now(),
      exp: Date.now() + 12 * 60 * 60 * 1000,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyTeacherToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!safeEqualString(sig, expectedSig)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'teacher' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireTeacherAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, error: 'Autentikasi guru diperlukan.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyTeacherToken(token)) {
    res.status(401).json({ ok: false, error: 'Sesi guru tidak valid atau sudah kedaluwarsa.' });
    return;
  }
  next();
}

function getDriveEnvStatus(): DriveEnvStatus {
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  const appsScriptCheck = validatePublicHttpsUrl(process.env.APPS_SCRIPT_URL);
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  return {
    teacherPasscodeConfigured: Boolean(envPass && envPass.length > 0),
    hasClaimedPasscode: Boolean(readStoredTeacherAuth()),
    appsScriptConfigured: Boolean(process.env.APPS_SCRIPT_URL?.trim()),
    appsScriptValidHttps: appsScriptCheck.valid,
    serviceAccountConfigured: Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim()),
    driveFolderIdConfigured: Boolean(process.env.GOOGLE_DRIVE_FOLDER_ID?.trim()),
    geminiConfigured: Boolean(geminiKey && geminiKey !== 'MY_GEMINI_API_KEY'),
    storageMode: usingTmpFallback ? 'tmp_fallback' : 'local_file',
  };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'sas-pintar-maupintar-kelas7',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/teacher/status', (_req, res) => {
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  const claimed = readStoredTeacherAuth();
  res.json({
    ok: true,
    configuredViaEnv: Boolean(envPass && envPass.length > 0),
    hasClaimedPasscode: Boolean(claimed),
    requiresSetup: !envPass && !claimed,
  });
});

app.post('/api/teacher/setup', (req, res) => {
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  if (envPass) {
    res.status(403).json({
      ok: false,
      error: 'Sandi guru sudah diatur melalui Environment Variable TEACHER_PASSCODE.',
    });
    return;
  }
  if (readStoredTeacherAuth()) {
    res.status(409).json({
      ok: false,
      error: 'Sandi guru sudah pernah dibuat sebelumnya.',
    });
    return;
  }

  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (passcode.length < 6) {
    res.status(400).json({
      ok: false,
      error: 'Sandi guru minimal harus 6 karakter.',
    });
    return;
  }

  const hashed = hashPasscode(passcode);
  saveStoredTeacherAuth({
    salt: hashed.salt,
    hash: hashed.hash,
    createdAt: new Date().toISOString(),
  });

  const token = createTeacherToken();
  res.json({ ok: true, token });
});

app.post('/api/teacher/login', (req, res) => {
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!passcode) {
    res.status(400).json({ ok: false, error: 'Masukkan sandi Panel Guru.' });
    return;
  }

  const envPass = process.env.TEACHER_PASSCODE?.trim();
  if (envPass) {
    if (!safeEqualString(passcode, envPass)) {
      res.status(401).json({ ok: false, error: 'Sandi guru tidak sesuai.' });
      return;
    }
    res.json({ ok: true, token: createTeacherToken() });
    return;
  }

  const stored = readStoredTeacherAuth();
  if (!stored) {
    res.status(409).json({
      ok: false,
      requiresSetup: true,
      error: 'Sandi guru belum dibuat. Silakan buat sandi guru pertama kali.',
    });
    return;
  }

  const candidate = hashPasscode(passcode, stored.salt);
  if (!safeEqualString(candidate.hash, stored.hash)) {
    res.status(401).json({ ok: false, error: 'Sandi guru tidak sesuai.' });
    return;
  }

  res.json({ ok: true, token: createTeacherToken() });
});

function sanitizeViolations(raw: unknown): ViolationEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v) => v && typeof v === 'object')
    .slice(0, 50)
    .map((v) => {
      const item = v as Partial<ViolationEntry>;
      return {
        timestamp: String(item.timestamp || '00:00:00').slice(0, 20),
        isoTime: String(item.isoTime || new Date().toISOString()).slice(0, 40),
        type: (item.type || 'window_blur') as ViolationEntry['type'],
        detail: String(item.detail || 'Aktivitas mencurigakan tercatat').slice(0, 200),
      };
    });
}

app.post('/api/submit-exam', async (req, res) => {
  const body = req.body as Partial<SubmissionRecord> | undefined;
  if (!body || typeof body.studentName !== 'string' || !body.studentName.trim()) {
    res.status(400).json({ ok: false, error: 'Nama lengkap siswa wajib diisi.' });
    return;
  }
  if (typeof body.subjectId !== 'string' || typeof body.subjectName !== 'string') {
    res.status(400).json({ ok: false, error: 'Data mata pelajaran tidak valid.' });
    return;
  }

  const cleanName = body.studentName.trim().slice(0, 80);
  const sessionId =
    typeof body.sessionId === 'string' && body.sessionId.trim()
      ? body.sessionId.trim().slice(0, 80)
      : `mp7-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

  const existing = readInitialSubmissions();
  const duplicateIndex = existing.findIndex((s) => s.sessionId === sessionId);

  const priorAttemptsCount = existing.filter(
    (s) =>
      s.studentName.trim().toLowerCase() === cleanName.toLowerCase() &&
      s.subjectId === body.subjectId &&
      s.sessionId !== sessionId
  ).length;

  const attemptNumber = Math.max(Number(body.attemptNumber) || 1, priorAttemptsCount + 1);
  const score = Math.max(0, Math.min(100, Math.round(Number(body.score) || 0)));
  const totalQuestions = Math.max(1, Math.min(100, Math.round(Number(body.totalQuestions) || 10)));
  const correctCount = Math.max(
    0,
    Math.min(totalQuestions, Math.round(Number(body.correctCount) || 0))
  );
  const violations = sanitizeViolations(body.violations);
  const violationCount = Math.max(Number(body.violationCount) || 0, violations.length);

  const readinessStatus =
    score >= 80 && violationCount === 0
      ? 'Sudah Siap Ujian Besok'
      : score >= 65
        ? 'Nilai Cukup, Jaga Kejujuran Besok'
        : 'Harus Belajar Lagi';

  const submittedAt =
    typeof body.submittedAt === 'string' && body.submittedAt
      ? body.submittedAt
      : new Date().toISOString();

  const sealDigest = computeCardSealDigest({
    sessionId,
    studentName: cleanName,
    subjectId: body.subjectId,
    score,
    correctCount,
    totalQuestions,
    attemptNumber,
    violationCount,
    submittedAt,
  });

  const record: SubmissionRecord = {
    sessionId,
    studentName: cleanName,
    grade: 'Kelas 7',
    subjectId: body.subjectId,
    subjectName: body.subjectName,
    mode: body.mode === 'quick' ? 'quick' : 'full',
    score,
    correctCount,
    totalQuestions,
    durationSeconds: Math.max(0, Math.round(Number(body.durationSeconds) || 0)),
    attemptNumber,
    readinessStatus,
    violationCount,
    violations,
    honestySummary:
      typeof body.honestySummary === 'string' && body.honestySummary.trim()
        ? body.honestySummary.trim().slice(0, 200)
        : violationCount === 0
          ? 'Jujur (0 pelanggaran)'
          : `${violationCount} catatan pengawasan`,
    submittedAt,
    sealCode: sealDigest.sealCode,
    driveSyncStatus: 'local_only',
    driveSyncMessage: 'Tersimpan di server lokal.',
  };

  let driveSync = { ok: false, message: 'Sinkronisasi Drive 24 jam belum dikonfigurasi.' };
  const hasAppsScript = validatePublicHttpsUrl(process.env.APPS_SCRIPT_URL).valid;
  const hasServiceAccount =
    Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim()) &&
    Boolean(process.env.GOOGLE_DRIVE_FOLDER_ID?.trim());

  if (hasAppsScript) {
    driveSync = await forwardToAppsScript('submit', record);
    record.driveSyncStatus = driveSync.ok ? 'synced' : 'error';
    record.driveSyncMessage = driveSync.message;
  } else if (hasServiceAccount) {
    driveSync = await syncToServiceAccountDrive(record);
    record.driveSyncStatus = driveSync.ok ? 'synced' : 'error';
    record.driveSyncMessage = driveSync.message;
  }

  const nextList = [...existing];
  if (duplicateIndex >= 0) {
    nextList[duplicateIndex] = record;
  } else {
    nextList.push(record);
  }
  persistSubmissions(nextList);

  res.json({
    ok: true,
    submission: record,
    driveSync,
  });
});

app.get('/api/submissions', requireTeacherAuth, async (_req, res) => {
  const localRecords = readInitialSubmissions();
  const merged = new Map<string, SubmissionRecord>();
  for (const item of localRecords) {
    merged.set(item.sessionId, item);
  }

  let recoveredFromDrive = false;
  if (
    validatePublicHttpsUrl(process.env.APPS_SCRIPT_URL).valid ||
    (process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() &&
      process.env.GOOGLE_DRIVE_FOLDER_ID?.trim())
  ) {
    const remoteRecords = await fetchSubmissionsFromDriveFallback();
    if (remoteRecords.length > 0) {
      recoveredFromDrive = true;
      for (const r of remoteRecords) {
        if (!merged.has(r.sessionId)) {
          merged.set(r.sessionId, r);
        }
      }
      persistSubmissions(Array.from(merged.values()));
    }
  }

  const sorted = Array.from(merged.values())
    .map((item) => ({
      ...item,
      sealCode:
        item.sealCode ||
        computeCardSealDigest({
          sessionId: item.sessionId,
          studentName: item.studentName,
          subjectId: item.subjectId,
          score: item.score,
          correctCount: item.correctCount,
          totalQuestions: item.totalQuestions,
          attemptNumber: item.attemptNumber,
          violationCount: item.violationCount,
          submittedAt: item.submittedAt,
        }).sealCode,
    }))
    .sort((a, b) => a.studentName.localeCompare(b.studentName, 'id', { sensitivity: 'base' }));

  res.json({
    ok: true,
    submissions: sorted,
    recoveredFromDrive,
    envStatus: getDriveEnvStatus(),
  });
});

app.get('/api/drive/status', requireTeacherAuth, (_req, res) => {
  res.json({
    ok: true,
    envStatus: getDriveEnvStatus(),
  });
});

app.get('/api/drive/test-connection', requireTeacherAuth, async (_req, res) => {
  const status = getDriveEnvStatus();
  if (status.appsScriptConfigured) {
    const ping = await queryAppsScript('ping');
    res.json({
      ok: ping.ok,
      mode: 'apps_script',
      message: ping.message,
      details: ping.data ?? null,
      envStatus: status,
    });
    return;
  }

  if (status.serviceAccountConfigured && status.driveFolderIdConfigured) {
    try {
      const token = await getServiceAccountAccessToken();
      const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID!.trim();
      const driveRes = await fetch(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=id,name,mimeType`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await driveRes.json();
      res.json({
        ok: driveRes.ok,
        mode: 'service_account',
        message: driveRes.ok
          ? 'Koneksi Service Account & Folder Google Drive valid.'
          : 'Folder Drive tidak dapat diakses oleh Service Account.',
        details: data,
        envStatus: status,
      });
      return;
    } catch (err) {
      res.status(502).json({
        ok: false,
        mode: 'service_account',
        message: err instanceof Error ? err.message : 'Gagal memeriksa Service Account.',
        envStatus: status,
      });
      return;
    }
  }

  res.json({
    ok: false,
    mode: 'unconfigured',
    message:
      'APPS_SCRIPT_URL maupun GOOGLE_SERVICE_ACCOUNT_JSON + GOOGLE_DRIVE_FOLDER_ID belum diisi di Environment Variables. Guru tetap bisa sinkron manual menggunakan tombol "Sign in with Google".',
    envStatus: status,
  });
});

app.post('/api/drive/test-write', requireTeacherAuth, async (_req, res) => {
  const status = getDriveEnvStatus();
  const testRecord: SubmissionRecord = {
    sessionId: `mp7-test-${Date.now()}`,
    studentName: 'Uji Koneksi MauPintar',
    grade: 'Kelas 7',
    subjectId: 'pabp-7',
    subjectName: 'Pendidikan Agama Islam & Budi Pekerti',
    mode: 'quick',
    score: 100,
    correctCount: 10,
    totalQuestions: 10,
    durationSeconds: 60,
    attemptNumber: 1,
    readinessStatus: 'Sudah Siap Ujian Besok',
    violationCount: 0,
    violations: [],
    honestySummary: 'Tes Tulis Koneksi Drive',
    submittedAt: new Date().toISOString(),
  };

  if (status.appsScriptConfigured) {
    const result = await forwardToAppsScript('test', testRecord);
    res.json({
      ok: result.ok,
      mode: 'apps_script',
      message: result.message,
      details: result.data ?? null,
    });
    return;
  }

  if (status.serviceAccountConfigured && status.driveFolderIdConfigured) {
    const result = await syncToServiceAccountDrive(testRecord);
    res.json({
      ok: result.ok,
      mode: 'service_account',
      message: result.message,
    });
    return;
  }

  res.status(400).json({
    ok: false,
    mode: 'unconfigured',
    message: 'Belum ada konfigurasi server Drive (APPS_SCRIPT_URL atau Service Account).',
  });
});

app.post('/api/assistant', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(503).json({
      ok: false,
      error:
        'Asisten AI Gemini belum aktif karena GEMINI_API_KEY belum diatur. Gunakan panduan langkah belajar bawaan atau atur kunci di Settings > Secrets.',
    });
    return;
  }

  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  const step = typeof req.body?.step === 'string' ? req.body.step : 'study';
  const subjectName = typeof req.body?.subjectName === 'string' ? req.body.subjectName : 'Kelas 7';
  const chapterTitle = typeof req.body?.chapterTitle === 'string' ? req.body.chapterTitle : '';
  const chapterContext =
    typeof req.body?.chapterContext === 'string' ? req.body.chapterContext.slice(0, 2500) : '';

  if (!question) {
    res.status(400).json({ ok: false, error: 'Pertanyaan untuk asisten belajar tidak boleh kosong.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const safetyRule =
      step === 'exam'
        ? 'Siswa sedang mengerjakan UJIAN AKTIF. DILARANG KERAS memberikan jawaban langsung atau menebak pilihan A/B/C/D! Berikan hanya petunjuk strategi membaca soal, pengingat waktu, atau penyemangat fokus.'
        : 'Bantu siswa Kelas 7 SMP memahami konsep secara ringkas, ramah, terstruktur, dan sesuai Kurikulum Merdeka.';

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Konteks Langkah Belajar: ${step}\nMata Pelajaran: ${subjectName}\nBab Saat Ini: ${chapterTitle}\nRingkasan Materi:\n${chapterContext}\n\nPertanyaan Siswa: ${question}`,
      config: {
        systemInstruction: `Kamu adalah Kak Pintar, Asisten Pemandu Belajar resmi MauPintar Bimbingan Belajar untuk siswa Kelas 7 SMP (Kurikulum Merdeka). Jawab dalam bahasa Indonesia yang ramah, jelas, padat (maksimal 4-5 kalimat atau poin singkat). ${safetyRule}`,
      },
    });

    res.json({
      ok: true,
      reply: response.text || 'Silakan pelajari kembali Kaidah Emas pada bab ini.',
    });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error:
        err instanceof Error
          ? `Layanan asisten AI sedang bermasalah: ${err.message}`
          : 'Gagal menghubungi layanan asisten AI.',
    });
  }
});

export { app };
export default app;
