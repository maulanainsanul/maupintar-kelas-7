import type { QuestionTableData } from '../types/exam';

interface QuestionTableGraphicProps {
  table: QuestionTableData;
  compact?: boolean;
}

const VARIANT_PALETTE = {
  emerald: { accent: '#3b8526', light: '#6ee760', badge: '#225115' },
  gold: { accent: '#c99a14', light: '#ffd84d', badge: '#755306' },
  lapis: { accent: '#1f4f9c', light: '#93c5fd', badge: '#133163' },
  copper: { accent: '#b0562b', light: '#fdba74', badge: '#6b3115' },
} as const;

export function QuestionTableGraphic({ table, compact = false }: QuestionTableGraphicProps) {
  const variant = table.illustrationVariant ?? 'emerald';
  const palette = VARIANT_PALETTE[variant];
  const headerCount = Math.max(1, table.headers.length);
  const rowCount = table.rows.length;

  return (
    <div className="bg-[#181a1f] border-2 border-[#0d0e12] p-3 space-y-2.5 print-avoid-break">
      {/* Illustrated Pixel-Block Table Schematic Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="font-mc-display text-xs sm:text-sm font-bold text-[#ffd84d]">
            {table.title}
          </p>
          {table.subtitle && (
            <p className="text-[11px] text-[#cbd5e1] mt-0.5">{table.subtitle}</p>
          )}
        </div>

        {/* Crisp MCPE Block Matrix Diagram SVG representing rows x columns */}
        {!compact && (
          <svg
            viewBox="0 0 180 42"
            className="w-36 h-9 shrink-0 bg-[#111318] border border-[#3b414f]"
            role="img"
            aria-label={`Ilustrasi grafik tabel ${table.title}`}
          >
            <rect x="4" y="4" width="172" height="10" fill={palette.accent} />
            {table.headers.slice(0, 4).map((_, cIdx) => {
              const colW = Math.floor(164 / Math.min(4, headerCount));
              return (
                <rect
                  key={cIdx}
                  x={6 + cIdx * colW}
                  y="6"
                  width={Math.max(12, colW - 4)}
                  height="6"
                  fill={palette.light}
                />
              );
            })}
            {table.rows.slice(0, 3).map((_, rIdx) => (
              <g key={rIdx}>
                {table.headers.slice(0, 4).map((__, cIdx) => {
                  const colW = Math.floor(164 / Math.min(4, headerCount));
                  const barW = Math.max(8, colW - 8 - ((rIdx + cIdx) % 3) * 4);
                  return (
                    <rect
                      key={cIdx}
                      x={6 + cIdx * colW}
                      y={18 + rIdx * 7}
                      width={barW}
                      height="4"
                      fill={cIdx === 0 ? '#ffd84d' : rIdx % 2 === 0 ? '#cbd5e1' : '#94a3b8'}
                    />
                  );
                })}
              </g>
            ))}
            <text
              x="174"
              y="38"
              textAnchor="end"
              fill="#94a3b8"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              {rowCount}B x {headerCount}K
            </text>
          </svg>
        )}
      </div>

      {/* Crisp Data Table */}
      <div className="overflow-x-auto border-2 border-[#0d0e12] bg-white">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr style={{ backgroundColor: palette.badge }} className="text-[#ffd84d] font-mc-display">
              {table.headers.map((h, idx) => (
                <th
                  key={idx}
                  className="p-2 sm:p-2.5 border-r border-[#2d313b] last:border-r-0 font-bold"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#d8d0be]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#faf7ef]' : 'bg-white'}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`p-2 sm:p-2.5 border-r border-[#e4decb] last:border-r-0 leading-snug ${
                      cIdx === 0 ? 'font-bold text-[#181a1f]' : 'text-[#2c2922]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
