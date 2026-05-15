import React, { useState, useMemo } from 'react';
import { BudgetProgressItem } from '../types';
import { formatCurrency, cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, AlertCircle, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

interface BudgetAlertsProps {
  items: BudgetProgressItem[];
  onFix?: (accountId: string) => void;
}

export default function BudgetAlerts({ items, onFix }: BudgetAlertsProps) {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const generatedAlerts = useMemo(() => {
    const alerts: Array<{ id: string; type: 'critical' | 'warning' | 'info'; icon: any; msg: React.ReactNode; accountId: string }> = [];

    // 1. Critical: Exceeded
    items.filter(i => i.status === 'exceeded').forEach(i => {
      const overage = i.spent - i.limit;
      const overPct = Math.round((overage / i.limit) * 100);
      alerts.push({
        id: `crit-${i.id}`,
        accountId: i.accountId,
        type: 'critical',
        icon: <AlertCircle className="text-[#ff4d6a]" />,
        msg: (
          <>
            <span className="font-bold text-white mr-1.5">{i.emoji} {i.category}</span>
            exceeded budget by <span className="text-[#ff4d6a] font-mono font-bold mr-1">{formatCurrency(overage)}</span>
            ({overPct}% over limit)
          </>
        )
      });
    });

    // 2. Warning: High Utilization (75-99%)
    items.filter(i => {
      const pct = (i.spent / i.limit) * 100;
      return pct >= 75 && pct < 100;
    }).forEach(i => {
      const pct = Math.round((i.spent / i.limit) * 100);
      alerts.push({
        id: `warn-${i.id}`,
        accountId: i.accountId,
        type: 'warning',
        icon: <AlertTriangle className="text-[#f5a623]" />,
        msg: (
          <>
            <span className="font-bold text-white mr-1.5">{i.emoji} {i.category}</span>
            is at <span className="text-[#f5a623] font-mono font-bold mx-1">{pct}%</span>
            — <span className="font-mono">{formatCurrency(i.limit - i.spent)}</span> left this month
          </>
        )
      });
    });

    // 3. Trend Warning
    items.filter(i => (i.trend || 0) > 20).forEach(i => {
      alerts.push({
        id: `trend-${i.id}`,
        accountId: i.accountId,
        type: 'warning',
        icon: <TrendingUp className="text-[#f5a623]" />,
        msg: (
          <>
            <span className="font-bold text-white mr-1.5">{i.category}</span>
            spending is up <span className="text-[#ff4d6a] font-mono font-bold mx-1">{i.trend}%</span> vs last month
          </>
        )
      });
    });

    // 4. Positive (Best performer only)
    const bestPerformer = [...items]
      .filter(i => (i.spent / i.limit) * 100 < 40)
      .sort((a, b) => (a.spent / a.limit) - (b.spent / b.limit))[0];

    if (bestPerformer) {
      alerts.push({
        id: `pos-${bestPerformer.id}`,
        accountId: bestPerformer.accountId,
        type: 'info',
        icon: <CheckCircle className="text-[#10d97e]" />,
        msg: (
          <>
            <span className="font-bold text-white mr-1.5">{bestPerformer.category}</span>
            is well within budget — {formatCurrency(bestPerformer.limit - bestPerformer.spent)} remaining
          </>
        )
      });
    }

    return alerts.filter(a => !dismissedIds.includes(a.id));
  }, [items, dismissedIds]);

  if (generatedAlerts.length === 0) {
    return (
      <div className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-[#10d97e]/5 border border-[#10d97e]/10 mb-8 max-w-max animate-in fade-in slide-in-from-left-4">
        <CheckCircle size={14} className="text-[#10d97e]" />
        <span className="font-mono text-[10px] text-[#10d97e] uppercase tracking-[2px]">All budgets are healthy this month</span>
      </div>
    );
  }

  return (
    <div className="space-y-3 mb-8">
      <AnimatePresence mode="popLayout">
        {generatedAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={cn(
              "flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all hover:translate-x-1",
              alert.type === 'critical' ? "bg-[#ff4d6a]/5 border-[#ff4d6a]/20" :
              alert.type === 'warning' ? "bg-[#f5a623]/5 border-[#f5a623]/20" :
              "bg-[#10d97e]/5 border-[#10d97e]/20"
            )}
          >
            <div className="shrink-0">{alert.icon}</div>
            <div className="flex-1 text-[13px] text-[#7c8599] leading-relaxed">
              {alert.msg}
            </div>
            
            <div className="flex items-center gap-4">
              {onFix && (alert.type === 'critical' || alert.type === 'warning') && (
                <button 
                  onClick={() => onFix(alert.accountId)}
                  className="font-mono text-[9px] uppercase tracking-widest text-[#4f7eff] hover:underline flex items-center gap-1"
                >
                  Apply Fix <ArrowRight size={10} />
                </button>
              )}
              <button 
                onClick={() => setDismissedIds(prev => [...prev, alert.id])}
                className="p-1.5 rounded-lg hover:bg-white/5 text-[#4a5368] transition-colors"
                title="Dismiss"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
