import { Budget } from '@/src/types';
import { cn, formatCurrency } from '@/src/lib/utils';
import { ArrowRight, AlertCircle } from 'lucide-react';

interface BudgetProgressProps {
  budgets: Budget[];
}

export function BudgetProgress({ budgets }: BudgetProgressProps) {
  return (
    <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 h-full flex flex-col hover:border-white/10 dark:hover:border-white/10 light:hover:border-black/5 shadow-sm transition-all">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold tracking-tight font-display dark:text-white light:text-[#1a1d23]">Cap Allocation</h3>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">Budget policy · May 2026</p>
        </div>
        <button className="font-mono text-[10px] text-[#4f7eff] uppercase tracking-[2px] flex items-center gap-1.5 hover:underline px-3 py-1.5 rounded-lg hover:bg-[#4f7eff]/10 transition-all">
          Edit <ArrowRight size={12} />
        </button>
      </div>

      <div className="flex flex-col gap-5 flex-1">
        {budgets.map((budget) => {
          const pct = Math.min((budget.spent / budget.limit) * 100, 100);
          const isOver = budget.spent > budget.limit;
          const isWarning = !isOver && pct > 85;

          return (
            <div key={budget.id} className="group">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2 text-[13px] font-medium transition-colors dark:group-hover:text-white light:group-hover:text-[#1a1d23]">
                  <span>{budget.emoji}</span>
                  {budget.category}
                </div>
                <div className="font-mono text-[11px] text-[#7c8599]">
                  <strong className="dark:text-[#f0f2f7] light:text-[#1a1d23]">{formatCurrency(budget.spent)}</strong> / {formatCurrency(budget.limit)}
                </div>
              </div>
              
              <div className="h-1.5 bg-[#1c2333] dark:bg-[#1c2333] light:bg-[#f0f2f7] rounded-full overflow-hidden mb-1.5 relative">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000 ease-out",
                    isOver ? "bg-[#ff4d6a] shadow-[0_0_10px_rgba(255,77,106,0.3)]" : 
                    isWarning ? "bg-[#f5a623] shadow-[0_0_10px_rgba(245,166,35,0.3)]" : 
                    "bg-[#10d97e] shadow-[0_0_10px_rgba(16,217,126,0.3)]"
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
              
              <div className={cn(
                "font-mono text-[9px] uppercase tracking-wider flex items-center gap-1.5",
                isOver ? "text-[#ff4d6a]" : 
                isWarning ? "text-[#f5a623]" : "text-[#10d97e]"
              )}>
                {isOver && <AlertCircle size={10} />}
                {isOver ? `⚠ Exceeded by ${formatCurrency(budget.spent - budget.limit)}` : 
                 isWarning ? `Approaching Limit · ${formatCurrency(budget.limit - budget.spent)} left` : 
                 `On Track · ${formatCurrency(budget.limit - budget.spent)} remaining`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
