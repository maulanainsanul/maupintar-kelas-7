import type { AppRoute } from '../types/exam';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  examActive: boolean;
}

export function Header({ currentRoute, onNavigate, examActive }: HeaderProps) {
  return (
    <header className="w-full bg-[#181a1f] text-[#f4f1ea] relative z-30">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Floating Logo + Single-Line Title */}
        <button
          type="button"
          onClick={() => !examActive && onNavigate('home')}
          disabled={examActive}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#ffd84d] disabled:cursor-default"
          aria-label="Beranda SAS Pintar MauPintar"
        >
          <img
            src="/assets/aistudio/logo_maupintar_282e2273.png"
            alt="Logo MauPintar Bimbingan Belajar"
            className="w-10 h-10 object-contain mc-logo-float shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-mc-display text-base sm:text-xl font-bold tracking-tight text-[#ffd84d] whitespace-nowrap">
            SAS Pintar · MauPintar
          </span>
        </button>

        {/* Zone 2: Clean Center Navigation Links */}
        <nav
          aria-label="Navigasi utama"
          className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-semibold"
        >
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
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
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
              currentRoute === 'study'
                ? 'text-[#ffd84d] border-[#ffd84d]'
                : 'text-[#e2ded3] border-transparent hover:text-white hover:border-[#59a637]'
            } disabled:opacity-40`}
          >
            Materi Inti
          </button>
        </nav>

        {/* Zone 3: Single Primary Action Button */}
        <div className="shrink-0">
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('teacher')}
            className={`mc-btn px-3 sm:px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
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
