import React from 'react';
import { Zap } from 'lucide-react';
import { formatCurrency } from '@/src/lib/utils';

interface InsightStripProps {
  insight?: {
    category: string;
    amount: number;
    trend: number;
  };
}

export function InsightStrip({ insight }: InsightStripProps) {
  if (!insight) return null;

  return (
    <div className="bg-gradient-to-br from-[#1a2744] to-[#0f1a30] dark:from-[#1a2744] dark:to-[#0f1a30] light:from-[#ebeef5] light:to-[#f8f9fc] border border-[#4f7eff]/20 rounded-[24px] p-5 px-6 flex items-center max-sm:flex-col max-sm:items-start gap-5 mb-6 group transition-all hover:border-[#4f7eff]/40 shadow-sm">
      <div className="flex items-center gap-4 w-full">
        <div className="w-11 h-11 bg-[#4f7eff]/15 border border-[#4f7eff]/30 rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
          <Zap size={20} className="text-[#4f7eff] fill-[#4f7eff]/20" />
        </div>
        
        <div className="flex-1 text-[13px] leading-relaxed text-[#f0f2f7]/85 dark:text-[#f0f2f7]/85 light:text-[#4a5368] line-clamp-2 sm:line-clamp-none">
          Your spending on <strong className="dark:text-white light:text-[#1a1d23]">{insight.category}</strong> is <strong className="dark:text-white light:text-[#1a1d23]">{formatCurrency(insight.amount)}</strong> this month — <strong className={insight.trend > 0 ? "text-[#ff4d6a]" : "text-[#10d97e]"}>{Math.abs(insight.trend)}% {insight.trend > 0 ? 'above' : 'below'}</strong> average.
        </div>
      </div>
      
      <button className="bg-[#4f7eff]/15 border border-[#4f7eff]/30 rounded-xl px-4 py-2 font-mono text-[10px] text-[#4f7eff] uppercase tracking-[2px] whitespace-nowrap hover:bg-[#4f7eff]/25 transition-all max-sm:w-full">
        Analyze ↗
      </button>
    </div>
  );
}
