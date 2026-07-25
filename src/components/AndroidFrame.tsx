import React, { useState, useEffect } from 'react';
import { Smartphone, Monitor, Battery, Wifi, Signal } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
  isMobileFrame: boolean;
  setIsMobileFrame: (val: boolean) => void;
}

export default function AndroidFrame({ children, isMobileFrame, setIsMobileFrame }: AndroidFrameProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  if (!isMobileFrame) {
    return <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-900 py-4 px-2 sm:px-4 flex flex-col items-center justify-center font-sans">
      {/* View Toggle Bar on Top */}
      <div className="mb-3 flex items-center bg-slate-800/90 backdrop-blur border border-slate-700/80 rounded-full px-3 py-1.5 shadow-lg text-xs space-x-2 text-slate-300">
        <span className="font-medium text-slate-400">Mode Tampilan:</span>
        <button
          onClick={() => setIsMobileFrame(true)}
          className={`flex items-center space-x-1 px-3 py-1 rounded-full font-medium transition-all ${
            isMobileFrame ? 'bg-indigo-600 text-white shadow-sm' : 'hover:text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Bingkai Android</span>
        </button>
        <button
          onClick={() => setIsMobileFrame(false)}
          className={`flex items-center space-x-1 px-3 py-1 rounded-full font-medium transition-all ${
            !isMobileFrame ? 'bg-indigo-600 text-white shadow-sm' : 'hover:text-white'
          }`}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Layar Penuh Web</span>
        </button>
      </div>

      {/* Android Smartphone Outer Frame */}
      <div className="relative w-full max-w-[430px] h-[880px] bg-slate-950 border-[10px] border-slate-800 rounded-[48px] shadow-2xl shadow-indigo-950/40 overflow-hidden flex flex-col ring-1 ring-slate-700/50">
        {/* Punch Hole Camera / Speaker Notch */}
        <div className="absolute top-0 left-0 right-0 h-7 z-50 flex items-center justify-between px-7 text-[11px] font-semibold text-slate-200 select-none bg-slate-900/90 backdrop-blur-md">
          <div className="font-mono text-xs">{time || '11:48'}</div>
          {/* Camera lens hole */}
          <div className="w-3.5 h-3.5 bg-black rounded-full border border-slate-800 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-blue-900/60 rounded-full"></div>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Signal className="w-3 h-3" />
            <span className="text-[9px] font-mono">5G</span>
            <Wifi className="w-3 h-3" />
            <Battery className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Smartphone Screen Content View */}
        <div className="pt-7 pb-4 flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col relative">
          {children}
        </div>

        {/* Android Gesture Navigation Bar / Home Line at Bottom */}
        <div className="h-5 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-50">
          <div className="w-32 h-1 bg-slate-400/80 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
