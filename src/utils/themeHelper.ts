import type { PixelBlockTheme, SubjectData } from '../types/exam';

const THEME_CLASS_MAP: Record<PixelBlockTheme, string> = {
  emerald: 'mc-tex-emerald',
  gold: 'mc-tex-gold',
  lapis: 'mc-tex-lapis',
  redstone: 'mc-tex-redstone',
  diamond: 'mc-tex-diamond',
  copper: 'mc-tex-copper',
  oak: 'mc-tex-oak',
  amethyst: 'mc-tex-amethyst',
  moss: 'mc-tex-moss',
  terracotta: 'mc-tex-terracotta',
  quartz: 'mc-tex-quartz',
  obsidian: 'mc-tex-obsidian',
  prismarine: 'mc-tex-prismarine',
  crimson: 'mc-tex-crimson',
  honey: 'mc-tex-honey',
};

export function getPixelBlockThemeClass(theme: PixelBlockTheme): string {
  return THEME_CLASS_MAP[theme] ?? 'mc-tex-emerald';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatStructuredHtml(text: string): string {
  return text
    .split('\n')
    .map((rawLine) => {
      const line = rawLine.trim();
      if (!line) return '<div class="gap-line"></div>';
      if (/^[A-Za-zÀ-ÿ0-9\s/()&,'’\-+–]+:$/.test(line) && line.length <= 65) {
        return `<div class="sub-label">${escapeHtml(line)}</div>`;
      }
      const numMatch = line.match(/^(\d+[.)])\s+(.+)$/);
      if (numMatch) {
        return `<div class="num-row"><span class="num-idx">${escapeHtml(numMatch[1])}</span><span>${escapeHtml(numMatch[2])}</span></div>`;
      }
      const bulletMatch = line.match(/^[-•]\s+(.+)$/);
      if (bulletMatch) {
        return `<div class="num-row"><span class="num-idx">&bull;</span><span>${escapeHtml(bulletMatch[1])}</span></div>`;
      }
      return `<div class="text-row">${escapeHtml(line)}</div>`;
    })
    .join('');
}

export function downloadPrintableStudyHtml(subject: SubjectData): void {
  const chaptersHtml = subject.chapters
    .map((chap) => {
      const pointsHtml = chap.numberedPoints
        .map(
          (pt) => `
          <div class="point-card">
            <h4>${escapeHtml(pt.heading)}</h4>
            <div class="structured-body">${formatStructuredHtml(pt.detail)}</div>
          </div>`
        )
        .join('');

      const tablesHtml = (chap.visualTables || [])
        .map(
          (vt) => `
          <div class="table-block">
            <h4>${escapeHtml(vt.title)}</h4>
            <p class="caption">${escapeHtml(vt.caption)}</p>
            <table>
              <thead>
                <tr>${vt.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${vt.rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${formatStructuredHtml(cell)}</td>`).join('')}</tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
        )
        .join('');

      const examplesHtml = chap.examples
        .map(
          (ex) => `
          <div class="example-box">
            <div class="case-title">${escapeHtml(ex.caseTitle)}</div>
            <p>${escapeHtml(ex.exampleText)}</p>
            <p class="sas-note"><strong>Kunci Soal SAS:</strong> ${escapeHtml(ex.sasApplication)}</p>
          </div>`
        )
        .join('');

      return `
        <section class="chapter">
          <div class="chapter-header">
            <div class="kicker">Bab ${chap.number} dari ${subject.chapters.length}</div>
            <h2>${escapeHtml(chap.title)}</h2>
            <p class="subtitle">${escapeHtml(chap.subtitle)}</p>
          </div>
          <div class="summary-box">
            <strong>Ringkasan Bab ${chap.number}:</strong> ${escapeHtml(chap.summary)}
          </div>
          <h3>Uraian Materi Lengkap</h3>
          ${pointsHtml}
          ${tablesHtml ? `<h3>Tabel &amp; Ringkasan Data</h3>${tablesHtml}` : ''}
          <h3>Contoh Nyata &amp; Penerapan Soal SAS</h3>
          <div class="examples-grid">${examplesHtml}</div>
          <div class="golden-rule">
            <strong>${escapeHtml(chap.goldenRuleTitle)}:</strong> ${escapeHtml(chap.goldenRuleText)}
          </div>
        </section>`;
    })
    .join('');

  const quickHtml = subject.quickReviewPoints
    .map((p, i) => `<li><strong>0${i + 1}.</strong> ${escapeHtml(p)}</li>`)
    .join('');

  const rulesHtml = subject.coreRules
    .map(
      (r) =>
        `<div class="rule-item"><strong>${escapeHtml(r.title)}:</strong> ${escapeHtml(r.rule)}</div>`
    )
    .join('');

  const tipsHtml = subject.sasTips
    .map(
      (t) => `<div class="tip-item"><strong>${escapeHtml(t.title)}:</strong> ${escapeHtml(t.tip)}</div>`
    )
    .join('');

  const sourcesHtml = subject.officialSources
    .map(
      (s) =>
        `<li><strong>${escapeHtml(s.title)}</strong> (${escapeHtml(s.publisher)}) — <a href="${escapeHtml(s.url)}">${escapeHtml(s.url)}</a><br/><span>${escapeHtml(s.description)}</span></li>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Printout Materi ${escapeHtml(subject.name)} — MauPintar Kelas 7</title>
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    body { font-family: Arial, Helvetica, sans-serif; color: #181a1f; font-size: 11pt; line-height: 1.0; max-width: 860px; margin: 0 auto; padding: 12px; }
    p, li, div, span, label { font-size: 11pt; line-height: 1.0; }
    .doc-banner { border: 2px solid #181a1f; padding: 10px 14px; background: #f4f1ea; margin-bottom: 12px; }
    .doc-banner h1 { margin: 3px 0; font-size: 16pt; line-height: 1.1; font-weight: bold; }
    .doc-banner .meta { font-size: 9pt; color: #3b8526; font-weight: bold; line-height: 1.0; }
    .chapter { border: 1.5px solid #181a1f; padding: 10px; margin-bottom: 12px; page-break-inside: avoid; }
    .chapter-header { border-bottom: 1.5px solid #cfc6b2; padding-bottom: 6px; margin-bottom: 8px; }
    .chapter-header h2 { margin: 2px 0; font-size: 13pt; line-height: 1.1; font-weight: bold; }
    .kicker { font-size: 9pt; color: #3b8526; font-weight: bold; line-height: 1.0; }
    .subtitle { margin: 0; font-size: 9.5pt; color: #4a4337; line-height: 1.1; }
    .summary-box { background: #f4f1ea; border: 1px solid #9f9682; padding: 6px 10px; margin-bottom: 8px; font-size: 11pt; line-height: 1.0; }
    h3 { font-size: 11.5pt; margin: 8px 0 5px; border-bottom: 1px solid #d8d0be; padding-bottom: 2px; line-height: 1.1; font-weight: bold; }
    .point-card { border: 1px solid #c7beaa; padding: 6px 8px; margin-bottom: 5px; font-size: 11pt; line-height: 1.0; }
    .point-card h4 { margin: 0 0 2px; font-size: 11pt; font-weight: bold; line-height: 1.0; }
    .point-card p, .structured-body { margin: 0; font-size: 11pt; line-height: 1.0; }
    .sub-label { font-weight: bold; color: #1c4b14; margin-top: 3px; font-size: 11pt; line-height: 1.0; }
    .num-row { display: flex; gap: 4px; padding-left: 4px; margin-top: 1px; font-size: 11pt; line-height: 1.0; }
    .num-idx { font-weight: bold; color: #235715; }
    .text-row { font-size: 11pt; line-height: 1.0; }
    .gap-line { height: 3px; }
    .table-block { margin-bottom: 10px; }
    .table-block h4 { margin: 0 0 3px; font-size: 11.5pt; font-weight: bold; line-height: 1.1; }
    .caption { margin: 0 0 4px; font-size: 8.5pt; color: #4a4337; line-height: 1.0; }
    table { width: 100%; border-collapse: collapse; font-size: 11pt; line-height: 1.0; margin-bottom: 8px; }
    th, td { border: 1px solid #181a1f; padding: 4px 6px; text-align: left; font-size: 11pt; line-height: 1.0; vertical-align: top; }
    th { background: #181a1f; color: #ffd84d; font-size: 11pt; font-weight: bold; }
    .examples-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .example-box { background: #faf7ef; border: 1px solid #b8ae97; padding: 6px 8px; font-size: 11pt; line-height: 1.0; }
    .case-title { font-weight: bold; color: #3b8526; margin-bottom: 2px; font-size: 11pt; line-height: 1.0; }
    .sas-note { border-top: 1px solid #cfc6b2; padding-top: 3px; margin-top: 4px; font-size: 11pt; line-height: 1.0; }
    .golden-rule { background: #181a1f; color: #f4f1ea; padding: 8px 10px; margin-top: 8px; font-size: 11pt; line-height: 1.0; }
    .golden-rule strong { color: #ffd84d; }
    .rule-item, .tip-item { border: 1px solid #c7beaa; padding: 6px 8px; margin-bottom: 4px; font-size: 11pt; line-height: 1.0; }
    ul { padding-left: 16px; font-size: 11pt; line-height: 1.0; margin: 4px 0; }
    li { margin-bottom: 3px; font-size: 11pt; line-height: 1.0; }
    .print-actions { margin-bottom: 12px; }
    @media print { .print-actions { display: none; } }
  </style>
</head>
<body>
  <div class="print-actions">
    <button onclick="window.print()" style="padding:8px 14px;font-weight:bold;cursor:pointer;">Cetak / Simpan PDF Sekarang</button>
  </div>
  <div class="doc-banner">
    <div class="meta">SAS PINTAR · MAUPINTAR BIMBINGAN BELAJAR · KELAS 7 SMP KURIKULUM MERDEKA (SEMESTER GANJIL)</div>
    <h1>Materi Lengkap: ${escapeHtml(subject.name)}</h1>
    <p style="margin:4px 0 0;font-size:13px;">${escapeHtml(subject.description)}</p>
  </div>
  ${chaptersHtml}
  <section class="chapter">
    <h2>Rangkuman Kilat, Rumus Inti, Trik SAS &amp; Sumber Buku</h2>
    <h3>Rangkuman Kilat Poin Wajib Hafal</h3>
    <ul>${quickHtml}</ul>
    <h3>Rumus &amp; Aturan Inti</h3>
    ${rulesHtml}
    <h3>Pola Pikir &amp; Trik Menjawab Soal SAS</h3>
    ${tipsHtml}
    <h3>Sumber Buku Paket &amp; Artikel Resmi</h3>
    <ul>${sourcesHtml}</ul>
  </section>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Materi-Lengkap-${subject.id}-MauPintar.html`;
  document.body.appendChild(link);
  link.click();
  window.setTimeout(() => {
    if (link.parentNode) link.parentNode.removeChild(link);
    URL.revokeObjectURL(url);
  }, 2000);
}
