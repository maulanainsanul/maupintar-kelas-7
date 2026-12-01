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

export function downloadPrintableStudyHtml(subject: SubjectData): void {
  const chaptersHtml = subject.chapters
    .map((chap) => {
      const pointsHtml = chap.numberedPoints
        .map(
          (pt) => `
          <div class="point-card">
            <h4>${escapeHtml(pt.heading)}</h4>
            <p>${escapeHtml(pt.detail)}</p>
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
                      `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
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
    @page { size: A4 portrait; margin: 14mm; }
    body { font-family: Arial, Helvetica, sans-serif; color: #181a1f; line-height: 1.55; max-width: 820px; margin: 0 auto; padding: 20px; }
    .doc-banner { border: 3px solid #181a1f; padding: 14px 18px; background: #f4f1ea; margin-bottom: 20px; }
    .doc-banner h1 { margin: 4px 0; font-size: 22px; }
    .doc-banner .meta { font-size: 12px; color: #3b8526; font-weight: bold; }
    .chapter { border: 2px solid #181a1f; padding: 16px; margin-bottom: 20px; page-break-inside: avoid; }
    .chapter-header { border-bottom: 2px solid #cfc6b2; padding-bottom: 8px; margin-bottom: 12px; }
    .chapter-header h2 { margin: 4px 0; font-size: 18px; }
    .kicker { font-size: 12px; color: #3b8526; font-weight: bold; }
    .subtitle { margin: 0; font-size: 13px; color: #4a4337; }
    .summary-box { background: #f4f1ea; border: 1px solid #9f9682; padding: 10px 12px; margin-bottom: 12px; font-size: 13px; }
    h3 { font-size: 15px; margin: 14px 0 8px; border-bottom: 1px solid #d8d0be; padding-bottom: 4px; }
    .point-card { border: 1px solid #c7beaa; padding: 10px 12px; margin-bottom: 8px; }
    .point-card h4 { margin: 0 0 4px; font-size: 14px; }
    .point-card p { margin: 0; font-size: 13px; }
    .table-block { margin-bottom: 12px; }
    .table-block h4 { margin: 0 0 4px; font-size: 14px; }
    .caption { margin: 0 0 6px; font-size: 12px; color: #4a4337; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 10px; }
    th, td { border: 1px solid #181a1f; padding: 6px 8px; text-align: left; }
    th { background: #181a1f; color: #ffd84d; }
    .examples-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .example-box { background: #faf7ef; border: 1px solid #b8ae97; padding: 10px; font-size: 12px; }
    .case-title { font-weight: bold; color: #3b8526; margin-bottom: 4px; }
    .sas-note { border-top: 1px solid #cfc6b2; padding-top: 4px; margin-top: 6px; }
    .golden-rule { background: #181a1f; color: #f4f1ea; padding: 10px 12px; margin-top: 12px; font-size: 13px; }
    .golden-rule strong { color: #ffd84d; }
    .rule-item, .tip-item { border: 1px solid #c7beaa; padding: 8px 10px; margin-bottom: 6px; font-size: 13px; }
    ul { padding-left: 18px; font-size: 13px; }
    li { margin-bottom: 6px; }
    .print-actions { margin-bottom: 16px; }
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
