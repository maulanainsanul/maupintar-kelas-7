import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { SubjectData } from '../types/exam';

type Rgb = [number, number, number];

const THEME_RGB: Record<SubjectData['pixelBlockTheme'], Rgb> = {
  emerald: [59, 133, 38],
  gold: [176, 125, 16],
  lapis: [40, 82, 168],
  redstone: [168, 42, 42],
  diamond: [26, 138, 134],
  copper: [168, 86, 46],
  oak: [130, 92, 48],
  amethyst: [115, 62, 166],
  moss: [74, 118, 44],
  terracotta: [160, 74, 52],
  quartz: [100, 108, 122],
  obsidian: [58, 48, 84],
  prismarine: [31, 111, 120],
  crimson: [130, 34, 56],
  honey: [181, 108, 22],
};

const DARK_INK: Rgb = [24, 26, 31];
const MUTED_INK: Rgb = [74, 67, 55];
const PARCHMENT_BG: Rgb = [248, 245, 236];
const GOLD_BG: Rgb = [255, 247, 214];
const BORDER_INK: Rgb = [180, 170, 148];

/**
 * Normalizes non-WinAnsi Unicode glyphs (Arabic script, Greek math symbols,
 * arrows, curly quotes) so jsPDF built-in Helvetica renders crisply with zero tofu boxes.
 */
export function sanitizePdfText(raw: string): string {
  if (!raw) return '';
  let s = raw
    .replace(/ت ث د ذ ر ز س ش ص ض ط ظ ل ن/g, 'ta, tsa, dal, dzal, ra, zai, sin, syin, shad, dhad, tha, zha, lam, nun')
    .replace(/ا ب غ ح ج ك و خ ف ع ق ي م هـ/g, "alif, ba, ghain, ha, jim, kaf, wau, kha, fa, ain, qaf, ya, mim, ha'")
    .replace(/الرَّسُوْلَ/g, 'ar-rasuula')
    .replace(/الشَّمْسُ/g, 'asy-syamsu')
    .replace(/الْاَمْرِ/g, 'al-amri')
    .replace(/الْيَوْمِ الْاٰخِرِ/g, 'al-yaumil-aakhiri')
    .replace(/الْيَوْمِ/g, 'al-yaumi')
    .replace(/الْكِتٰبَ/g, 'al-kitaaba')
    .replace(/\(ال\)/g, '(Alif Lam / al-)')
    .replace(/ال/g, 'Alif Lam')
    .replace(/\(ّ\)/g, '(tasydid)')
    .replace(/\(ْ\)/g, '(sukun)')
    .replace(/[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+/g, ' ')
    .replace(/[\u2013\u2014]/g, ' - ')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2260/g, '!=')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u03C1/g, 'rho')
    .replace(/\u0394/g, 'Delta')
    .replace(/\u03B1/g, 'alfa')
    .replace(/\u03B2/g, 'beta')
    .replace(/\u03A3/g, 'Sigma')
    .replace(/\u207F/g, '^n')
    .replace(/\u2080/g, '0')
    .replace(/\u2081/g, '1')
    .replace(/\u2082/g, '2')
    .replace(/\u2083/g, '3')
    .replace(/\u2084/g, '4')
    .replace(/[\u0100\u0101]/g, 'a')
    .replace(/[\u012A\u012B]/g, 'i')
    .replace(/[\u016A\u016B]/g, 'u')
    .replace(/[\u1E24\u1E25]/g, 'h')
    .replace(/[\u1E62\u1E63]/g, 'sh')
    .replace(/[\u1E0C\u1E0D]/g, 'dh')
    .replace(/[\u1E6C\u1E6D]/g, 'th')
    .replace(/[\u1E92\u1E93]/g, 'zh')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00F7/g, ':')
    .replace(/\(\s*-\s*/g, '(')
    .replace(/\(\s*\)/g, '')
    .replace(/[^\S\n]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Keep safe Latin-1 printable characters (32..255)
  s = Array.from(s)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 10 || (code >= 32 && code <= 255);
    })
    .join('');
  return s;
}

function drawFooter(
  doc: jsPDF,
  subject: SubjectData,
  localPage: 1 | 2,
  globalPage: number
) {
  const pageW = 210;
  doc.setDrawColor(...BORDER_INK);
  doc.setLineWidth(0.25);
  doc.line(10, 287.5, pageW - 10, 287.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED_INK);
  doc.text(
    sanitizePdfText(`MauPintar Bimbingan Belajar | SAS Ganjil Kelas 7 · ${subject.shortName} (${subject.code})`),
    10,
    291.5
  );
  doc.text(`Hal. Mapel ${localPage}/2  (Berkas #${globalPage})`, pageW - 10, 291.5, {
    align: 'right',
  });
}

