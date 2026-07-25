import { Shuffle, Layers, Tag, Sparkles, Bookmark } from 'lucide-react';

export type TabType = 'single' | 'batch' | 'shipping' | 'ai' | 'saved';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  savedCount: number;
}

export default function BottomNav({ activeTab, setActiveTab, savedCount }: BottomNavProps) {
  const tabs = [
    { id: 'single' as TabType, label: 'Acak', icon: Shuffle },
    { id: 'batch' as TabType, label: 'Masal', icon: Layers },
    { id: 'shipping' as TabType, label: 'Label', icon: Tag },
    { id: 'ai' as TabType, label: 'AI Prompt', icon: Sparkles, highlight: true },
    { id: 'saved' as TabType, label: 'Tersimpan', icon: Bookmark, badge: savedCount > 0 ? savedCount : null },
  ];

  return (
    <div className="sticky bottom-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-2">
      <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {/* Active Indicator Background Pill */}
              {isActive && (
                <div className="absolute top-1 w-10 h-8 bg-indigo-100 dark:bg-indigo-950/80 rounded-full -z-10 animate-fade-in"></div>
              )}
              
              <div className="relative">
                <Icon className={`w-5 h-5 ${tab.highlight && !isActive ? 'text-amber-500 dark:text-amber-400' : ''}`} />
                {tab.badge !== null && tab.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 bg-indigo-600 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              
              <span className="text-[10px] tracking-tight mt-1 truncate w-full text-center">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
