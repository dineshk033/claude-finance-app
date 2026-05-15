import { Calendar, Bell, User, ChevronDown, Menu } from 'lucide-react';

interface TopbarProps {
  activePage: string;
  onMenuClick: () => void;
}

export function Topbar({ activePage, onMenuClick }: TopbarProps) {
  return (
    <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border-b border-white/5 dark:border-b-white/5 light:border-b-black/5 h-16 px-8 flex items-center justify-between sticky top-0 z-40 max-lg:px-6 max-md:px-4 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-[#7c8599] hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23] transition-colors"
        >
          <Menu size={20} />
        </button>
        <div className="font-mono text-[11px] text-[#4a5368] uppercase tracking-[2px]">
          Lumen / <span className="text-[#4f7eff]">{activePage}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#4a5368] max-xl:hidden">
          <div className="w-1.5 h-1.5 rounded-full bg-[#10d97e] animate-pulse shadow-[0_0_8px_rgba(16,217,126,0.4)]" />
          Live
        </div>
        
        <button className="bg-[#161b26] dark:bg-[#161b26] light:bg-[#f0f2f7] border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-3.5 py-1.5 font-mono text-[11px] flex items-center gap-2 hover:border-[#4f7eff]/50 transition-all text-[#f0f2f7] dark:text-[#f0f2f7] light:text-[#1a1d23] max-sm:hidden">
          <Calendar size={14} className="text-[#4a5368]" />
          May 2026
          <ChevronDown size={12} className="text-[#4a5368]" />
        </button>
        
        <button className="w-9 h-9 rounded-xl bg-[#161b26] dark:bg-[#161b26] light:bg-[#f0f2f7] border border-white/5 dark:border-white/5 light:border-black/5 flex items-center justify-center hover:bg-[#1c2333] dark:hover:bg-[#1c2333] light:hover:bg-black/5 transition-colors relative text-[#f0f2f7] dark:text-[#f0f2f7] light:text-[#7c8599]">
          <Bell size={16} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#ff4d6a] rounded-full" />
        </button>
        
        <button className="w-9 h-9 rounded-xl bg-[#161b26] dark:bg-[#161b26] light:bg-[#f0f2f7] border border-white/5 dark:border-white/5 light:border-black/5 flex items-center justify-center hover:bg-[#1c2333] dark:hover:bg-[#1c2333] light:hover:bg-black/5 transition-colors text-[#f0f2f7] dark:text-[#f0f2f7] light:text-[#7c8599]">
          <User size={16} />
        </button>
      </div>
    </div>
  );
}
