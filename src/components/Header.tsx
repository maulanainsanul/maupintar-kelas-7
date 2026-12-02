import { Image as ImageIcon, Layers, Printer, Volume2, VolumeX } from 'lucide-react';
import type { AppRoute } from '../types/exam';
import { playBlockSound } from '../utils/sound';
import { McpeHudStatus } from './McpeHudStatus';

interface HeaderProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onDownloadAllMaterials: () => void;
  examActive: boolean;
  studentName?: string;
  soundMuted?: boolean;
  onToggleSound?: () => void;
  backgroundTheme?: 'world' | 'dirt';
  onToggleBackgroundTheme?: () => void;
}

export function Header({
  currentRoute,
  onNavigate,
  onDownloadAllMaterials,
  examActive,
  studentName,
  soundMuted = false,
  onToggleSound,
  backgroundTheme = 'world',
  onToggleBackgroundTheme,
}: HeaderProps) {
  return (
    <header className="w-full bg-[#181a1f] text-[#f4f1ea] relative z-30 shadow-2xl border-b-2 border-[#000000]">
      {/* MCPE Bedrock Top Action & Nav Bar */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-2 pb-1.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-3 gap-y-2">
        {/* Zone 1: MauPintar Logo + Title */}
        <button
          type="button"
          onClick={() => {
            if (!examActive) {
              playBlockSound('click', soundMuted);
              onNavigate('home');
            }
          }}
          disabled={examActive}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#ffd84d] disabled:cursor-default group"
          aria-label="Beranda SAS Pintar MauPintar Bedrock Edition"
        >
          <img
            src="/assets/aistudio/logo_maupintar_282e2273.png"
            alt="Logo MauPintar Bimbingan Belajar"
            className="w-9 h-9 sm:w-11 sm:h-11 object-contain mc-logo-float shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span
              className="font-mc-pixel text-sm sm:text-base font-bold tracking-tight text-[#ffd84d] whitespace-nowrap"
              style={{ textShadow: '2px 2px 0 #000' }}
            >
              SAS PINTAR
            </span>
            <span
              className="text-[10px] font-mc-pixel text-[#86ef60] tracking-wider"
              style={{ textShadow: '1px 1px 0 #000' }}
            >
              MAUPINTAR · MCPE ED.
            </span>
          </div>
        </button>

        {/* Zone 2: MCPE Navigation Buttons */}
        <nav
          aria-label="Navigasi utama"
          className="order-3 sm:order-2 w-full sm:w-auto flex items-center justify-center gap-1.5 sm:gap-2 border-t border-[#2a2e38] pt-1.5 sm:border-t-0 sm:pt-0"
        >
          <button
            type="button"
            disabled={examActive}
            onClick={() => {
              playBlockSound('click', soundMuted);
              onNavigate('home');
            }}
            className={`mcpe-btn px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs shrink-0 ${
              currentRoute === 'home' ? 'mcpe-btn-gold border-white' : ''
            }`}
          >
            Beranda
          </button>

          <button
            type="button"
            disabled={examActive}
            onClick={() => {
              playBlockSound('click', soundMuted);
              onNavigate('study');
            }}
            className={`mcpe-btn px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs shrink-0 ${
              currentRoute === 'study' ? 'mcpe-btn-gold border-white' : ''
            }`}
          >
            Materi Inti
          </button>

          <button
            type="button"
            disabled={examActive}
            onClick={() => {
              playBlockSound('complete', soundMuted);
              onDownloadAllMaterials();
            }}
            title="Unduh 1 file PDF berisi seluruh materi 15 mapel (maks. 2 halaman/mapel)"
            className="mcpe-btn mcpe-btn-emerald px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print Out</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </nav>

        {/* Zone 3: MCPE Quick Settings & Teacher Panel */}
        <div className="order-2 sm:order-3 flex items-center gap-1.5 shrink-0">
          {/* Sound Toggle */}
          {onToggleSound && (
            <button
              type="button"
              onClick={() => {
                playBlockSound('click', false);
                onToggleSound();
              }}
              title={soundMuted ? 'Aktifkan Suara SFX MCPE' : 'Bisukan Suara SFX MCPE'}
              aria-label={soundMuted ? 'Suara mati' : 'Suara aktif'}
              className="mcpe-btn px-2 py-1 text-xs shrink-0"
            >
              {soundMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[#ef4444]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#38bdf8]" />
              )}
            </button>
          )}

          {/* Theme Backdrop Switcher (Dunia vs Dirt) */}
          {onToggleBackgroundTheme && (
            <button
              type="button"
              onClick={() => {
                playBlockSound('select', soundMuted);
                onToggleBackgroundTheme();
              }}
              title={
                backgroundTheme === 'world'
                  ? 'Ganti ke Background Menu Dirt MCPE'
                  : 'Ganti ke Background Dunia MCPE'
              }
              aria-label="Ganti tema background"
              className="mcpe-btn px-2 py-1 text-xs shrink-0"
            >
              <Layers className="w-3.5 h-3.5 text-[#a3e635]" />
              <span className="hidden md:inline text-[10px]">
                {backgroundTheme === 'world' ? 'Dunia' : 'Dirt'}
              </span>
            </button>
          )}

          {/* Teacher Panel Button */}
          <button
            type="button"
            disabled={examActive}
            onClick={() => {
              playBlockSound('click', soundMuted);
              onNavigate('teacher');
            }}
            className={`mcpe-btn px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs whitespace-nowrap shrink-0 ${
              currentRoute === 'teacher' ? 'mcpe-btn-gold border-white' : ''
            }`}
          >
            Guru
          </button>
        </div>
      </div>

      {/* MCPE In-Game Player HUD Status: Hearts, Hunger, XP Bar, Name & Splash */}
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pb-2">
        <McpeHudStatus studentName={studentName} examActive={examActive} />
      </div>

      {/* MCPE Grass & Dirt Pixel Strip */}
      <div className="mc-grass-strip" aria-hidden="true" />
      <div className="mc-dirt-strip" aria-hidden="true" />
    </header>
  );
}