function measureChaptersHeight(
  doc: jsPDF,
  subject: SubjectData,
  fontPt: number,
  detailMaxChars: number
): number {
  const lineH = fontPt * 0.415;
  let y = 37;
  for (const chap of subject.chapters) {
    y += 6.2; // chapter header bar
    const sumText = sanitizePdfText(`Ringkasan: ${chap.summary}`);
    doc.setFontSize(fontPt);
    const sumLines = doc.splitTextToSize(sumText, 184) as string[];
    y += sumLines.length * lineH + 2.0;

    for (const pt of chap.numberedPoints) {
      let detail = sanitizePdfText(pt.detail);
      if (detailMaxChars > 0 && detail.length > detailMaxChars) {
        detail = detail.slice(0, detailMaxChars - 3).trimEnd() + '...';
      }
      const sep = detail.includes('\n') ? '\n' : ' ';
      const lineStr = sanitizePdfText(`${pt.heading}:${sep}${detail}`);
      const wrapped = doc.splitTextToSize(lineStr, 184) as string[];
      y += wrapped.length * lineH + 1.05;
    }

    const goldStr = sanitizePdfText(`${chap.goldenRuleTitle}: ${chap.goldenRuleText}`);
    const goldLines = doc.splitTextToSize(goldStr, 182) as string[];
    y += goldLines.length * (fontPt * 0.4) + 4.6;
  }
  return y;
}

