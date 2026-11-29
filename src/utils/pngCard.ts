import type { SubmissionRecord } from '../types/exam';
import { computeCardSealDigest } from './securitySeal';

export interface GeneratedScoreCard {
  dataUrl: string;
  blob: Blob | null;
  filename: string;
  sealCode: string;
}

const LOGO_SRC = '/assets/aistudio/logo_maupintar_282e2273.png';
let cachedLogoPromise: Promise<HTMLImageElement | null> | null = null;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function preloadMauPintarLogo(): Promise<HTMLImageElement | null> {
  if (!cachedLogoPromise) {
    cachedLogoPromise = loadImage(LOGO_SRC).then((img) => {
      if (!img) cachedLogoPromise = null;
      return img;
    });
  }
  return cachedLogoPromise;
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

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  startAngle: number,
  totalSpanAngle: number,
  reverseBottom = false
) {
  const chars = text.split('');
  if (chars.length === 0) return;
  const step = totalSpanAngle / Math.max(1, chars.length - 1);

  chars.forEach((ch, idx) => {
    const angle = startAngle + idx * step;
    ctx.save();
    ctx.rotate(angle);
    if (reverseBottom) {
      ctx.translate(0, radius);
      ctx.rotate(Math.PI);
      ctx.fillText(ch, 0, 0);
    } else {
      ctx.translate(0, -radius);
      ctx.fillText(ch, 0, 0);
    }
    ctx.restore();
  });
}

function drawOfficialMauPintarStamp(
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement | null,
  centerX: number,
  centerY: number,
  sealCode: string,
  timeText: string
) {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate((-11 * Math.PI) / 180);

  const outerR = 112;
  const innerR = 76;

  // Translucent cream/gold halo behind stamp so overlapping edges look authentic
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.arc(0, 0, outerR + 4, 0, Math.PI * 2);
  ctx.fillStyle = '#fff9e6';
  ctx.fill();
  ctx.restore();

  // Outer serrated gear-like seal border (anti-AI edge complexity)
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.strokeStyle = '#1b3b8c';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  const teeth = 48;
  for (let i = 0; i <= teeth; i++) {
    const ang = (i / teeth) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : outerR - 5;
    const x = Math.cos(ang) * r;
    const y = Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Concentric double security rings
  ctx.strokeStyle = '#b91c1c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, outerR - 9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#1b3b8c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, innerR, 0, Math.PI * 2);
  ctx.stroke();

  // Gold dashed ring
  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#c48a0c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, innerR + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Curved Stamp Text (Top & Bottom arcs)
  ctx.fillStyle = '#1b3b8c';
  ctx.font = 'bold 12px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  drawCurvedText(
    ctx,
    '★ STEMPEL RESMI MAUPINTAR ★',
    (outerR - 9 + innerR) / 2,
    -Math.PI * 0.42,
    Math.PI * 0.84,
    false
  );

  ctx.fillStyle = '#991b1b';
  ctx.font = 'bold 11px "Chakra Petch", sans-serif';
  drawCurvedText(
    ctx,
    'DOKUMEN ASLI · ANTI EDIT AI',
    (outerR - 9 + innerR) / 2 + 1,
    Math.PI * 0.41,
    -Math.PI * 0.82,
    true
  );

  // Center clipped MauPintar Logo inside stamp medallion
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, innerR - 6, 0, Math.PI * 2);
    ctx.clip();
    ctx.globalAlpha = 0.86;
    const size = (innerR - 6) * 2;
    ctx.drawImage(logo, -size / 2, -size / 2, size, size);
    ctx.restore();
  }

  // Embossed horizontal verification ribbon across bottom-center of stamp
  const ribbonW = 216;
  const ribbonH = 34;
  const ribbonY = 44;
  ctx.globalAlpha = 0.92;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(-ribbonW / 2, ribbonY, ribbonW, ribbonH);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.strokeRect(-ribbonW / 2, ribbonY, ribbonW, ribbonH);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 11px "JetBrains Mono", monospace';
  ctx.fillText(`SAH · ${sealCode}`, 0, ribbonY + 12);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.fillText(timeText, 0, ribbonY + 25);

  ctx.restore();
}

