import { Check, Copy } from 'lucide-react';

interface CopyToastNotificationProps {
  message: string | null;
  onClose: () => void;
}

export default function CopyToastNotification({ message, onClose }: CopyToastNotificationProps) {
  if (!message) return null;

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-2 bg-slate-900/95 dark:bg-emerald-950/95 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-emerald-500/50 backdrop-blur-md animate-bounce-short">
      <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-slate-900 shrink-0">
        <Check className="w-4 h-4 font-extrabold stroke-[3]" />
      </div>
      <div>
        <p className="text-xs font-bold text-emerald-300">Berhasil Disalin!</p>
        <p className="text-[11px] text-slate-200 truncate max-w-[280px] sm:max-w-[360px]">{message}</p>
      </div>
    </div>
  );
}
