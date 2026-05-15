import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Download, Filter, DownloadCloud } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Line, LineChart, PieChart, Pie, Cell, Area } from 'recharts';
import { formatCurrency } from '@/src/lib/utils';
import { StatisticsData } from '@/src/types';
import { dbService } from '@/src/services/db.service';

const COLORS = ['#4f7eff', '#9b6dff', '#10d97e', '#ff4d6a', '#f5a623', '#3ec6d0'];

export function Statistics() {
  const [rawData, setRawData] = useState<StatisticsData | null>(null);
  const [displayData, setDisplayData] = useState<StatisticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState('6M');

  useEffect(() => {
    dbService.getStatistics()
      .then(d => {
        setRawData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!rawData) return;

    let filteredMonthly = [...rawData.monthlyData];
    if (range === '3M') {
      filteredMonthly = rawData.monthlyData.slice(-3);
    } else if (range === '6M') {
      filteredMonthly = rawData.monthlyData.slice(-6);
    } else if (range === '1Y') {
      filteredMonthly = rawData.monthlyData.slice(-12);
    }

    setDisplayData({
      ...rawData,
      monthlyData: filteredMonthly
    });
  }, [range, rawData]);

  if (loading || !displayData) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="font-mono text-xs animate-pulse text-[#4a5368]">LOADING INTELLIGENCE...</div>
      </div>
    );
  }

  const { monthlyData, categoryData } = displayData;

  const totalIncome = monthlyData.reduce((sum, d) => sum + d.income, 0);
  const totalExpense = monthlyData.reduce((sum, d) => sum + d.expenses, 0);
  const totalSaved = totalIncome - totalExpense;
  const avgSavingsRate = monthlyData.reduce((sum, d) => sum + d.rate, 0) / monthlyData.length;

  return (
    <div className="p-8 max-lg:p-6 max-md:p-4 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      <header className="mb-8 flex items-end justify-between max-md:flex-col max-md:items-start max-md:gap-4">
        <div>
          <h1 className="text-3xl max-sm:text-2xl font-bold tracking-tight font-display mb-1.5">Financial Intelligence</h1>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px]">{range} Analysis · Predictive Insights</p>
        </div>
        <button className="px-5 py-2.5 font-mono text-[10px] bg-[#4f7eff]/15 text-[#4f7eff] border border-[#4f7eff]/30 uppercase tracking-[2px] rounded-xl hover:bg-[#4f7eff]/20 transition-colors flex items-center gap-2 shadow-sm">
          <DownloadCloud size={14} /> Download Report
        </button>
      </header>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-none">
        <span className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] shrink-0">Range:</span>
        {['3M', '6M', '1Y'].map(r => (
          <button 
            key={r} 
            onClick={() => setRange(r)}
            className={`px-4 py-1.5 rounded-lg border font-mono text-[10px] transition-all shrink-0 ${range === r ? 'bg-[#4f7eff]/15 border-[#4f7eff]/40 text-[#4f7eff]' : 'bg-[#161b26] border-white/5 text-[#7c8599] hover:border-white/20'}`}
          >
            {r}
          </button>
        ))}
        <div className="w-[1px] h-5 bg-white/10 mx-2 shrink-0" />
        <select className="bg-[#161b26] border border-white/10 rounded-lg px-4 py-1.5 font-mono text-[10px] text-[#f0f2f7] outline-none hover:border-[#4f7eff]/50 transition-all shrink-0">
          <option>All Categories</option>
        </select>
        <select className="bg-[#161b26] border border-white/10 rounded-lg px-4 py-1.5 font-mono text-[10px] text-[#f0f2f7] outline-none hover:border-[#4f7eff]/50 transition-all shrink-0">
          <option>All Accounts</option>
        </select>
      </div>
      {/* Comparison Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8 max-xl:grid-cols-2 max-sm:grid-cols-1">
        {[
          { label: `Income (${range})`, value: formatCurrency(totalIncome), icon: '📥', color: 'text-[#10d97e]' },
          { label: `Expense (${range})`, value: formatCurrency(totalExpense), icon: '📤', color: 'text-[#ff4d6a]' },
          { label: `Saved (${range})`, value: formatCurrency(totalSaved), icon: '💎', color: 'text-[#9b6dff]' },
          { label: 'Avg Rate', value: `${avgSavingsRate.toFixed(1)}%`, icon: '📈', change: 'Trend', color: 'text-[#4f7eff]' },
        ].map((item, i) => (
          <div key={i} className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-2xl p-4 flex items-center gap-4 hover:border-white/10 dark:hover:border-white/10 light:hover:border-black/10 transition-all shadow-sm group">
            <div className="text-2xl shrink-0 group-hover:scale-110 transition-transform">{item.icon}</div>
            <div className="flex-1 min-w-0">
              <div className={`text-lg font-bold font-display tracking-tight truncate ${item.color}`}>{item.value}</div>
              <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8 max-xl:grid-cols-1">
        <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 shadow-sm">
          <h3 className="text-lg font-bold font-display mb-8 dark:text-white light:text-[#1a1d23]">Monthly Income vs Expenses</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} tickFormatter={v => `₹${v/1000}K`} width={35} />
                <Tooltip 
                  contentStyle={{ background: '#10141c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ fontFamily: 'Space Mono', fontSize: '10px' }}
                />
                <Bar dataKey="income" fill="#10d97e22" stroke="#10d97e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#ff4d6a22" stroke="#ff4d6a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 shadow-sm">
          <h3 className="text-lg font-bold font-display mb-8 dark:text-white light:text-[#1a1d23]">Savings Rate Trend</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} tickFormatter={v => `${v}%`} width={35} />
                <Tooltip 
                   contentStyle={{ background: '#10141c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                   labelStyle={{ fontFamily: 'Space Mono', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="rate" fill="#9b6dff11" stroke="#9b6dff" strokeWidth={2} />
                <Line type="monotone" dataKey="rate" stroke="#9b6dff" strokeWidth={2.5} dot={{ r: 4, fill: '#9b6dff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 mb-8 max-2xl:grid-cols-1">
        <div className="col-span-8 max-2xl:col-span-12 bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 shadow-sm">
          <h3 className="text-lg font-bold font-display mb-8 dark:text-white light:text-[#1a1d23]">Category Expenditure Analysis</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 9, fontFamily: 'Space Mono' }} tickFormatter={v => `₹${v/1000}K`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#4a5368', fontSize: 10, fontFamily: 'Space Mono' }} width={80} />
                <Tooltip 
                   contentStyle={{ background: '#10141c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length] + '33'} stroke={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-4 max-2xl:col-span-12 bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 shadow-sm">
          <h3 className="text-lg font-bold font-display mb-8 dark:text-white light:text-[#1a1d23]">Wealth Distribution</h3>
          <div className="h-[220px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{name:'Bank', value:95444}, {name:'Invest', value:91916}]} innerRadius="65%" outerRadius="85%" dataKey="value" stroke="none">
                  <Cell fill="#4f7eff" />
                  <Cell fill="#9b6dff" />
                </Pie>
                <Tooltip contentStyle={{ background: '#10141c', border: 'none', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-6">
            <div className="flex justify-between items-center text-[12px]">
              <div className="flex items-center gap-2 text-[#7c8599]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#4f7eff]" /> HDFC Bank
              </div>
              <div className="font-mono font-bold dark:text-white light:text-[#1a1d23]">₹95,444</div>
            </div>
            <div className="flex justify-between items-center text-[12px]">
              <div className="flex items-center gap-2 text-[#7c8599]">
                <div className="w-2.5 h-2.5 rounded-full bg-[#9b6dff]" /> RD Account
              </div>
              <div className="font-mono font-bold dark:text-white light:text-[#1a1d23]">₹91,916</div>
            </div>
          </div>
        </div>
      </div>

      {/* Month-over-Month Comparison */}
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 mb-8 overflow-hidden shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-bold font-display tracking-tight dark:text-white light:text-[#1a1d23]">Month-over-Month Comparison</h3>
          <p className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] mt-1">Detailed breakdown · Last 4 months</p>
        </div>

        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="border-b border-white/5">
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest">Month</th>
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest text-right">Income</th>
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest text-right">Expenses</th>
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest text-right">Savings</th>
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest text-center">Savings Rate</th>
                <th className="py-3 font-mono text-[9px] text-[#4a5368] uppercase tracking-widest text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              {[...monthlyData].reverse().map((row, i) => (
                <tr key={i} className="group hover:bg-white/[0.02] dark:hover:bg-white/[0.02] light:hover:bg-black/[0.02] transition-colors">
                  <td className="py-4 font-mono text-xs dark:text-[#f0f2f7] light:text-[#1a1d23]">{row.month} 2026</td>
                  <td className="py-4 font-mono text-xs text-[#10d97e] text-right">{formatCurrency(row.income)}</td>
                  <td className="py-4 font-mono text-xs text-[#ff4d6a] text-right">{formatCurrency(row.expenses)}</td>
                  <td className="py-4 font-mono text-xs text-[#9b6dff] text-right">{formatCurrency(row.income - row.expenses)}</td>
                  <td className="py-4 text-center">
                    <span className="bg-[#10d97e]/10 text-[#10d97e] text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                      {row.rate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <span className={`text-[10px] font-mono px-3 py-0.5 rounded-full border border-white/5 ${row.rate > 40 ? 'text-[#10d97e]' : row.rate > 20 ? 'text-[#f5a623]' : 'text-[#ff4d6a]'} bg-white/5 dark:bg-white/5 light:bg-black/5 uppercase tracking-widest`}>
                      {row.rate > 40 ? 'Excellent' : row.rate > 20 ? 'Good' : 'Needs Work'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Smart Insights */}
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="text-lg font-bold font-display tracking-tight dark:text-white light:text-[#1a1d23]">Smart Insights</h3>
          <p className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] mt-1">AI-powered pattern detection</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#ff4d6a]/5 dark:bg-[#ff4d6a]/5 light:bg-[#ff4d6a]/5 border border-[#ff4d6a]/20 group transition-all hover:bg-[#ff4d6a]/10">
            <div className="w-4 h-4 rounded-full bg-[#ff4d6a] shadow-[0_0_10px_rgba(255,77,106,0.5)] shrink-0" />
            <div className="text-[13px] leading-relaxed dark:text-[#f0f2f7]/90 light:text-[#4a5368]">
              <strong className="dark:text-white light:text-[#1a1d23]">Food & Dining:</strong> You've exceeded your budget 3 months in a row. Average overspend: <span className="text-[#ff4d6a] font-mono">₹614/month</span>.
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#f5a623]/5 dark:bg-[#f5a623]/5 light:bg-[#f5a623]/5 border border-[#f5a623]/20 group transition-all hover:bg-[#f5a623]/10">
            <div className="w-4 h-4 rounded-full bg-[#f5a623] shadow-[0_0_10px_rgba(245,166,35,0.5)] shrink-0" />
            <div className="text-[13px] leading-relaxed dark:text-[#f0f2f7]/90 light:text-[#4a5368]">
              <strong className="dark:text-white light:text-[#1a1d23]">Transport:</strong> Spending is trending upward (<span className="text-[#f5a623] font-mono">+18%</span> over 3 months). Consider reviewing commute costs.
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#10d97e]/5 dark:bg-[#10d97e]/5 light:bg-[#10d97e]/5 border border-[#10d97e]/20 group transition-all hover:bg-[#10d97e]/10">
            <div className="w-4 h-4 rounded-full bg-[#10d97e] shadow-[0_0_10px_rgba(16,217,126,0.5)] shrink-0" />
            <div className="text-[13px] leading-relaxed dark:text-[#f0f2f7]/90 light:text-[#4a5368]">
              <strong className="dark:text-white light:text-[#1a1d23]">Utilities:</strong> Down <span className="text-[#10d97e] font-mono">22%</span> compared to last quarter. Your energy-saving efforts are paying off.
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#4f7eff]/5 dark:bg-[#4f7eff]/5 light:bg-[#4f7eff]/5 border border-[#4f7eff]/20 group transition-all hover:bg-[#4f7eff]/10">
            <div className="w-4 h-4 rounded-full bg-[#4f7eff] shadow-[0_0_10px_rgba(79,126,255,0.5)] flex items-center justify-center shrink-0">
               <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
            </div>
            <div className="text-[13px] leading-relaxed dark:text-[#f0f2f7]/90 light:text-[#4a5368]">
              <strong className="dark:text-white light:text-[#1a1d23]">Savings Streak:</strong> You've maintained <span className="text-[#4f7eff] font-mono">44%+</span> savings rate for 2 consecutive months. Goal: sustain through June.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
