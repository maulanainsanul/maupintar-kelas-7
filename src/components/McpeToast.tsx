import { useEffect } from 'react';
import { Award, Sparkles, X } from 'lucide-react';

export interface McpeToastData {
  title: string;
  subtitle: string;
  type?: 'advancement' | 'info' | 'challenge';
}

interface McpeToastProps {
  toast: McpeToastData | null;
  onClose: () => void;
}

export function McpeToast({ toast, onClose }: McpeToastProps) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div
      role="alert"
      className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-4 fade-in duration-200 pointer-events-auto select-none"
    >
      <div className="bg-[#212121] border-2 border-[#000000] p-2 sm:p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.85)] flex items-center gap-3 min-w-[280px] max-w-sm">
        {/* Item Icon Box */}
        <div className="w-10 h-10 bg-[#8b8b8b] border-2 border-[#373737] shadow-[inset_2px_2px_0_#373737,inset_-2px_-2px_0_#ffffff] flex items-center justify-center shrink-0">
          <Award className="w-6 h-6 text-[#ffd84d]" />
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="font-mc-pixel text-[10px] text-[#ffd84d] uppercase font-bold tracking-wide flex items-center gap-1"
            style={{ textShadow: '1px 1px 0 #000' }}
          >
            <Sparkles className="w-3 h-3 text-[#ffd84d]" />
            <span>{toast.title}</span>
          </p>
          <p
            className="font-mc-pixel text-xs text-[#ffffff] font-bold truncate mt-0.5"
            style={{ textShadow: '1px 1px 0 #000' }}
          >
            {toast.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-[#999999] hover:text-white p-1"
          aria-label="Tutup notifikasi"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
