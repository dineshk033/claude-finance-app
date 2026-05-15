import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { BudgetProgressItem } from '../types';
import { formatCurrency, cn } from '@/src/lib/utils';

interface BudgetVsActualChartProps {
  items: BudgetProgressItem[];
  loading?: boolean;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const budget = payload[0].value;
    const spent = payload[1].value;
    const remaining = budget - spent;
    const pct = ((spent / budget) * 100).toFixed(1);

    return (
      <div className="bg-[#10141c] border border-white/10 rounded-2xl p-4 shadow-2xl backdrop-blur-md">
        <p className="font-display font-bold text-white mb-2">{label}</p>
        <div className="space-y-1.5">
          <div className="flex justify-between gap-8 text-[11px]">
            <span className="text-[#7c8599]">Budget Limit:</span>
            <span className="font-mono font-bold text-white">{formatCurrency(budget)}</span>
          </div>
          <div className="flex justify-between gap-8 text-[11px]">
            <span className="text-[#7c8599]">Actual Spent:</span>
            <span className={cn("font-mono font-bold", spent > budget ? "text-[#ff4d6a]" : "text-[#10d97e]")}>
              {formatCurrency(spent)}
            </span>
          </div>
          <div className="h-[1px] bg-white/5 my-2" />
          <div className="flex justify-between gap-8 text-[11px]">
            <span className="text-[#7c8599]">{spent > budget ? 'Over By:' : 'Remaining:'}</span>
            <span className={cn("font-mono font-bold", spent > budget ? "text-[#ff4d6a]" : "text-[#10d97e]")}>
              {formatCurrency(Math.abs(remaining))}
            </span>
          </div>
          <div className="flex justify-between gap-8 text-[10px] pt-1">
            <span className="text-[#4a5368]">Utilization:</span>
            <span className="font-mono text-[#4a5368]">{pct}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function BudgetVsActualChart({ items, loading }: BudgetVsActualChartProps) {
  if (loading) {
    return (
      <div className="bg-[#10141c] border border-white/5 rounded-[24px] p-8 h-[340px] flex flex-col justify-end">
        <div className="flex items-baseline justify-around h-full gap-4">
          {[1,2,3,4,5].map(i => (
             <div key={i} className="flex gap-1 items-end h-full w-full">
                <div className="w-1/2 bg-white/5 rounded-t-lg animate-pulse" style={{ height: `${20 + Math.random()*50}%` }} />
                <div className="w-1/2 bg-white/10 rounded-t-lg animate-pulse" style={{ height: `${30 + Math.random()*60}%` }} />
             </div>
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
       <div className="bg-[#10141c] border border-white/5 rounded-[24px] p-20 flex flex-col items-center justify-center text-center">
         <p className="text-[#4a5368] font-mono text-xs uppercase tracking-widest">No budgets configured yet</p>
       </div>
    );
  }

  const data = items.map(item => ({
    name: item.category.length > 10 ? item.category.substring(0, 8) + '...' : item.category,
    fullName: item.category,
    budget: item.limit,
    spent: item.spent,
    status: item.status
  }));

  const getBarColor = (status: string) => {
    switch (status) {
      case 'exceeded': return { fill: '#ff4d6a22', stroke: '#ff4d6a' };
      case 'warning': return { fill: '#f5a62322', stroke: '#f5a623' };
      default: return { fill: '#10d97e22', stroke: '#10d97e' };
    }
  };

  const maxVal = Math.max(...items.flatMap(i => [i.limit, i.spent])) * 1.1;

  return (
    <div className="bg-[#10141c] border border-white/5 rounded-[24px] p-8">
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#4a5368', fontSize: 10, fontFamily: 'Space Mono' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#4a5368', fontSize: 10, fontFamily: 'Space Mono' }} 
              tickFormatter={v => `₹${v/1000}K`}
              width={45}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            
            <Bar dataKey="budget" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" radius={[6, 6, 0, 0]} barSize={20} />
            <Bar dataKey="spent" radius={[6, 6, 0, 0]} barSize={20}>
              {data.map((entry, index) => {
                const color = getBarColor(entry.status);
                return <Cell key={index} fill={color.fill} stroke={color.stroke} strokeWidth={1} />;
              })}
            </Bar>

            {items.filter(i => i.status === 'exceeded').map(i => (
              <ReferenceLine key={i.id} y={i.limit} stroke="#ff4d6a" strokeDasharray="3 3" opacity={0.5} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 mt-8 flex-wrap justify-center border-t border-white/5 pt-6">
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#7c8599] uppercase tracking-wider">
          <div className="w-4 h-1 bg-white/10 border border-white/20 rounded-sm" /> Budget Limit
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#7c8599] uppercase tracking-wider">
          <div className="w-3 h-3 bg-[#10d97e]/20 border border-[#10d97e] rounded-sm" /> On Track
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#7c8599] uppercase tracking-wider">
          <div className="w-3 h-3 bg-[#f5a623]/20 border border-[#f5a623] rounded-sm" /> Warning
        </div>
        <div className="flex items-center gap-2 font-mono text-[9px] text-[#7c8599] uppercase tracking-wider">
          <div className="w-3 h-3 bg-[#ff4d6a]/20 border border-[#ff4d6a] rounded-sm" /> Exceeded
        </div>
      </div>
    </div>
  );
}
