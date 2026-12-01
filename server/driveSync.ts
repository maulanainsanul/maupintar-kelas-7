import crypto from 'node:crypto';
import type { SubmissionRecord } from '../src/types/exam.ts';

const DRIVE_TIMEOUT_MS = 20000;

export function validatePublicHttpsUrl(rawUrl: string | undefined): {
  valid: boolean;
  reason?: string;
  url?: URL;
} {
  if (!rawUrl || !rawUrl.trim()) {
    return { valid: false, reason: 'URL belum dikonfigurasi.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { valid: false, reason: 'Format URL tidak valid.' };
  }
  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'URL wajib menggunakan protokol HTTPS publik.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    host.startsWith('169.254.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    return { valid: false, reason: 'Host privat/lokal tidak diizinkan.' };
  }
  return { valid: true, url: parsed };
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = DRIVE_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function forwardToAppsScript(
  action: 'submit' | 'test',
  payload: SubmissionRecord | { note: string; timestamp: string }
): Promise<{ ok: boolean; message: string; data?: unknown }> {
  const rawUrl = process.env.APPS_SCRIPT_URL;
  const check = validatePublicHttpsUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, message: check.reason || 'APPS_SCRIPT_URL tidak valid.' };
  }

  try {
    const res = await fetchWithTimeout(check.url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, payload }),
      redirect: 'follow',
    });
    const text = await res.text();
    let parsed: unknown = text;
    try {
      parsed = JSON.parse(text);
    } catch {
      // Keep text response
    }
    if (!res.ok) {
      return {
        ok: false,
        message: `Apps Script mengembalikan HTTP ${res.status}`,
        data: parsed,
      };
    }
    if (
      parsed &&
      typeof parsed === 'object' &&
      'ok' in parsed &&
      (parsed as { ok?: boolean }).ok === false
    ) {
      return {
        ok: false,
        message:
          (parsed as { error?: string; message?: string }).error ||
          (parsed as { message?: string }).message ||
          'Apps Script menolak permintaan.',
        data: parsed,
      };
    }
    return {
      ok: true,
      message: 'Berhasil tersinkron ke Google Drive via Apps Script (urut A-Z).',
      data: parsed,
    };
  } catch (err) {
    const msg =
      err instanceof Error && err.name === 'AbortError'
        ? 'Koneksi ke Apps Script melebihi batas waktu (>=20 detik).'
        : err instanceof Error
          ? err.message
          : 'Gagal terhubung ke Apps Script.';
    return { ok: false, message: msg };
  }
}

export async function queryAppsScript(
  action: 'ping' | 'list'
): Promise<{ ok: boolean; message: string; data?: unknown }> {
  const rawUrl = process.env.APPS_SCRIPT_URL;
  const check = validatePublicHttpsUrl(rawUrl);
  if (!check.valid || !check.url) {
    return { ok: false, message: check.reason || 'APPS_SCRIPT_URL tidak valid.' };
  }
  const target = new URL(check.url.toString());
  target.searchParams.set('action', action);

  try {
    const res = await fetchWithTimeout(target.toString(), {
      method: 'GET',
      redirect: 'follow',
    });
    const text = await res.text();
    let parsed: unknown = null;
    try {
      parsed = JSON.parse(text);
    } catch {
      return {
        ok: false,
        message: 'Respons Apps Script bukan JSON valid (pastikan deploy Web App akses: Anyone).',
        data: { rawPreview: text.slice(0, 300) },
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        message: `Apps Script HTTP ${res.status}`,
        data: parsed,
      };
    }
    return {
      ok: true,
      message: `Koneksi Apps Script (${action}) berhasil.`,
      data: parsed,
    };
  } catch (err) {
    const msg =
      err instanceof Error && err.name === 'AbortError'
        ? 'Timeout saat menghubungi Apps Script.'
        : err instanceof Error
          ? err.message
          : 'Gagal menghubungi Apps Script.';
    return { ok: false, message: msg };
  }
}

interface ServiceAccountCreds {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

function parseServiceAccount(): ServiceAccountCreds | null {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ServiceAccountCreds>;
    if (!parsed.client_email || !parsed.private_key) return null;
    return {
      client_email: parsed.client_email,
      private_key: parsed.private_key.replace(/\\n/g, '\n'),
      token_uri: parsed.token_uri || 'https://oauth2.googleapis.com/token',
    };
  } catch {
    return null;
  }
}

