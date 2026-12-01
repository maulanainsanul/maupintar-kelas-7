export const APPS_SCRIPT_CODE_GS = `/**
 * SAS PINTAR - MAUPINTAR BIMBINGAN BELAJAR (KELAS 7 SMP)
 * Google Apps Script Web App untuk Sinkronisasi Google Drive 24 Jam
 * Fitur: 1 Folder Utama -> 1 Spreadsheet per Mapel, Anti-Duplikat ID Sesi, Otomatis Urut A-Z Nama Siswa
 */

const FOLDER_NAME = 'SAS Pintar - MauPintar Kelas 7';
const HEADERS = [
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
  'Waktu Submit'
];

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateRootFolder() {
  const folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(FOLDER_NAME);
}

function getOrCreateSubjectSpreadsheet(folder, subjectName) {
  const title = 'SAS Pintar - ' + subjectName + ' (Kelas 7)';
  const files = folder.getFilesByName(title);
  if (files.hasNext()) {
    const file = files.next();
    return SpreadsheetApp.openById(file.getId());
  }
  const ss = SpreadsheetApp.create(title);
  const file = DriveApp.getFileById(ss.getId());
  folder.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
  const sheet = ss.getSheets()[0];
  sheet.setName('Rekap Nilai');
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#3b8526').setFontColor('#ffffff');
  sheet.setFrozenRows(1);
  return ss;
}

function upsertAndSortRecord(payload) {
  const folder = getOrCreateRootFolder();
  const subjectName = payload.subjectName || 'Umum';
  const ss = getOrCreateSubjectSpreadsheet(folder, subjectName);
  const sheet = ss.getSheets()[0];

  const lastRow = sheet.getLastRow();
  if (lastRow === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }

  const logText = Array.isArray(payload.violations) && payload.violations.length > 0
    ? payload.violations.map(function(v) { return '[' + v.timestamp + '] ' + v.detail; }).join(' | ')
    : 'Tidak ada pelanggaran';

  const rowValues = [
    String(payload.sessionId || ''),
    String(payload.studentName || ''),
    String(payload.grade || 'Kelas 7'),
    String(subjectName),
    payload.mode === 'quick' ? 'Latihan Cepat' : 'Simulasi Penuh',
    Number(payload.score || 0),
    Number(payload.correctCount || 0),
    Number(payload.totalQuestions || 0),
    Number(payload.durationSeconds || 0),
    Number(payload.attemptNumber || 1),
    String(payload.readinessStatus || ''),
    Number(payload.violationCount || 0),
    String(payload.honestySummary || ''),
    logText,
    String(payload.submittedAt || new Date().toISOString())
  ];

  // Anti-duplikat berdasarkan ID Sesi di kolom A
  let targetRow = -1;
  if (lastRow >= 2) {
    const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === rowValues[0]) {
        targetRow = i + 2;
        break;
      }
    }
  }

  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, HEADERS.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  // Otomatis urut A-Z berdasarkan kolom B (Nama Siswa)
  const updatedLastRow = sheet.getLastRow();
  if (updatedLastRow >= 3) {
    sheet.getRange(2, 1, updatedLastRow - 1, HEADERS.length).sort({ column: 2, ascending: true });
  }

  return {
    spreadsheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    totalRows: Math.max(0, updatedLastRow - 1)
  };
}

function listAllSubmissions() {
  const folder = getOrCreateRootFolder();
  const files = folder.getFiles();
  const submissions = [];

  while (files.hasNext()) {
    const file = files.next();
    if (file.getMimeType() !== MimeType.GOOGLE_SHEETS) continue;
    const ss = SpreadsheetApp.openById(file.getId());
    const sheet = ss.getSheets()[0];
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) continue;

    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    rows.forEach(function(r) {
      if (!r[0] || !r[1]) return;
      const subjectName = String(r[3] || '');
      const sn = subjectName.toLowerCase();
      const resolvedId =
        sn.indexOf('pancasila') >= 0 ? 'pancasila-7' :
        sn.indexOf('indonesia') >= 0 ? 'bindo-7' :
        sn.indexOf('inggris') >= 0 ? 'binggris-7' :
        sn.indexOf('matematika') >= 0 ? 'matematika-7' :
        (sn.indexOf('ipa') >= 0 || sn.indexOf('alam') >= 0) ? 'ipa-7' :
        (sn.indexOf('ips') >= 0 || sn.indexOf('sosial') >= 0) ? 'ips-7' :
        sn.indexOf('informatika') >= 0 ? 'informatika-7' :
        sn.indexOf('musik') >= 0 ? 'senimusik-7' :
        sn.indexOf('tari') >= 0 ? 'senitari-7' :
        sn.indexOf('seni') >= 0 ? 'senibudaya-7' :
        (sn.indexOf('pjok') >= 0 || sn.indexOf('jasmani') >= 0) ? 'pjok-7' :
        sn.indexOf('prakarya') >= 0 ? 'prakarya-7' :
        sn.indexOf('jawa') >= 0 ? 'bjawa-7' :
        (sn.indexOf('btq') >= 0 || sn.indexOf('tartil') >= 0 || sn.indexOf('baca tulis') >= 0) ? 'btq-7' : 'pabp-7';
      submissions.push({
        sessionId: String(r[0]),
        studentName: String(r[1]),
        grade: 'Kelas 7',
        subjectId: resolvedId,
        subjectName: subjectName,
        mode: String(r[4]).toLowerCase().indexOf('cepat') >= 0 ? 'quick' : 'full',
        score: Number(r[5]) || 0,
        correctCount: Number(r[6]) || 0,
        totalQuestions: Number(r[7]) || 30,
        durationSeconds: Number(r[8]) || 0,
        attemptNumber: Number(r[9]) || 1,
        readinessStatus: String(r[10] || 'Nilai Cukup, Jaga Kejujuran Besok'),
        violationCount: Number(r[11]) || 0,
        violations: [],
        honestySummary: String(r[12] || 'Tersinkron dari Drive'),
        submittedAt: String(r[14] || ''),
        driveSyncStatus: 'synced',
        driveSyncMessage: 'Dipulihkan dari Google Drive'
      });
    });
  }

  submissions.sort(function(a, b) {
    return a.studentName.localeCompare(b.studentName);
  });
  return submissions;
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : 'ping';
    if (action === 'ping') {
      const folder = getOrCreateRootFolder();
      return jsonOut({
        ok: true,
        action: 'ping',
        folderName: folder.getName(),
        folderId: folder.getId(),
        timestamp: new Date().toISOString()
      });
    }
    if (action === 'list') {
      return jsonOut({
        ok: true,
        action: 'list',
        submissions: listAllSubmissions()
      });
    }
    return jsonOut({ ok: false, error: 'Action tidak dikenali: ' + action });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action || 'submit';
    const payload = body.payload || body;

    if (action === 'submit' || action === 'test') {
      const result = upsertAndSortRecord(payload);
      return jsonOut({
        ok: true,
        action: action,
        result: result
      });
    }
    return jsonOut({ ok: false, error: 'Action POST tidak dikenali: ' + action });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}
`;
