import { Layers, Moon, Sun, Smartphone, Monitor, ShieldCheck } from 'lucide-react';

interface HeaderBarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
  overlayOpen: boolean;
  setOverlayOpen: (val: boolean) => void;
}

export default function HeaderBar({
  darkMode,
  setDarkMode,
  isMobileFrame,
  setIsMobileFrame,
  overlayOpen,
  setOverlayOpen,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 shadow-xs">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* Brand & Badge */}
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <span className="text-xl">🇮🇩</span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h1 className="font-extrabold text-base tracking-tight bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-800 dark:from-white dark:via-emerald-200 dark:to-slate-200 bg-clip-text text-transparent">
                @LAM Project
              </h1>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                Wilayah Indonesia
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none mt-0.5">
              Generator Alamat & Identitas Asli Indonesia
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1.5">
          {/* Floating Window Overlay Toggle */}
          <button
            onClick={() => setOverlayOpen(!overlayOpen)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              overlayOpen
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/30'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800'
            }`}
            title="Aktifkan Jendela Melayang / Widget Overlay diatas Aplikasi Lain"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Mode Overlay</span>
            <span className="sm:hidden">Overlay</span>
          </button>

          {/* Frame Switcher */}
          <button
            onClick={() => setIsMobileFrame(!isMobileFrame)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isMobileFrame ? "Tampilan Penuh" : "Tampilan HP Android"}
          >
            {isMobileFrame ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Ganti Tema Dark/Light"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>
        </div>
      </div>
    </header>
  );
}
