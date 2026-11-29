import { useState } from 'react';
import { BookOpen, Maximize2, Play, ShieldAlert, X } from 'lucide-react';
import type { ExamMode, SubjectData } from '../types/exam';
import { playBlockSound } from '../utils/sound';

interface HonestyModalProps {
  subject: SubjectData;
  studentName: string;
  onChangeStudentName: (name: string) => void;
  soundMuted: boolean;
  onClose: () => void;
  onReadStudyFirst: () => void;
  onConfirmStart: (mode: ExamMode, useFullscreen: boolean) => void;
}

export function HonestyModal({
  subject,
  studentName,
  onChangeStudentName,
  soundMuted,
  onClose,
  onReadStudyFirst,
  onConfirmStart,
}: HonestyModalProps) {
  const [pledge1, setPledge1] = useState(false);
  const [pledge2, setPledge2] = useState(false);
  const [pledge3, setPledge3] = useState(false);
  const [mode, setMode] = useState<ExamMode>('full');
  const [useFullscreen, setUseFullscreen] = useState(true);

  const allChecked = pledge1 && pledge2 && pledge3;
  const hasName = studentName.trim().length >= 2;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="honesty-modal-title"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="mc-panel w-full max-w-2xl p-5 sm:p-6 my-auto space-y-5">
        <div className="flex items-start justify-between gap-3 border-b-2 border-[#cfc6b2] pb-3">
          <div>
            <p className="text-xs font-mc-mono font-bold text-[#3b8526]">
              Ikrar Kejujuran Ujian · {subject.grade}
            </p>
            <h2
              id="honesty-modal-title"
              className="font-mc-display text-xl sm:text-2xl font-bold text-[#181a1f]"
            >
              {subject.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              playBlockSound('click', soundMuted);
              onClose();
            }}
            aria-label="Tutup jendela ikrar"
            className="mc-btn mc-btn-stone p-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Confirm Student Name */}
        <div className="mc-panel-subtle p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="modal-student-name" className="text-xs font-bold text-[#181a1f]">
              Nama Lengkap Peserta (Kelas 7 SMP)
            </label>
            <span className="text-xs font-mc-mono text-[#3b8526] font-bold">Kelas 7</span>
          </div>
          <input
            id="modal-student-name"
            type="text"
            value={studentName}
            onChange={(e) => onChangeStudentName(e.target.value)}
            placeholder="Isi nama lengkapmu terlebih dahulu..."
            className="w-full bg-white text-[#181a1f] border-2 border-[#181a1f] px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#3b8526]"
          />
        </div>

        {/* Mode Selection */}
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#181a1f]">Pilih Mode Ujian:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                setMode('full');
              }}
              className={`mc-btn p-3.5 text-left flex-col items-start ${
                mode === 'full' ? 'mc-btn-emerald' : 'mc-btn-stone'
              }`}
            >
              <span className="text-sm font-bold">
                Simulasi Penuh ({subject.questions.length} Soal)
              </span>
              <span className="text-xs opacity-90 font-sans font-normal">
                Seluruh bank soal mapel · Durasi 45 menit
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playBlockSound('click', soundMuted);
                setMode('quick');
              }}
              className={`mc-btn p-3.5 text-left flex-col items-start ${
                mode === 'quick' ? 'mc-btn-gold' : 'mc-btn-stone'
              }`}
            >
              <span className="text-sm font-bold">Latihan Cepat (10 Soal Acak)</span>
              <span className="text-xs opacity-90 font-sans font-normal">
                10 soal acak · Durasi 15 menit
              </span>
            </button>
          </div>
        </div>

        {/* 3 Honesty Pledges */}
        <div className="space-y-2.5 bg-white border-2 border-[#181a1f] p-4">
          <div className="flex items-center gap-2 text-xs font-mc-mono font-bold text-[#9b1c1c]">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Wajib Centang Seluruh 3 Ikrar Kejujuran di Bawah:</span>
          </div>

          <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={pledge1}
              onChange={(e) => setPledge1(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#3b8526] shrink-0"
            />
            <span>
              1. Saya berjanji mengerjakan seluruh soal secara jujur tanpa membuka buku catatan,
              kunci jawaban, atau mencari bantuan internet.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={pledge2}
              onChange={(e) => setPledge2(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#3b8526] shrink-0"
            />
            <span>
              2. Saya memahami Pengawas Kejujuran akan mencatat perpindahan tab, keluar layar penuh,
              kehilangan fokus, serta percobaan salin/tempel beserta waktunya.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={pledge3}
              onChange={(e) => setPledge3(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#3b8526] shrink-0"
            />
            <span>
              3. Saya siap menerima hasil nilai apa adanya sebagai cerminan kesiapan menghadapi ujian
              SAS besok.
            </span>
          </label>
        </div>

        {/* Fullscreen Option */}
        <label className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-semibold text-[#181a1f]">
          <input
            type="checkbox"
            checked={useFullscreen}
            onChange={(e) => setUseFullscreen(e.target.checked)}
            className="w-4 h-4 accent-[#3b8526]"
          />
          <Maximize2 className="w-4 h-4 text-[#3b8526]" />
          <span>Aktifkan Mode Layar Penuh (Fullscreen) selama ujian berlangsung</span>
        </label>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t-2 border-[#cfc6b2]">
          <button
            type="button"
            onClick={() => {
              playBlockSound('click', soundMuted);
              onReadStudyFirst();
            }}
            className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>Baca Materi Inti Dulu</span>
          </button>

          <button
            type="button"
            disabled={!allChecked || !hasName}
            onClick={() => {
              playBlockSound('select', soundMuted);
              onConfirmStart(mode, useFullscreen);
            }}
            className="mc-btn mc-btn-emerald px-5 py-2.5 text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Siap, Mulai Ujian!</span>
          </button>
        </div>
      </div>
    </div>
  );
}
