import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Line, ComposedChart, Area } from 'recharts';
import { StatisticsData } from '@/src/types';

export function CashFlowChart() {
  const [rawData, setRawData] = useState<any[]>([]);
  const [displayData, setDisplayData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState('6M');

  useEffect(() => {
    fetch('/api/statistics')
      .then(res => res.json())
      .then((d: StatisticsData) => {
        const processed = d.monthlyData.map(m => ({
          ...m,
          net: m.income - m.expenses
        }));
        setRawData(processed);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (rawData.length === 0) return;

    let filtered = [...rawData];
    if (range === '3M') {
      filtered = rawData.slice(-3);
    } else if (range === '6M') {
      filtered = rawData.slice(-6);
    } else if (range === '1Y') {
      filtered = rawData.slice(-12);
    }
    
    setDisplayData(filtered);
  }, [range, rawData]);

  if (loading) {
    return (
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 h-[400px] flex items-center justify-center transition-colors">
        <div className="font-mono text-[10px] animate-pulse text-[#4a5368]">CALCULATING FLOWS...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 h-[400px] flex flex-col hover:border-white/10 dark:hover:border-white/10 light:hover:border-black/5 transition-all shadow-sm">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold tracking-tight font-display dark:text-white light:text-[#1a1d23]">Cash Flow Trend</h3>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">Income vs Expenses · {range} view</p>
        </div>
        <select 
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="bg-[#161b26] dark:bg-[#161b26] light:bg-[#f0f2f7] border border-white/10 dark:border-white/10 light:border-black/10 rounded-lg px-3 py-1.5 font-mono text-[10px] text-[#f0f2f7] dark:text-[#f0f2f7] light:text-[#1a1d23] outline-none hover:border-[#4f7eff]/50 transition-all cursor-pointer"
        >
          <option value="3M">Last 3 Months</option>
          <option value="6M">Last 6 Months</option>
          <option value="1Y">This Year</option>
        </select>
      </div>

      <div className="flex-1 w-full -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={displayData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis 
              dataKey="month" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} 
              dy={10}
              interval="preserveStartEnd"
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} 
              tickFormatter={(value) => `₹${value/1000}K`}
              width={35}
            />
            <Tooltip 
              contentStyle={{ background: '#10141c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ fontSize: '12px' }}
              labelStyle={{ fontFamily: 'Space Mono', fontSize: '10px', color: '#4a5368', marginBottom: '4px' }}
              formatter={(value: any) => [`₹${value.toLocaleString('en-IN')}`, '']}
            />
            <Area 
              type="monotone" 
              dataKey="net" 
              fill="rgba(79,126,255,0.05)" 
              stroke="none" 
            />
            <Bar 
              dataKey="income" 
              fill="rgba(16,217,126,0.15)" 
              stroke="#10d97e" 
              strokeWidth={1.5} 
              radius={[6, 6, 0, 0]} 
              barSize={20}
            />
            <Bar 
              dataKey="expenses" 
              fill="rgba(255,77,106,0.15)" 
              stroke="#ff4d6a" 
              strokeWidth={1.5} 
              radius={[6, 6, 0, 0]} 
              barSize={20}
            />
            <Line 
              type="monotone" 
              dataKey="net" 
              stroke="#4f7eff" 
              strokeWidth={2.5} 
              dot={{ r: 4, fill: '#4f7eff', strokeWidth: 0 }} 
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center gap-6 mt-6 flex-wrap">
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#7c8599]">
          <div className="w-4 h-0.5 bg-[#10d97e]" /> Income
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#7c8599]">
          <div className="w-4 h-0.5 bg-[#ff4d6a]" /> Expenses
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#7c8599]">
          <div className="w-2 h-2 rounded-full bg-[#4f7eff]" /> Net Savings
        </div>
      </div>
    </div>
  );
}
