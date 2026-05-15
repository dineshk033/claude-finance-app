import { LayoutDashboard, TrendingUp, Target, ClipboardList, Landmark, Settings, MoreHorizontal, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SidebarProps {
  activePage: 'dashboard' | 'statistics' | 'budget' | 'transactions' | 'accounts';
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onOpenPreferences: () => void;
}

export function Sidebar({ activePage, onNavigate, isOpen, onClose, onOpenPreferences }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'statistics', label: 'Statistics', icon: TrendingUp },
    { id: 'budget', label: 'Budget', icon: Target, badge: 2 },
  ];

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden animate-in fade-in duration-300"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "w-[260px] bg-[#10141c] dark:bg-[#10141c] light:bg-white border-r border-white/5 dark:border-white/5 light:border-black/5 flex flex-col fixed inset-y-0 left-0 z-[70] transition-transform duration-300 ease-in-out lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-7 pb-6 border-b border-white/5 dark:border-b-white/5 light:border-b-black/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] rounded-xl flex items-center justify-center font-bold text-lg tracking-tighter text-white">
              FL
            </div>
            <div>
              <div className="font-bold text-lg tracking-tight dark:text-white light:text-[#1a1d23]">FinLedger</div>
              <div className="font-mono text-[9px] text-[#4f7eff] tracking-[3px] uppercase mt-0.5">Ledger v4.0</div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5 rounded-lg text-[#4a5368]"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-3 flex-1 overflow-y-auto">
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] px-3 pb-2.5 mt-2">Main</div>
          
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all mb-0.5 group",
                activePage === item.id 
                  ? "bg-[#4f7eff]/15 text-[#4f7eff] dark:text-white border border-[#4f7eff]/20" 
                  : "text-[#7c8599] hover:bg-[#161b26] dark:hover:bg-[#161b26] light:hover:bg-black/5 hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23]"
              )}
            >
              <div className={cn(
                "w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 dark:bg-white/5 light:bg-black/5 group-hover:bg-white/10 dark:group-hover:bg-white/10 light:group-hover:bg-black/10 transition-colors",
                activePage === item.id && "bg-[#4f7eff]/20"
              )}>
                <item.icon size={16} />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-[#ff4d6a] text-white font-mono text-[9px] px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] px-3 pb-2.5 mt-4">Records</div>
          {[
            { id: 'transactions', label: 'Transactions', icon: ClipboardList },
            { id: 'accounts', label: 'Accounts', icon: Landmark },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all mb-0.5 group",
                activePage === item.id 
                  ? "bg-[#4f7eff]/15 text-[#4f7eff] dark:text-white border border-[#4f7eff]/20" 
                  : "text-[#7c8599] hover:bg-[#161b26] dark:hover:bg-[#161b26] light:hover:bg-black/5 hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23]"
              )}
            >
              <div className={cn(
                "w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 dark:bg-white/5 light:bg-black/5 group-hover:bg-white/10 dark:group-hover:bg-white/10 light:group-hover:bg-black/10 transition-colors",
                activePage === item.id && "bg-[#4f7eff]/20"
              )}>
                <item.icon size={16} />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}

          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] px-3 pb-2.5 mt-4">Settings</div>
          <button 
            onClick={onOpenPreferences}
            className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer text-[#7c8599] hover:bg-[#161b26] dark:hover:bg-[#161b26] light:hover:bg-black/5 hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23] transition-all mb-0.5 group"
          >
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 dark:bg-white/5 light:bg-black/5 group-hover:bg-white/10 dark:group-hover:bg-white/10 light:group-hover:bg-black/10 transition-colors">
              <Settings size={16} />
            </div>
            <span className="text-sm font-medium">Preferences</span>
          </button>
        </nav>

        <div className="p-4 px-5 border-t border-white/5 dark:border-white/5 light:border-black/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] flex items-center justify-center font-bold text-[13px] text-white">
              AD
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="text-[13px] font-semibold truncate dark:text-white light:text-[#1a1d23]">Finance Admin</div>
              <div className="font-mono text-[9px] text-[#10d97e] uppercase tracking-[2px]">PRO · Active</div>
            </div>
            <button className="text-[#4a5368] hover:text-white dark:hover:text-white light:hover:text-[#1a1d23] transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
