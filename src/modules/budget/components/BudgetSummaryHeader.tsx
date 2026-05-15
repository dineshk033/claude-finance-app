import { BudgetSummary } from '../types';
import { formatCurrency, cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

interface BudgetSummaryHeaderProps {
  summary: BudgetSummary | null;
  loading: boolean;
  month?: string;
}

export default function BudgetSummaryHeader({ summary, loading, month = "May 2026" }: BudgetSummaryHeaderProps) {
  if (loading || !summary) {
    return (
      <div className="bg-[#111927] border border-white/10 rounded-[24px] p-8 mb-8 animate-pulse">
        <div className="h-4 w-48 bg-white/5 rounded mb-8" />
        <div className="grid grid-cols-3 gap-8">
          {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/5 rounded-xl" />)}
        </div>
      </div>
    );
  }

  const { utilization, totalBudget, totalSpent, remaining, exceededCount, warningCount, onTrackCount } = summary;

  const getBarColor = () => {
    if (utilization >= 100) return "bg-gradient-to-r from-[#ff4d6a] to-[#ff7a90]";
    if (utilization >= 75) return "bg-gradient-to-r from-[#f5a623] to-[#ffd04e]";
    return "bg-gradient-to-r from-[#10d97e] to-[#39e8a0]";
  };

  const hasAlerts = exceededCount > 0 || warningCount > 0;

  return (
    <div className="bg-gradient-to-br from-[#111927] to-[#0e1520] border border-white/10 rounded-[24px] p-8 mb-8 group transition-all hover:border-[#4f7eff]/30">
      <div className="flex justify-between items-start mb-10">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold font-display tracking-tight">Monthly Budget Overview</h3>
            {hasAlerts && (
              <div className="flex items-center gap-1.5 bg-[#ff4d6a]/15 text-[#ff4d6a] px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border border-[#ff4d6a]/20">
                <div className="w-1.5 h-1.5 bg-[#ff4d6a] rounded-full animate-pulse" />
                {exceededCount + warningCount} Alerts Active
              </div>
            )}
          </div>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px] mt-2">{month} · {onTrackCount + warningCount + exceededCount} categories</p>
        </div>
        
        <div className="flex gap-2">
          {onTrackCount > 0 && <span className="bg-[#10d97e]/12 text-[#10d97e] font-mono text-[9px] px-3 py-1 rounded-full uppercase tracking-widest">{onTrackCount} On Track</span>}
          {warningCount > 0 && <span className="bg-[#f5a623]/12 text-[#f5a623] font-mono text-[9px] px-3 py-1 rounded-full uppercase tracking-widest">{warningCount} Warning</span>}
          {exceededCount > 0 && <span className="bg-[#ff4d6a]/12 text-[#ff4d6a] font-mono text-[9px] px-3 py-1 rounded-full uppercase tracking-widest">{exceededCount} Over</span>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 mb-12">
        <div className="text-center sm:text-left">
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] mb-2">Total Budget</div>
          <div className="text-3xl font-extrabold font-display tracking-tight text-white">{formatCurrency(totalBudget)}</div>
        </div>
        <div className="text-center sm:text-left border-x border-white/5 px-8">
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] mb-2">Total Spent</div>
          <div className={cn("text-3xl font-extrabold font-display tracking-tight", utilization >= 100 ? "text-[#ff4d6a]" : "text-white")}>
            {formatCurrency(totalSpent)}
          </div>
        </div>
        <div className="text-center sm:text-left">
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] mb-2">Remaining</div>
          <div className="text-3xl font-extrabold font-display tracking-tight text-[#10d97e]">{formatCurrency(remaining)}</div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-end font-mono text-[10px] uppercase tracking-[2px]">
          <span className="text-[#4a5368]">Overall Utilization</span>
          <span className={cn(utilization >= 100 ? "text-[#ff4d6a]" : utilization >= 75 ? "text-[#f5a623]" : "text-[#10d97e]")}>
            {utilization.toFixed(1)}% {utilization > 100 ? ' (Overflow)' : ''}
          </span>
        </div>
        <div className="h-2.5 bg-white/5 rounded-full overflow-hidden shadow-inner">
          <motion.div 
            className={cn("h-full rounded-full", getBarColor())}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(utilization, 100)}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}
