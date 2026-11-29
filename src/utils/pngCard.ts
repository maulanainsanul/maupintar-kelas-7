import type { SubmissionRecord } from '../types/exam';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function generateBackupScoreCardPng(
  record: SubmissionRecord
): Promise<string> {
  const width = 1200;
  const height = 780;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Outer dark obsidian frame
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(0, 0, width, height);

  // MCPE Pixel Grass & Dirt Header Band
  const headerH = 148;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(16, 16, width - 32, headerH);

  // Grass strip at bottom of header
  const stripY = 16 + headerH;
  for (let x = 16; x < width - 16; x += 24) {
    ctx.fillStyle = (x / 24) % 2 === 0 ? '#59a637' : '#4a8e2c';
    ctx.fillRect(x, stripY, 24, 14);
    ctx.fillStyle = (x / 24) % 3 === 0 ? '#6e492e' : '#5b3b23';
    ctx.fillRect(x, stripY + 14, 24, 16);
  }

  // Main parchment body
  const bodyY = stripY + 30;
  const bodyH = height - bodyY - 20;
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(16, bodyY, width - 32, bodyH);

  // Sharp 4-side bevel on parchment
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(16, bodyY, width - 32, 6);
  ctx.fillRect(16, bodyY, 6, bodyH);
  ctx.fillStyle = '#bfb6a2';
  ctx.fillRect(16, bodyY + bodyH - 6, width - 32, 6);
  ctx.fillRect(width - 22, bodyY, 6, bodyH);

  // Draw Logo
  const logo = await loadImage('/assets/aistudio/logo_maupintar_282e2273.png');
  if (logo) {
    ctx.drawImage(logo, 44, 34, 108, 108);
  }

  // Header Title
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "Chakra Petch", sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', 174, 78);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Kartu Bukti Nilai & Kejujuran · SAS Kelas 7 SMP (Kurikulum Merdeka)', 174, 114);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText(`ID Sesi: ${record.sessionId}`, 174, 144);

  // Score Box on right side of parchment
  const scoreBoxX = 816;
  const scoreBoxY = bodyY + 34;
  const scoreBoxW = 332;
  const scoreBoxH = 236;
  ctx.fillStyle = '#1e2128';
  ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH);
  // 4-side bevel dark inventory slot
  ctx.fillStyle = '#0d0f13';
  ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxW, 6);
  ctx.fillRect(scoreBoxX, scoreBoxY, 6, scoreBoxH);
  ctx.fillStyle = '#3b414f';
  ctx.fillRect(scoreBoxX, scoreBoxY + scoreBoxH - 6, scoreBoxW, 6);
  ctx.fillRect(scoreBoxX + scoreBoxW - 6, scoreBoxY, 6, scoreBoxH);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 20px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NILAI AKHIR', scoreBoxX + scoreBoxW / 2, scoreBoxY + 42);

  ctx.fillStyle = record.score >= 80 ? '#6ee760' : record.score >= 65 ? '#ffd84d' : '#ff7b7b';
  ctx.font = 'bold 98px "JetBrains Mono", monospace';
  ctx.fillText(String(record.score), scoreBoxX + scoreBoxW / 2, scoreBoxY + 148);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Benar ${record.correctCount} dari ${record.totalQuestions} Soal`,
    scoreBoxX + scoreBoxW / 2,
    scoreBoxY + 196
  );

  // Left Side Details
  ctx.textAlign = 'left';
  let cursorY = bodyY + 56;
  const leftX = 52;

  const drawRow = (label: string, value: string, valueColor = '#181a1f') => {
    ctx.fillStyle = '#645c4c';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label, leftX, cursorY);
    ctx.fillStyle = valueColor;
    ctx.font = 'bold 25px "Plus Jakarta Sans", sans-serif';
    const lines = wrapText(ctx, value, 720);
    lines.forEach((line, idx) => {
      ctx.fillText(line, leftX, cursorY + 32 + idx * 30);
    });
    cursorY += 54 + lines.length * 26;
  };

  drawRow('NAMA SISWA & JENJANG', `${record.studentName} (${record.grade} SMP)`);
  drawRow('MATA PELAJARAN', `${record.subjectName} · ${record.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}`);
  drawRow('PERCOBAAN KE', `Percobaan ke-${record.attemptNumber} untuk mapel ini`);

  // Readiness Banner Box
  const bannerY = bodyY + 306;
  const bannerW = width - 104;
  const bannerH = 92;
  const isReady = record.readinessStatus === 'Sudah Siap Ujian Besok';
  const isMid = record.readinessStatus === 'Nilai Cukup, Jaga Kejujuran Besok';
  ctx.fillStyle = isReady ? '#3b8526' : isMid ? '#b47d12' : '#a82c2c';
  ctx.fillRect(leftX, bannerY, bannerW, bannerH);

  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.fillRect(leftX, bannerY, bannerW, 4);
  ctx.fillRect(leftX, bannerY, 4, bannerH);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(leftX, bannerY + bannerH - 4, bannerW, 4);
  ctx.fillRect(leftX + bannerW - 4, bannerY, 4, bannerH);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KETERANGAN KESIAPAN UJIAN BESOK:', leftX + 24, bannerY + 32);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 29px "Chakra Petch", sans-serif';
  ctx.fillText(record.readinessStatus, leftX + 24, bannerY + 69);

  // Honesty Box
  const honestyY = bannerY + 114;
  const honestyH = 110;
  ctx.fillStyle = '#e7e1d3';
  ctx.fillRect(leftX, honestyY, bannerW, honestyH);
  ctx.strokeStyle = '#b9ae97';
  ctx.lineWidth = 3;
  ctx.strokeRect(leftX, honestyY, bannerW, honestyH);

  ctx.fillStyle = '#474135';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CATATAN KEJUJURAN & PENGAWASAN:', leftX + 22, honestyY + 32);

  ctx.fillStyle = record.violationCount === 0 ? '#2b6b19' : '#9b1c1c';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  const honestyText =
    record.violationCount === 0
      ? 'BERSIH — 0 pelanggaran terdeteksi selama pengerjaan ujian.'
      : `${record.violationCount} CATATAN — ${record.honestySummary}`;
  const honestyLines = wrapText(ctx, honestyText, bannerW - 44);
  honestyLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, leftX + 22, honestyY + 66 + idx * 26);
  });

  // Footer inside parchment
  ctx.fillStyle = '#645c4c';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  const dateText = new Date(record.submittedAt).toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
  ctx.fillText(`Dicetak otomatis: ${dateText} · Simpan foto ini sebagai cadangan resmi.`, leftX, height - 38);

  return canvas.toDataURL('image/png');
}

export function triggerPngDownload(dataUrl: string, record: SubmissionRecord): void {
  if (!dataUrl) return;
  const safeName = record.studentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `UJIAN-MAUPINTAR-${safeName || 'siswa'}-${record.subjectId}-p${record.attemptNumber}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