function base64Url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export async function getServiceAccountAccessToken(): Promise<string> {
  const creds = parseServiceAccount();
  if (!creds) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON tidak valid atau belum diatur.');
  }
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64Url(
    JSON.stringify({
      iss: creds.client_email,
      scope:
        'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/spreadsheets',
      aud: creds.token_uri,
      exp: now + 3600,
      iat: now,
    })
  );
  const signingInput = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  const signature = base64Url(signer.sign(creds.private_key));
  const jwt = `${signingInput}.${signature}`;

  const res = await fetchWithTimeout(creds.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }).toString(),
  });
  const data = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !data.access_token) {
    throw new Error(data.error_description || 'Gagal memperoleh token akses Service Account.');
  }
  return data.access_token;
}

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

function submissionToSheetRow(sub: SubmissionRecord): (string | number)[] {
  const violationLogText =
    sub.violations && sub.violations.length > 0
      ? sub.violations.map((v) => `[${v.timestamp}] ${v.detail}`).join(' | ')
      : 'Tidak ada pelanggaran';
  return [
    sub.sessionId,
    sub.studentName,
    sub.grade,
    sub.subjectName,
    sub.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat',
    sub.score,
    sub.correctCount,
    sub.totalQuestions,
    sub.durationSeconds,
    sub.attemptNumber,
    sub.readinessStatus,
    sub.violationCount,
    sub.honestySummary,
    violationLogText,
    sub.submittedAt,
  ];
}

function escapeDriveQuery(val: string): string {
  return val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

async function findOrCreateSpreadsheetInFolder(
  token: string,
  folderId: string,
  title: string
): Promise<string> {
  const q = `name='${escapeDriveQuery(title)}' and '${escapeDriveQuery(folderId)}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const listRes = await fetchWithTimeout(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  const listData = (await listRes.json()) as { files?: { id: string; name: string }[] };
  if (listRes.ok && listData.files && listData.files.length > 0) {
    return listData.files[0].id;
  }

  const createRes = await fetchWithTimeout('https://www.googleapis.com/drive/v3/files', {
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
  });
  const created = (await createRes.json()) as { id?: string; error?: { message?: string } };
  if (!createRes.ok || !created.id) {
    throw new Error(created.error?.message || `Gagal membuat spreadsheet ${title}.`);
  }
  return created.id;
}

export async function syncToServiceAccountDrive(
  sub: SubmissionRecord
): Promise<{ ok: boolean; message: string }> {
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  const creds = parseServiceAccount();
  if (!creds || !folderId) {
    return {
      ok: false,
      message: 'Service Account atau GOOGLE_DRIVE_FOLDER_ID belum dikonfigurasi.',
    };
  }

  try {
    const token = await getServiceAccountAccessToken();
    const sheetTitle = `SAS Pintar - ${sub.subjectName} (Kelas 7)`;
    const spreadsheetId = await findOrCreateSpreadsheetInFolder(token, folderId, sheetTitle);

    const metaRes = await fetchWithTimeout(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?fields=sheets(properties(title))`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const metaJson = (await metaRes.json()) as {
      sheets?: { properties?: { title?: string } }[];
    };
    const firstTabName = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
    const range = `'${firstTabName.replace(/'/g, "''")}'!A1:O2000`;

    const valRes = await fetchWithTimeout(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const valJson = (await valRes.json()) as { values?: string[][] };
    const existingRows = (valJson.values || []).slice(1).filter((r) => r.length > 0 && r[0]);

    const newRow = submissionToSheetRow(sub).map((c) => String(c));
    const mergedMap = new Map<string, string[]>();
    for (const row of existingRows) {
      mergedMap.set(row[0], row);
    }
    mergedMap.set(sub.sessionId, newRow);

    const sortedRows = Array.from(mergedMap.values()).sort((a, b) =>
      (a[1] || '').localeCompare(b[1] || '', 'id', { sensitivity: 'base' })
    );

    const finalValues = [SHEET_HEADERS, ...sortedRows];
    await fetchWithTimeout(
      `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(`'${firstTabName.replace(/'/g, "''")}'!A1:O${finalValues.length}`)}?valueInputOption=USER_ENTERED`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ values: finalValues }),
      }
    );

    return {
      ok: true,
      message: `Tersimpan di Drive (${sheetTitle}, urut A-Z).`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Gagal menulis ke Google Drive.',
    };
  }
}

