import { useEffect, useState } from 'react';

interface McpeHudStatusProps {
  studentName?: string;
  examActive?: boolean;
  scoreOrProgress?: { current: number; total: number };
}

const SPLASHES = [
  'MauPintar Pocket Edition!',
  '15 Mapel Lengkap Semester Ganjil!',
  'Siap Hadapi SAS Sidoarjo!',
  'Buku Resmi Kemendikbudristek!',
  '100% Anti-Cheat Terlindungi!',
  'Tabel Konsep Praktis!',
  'Download Otomatis Stempel Asli!',
  'Prestasi Menunggu!',
  'Tak Perlu Ragu!',
];

export function McpeHudStatus({
  studentName,
  examActive = false,
  scoreOrProgress,
}: McpeHudStatusProps) {
  const [splashIndex, setSplashIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSplashIndex((prev) => (prev + 1) % SPLASHES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const displayName = studentName?.trim() || 'Steve (Siswa Kelas 7)';

  return (
    <div className="w-full flex flex-col items-center gap-1.5 py-1 text-xs select-none">
      {/* Top Strip: Player Tag, Level, and Bouncing Splash Text */}
      <div className="w-full flex items-center justify-between gap-3 px-1">
        {/* Player Tag + Level Orb */}
        <div className="flex items-center gap-2">
          {/* 8-bit Steve Pixel Avatar Head */}
          <div className="w-6 h-6 bg-[#855734] border border-[#000000] relative shrink-0 shadow-sm overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#4a2e18]" />
            <div className="absolute top-2 left-1 w-1.5 h-1 bg-[#254294]" />
            <div className="absolute top-2 right-1 w-1.5 h-1 bg-[#254294]" />
            <div className="absolute bottom-1 left-2 w-2 h-1 bg-[#b26947]" />
          </div>

          <span
            className="font-mc-pixel text-[11px] sm:text-xs text-[#ffffff] font-bold tracking-tight truncate max-w-[140px] sm:max-w-[200px]"
            style={{ textShadow: '1px 1px 0 #000' }}
          >
            {displayName}
          </span>

          <span
            className="font-mc-pixel text-[11px] font-bold text-[#7bf028] bg-[#0f2407] border border-[#2b6d16] px-1.5 py-0.5"
            style={{ textShadow: '1px 1px 0 #000' }}
          >
            LV. 7
          </span>
        </div>

        {/* Bouncing Yellow Splash Text */}
        <div className="hidden sm:block">
          <span className="mcpe-splash text-[10px] sm:text-[11px]">
            {SPLASHES[splashIndex]}
          </span>
        </div>

        {/* Status Mode Badge */}
        <div className="flex items-center gap-1.5 text-[10px] font-mc-pixel">
          <span className="inline-block w-2 h-2 bg-[#7bf028] border border-[#164406] animate-pulse" />
          <span className="text-[#a3e635]" style={{ textShadow: '1px 1px 0 #000' }}>
            {examActive ? 'MODE UJIAN' : 'EDISI BEDROCK'}
          </span>
        </div>
      </div>

      {/* MCPE HUD Vitals: 10 Hearts & 10 Hunger Drumsticks */}
      <div className="w-full flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1">
        {/* 10 Hearts */}
        <div className="flex items-center gap-0.5" title="Kesehatan Belajar: Penuh (10/10)">
          {Array.from({ length: 10 }).map((_, i) => (
            <svg
              key={`heart-${i}`}
              viewBox="0 0 9 9"
              className="w-3.5 h-3.5 shrink-0 drop-shadow-[0_1px_0_rgba(0,0,0,0.8)]"
              fill="none"
            >
              {/* Black pixel outline */}
              <path
                d="M1 2h2v1h1v1h1V3h1V2h2v3H7v1H6v1H5v1H4V7H3V6H2V5H1V2z"
                fill="#181a1f"
              />
              {/* Red fill */}
              <path
                d="M1 3h2v1h1v1h1V4h1V3h2v1H7v1H6v1H5v1H4V6H3V5H2V4H1V3z"
                fill="#f43f5e"
              />
              <path
                d="M2 3h1v1H2V3zm4 0h1v1H6V3z"
                fill="#e11d48"
              />
              {/* White specular highlight */}
              <rect x="2" y="2" width="1" height="1" fill="#ffffff" />
            </svg>
          ))}
        </div>

        {/* 10 Hunger Drumsticks */}
        <div className="flex items-center gap-0.5" title="Stamina Fokus: Penuh (10/10)">
          {Array.from({ length: 10 }).map((_, i) => (
            <svg
              key={`hunger-${i}`}
              viewBox="0 0 9 9"
              className="w-3.5 h-3.5 shrink-0 drop-shadow-[0_1px_0_rgba(0,0,0,0.8)]"
              fill="none"
            >
              {/* Black outline */}
              <path
                d="M3 1h3v1h1v3H6v2H5v1H4V7H3V6H2V4h1V1z"
                fill="#181a1f"
              />
              {/* Golden roasted shank */}
              <path
                d="M4 2h2v1h1v2H6v1H5v1H4V5H3V3h1V2z"
                fill="#b45309"
              />
              {/* Bone tip */}
              <rect x="2" y="6" width="2" height="1" fill="#f5f5f4" />
              <rect x="1" y="7" width="1" height="1" fill="#e7e5e4" />
              {/* Specular highlight */}
              <rect x="4" y="3" width="1" height="1" fill="#fde68a" />
            </svg>
          ))}
        </div>
      </div>

      {/* MCPE Segmented Green XP Bar with Floating Number '7' in center */}
      <div className="w-full relative mt-0.5">
        <div className="w-full h-2.5 bg-[#0e1014] border border-[#000000] p-0.5 flex gap-0.5 items-center">
          {Array.from({ length: 18 }).map((_, i) => {
            const isFilled = scoreOrProgress
              ? (i / 18) <= (scoreOrProgress.current / (scoreOrProgress.total || 1))
              : true;
            return (
              <div
                key={`xp-${i}`}
                className={`flex-1 h-full transition-all duration-300 ${
                  isFilled
                    ? 'bg-gradient-to-b from-[#b4ff73] to-[#469e21] shadow-[inset_0_1px_0_#d8ffb3]'
                    : 'bg-[#22252c]'
                }`}
              />
            );
          })}
        </div>

        {/* Central XP Level Number */}
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center">
          <span
            className="font-mc-pixel text-xs font-bold text-[#7bf028] px-1 bg-[#10141b]/90 border border-[#000000]"
            style={{ textShadow: '1px 1px 0 #000' }}
          >
            {scoreOrProgress ? `${scoreOrProgress.current}/${scoreOrProgress.total}` : '7'}
          </span>
        </div>
      </div>
    </div>
  );
}
