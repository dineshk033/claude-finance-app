import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '@/src/lib/utils';
import { StatisticsData } from '@/src/types';

const COLORS = ['#4f7eff', '#ff4d6a', '#10d97e', '#9b6dff', '#f5a623', '#3ec6d0'];

export function ExpenseDonut() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/statistics')
      .then(res => res.json())
      .then((d: StatisticsData) => {
        const processed = d.currentMonthCategoryData.map((c, idx) => ({
          ...c,
          color: COLORS[idx % COLORS.length]
        }));
        setData(processed);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (loading) {
    return (
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 h-full flex items-center justify-center transition-colors">
        <div className="font-mono text-[10px] animate-pulse text-[#4a5368]">ANALYZING VELOCITY...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 h-full flex flex-col hover:border-white/10 dark:hover:border-white/10 light:hover:border-black/5 shadow-sm transition-all">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="text-lg font-bold tracking-tight font-display dark:text-white light:text-[#1a1d23]">Expense Velocity</h3>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">Category breakdown · May</p>
        </div>
        <button className="font-mono text-[10px] text-[#4f7eff] uppercase tracking-[2px] hover:underline">All →</button>
      </div>

      <div className="flex-1 relative min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius="65%"
              outerRadius="85%"
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
               contentStyle={{ background: '#10141c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
               itemStyle={{ fontSize: '11px', color: '#f0f2f7' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-[2px]">Total Out</div>
          <div className="font-display font-extrabold text-xl tracking-tight text-[#ff4d6a]">₹{(total / 1000).toFixed(1)}K</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 lg:flex lg:flex-col gap-x-4 gap-y-2.5">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2 group">
            <div className="w-1.5 h-1.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
            <div className="text-[11px] text-[#7c8599] flex-1 dark:group-hover:text-[#f0f2f7] light:group-hover:text-[#1a1d23] transition-colors truncate">{item.name}</div>
            <div className="font-mono text-[11px] font-bold whitespace-nowrap dark:text-[#f0f2f7] light:text-[#1a1d23]">{formatCurrency(item.value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
