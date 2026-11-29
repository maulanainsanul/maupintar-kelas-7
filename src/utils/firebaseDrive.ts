import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import type { SubmissionRecord } from '../types/exam';

const SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/spreadsheets',
];

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

// Strict in-memory token cache (never stored in localStorage or sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initTeacherGoogleAuth(
  onAuthSuccess: (user: User, token: string) => void,
  onAuthSignedOut: () => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onAuthSuccess(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthSignedOut();
    }
  });
}

export async function signInTeacherWithGoogle(): Promise<{
  user: User;
  accessToken: string;
}> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Token akses Google Drive tidak diterima.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function signOutTeacherGoogle(): Promise<void> {
  cachedAccessToken = null;
  await auth.signOut();
}

export function getInMemoryGoogleToken(): string | null {
  return cachedAccessToken;
}

const DRIVE_FOLDER_NAME = 'SAS Pintar - MauPintar Kelas 7';

const SHEET_HEADERS = [
  'ID Sesi',
  'Nama Siswa',
  'Kelas',
  'Mata Pelajaran',
  'Mode Ujian',
  'Nilai Akhir',
  'Benar',
  'Total Soal',
  'Durasi (Detik)',
  'Percobaan Ke',
  'Kesiapan Ujian Besok',
  'Jumlah Pelanggaran',
  'Catatan Kejujuran',
  'Log Pelanggaran',
  'Waktu Submit',
];

function escapeQuery(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function findOrCreateFolder(token: string): Promise<{ id: string; webViewLink?: string }> {
  const q = `name='${escapeQuery(DRIVE_FOLDER_NAME)}' and mimeType='application/vnd.google-apps.folder' and trashed=false`;
  const listRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const listData = (await listRes.json()) as {
    files?: { id: string; name: string; webViewLink?: string }[];
    error?: { message?: string };
  };
  if (!listRes.ok) {
    throw new Error(listData.error?.message || 'Gagal mencari folder di Google Drive.');
  }
  if (listData.files && listData.files.length > 0) {
    return listData.files[0];
  }

  const createRes = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: DRIVE_FOLDER_NAME,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    }
  );
  const created = (await createRes.json()) as {
    id?: string;
    webViewLink?: string;
    error?: { message?: string };
  };
  if (!createRes.ok || !created.id) {
    throw new Error(created.error?.message || 'Gagal membuat folder Google Drive.');
  }
  return { id: created.id, webViewLink: created.webViewLink };
}

async function findOrCreateSubjectSpreadsheet(
  token: string,
  folderId: string,
  title: string
): Promise<{ id: string; webViewLink?: string }> {
  const q = `name='${escapeQuery(title)}' and '${escapeQuery(folderId)}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const listRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  const listData = (await listRes.json()) as {
    files?: { id: string; name: string; webViewLink?: string }[];
    error?: { message?: string };
  };
  if (!listRes.ok) {
    throw new Error(listData.error?.message || `Gagal mencari spreadsheet ${title}.`);
  }
  if (listData.files && listData.files.length > 0) {
    return listData.files[0];
  }

  const createRes = await fetch(
    'https://www.googleapis.com/drive/v3/files?fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: title,
        mimeType: 'application/vnd.google-apps.spreadsheet',
        parents: [folderId],
      }),
    }
  );
  const created = (await createRes.json()) as {
    id?: string;
    webViewLink?: string;
    error?: { message?: string };
  };
  if (!createRes.ok || !created.id) {
    throw new Error(created.error?.message || `Gagal membuat spreadsheet ${title}.`);
  }
  return { id: created.id, webViewLink: created.webViewLink };
}

export async function syncSubmissionsViaTeacherOAuth(
  submissions: SubmissionRecord[]
): Promise<{
  folderName: string;
  folderUrl?: string;
  sheetsSynced: { title: string; count: number; url?: string }[];
}> {
  const token = cachedAccessToken;
  if (!token) {
    throw new Error('Silakan login dengan Google terlebih dahulu.');
  }

  const folder = await findOrCreateFolder(token);
  const bySubject = new Map<string, SubmissionRecord[]>();
  for (const sub of submissions) {
    const arr = bySubject.get(sub.subjectName) || [];
    arr.push(sub);
    bySubject.set(sub.subjectName, arr);
  }

  const sheetsSynced: { title: string; count: number; url?: string }[] = [];

  for (const [subjectName, records] of bySubject.entries()) {
    const sheetTitle = `SAS Pintar - ${subjectName} (Kelas 7)`;
    const file = await findOrCreateSubjectSpreadsheet(token, folder.id, sheetTitle);

    const metaRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}?fields=sheets(properties(title))`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const metaJson = (await metaRes.json()) as {
      sheets?: { properties?: { title?: string } }[];
    };
    const tabName = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
    const readRange = `'${tabName.replace(/'/g, "''")}'!A1:O2000`;

    const existingRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(readRange)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const existingJson = (await existingRes.json()) as { values?: string[][] };
    const existingRows = (existingJson.values || []).slice(1).filter((r) => r[0]);

    const rowMap = new Map<string, string[]>();
    for (const r of existingRows) {
      rowMap.set(r[0], r);
    }

    for (const sub of records) {
      const logText =
        sub.violations && sub.violations.length > 0
          ? sub.violations.map((v) => `[${v.timestamp}] ${v.detail}`).join(' | ')
          : 'Tidak ada pelanggaran';
      rowMap.set(sub.sessionId, [
        sub.sessionId,
        sub.studentName,
        sub.grade,
        sub.subjectName,
        sub.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
        String(sub.score),
        String(sub.correctCount),
        String(sub.totalQuestions),
        String(sub.durationSeconds),
        String(sub.attemptNumber),
        sub.readinessStatus,
        String(sub.violationCount),
        sub.honestySummary,
        logText,
        sub.submittedAt,
      ]);
    }

    const sortedRows = Array.from(rowMap.values()).sort((a, b) =>
      (a[1] || '').localeCompare(b[1] || '', 'id', { sensitivity: 'base' })
    );

    const finalValues = [SHEET_HEADERS, ...sortedRows];
    const writeRange = `'${tabName.replace(/'/g, "''")}'!A1:O${finalValues.length}`;
    const putRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(writeRange)}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: finalValues }),
      }
    );
    if (!putRes.ok) {
      const errData = (await putRes.json()) as { error?: { message?: string } };
      throw new Error(errData.error?.message || `Gagal memperbarui ${sheetTitle}.`);
    }

    sheetsSynced.push({
      title: sheetTitle,
      count: sortedRows.length,
      url: file.webViewLink,
    });
  }

  return {
    folderName: DRIVE_FOLDER_NAME,
    folderUrl: folder.webViewLink,
    sheetsSynced,
  };
}