function renderSubjectPageOne(doc: jsPDF, subject: SubjectData, globalPage: number) {
  const accent = THEME_RGB[subject.pixelBlockTheme] ?? THEME_RGB.emerald;

  // Top Header Banner (y = 10..27)
  doc.setFillColor(...accent);
  doc.rect(10, 10, 190, 16, 'F');
  doc.setDrawColor(...DARK_INK);
  doc.setLineWidth(0.45);
  doc.rect(10, 10, 190, 16, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 244, 194);
  doc.text(
    sanitizePdfText(`${subject.code} · ${subject.grade} · ${subject.curriculum} · HALAMAN 1/2`),
    13,
    15
  );
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text(sanitizePdfText(`MATERI INTI: ${subject.name.toUpperCase()}`), 13, 22.5);

  doc.setFontSize(7.5);
  doc.setTextColor(255, 216, 77);
  doc.text('SAS PINTAR · MAUPINTAR', 197, 15, { align: 'right' });

  // Intro Description Strip (y = 27.5..35)
  doc.setFillColor(...PARCHMENT_BG);
  doc.rect(10, 27.5, 190, 7.5, 'F');
  doc.setDrawColor(...BORDER_INK);
  doc.setLineWidth(0.25);
  doc.rect(10, 27.5, 190, 7.5, 'S');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.3);
  doc.setTextColor(...MUTED_INK);
  const descLines = (doc.splitTextToSize(sanitizePdfText(subject.description), 184) as string[]).slice(0, 2);
  doc.text(descLines, 13, 31.2);

  // Pick optimal font & detail cap so ALL chapters fit strictly within y <= 283.5
  const attempts: [number, number][] = [
    [7.4, 0],
    [7.0, 0],
    [6.7, 0],
    [6.4, 0],
    [6.1, 460],
    [5.9, 360],
    [5.6, 260],
    [5.3, 200],
    [5.0, 160],
    [4.8, 125],
  ];
  let chosenFont = 4.8;
  let chosenCap = 125;
  for (const [f, cap] of attempts) {
    if (measureChaptersHeight(doc, subject, f, cap) <= 283.5) {
      chosenFont = f;
      chosenCap = cap;
      break;
    }
  }

  const lineH = chosenFont * 0.415;
  let y = 37;

  for (const chap of subject.chapters) {
    if (y > 276) break;

    // Chapter Header Bar
    doc.setFillColor(...DARK_INK);
    doc.rect(10, y, 190, 5.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(255, 216, 77);
    doc.text(sanitizePdfText(`BAB ${chap.number}: ${chap.title}`), 12.5, y + 3.7);
    y += 6.2;

    // Summary
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(chosenFont);
    doc.setTextColor(...MUTED_INK);
    const sumLines = doc.splitTextToSize(sanitizePdfText(`Ringkasan: ${chap.summary}`), 184) as string[];
    doc.text(sumLines, 13, y + chosenFont * 0.35);
    y += sumLines.length * lineH + 1.8;

    // Numbered points
    for (const pt of chap.numberedPoints) {
      if (y > 277) break;
      let detail = sanitizePdfText(pt.detail);
      if (chosenCap > 0 && detail.length > chosenCap) {
        detail = detail.slice(0, chosenCap - 3).trimEnd() + '...';
      }
      const hasNewline = detail.includes('\n');
      const head = sanitizePdfText(hasNewline ? `${pt.heading}:` : `${pt.heading}: `);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(chosenFont);
      const allLines = doc.splitTextToSize(hasNewline ? `${head}\n${detail}` : `${head}${detail}`, 184) as string[];
      // Draw line by line, bolding heading on first line
      doc.setTextColor(...DARK_INK);
      const firstLine = allLines[0] ?? '';
      if (firstLine.startsWith(head)) {
        doc.setFont('helvetica', 'bold');
        doc.text(head, 13, y + chosenFont * 0.35);
        const headW = doc.getTextWidth(head);
        doc.setFont('helvetica', 'normal');
        doc.text(firstLine.slice(head.length), 13 + headW, y + chosenFont * 0.35);
      } else {
        doc.setFont('helvetica', 'normal');
        doc.text(firstLine, 13, y + chosenFont * 0.35);
      }
      if (allLines.length > 1) {
        doc.setFont('helvetica', 'normal');
        for (let li = 1; li < allLines.length; li++) {
          doc.text(allLines[li], 13, y + chosenFont * 0.35 + li * lineH);
        }
      }
      y += allLines.length * lineH + 1.0;
    }

    // Golden Rule Box
    if (y <= 278) {
      const goldStr = sanitizePdfText(`${chap.goldenRuleTitle}: ${chap.goldenRuleText}`);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(chosenFont);
      const goldLines = doc.splitTextToSize(goldStr, 182) as string[];
      const boxH = goldLines.length * (chosenFont * 0.4) + 2.8;
      if (y + boxH <= 285.5) {
        doc.setFillColor(...GOLD_BG);
        doc.rect(10, y, 190, boxH, 'F');
        doc.setDrawColor(...accent);
        doc.setLineWidth(0.35);
        doc.rect(10, y, 190, boxH, 'S');
        doc.setTextColor(...DARK_INK);
        doc.text(goldLines, 12.5, y + chosenFont * 0.38 + 1.1);
        y += boxH + 1.6;
      }
    }
  }

  // If vertical room remains on Page 1, render concrete SAS Examples & Applications
  if (y < 252) {
    y += 1.5;
    doc.setFillColor(...accent);
    doc.rect(10, y, 190, 5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text('CONTOH NYATA & PENERAPAN SOAL SAS', 12.5, y + 3.5);
    y += 6.2;

    const exFont = 6.9;
    const exLineH = exFont * 0.41;
    doc.setFontSize(exFont);
    for (const chap of subject.chapters) {
      for (const ex of chap.examples) {
        const lineTxt = sanitizePdfText(
          `[Bab ${chap.number} - ${ex.caseTitle}] ${ex.exampleText} | Kunci SAS: ${ex.sasApplication}`
        );
        const lines = doc.splitTextToSize(lineTxt, 184) as string[];
        if (y + lines.length * exLineH + 1.5 > 285) break;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...DARK_INK);
        doc.text(lines, 12.5, y + exFont * 0.35);
        y += lines.length * exLineH + 1.3;
      }
    }
  }

  drawFooter(doc, subject, 1, globalPage);
}

function measureBottomSectionHeight(
  doc: jsPDF,
  subject: SubjectData,
  fontPt: number
): number {
  const lineH = fontPt * 0.41;
  doc.setFontSize(fontPt);
  let h = 5.5; // section header

  // Quick review 2 columns
  const qrRows = Math.ceil(subject.quickReviewPoints.length / 2);
  let qrHeight = 0;
  for (let r = 0; r < qrRows; r++) {
    const left = subject.quickReviewPoints[r * 2] ?? '';
    const right = subject.quickReviewPoints[r * 2 + 1] ?? '';
    const lLines = (doc.splitTextToSize(sanitizePdfText(`${r * 2 + 1}. ${left}`), 90) as string[]).length;
    const rLines = right
      ? (doc.splitTextToSize(sanitizePdfText(`${r * 2 + 2}. ${right}`), 90) as string[]).length
      : 0;
    qrHeight += Math.max(lLines, rLines) * lineH + 1.1;
  }
  h += qrHeight + 5.5;

  // Core Rules (left col 92mm) vs SAS Tips (right col 92mm)
  let leftH = 5;
  for (const cr of subject.coreRules) {
    const lines = doc.splitTextToSize(sanitizePdfText(`${cr.title}: ${cr.rule}`), 90) as string[];
    leftH += lines.length * lineH + 1.2;
  }
  let rightH = 5;
  for (const tp of subject.sasTips) {
    const lines = doc.splitTextToSize(sanitizePdfText(`${tp.title}: ${tp.tip}`), 90) as string[];
    rightH += lines.length * lineH + 1.2;
  }
  h += Math.max(leftH, rightH) + 3.5;

  // Official Sources box
  h += 5 + subject.officialSources.length * 4.5 + 3;
  return h;
}

