import React, { useState } from 'react';
import {
  BookOpen,
  Compass,
  FileText,
  Home,
  KeyRound,
  Shield,
  Sparkles,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppRoute } from '../types/exam';
import { playBlockSound } from '../utils/sound';

interface McpeHotbarProps {
  currentRoute: AppRoute;
  soundMuted: boolean;
  onToggleSound: () => void;
  onNavigate: (route: AppRoute) => void;
  onDownloadAllMaterials: () => void;
  onRequestHonesty: () => void;
  onScrollToHistory?: () => void;
  onFocusStudentProfile?: () => void;
  examActive: boolean;
}

interface HotbarItem {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

export function McpeHotbar({
  currentRoute,
  soundMuted,
  onToggleSound,
  onNavigate,
  onDownloadAllMaterials,
  onRequestHonesty,
  onScrollToHistory,
  onFocusStudentProfile,
  examActive,
}: McpeHotbarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const items: HotbarItem[] = [
    {
      id: 'home',
      name: 'Beranda (Home)',
      desc: 'Daftar 15 Mata Pelajaran & Profil Siswa',
      icon: <Home className="w-5 h-5 text-[#86ef60]" />,
      active: currentRoute === 'home',
      onClick: () => {
        if (examActive) return;
        playBlockSound('click', soundMuted);
        onNavigate('home');
      },
    },
    {
      id: 'study',
      name: 'Materi Inti (Enchanted Book)',
      desc: 'Tabel Konsep, Ciri & Contoh Soal SAS',
      icon: <BookOpen className="w-5 h-5 text-[#ffd84d]" />,
      active: currentRoute === 'study',
      onClick: () => {
        if (examActive) return;
        playBlockSound('click', soundMuted);
        onNavigate('study');
      },
    },
    {
      id: 'exam',
      name: 'Simulasi SAS (Diamond Sword)',
      desc: 'Ujian Berbatas Waktu Anti-Cheat 30 Soal',
      icon: <Shield className="w-5 h-5 text-[#67e8f9]" />,
      active: currentRoute === 'exam',
      onClick: () => {
        if (examActive) return;
        playBlockSound('click', soundMuted);
        onRequestHonesty();
      },
    },
    {
      id: 'printout',
      name: 'Print Out Materi (Scroll/Map)',
      desc: 'Unduh 1 PDF Lengkap Seluruh Mapel (Maks 2 Hal)',
      icon: <FileText className="w-5 h-5 text-[#fbcfe8]" />,
      active: false,
      onClick: () => {
        if (examActive) return;
        playBlockSound('complete', soundMuted);
        onDownloadAllMaterials();
      },
    },
    {
      id: 'teacher',
      name: 'Panel Guru (Command Block)',
      desc: 'Kunci Pembahasan, Bank Soal & Nilai Kelas',
      icon: <KeyRound className="w-5 h-5 text-[#f97316]" />,
      active: currentRoute === 'teacher',
      onClick: () => {
        if (examActive) return;
        playBlockSound('click', soundMuted);
        onNavigate('teacher');
      },
    },
    {
      id: 'sound',
      name: soundMuted ? 'Suara SFX: OFF (Muted)' : 'Suara SFX: ON (Aktif)',
      desc: soundMuted ? 'Klik untuk aktifkan audio klik MCPE' : 'Klik untuk bisukan audio game',
      icon: soundMuted ? (
        <VolumeX className="w-5 h-5 text-[#ef4444]" />
      ) : (
        <Volume2 className="w-5 h-5 text-[#38bdf8]" />
      ),
      active: !soundMuted,
      onClick: () => {
        playBlockSound('click', false);
        onToggleSound();
      },
    },
    {
      id: 'assistant',
      name: 'Asisten Pemandu (Totem)',
      desc: 'Pemandu Belajar Cepat & Trik Ujian SAS',
      icon: <Sparkles className="w-5 h-5 text-[#a855f7]" />,
      active: false,
      onClick: () => {
        playBlockSound('select', soundMuted);
        const el = document.getElementById('learning-assistant-card');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      },
    },
    {
      id: 'history',
      name: 'Riwayat Ujian (Ender Chest)',
      desc: 'Cek Skor & Unduh Kartu Hasil Stempel Asli',
      icon: <Trophy className="w-5 h-5 text-[#facc15]" />,
      active: currentRoute === 'result',
      onClick: () => {
        if (examActive) return;
        playBlockSound('select', soundMuted);
        if (onScrollToHistory) onScrollToHistory();
      },
    },
    {
      id: 'profile',
      name: 'Profil Siswa (Player Head)',
      desc: 'Ketik & Simpan Nama Lengkap Kelas 7',
      icon: <User className="w-5 h-5 text-[#4ade80]" />,
      active: false,
      onClick: () => {
        if (examActive) return;
        playBlockSound('click', soundMuted);
        if (onFocusStudentProfile) onFocusStudentProfile();
      },
    },
  ];

  return (
    <aside
      aria-label="MCPE Hotbar Navigasi Cepat"
      className="fixed bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
    >
      {/* Bedrock Style Item Tooltip */}
      {hoveredIndex !== null && items[hoveredIndex] && (
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 mcpe-tooltip shadow-2xl flex flex-col items-center pointer-events-none animate-in fade-in zoom-in-95 duration-100 z-50">
          <span className="text-[#ffff55] font-bold text-xs">
            {items[hoveredIndex].name}
          </span>
          <span className="text-[#a8a8a8] text-[10px]">
            {items[hoveredIndex].desc}
          </span>
        </div>
      )}

      {/* 9-Slot Stone Frame Hotbar */}
      <div className="bg-[#181a1f] p-1 border-2 border-[#000000] shadow-[0_8px_20px_rgba(0,0,0,0.85)] flex items-center gap-1">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            disabled={examActive && item.id !== 'sound'}
            onClick={item.onClick}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(idx)}
            onBlur={() => setHoveredIndex(null)}
            title={item.name}
            aria-label={item.name}
            className={`mcpe-hotbar-slot relative group transition-transform ${
              item.active ? 'active' : ''
            } disabled:opacity-30 disabled:cursor-not-allowed`}
          >
            {item.icon}

            {/* Slot slot index badge (1 to 9) like MC hotbar keybinds */}
            <span
              className="absolute bottom-0.5 right-1 text-[9px] font-mc-pixel text-white/70 select-none pointer-events-none"
              style={{ textShadow: '1px 1px 0 #000' }}
            >
              {idx + 1}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}