export function buildCardFilename(record: SubmissionRecord): string {
  const safeName = record.studentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `UJIAN-MAUPINTAR-${safeName || 'siswa'}-${record.subjectId}-p${record.attemptNumber}.png`;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof canvas.toBlob !== 'function') {
      resolve(null);
      return;
    }
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function generateBackupScoreCardPng(
  record: SubmissionRecord
): Promise<GeneratedScoreCard> {
  const width = 1200;
  const height = 820;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const filename = buildCardFilename(record);

  const digest = computeCardSealDigest({
    sessionId: record.sessionId,
    studentName: record.studentName,
    subjectId: record.subjectId,
    score: record.score,
    correctCount: record.correctCount,
    totalQuestions: record.totalQuestions,
    attemptNumber: record.attemptNumber,
    violationCount: record.violationCount,
    submittedAt: record.submittedAt,
  });
  const sealCode = record.sealCode || digest.sealCode;

  if (!ctx) {
    return { dataUrl: '', blob: null, filename, sealCode };
  }

  const logo = await preloadMauPintarLogo();

  // Outer dark obsidian frame
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(0, 0, width, height);

  // MCPE Header Band
  const headerH = 148;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(16, 16, width - 32, headerH);

  // Grass & Dirt pixel strip at bottom of header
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

  // Security Layer 1: Diagonal Guilloche Micro-Grid + Tiled MauPintar Logo Watermark
  ctx.save();
  ctx.beginPath();
  ctx.rect(22, bodyY + 6, width - 44, bodyH - 12);
  ctx.clip();

  // Fine diagonal security cross-hatch lines
  ctx.strokeStyle = 'rgba(59, 133, 38, 0.065)';
  ctx.lineWidth = 1;
  for (let x = -height; x < width + height; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, bodyY);
    ctx.lineTo(x + bodyH * 0.7, bodyY + bodyH);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(180, 125, 18, 0.055)';
  for (let x = -height; x < width + height; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x + bodyH * 0.6, bodyY);
    ctx.lineTo(x, bodyY + bodyH);
    ctx.stroke();
  }

  // Repeating rotated MauPintar mini-logos + data-bound micro-watermark text
  const wmLine = `MAUPINTAR ASLI · ${record.studentName.toUpperCase().slice(0, 24)} · NILAI:${record.score} · ${sealCode}`;
  let tileIndex = 0;
  for (let wy = bodyY + 50; wy < height - 10; wy += 135) {
    for (let wx = 40; wx < width - 20; wx += 260) {
      ctx.save();
      ctx.translate(wx + (tileIndex % 2 === 0 ? 0 : 70), wy);
      ctx.rotate((-22 * Math.PI) / 180);
      if (logo && tileIndex % 2 === 0) {
        ctx.globalAlpha = 0.08;
        ctx.drawImage(logo, -34, -34, 68, 68);
      } else {
        ctx.globalAlpha = 0.095;
        ctx.fillStyle = '#3b414f';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(wmLine, 0, 0);
      }
      ctx.restore();
      tileIndex++;
    }
  }
  ctx.restore();

  // Sharp 4-side bevel on parchment
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(16, bodyY, width - 32, 6);
  ctx.fillRect(16, bodyY, 6, bodyH);
  ctx.fillStyle = '#bfb6a2';
  ctx.fillRect(16, bodyY + bodyH - 6, width - 32, 6);
  ctx.fillRect(width - 22, bodyY, 6, bodyH);

  // Header Logo
  if (logo) {
    ctx.drawImage(logo, 44, 34, 108, 108);
  }

  // Header Title
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 42px "Chakra Petch", sans-serif';
  ctx.fillText('UJIAN MAU PINTAR', 174, 76);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 21px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Kartu Bukti Nilai & Kejujuran · SAS Kelas 7 SMP (Kurikulum Merdeka)', 174, 110);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText(`ID Sesi: ${record.sessionId} · Kode Segel: ${sealCode}`, 174, 142);

  // Score Box on right side of parchment
  const scoreBoxX = 816;
  const scoreBoxY = bodyY + 34;
  const scoreBoxW = 332;
  const scoreBoxH = 248;
  ctx.fillStyle = '#1e2128';
  ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH);

  // Translucent MauPintar logo guard inside score slot (anti-AI tamper protection on digits)
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(scoreBoxX + 6, scoreBoxY + 6, scoreBoxW - 12, scoreBoxH - 12);
    ctx.clip();
    ctx.globalAlpha = 0.16;
    ctx.drawImage(logo, scoreBoxX + scoreBoxW - 148, scoreBoxY + 18, 136, 136);
    ctx.restore();
  }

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
  ctx.fillText('NILAI AKHIR', scoreBoxX + scoreBoxW / 2, scoreBoxY + 40);

  ctx.fillStyle = record.score >= 80 ? '#6ee760' : record.score >= 65 ? '#ffd84d' : '#ff7b7b';
  ctx.font = 'bold 96px "JetBrains Mono", monospace';
  ctx.fillText(String(record.score), scoreBoxX + scoreBoxW / 2, scoreBoxY + 142);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    `Benar ${record.correctCount} dari ${record.totalQuestions} Soal`,
    scoreBoxX + scoreBoxW / 2,
    scoreBoxY + 186
  );

  // Data-bound micro security strip inside score box
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText(
    `SAH:${record.score} | P-${record.attemptNumber} | PEL:${record.violationCount} | ${sealCode}`,
    scoreBoxX + scoreBoxW / 2,
    scoreBoxY + 222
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
  drawRow(
    'MATA PELAJARAN',
    `${record.subjectName} · ${record.mode === 'full' ? 'Simulasi Penuh' : 'Latihan Cepat'}`
  );
  drawRow('PERCOBAAN KE', `Percobaan ke-${record.attemptNumber} untuk mapel ini`);

  // Readiness Banner Box
  const bannerY = bodyY + 308;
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
  ctx.font = 'bold 28px "Chakra Petch", sans-serif';
  ctx.fillText(record.readinessStatus, leftX + 24, bannerY + 69);

  // Honesty Box (narrowed slightly on right to make room for official 9x9 verification matrix)
  const honestyY = bannerY + 112;
  const honestyH = 112;
  const matrixPanelW = 148;
  const honestyW = bannerW - matrixPanelW - 14;
  ctx.fillStyle = '#e7e1d3';
  ctx.fillRect(leftX, honestyY, honestyW, honestyH);
  ctx.strokeStyle = '#b9ae97';
  ctx.lineWidth = 3;
  ctx.strokeRect(leftX, honestyY, honestyW, honestyH);

  ctx.fillStyle = '#474135';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CATATAN KEJUJURAN & PENGAWASAN:', leftX + 22, honestyY + 32);

  ctx.fillStyle = record.violationCount === 0 ? '#2b6b19' : '#9b1c1c';
  ctx.font = 'bold 21px "Plus Jakarta Sans", sans-serif';
  const honestyText =
    record.violationCount === 0
      ? 'BERSIH — 0 pelanggaran terdeteksi selama pengerjaan ujian.'
      : `${record.violationCount} CATATAN — ${record.honestySummary}`;
  const honestyLines = wrapText(ctx, honestyText, honestyW - 44);
  honestyLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, leftX + 22, honestyY + 66 + idx * 26);
  });

  // Security Layer 4: Deterministic 9x9 MCPE Pixel Verification Matrix Box
  const matrixBoxX = leftX + honestyW + 14;
  const matrixBoxY = honestyY;
  ctx.fillStyle = '#181a1f';
  ctx.fillRect(matrixBoxX, matrixBoxY, matrixPanelW, honestyH);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.strokeRect(matrixBoxX, matrixBoxY, matrixPanelW, honestyH);

  const cellSize = 9;
  const matrixSize = cellSize * 9;
  const matrixStartX = matrixBoxX + (matrixPanelW - matrixSize) / 2;
  const matrixStartY = matrixBoxY + 12;

  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(matrixStartX - 4, matrixStartY - 4, matrixSize + 8, matrixSize + 8);
  digest.matrix9x9.forEach((row, r) => {
    row.forEach((on, c) => {
      ctx.fillStyle = on ? '#181a1f' : '#e7e1d3';
      ctx.fillRect(matrixStartX + c * cellSize, matrixStartY + r * cellSize, cellSize, cellSize);
    });
  });

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(sealCode, matrixBoxX + matrixPanelW / 2, matrixBoxY + honestyH - 7);
  ctx.textAlign = 'left';

  // Security Layer 2: Official Circular MauPintar Seal Stamp overlapping Score Box corner + Readiness edge!
  const submittedDate = new Date(record.submittedAt);
  const stampTime = submittedDate.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  drawOfficialMauPintarStamp(
    ctx,
    logo,
    804,
    bodyY + 286,
    sealCode,
    `${stampTime} WIB`
  );

  // Footer inside parchment
  ctx.fillStyle = '#474135';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  const dateText = submittedDate.toLocaleString('id-ID', {
    dateStyle: 'long',
    timeStyle: 'short',
  });
  ctx.fillText(
    `Dicetak otomatis: ${dateText} · Segel Anti-Edit: ${sealCode} · Cek keaslian di Panel Guru.`,
    leftX,
    height - 38
  );

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await canvasToPngBlob(canvas);

  return { dataUrl, blob, filename, sealCode };
}