export async function fetchSubmissionsFromDriveFallback(): Promise<SubmissionRecord[]> {
  if (validatePublicHttpsUrl(process.env.APPS_SCRIPT_URL).valid) {
    const result = await queryAppsScript('list');
    if (
      result.ok &&
      result.data &&
      typeof result.data === 'object' &&
      'submissions' in result.data &&
      Array.isArray((result.data as { submissions?: unknown[] }).submissions)
    ) {
      return (result.data as { submissions: SubmissionRecord[] }).submissions;
    }
  }

  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID?.trim();
  const creds = parseServiceAccount();
  if (creds && folderId) {
    try {
      const token = await getServiceAccountAccessToken();
      const q = `'${escapeDriveQuery(folderId)}' in parents and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
      const listRes = await fetchWithTimeout(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const listJson = (await listRes.json()) as { files?: { id: string; name: string }[] };
      const results: SubmissionRecord[] = [];
      for (const file of listJson.files || []) {
        const metaRes = await fetchWithTimeout(
          `https://sheets.googleapis.com/v4/spreadsheets/${file.id}?fields=sheets(properties(title))`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const metaJson = (await metaRes.json()) as {
          sheets?: { properties?: { title?: string } }[];
        };
        const tab = metaJson.sheets?.[0]?.properties?.title || 'Sheet1';
        const valRes = await fetchWithTimeout(
          `https://sheets.googleapis.com/v4/spreadsheets/${file.id}/values/${encodeURIComponent(`'${tab}'!A2:O2000`)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const valJson = (await valRes.json()) as { values?: string[][] };
        for (const r of valJson.values || []) {
          if (!r[0] || !r[1]) continue;
          const subjectName = r[3] || 'Pendidikan Agama Islam & Budi Pekerti';
          const sn = subjectName.toLowerCase();
          const resolvedSubjectId = sn.includes('pancasila')
            ? 'pancasila-7'
            : sn.includes('indonesia')
              ? 'bindo-7'
              : sn.includes('inggris')
                ? 'binggris-7'
                : sn.includes('matematika')
                  ? 'matematika-7'
                  : sn.includes('ipa') || sn.includes('alam')
                    ? 'ipa-7'
                    : sn.includes('ips') || sn.includes('sosial')
                      ? 'ips-7'
                      : sn.includes('informatika')
                        ? 'informatika-7'
                      : sn.includes('musik')
                        ? 'senimusik-7'
                        : sn.includes('tari')
                          ? 'senitari-7'
                          : sn.includes('seni')
                            ? 'senibudaya-7'
                            : sn.includes('pjok') || sn.includes('jasmani')
                              ? 'pjok-7'
                              : sn.includes('prakarya')
                                ? 'prakarya-7'
                                : sn.includes('jawa')
                                  ? 'bjawa-7'
                                  : sn.includes('btq') || sn.includes('tartil') || sn.includes('baca tulis')
                                    ? 'btq-7'
                                    : 'pabp-7';
          results.push({
            sessionId: r[0],
            studentName: r[1],
            grade: 'Kelas 7',
            subjectId: resolvedSubjectId,
            subjectName,
            mode: (r[4] || '').toLowerCase().includes('cepat') ? 'quick' : 'full',
            score: Number(r[5]) || 0,
            correctCount: Number(r[6]) || 0,
            totalQuestions: Number(r[7]) || 30,
            durationSeconds: Number(r[8]) || 0,
            attemptNumber: Number(r[9]) || 1,
            readinessStatus:
              (r[10] as SubmissionRecord['readinessStatus']) || 'Nilai Cukup, Jaga Kejujuran Besok',
            violationCount: Number(r[11]) || 0,
            violations: [],
            honestySummary: r[12] || 'Tersinkron dari Drive',
            submittedAt: r[14] || new Date().toISOString(),
            driveSyncStatus: 'synced',
            driveSyncMessage: 'Dipulihkan dari Google Drive',
          });
        }
      }
      return results;
    } catch {
      return [];
    }
  }

  return [];
}
