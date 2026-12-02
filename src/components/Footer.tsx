import type { AppRoute } from '../types/exam';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  examActive: boolean;
}

export function Footer({ onNavigate, examActive }: FooterProps) {
  return (
    <footer className="w-full bg-[#181a1f] text-[#d6d1c4] border-t-4 border-[#3b8526] mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/assets/aistudio/logo_maupintar_282e2273.png"
            alt="Logo MauPintar"
            className="w-9 h-9 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <p className="font-mc-display text-sm font-bold text-[#ffd84d]">
              SAS Pintar · MauPintar Bimbingan Belajar
            </p>
            <p className="text-xs text-[#a8a293]">
              Khusus Kelas 7 SMP · Kurikulum Merdeka TA 2026/2027 · Buku Edisi Revisi &amp; Arahan Dindikbud Sidoarjo
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs font-medium">
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('home')}
            className="hover:text-[#ffd84d] transition-colors disabled:opacity-40"
          >
            Beranda
          </button>
          <span aria-hidden="true" className="text-[#4a4f5c]">·</span>
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('study')}
            className="hover:text-[#ffd84d] transition-colors disabled:opacity-40"
          >
            Materi Inti
          </button>
          <span aria-hidden="true" className="text-[#4a4f5c]">·</span>
          <button
            type="button"
            disabled={examActive}
            onClick={() => onNavigate('teacher')}
            className="hover:text-[#ffd84d] transition-colors disabled:opacity-40"
          >
            Panel Guru
          </button>
        </div>
      </div>
    </footer>
  );
}