export function triggerPngDownload(card: GeneratedScoreCard): boolean {
  if (!card.dataUrl && !card.blob) return false;
  try {
    const link = document.createElement('a');
    link.style.display = 'none';
    link.rel = 'noopener';
    link.download = card.filename;

    let objectUrl: string | null = null;
    if (card.blob) {
      objectUrl = URL.createObjectURL(card.blob);
      link.href = objectUrl;
    } else {
      link.href = card.dataUrl;
    }

    document.body.appendChild(link);
    link.click();

    // Delay cleanup so mobile Android/iOS download managers finish reading the Blob URL
    window.setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 2000);

    if (objectUrl) {
      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl!);
      }, 60_000);
    }
    return true;
  } catch {
    return false;
  }
}

export function canShareScoreCardFile(card: GeneratedScoreCard | null): boolean {
  if (!card?.blob || typeof navigator === 'undefined') return false;
  if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
    return false;
  }
  try {
    const file = new File([card.blob], card.filename, { type: 'image/png' });
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export async function shareScoreCardToPhone(
  card: GeneratedScoreCard,
  record: SubmissionRecord
): Promise<'shared' | 'cancelled' | 'unsupported'> {
  if (!card.blob || typeof navigator.share !== 'function') {
    return 'unsupported';
  }
  try {
    const file = new File([card.blob], card.filename, { type: 'image/png' });
    if (typeof navigator.canShare === 'function' && !navigator.canShare({ files: [file] })) {
      return 'unsupported';
    }
    await navigator.share({
      files: [file],
      title: `UJIAN MAU PINTAR — ${record.studentName}`,
      text: `Bukti Nilai SAS ${record.subjectName}: ${record.score}/100 (Segel ${card.sealCode})`,
    });
    return 'shared';
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'cancelled';
    }
    return 'unsupported';
  }
}
