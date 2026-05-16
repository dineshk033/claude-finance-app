import { useQuery } from '@tanstack/react-query';
import { formatCurrency, cn } from '@/src/lib/utils';
import { AlertCircle, Plus } from 'lucide-react';
import { dbService } from '@/src/services/db.service';

export function Budget() {
  const { data: budgets } = useQuery({
    queryKey: ['budgets'],
    queryFn: () => dbService.getBudgets(),
  });

  const totalBudget = budgets?.reduce((acc: number, b: any) => acc + b.limit, 0) || 0;
  const totalSpent = budgets?.reduce((acc: number, b: any) => acc + b.spent, 0) || 0;
  const remaining = Math.max(totalBudget - totalSpent, 0);
  const utilization = (totalSpent / totalBudget) * 100;

  return (
    <div className="p-8 max-md:p-4 animate-in fade-in duration-500">
      <header className="mb-8 flex items-end justify-between max-md:flex-col max-md:items-start max-md:gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-display mb-1.5">Budget Policy</h1>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px]">Monthly cap enforcement · May 2026</p>
        </div>
        <button className="px-5 py-2.5 font-mono text-[10px] bg-[#4f7eff]/15 text-[#4f7eff] border border-[#4f7eff]/30 uppercase tracking-[2px] rounded-xl hover:bg-[#4f7eff]/20 transition-colors flex items-center gap-2 shadow-sm">
          <Plus size={14} /> Set New Budget
        </button>
      </header>

      {/* Summary Area */}
      <div className="bg-gradient-to-br from-[#111927] to-[#0e1520] border border-white/10 rounded-[24px] p-6 mb-8 hover:border-[#4f7eff]/30 transition-all group">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold tracking-tight font-display">Monthly Budget Overview</h3>
            <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">{budgets?.length || 0} categories · Policy active</p>
          </div>
          <div className="flex gap-2">
            <span className="bg-[#10d97e]/12 text-[#10d97e] font-mono text-[9px] px-2.5 py-1 rounded-full uppercase tracking-widest">On Track</span>
            <span className="bg-[#ff4d6a]/12 text-[#ff4d6a] font-mono text-[9px] px-2.5 py-1 rounded-full uppercase tracking-widest">Alerts Active</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8 mt-10 max-sm:grid-cols-1 max-sm:gap-6">
          <div className="text-center group-hover:scale-105 transition-transform border-r border-white/5 last:border-none max-sm:border-r-0 max-sm:border-b max-sm:pb-4">
            <div className="text-2xl font-extrabold font-display mb-1 tracking-tight">{formatCurrency(totalBudget)}</div>
            <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Total Budgeted</div>
          </div>
          <div className="text-center group-hover:scale-105 transition-transform border-r border-white/5 last:border-none max-sm:border-r-0 max-sm:border-b max-sm:pb-4">
            <div className="text-2xl font-extrabold font-display mb-1 tracking-tight text-[#ff4d6a]">{formatCurrency(totalSpent)}</div>
            <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Overall Spent</div>
          </div>
          <div className="text-center group-hover:scale-105 transition-transform">
            <div className="text-2xl font-extrabold font-display mb-1 tracking-tight text-[#10d97e]">{formatCurrency(remaining)}</div>
            <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Available Cap</div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center font-mono text-[10px] uppercase tracking-[2px]">
            <span className="text-[#4a5368]">Total Allocation Progress</span>
            <span className={cn(utilization > 90 ? "text-[#ff4d6a]" : utilization > 75 ? "text-[#f5a623]" : "text-[#10d97e]")}>
              {utilization.toFixed(1)}% Utilized
            </span>
          </div>
          <div className="h-2.5 bg-white/5 rounded-full overflow-hidden shadow-inner">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-1000",
                utilization > 90 ? "bg-[#ff4d6a]" : utilization > 75 ? "bg-[#f5a623]" : "bg-[#10d97e]"
              )}
              style={{ width: `${utilization}%` }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Budget Cards */}
      <div className="grid grid-cols-3 gap-6 max-xl:grid-cols-2 max-md:grid-cols-1">
        {budgets?.map((budget: any) => {
          const pct = Math.min((budget.spent / budget.limit) * 100, 100).toFixed(1);
          const isOver = budget.spent > budget.limit;
          
          return (
            <div 
              key={budget.id} 
              className={cn(
                "bg-[#10141c] border rounded-[24px] p-6 transition-all hover:-translate-y-1 group",
                isOver ? "border-[#ff4d6a]/30 bg-[#ff4d6a]/5" : "border-white/5 hover:border-white/15"
              )}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {budget.emoji}
                </div>
                <div className={cn(
                  "font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded-full",
                  isOver ? "bg-[#ff4d6a]/20 text-[#ff4d6a]" : "bg-[#10d97e]/12 text-[#10d97e]"
                )}>
                  {isOver ? 'Exceeded' : 'On Track'}
                </div>
              </div>

              <div className="mb-5">
                <h4 className="font-display font-bold text-lg">{budget.category}</h4>
                <div className="font-mono text-[10px] text-[#4a5368] mt-1">Monthly cap: {formatCurrency(budget.limit)}</div>
              </div>

              <div className="flex justify-between items-baseline mb-3">
                <div className={cn("font-display font-extrabold text-2xl tracking-tighter", isOver ? "text-[#ff4d6a]" : "text-[#10d97e]")}>
                  {formatCurrency(budget.spent)}
                </div>
                <div className="font-mono text-xs text-[#4a5368]">/ {formatCurrency(budget.limit)}</div>
              </div>

              <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                <div 
                  className={cn("h-full rounded-full transition-all duration-1000", isOver ? "bg-[#ff4d6a]" : "bg-[#10d97e]")}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="flex justify-between items-center pt-5 border-t border-white/5 mt-auto">
                <div className={cn("font-mono text-[10px] font-bold", isOver ? "text-[#ff4d6a]" : "text-[#10d97e]")}>
                  {isOver ? `Over by ${formatCurrency(budget.spent - budget.limit)}` : `${formatCurrency(budget.limit - budget.spent)} left`}
                </div>
                <div className="font-display font-bold text-sm text-[#7c8599]">{pct}%</div>
              </div>
            </div>
          );
        })}

        <button className="border-2 border-dashed border-white/10 rounded-[24px] p-8 flex flex-col items-center justify-center gap-3 text-[#4a5368] hover:border-[#4f7eff]/40 hover:text-[#4f7eff] hover:bg-[#4f7eff]/5 transition-all group">
          <Plus size={32} className="group-hover:scale-125 transition-transform" />
          <span className="font-mono text-[11px] uppercase tracking-[3px] font-bold">Add New Budget</span>
        </button>
      </div>
    </div>
  );
}
