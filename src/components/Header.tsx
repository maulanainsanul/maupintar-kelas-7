import { Printer } from 'lucide-react';
import type { AppRoute } from '../types/exam';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onDownloadAllMaterials: () => void;
  examActive: boolean;
}

export function Header({
  currentRoute,
  onNavigate,
  onDownloadAllMaterials,
  examActive,
}: HeaderProps) {
  return (
    <header className="w-full bg-[#181a1f] text-[#f4f1ea] relative z-30">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 min-h-16 py-2 sm:py-0 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2">
        {/* Zone 1: Floating Logo + Single-Line Title */}
        <button
          type="button"
          onClick={() => !examActive && onNavigate('home')}
          disabled={examActive}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#ffd84d] disabled:cursor-default"
          aria-label="Beranda SAS Pintar MauPintar"
        >
          <img
            src="/assets/aistudio/logo_maupintar_282e2273.png"
            alt="Logo MauPintar Bimbingan Belajar"
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain mc-logo-float shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-mc-display text-sm sm:text-xl font-bold tracking-tight text-[#ffd84d] whitespace-nowrap">
            SAS Pintar <span className="hidden md:inline">· MauPintar</span>
          </span>
        </button>

        {/* Zone 2: Clean Center Navigation Links + Print Out Materi */}
        <nav
          aria-label="Navigasi utama"
          className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold border-t border-[#2a2e38] pt-1.5 sm:border-t-0 sm:pt-0"
        >
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'home'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-[#e2ded3] border-transparent hover:text-white hover:border-[#59a637]'
            } disabled:opacity-40`}
          >
            Beranda
          </button>
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('study')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              currentRoute === 'study'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-[#e2ded3] border-transparent hover:text-white hover:border-[#59a637]'
            } disabled:opacity-40`}
          >
            Materi Inti
          </button>
          <button
            type="button"
            disabled={examActive}
            onClick={onDownloadAllMaterials}
            title="Unduh 1 file PDF berisi seluruh materi 12 mapel (maks. 2 halaman/mapel)"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent text-[#9ef58e] hover:text-[#ffd84d] hover:border-[#ffd84d] transition-colors disabled:opacity-40"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Out Materi</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action Button */}
        <div className="order-2 sm:order-3 shrink-0">
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('teacher')}
            className={`mc-btn px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
              currentRoute === 'teacher' ? 'mc-btn-gold' : 'mc-btn-emerald'
            }`}
          >
            Panel Guru
          </button>
        </div>
      </div>

      {/* MCPE Grass & Dirt Pixel Strip */}
      <div className="mc-grass-strip" aria-hidden="true" />
      <div className="mc-dirt-strip" aria-hidden="true" />
    </header>
  );
}
