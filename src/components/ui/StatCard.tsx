import { cn } from '@/src/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  type: 'income' | 'expense' | 'safe' | 'savings';
  icon: string;
  subText?: string;
}

export function StatCard({ label, value, trend, type, icon, subText }: StatCardProps) {
  const typeStyles = {
    income: "after:bg-[#10d97e]",
    expense: "after:bg-[#ff4d6a]",
    safe: "after:bg-[#4f7eff]",
    savings: "after:bg-[#9b6dff]",
  };

  const iconStyles = {
    income: "bg-[#10d97e]/12 shadow-[0_0_15px_rgba(16,217,126,0.1)]",
    expense: "bg-[#ff4d6a]/12 shadow-[0_0_15px_rgba(255,77,106,0.1)]",
    safe: "bg-[#4f7eff]/15 shadow-[0_0_15px_rgba(79,126,255,0.1)]",
    savings: "bg-[#9b6dff]/12 shadow-[0_0_15px_rgba(155,109,255,0.1)]",
  };

  const valueStyles = {
    income: "text-[#10d97e]",
    expense: "text-[#ff4d6a]",
    safe: "text-white dark:text-white light:text-[#1a1d23]",
    savings: "text-[#9b6dff]",
  };

  return (
    <div className={cn(
      "bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-5 relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-white/10 dark:hover:border-white/10 light:hover:border-black/5 shadow-sm group",
      "after:content-[''] after:absolute after:top-0 after:right-0 after:w-20 after:h-20 after:rounded-bl-[80px] after:opacity-[0.06] after:transition-opacity group-hover:after:opacity-[0.1]",
      typeStyles[type]
    )}>
      <div className={cn(
        "w-9 h-9 rounded-xl flex items-center justify-center text-base mb-4 transition-transform group-hover:scale-110",
        iconStyles[type]
      )}>
        {icon}
      </div>
      
      <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] mb-1.5">{label}</div>
      <div className={cn("text-2xl font-extrabold tracking-tight font-display mb-2.5", valueStyles[type])}>
        {value}
      </div>
      
      <div className="flex items-center gap-1.5 font-mono text-[10px]">
        {trend && (
          <span className={cn(
            "flex items-center px-1.5 py-0.5 rounded-full",
            trend.startsWith('+') || trend.includes('rate') 
              ? "bg-[#10d97e]/12 text-[#10d97e]" 
              : "bg-[#ff4d6a]/12 text-[#ff4d6a]"
          )}>
            {trend.startsWith('+') ? <ArrowUpRight size={10} className="mr-0.5" /> : trend.startsWith('-') ? <ArrowDownRight size={10} className="mr-0.5" /> : null}
            {trend}
          </span>
        )}
        {subText && <span className="text-[#4a5368]">{subText}</span>}
        {trend && !subText && <span className="text-[#4a5368]">vs last month</span>}
      </div>
    </div>
  );
}