function renderSubjectPageTwo(doc: jsPDF, subject: SubjectData, globalPage: number) {
  const accent = THEME_RGB[subject.pixelBlockTheme] ?? THEME_RGB.emerald;

  // Page 2 Header Bar
  doc.setFillColor(...DARK_INK);
  doc.rect(10, 10, 190, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(255, 216, 77);
  doc.text(
    sanitizePdfText(`${subject.shortName.toUpperCase()} — TABEL RINGKAS, HAFALAN WAJIB, TRIK SAS & SUMBER RESMI`),
    13,
    16.2
  );
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('HAL. 2/2', 197, 16.2, { align: 'right' });

  let y = 22;

  // Gather all visual tables from chapters
  const allTables = subject.chapters.flatMap((c) =>
    (c.visualTables ?? []).map((vt) => ({ chapNum: c.number, vt }))
  );

  // Measure bottom summary block first so we know max height left for tables
  let bottomFont = 7.0;
  let bottomH = measureBottomSectionHeight(doc, subject, bottomFont);
  if (bottomH > 125) {
    bottomFont = 6.4;
    bottomH = measureBottomSectionHeight(doc, subject, bottomFont);
  }
  const tablesMaxY = Math.max(95, 284 - bottomH);

  // Render visual tables via autoTable strictly inside [y .. tablesMaxY]
  const tableFont = allTables.length >= 3 ? 6.6 : 7.1;
  const tablePad = allTables.length >= 3 ? 1.0 : 1.3;

  for (const item of allTables) {
    if (y + 18 > tablesMaxY) break;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...DARK_INK);
    doc.text(
      sanitizePdfText(`Tabel Bab ${item.chapNum}: ${item.vt.title}`),
      10,
      y + 3
    );
    y += 4.3;

    // Limit rows dynamically if space is tight
    const availForRows = tablesMaxY - y - 6;
    const estRowH = 4.6;
    const maxRows = Math.max(2, Math.floor(availForRows / estRowH));
    const slicedRows = item.vt.rows.slice(0, maxRows).map((r) => r.map((c) => sanitizePdfText(c)));

    autoTable(doc, {
      startY: y,
      head: [item.vt.headers.map((h) => sanitizePdfText(h))],
      body: slicedRows,
      margin: { left: 10, right: 10, bottom: 297 - tablesMaxY },
      theme: 'grid',
      pageBreak: 'avoid',
      styles: {
        font: 'helvetica',
        fontSize: tableFont,
        cellPadding: tablePad,
        textColor: DARK_INK,
        lineColor: BORDER_INK,
        lineWidth: 0.2,
        overflow: 'linebreak',
      },
      headStyles: {
        fillColor: accent,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: tableFont,
      },
      alternateRowStyles: {
        fillColor: PARCHMENT_BG,
      },
      columnStyles: {
        0: { fontStyle: 'bold' },
      },
    });

    const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? y + 18;
    y = finalY + 3.2;
  }

  // Bottom Section: Quick Review Points
  const lineH = bottomFont * 0.41;
  doc.setFillColor(...accent);
  doc.rect(10, y, 190, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(255, 255, 255);
  doc.text('RANGKUMAN KILAT POIN WAJIB HAFAL (BEKAL 30 SOAL SAS)', 12.5, y + 3.5);
  y += 6.2;

  const qrRows = Math.ceil(subject.quickReviewPoints.length / 2);
  doc.setFontSize(bottomFont);
  for (let r = 0; r < qrRows; r++) {
    const leftTxt = subject.quickReviewPoints[r * 2] ?? '';
    const rightTxt = subject.quickReviewPoints[r * 2 + 1] ?? '';
    const lLines = doc.splitTextToSize(sanitizePdfText(`${r * 2 + 1}. ${leftTxt}`), 91) as string[];
    const rLines = rightTxt
      ? (doc.splitTextToSize(sanitizePdfText(`${r * 2 + 2}. ${rightTxt}`), 91) as string[])
      : [];
    const rowH = Math.max(lLines.length, rLines.length) * lineH + 1.0;
    if (y + rowH > 282) break;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...DARK_INK);
    doc.text(lLines, 11, y + bottomFont * 0.35);
    if (rLines.length > 0) {
      doc.text(rLines, 106, y + bottomFont * 0.35);
    }
    y += rowH;
  }
  y += 2;

  // 2-Column Side by Side: Core Rules (left) & SAS Tips (right)
  const colTopY = y;
  let yLeft = colTopY;
  let yRight = colTopY;

  if (colTopY + 14 <= 280) {
    doc.setFillColor(...DARK_INK);
    doc.rect(10, colTopY, 92, 4.8, 'F');
    doc.rect(108, colTopY, 92, 4.8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 216, 77);
    doc.text('RUMUS & KAIDAH INTI', 12, colTopY + 3.4);
    doc.text('TRIK MENJAWAB SOAL SAS', 110, colTopY + 3.4);

    yLeft += 6.2;
    yRight += 6.2;

    doc.setFontSize(bottomFont);
    for (const cr of subject.coreRules) {
      const str = sanitizePdfText(`• ${cr.title}: ${cr.rule}`);
      const lines = doc.splitTextToSize(str, 90) as string[];
      if (yLeft + lines.length * lineH > 266) break;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...DARK_INK);
      doc.text(lines, 11, yLeft + bottomFont * 0.35);
      yLeft += lines.length * lineH + 1.1;
    }

    for (const tp of subject.sasTips) {
      const str = sanitizePdfText(`• ${tp.title}: ${tp.tip}`);
      const lines = doc.splitTextToSize(str, 90) as string[];
      if (yRight + lines.length * lineH > 266) break;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...DARK_INK);
      doc.text(lines, 109, yRight + bottomFont * 0.35);
      yRight += lines.length * lineH + 1.1;
    }
  }

  // Official Sources Box at bottom (strictly <= 285)
  const srcTop = Math.min(Math.max(yLeft, yRight) + 2, 265);
  if (srcTop <= 280) {
    const boxH = Math.min(285.5 - srcTop, 5.5 + subject.officialSources.length * 4.3);
    doc.setFillColor(...PARCHMENT_BG);
    doc.rect(10, srcTop, 190, boxH, 'F');
    doc.setDrawColor(...DARK_INK);
    doc.setLineWidth(0.3);
    doc.rect(10, srcTop, 190, boxH, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...DARK_INK);
    doc.text('SUMBER RESMI TA 2026/2027 (SIBI EDISI REVISI, RUANGGURU, ZENIUS, & DINDIK SIDOARJO):', 12.5, srcTop + 3.8);

    let sy = srcTop + 7.5;
    doc.setFontSize(6.6);
    for (const src of subject.officialSources) {
      if (sy > 284.5) break;
      const label = sanitizePdfText(`- ${src.title} (${src.publisher}) -> `);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...DARK_INK);
      const maxLabelW = 115;
      const labelTrunc =
        doc.getTextWidth(label) > maxLabelW ? label.slice(0, 68) + '... -> ' : label;
      doc.text(labelTrunc, 12.5, sy);
      const lx = 12.5 + doc.getTextWidth(labelTrunc);
      doc.setTextColor(25, 82, 168);
      const urlShort = src.url.length > 52 ? src.url.slice(0, 52) + '...' : src.url;
      doc.textWithLink(urlShort, lx, sy, { url: src.url });
      sy += 4.1;
    }
  }

  drawFooter(doc, subject, 2, globalPage);
}

/**
 * Generates 1 single A4 PDF containing all subjects, strictly bounded to max 2 pages per subject.
 */
export function buildAllSubjectsStudyPdf(subjects: SubjectData[]): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  subjects.forEach((subject, idx) => {
    if (idx > 0) doc.addPage();
    const startPage = doc.getNumberOfPages();
    renderSubjectPageOne(doc, subject, startPage);

    // Guarantee Page 1 did not spawn any extra page
    while (doc.getNumberOfPages() > startPage) {
      doc.deletePage(doc.getNumberOfPages());
    }

    doc.addPage();
    const pageTwoNum = startPage + 1;
    renderSubjectPageTwo(doc, subject, pageTwoNum);

    // Hard guarantee: NEVER exceed 2 pages for this subject
    while (doc.getNumberOfPages() > pageTwoNum) {
      doc.deletePage(doc.getNumberOfPages());
    }
  });

  return doc;
}

export function downloadAllSubjectsStudyPdf(subjects: SubjectData[]): number {
  const doc = buildAllSubjectsStudyPdf(subjects);
  doc.save('Printout-Seluruh-Materi-SAS-Kelas-7-MauPintar.pdf');
  return doc.getNumberOfPages();
}
