import React from 'react';
import { BudgetProgressItem } from '../types';
import { formatCurrency, cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { History, TrendingUp, TrendingDown, Trash2, Edit3, ArrowUpRight } from 'lucide-react';

interface BudgetCardProps {
  item: BudgetProgressItem;
  onEdit: (item: BudgetProgressItem) => void;
  onDelete: (accountId: string) => void | Promise<void>;
  index: number;
}

const BudgetCard: React.FC<BudgetCardProps> = ({ item, onEdit, onDelete, index }) => {
  const { category, emoji = "📂", limit, spent, status, trend } = item;
  const pct = limit > 0 ? (spent / limit) * 100 : 0;
  const displayPct = pct.toFixed(1);

  const getStatusConfig = () => {
    switch (status) {
      case 'exceeded':
        return {
          border: 'border-[#ff4d6a]/30 bg-[#ff4d6a]/5',
          badge: 'bg-[#ff4d6a]/20 text-[#ff4d6a]',
          text: 'Exceeded',
          bar: 'bg-gradient-to-r from-[#ff4d6a] to-[#ff7a90]',
          numberColor: 'text-[#ff4d6a]'
        };
      case 'warning':
        return {
          border: 'border-[#f5a623]/30',
          badge: 'bg-[#f5a623]/12 text-[#f5a623]',
          text: pct > 90 ? 'Critical' : 'Warning',
          bar: 'bg-gradient-to-r from-[#f5a623] to-[#ffd04e]',
          numberColor: 'text-[#f5a623]'
        };
      default:
        return {
          border: 'border-white/5 hover:border-[#10d97e]/20',
          badge: 'bg-[#10d97e]/12 text-[#10d97e]',
          text: 'On Track',
          bar: 'bg-gradient-to-r from-[#10d97e] to-[#39e8a0]',
          numberColor: 'text-[#10d97e]'
        };
    }
  };

  const config = getStatusConfig();

  const handleDelete = () => {
    if (window.confirm(`Delete budget for ${category}?`)) {
      onDelete(item.accountId);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "bg-[#10141c] border rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1.5 group relative",
        config.border
      )}
    >
      {/* Delete Button (Hover Only) */}
      <button 
        onClick={handleDelete}
        className="absolute top-4 right-4 p-2 text-[#4a5368] hover:text-[#ff4d6a] transition-all opacity-0 group-hover:opacity-100"
      >
        <Trash2 size={14} />
      </button>

      <div className="flex items-start justify-between mb-6">
        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
          {emoji}
        </div>
        <div className={cn("font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded-full mt-1", config.badge)}>
          {config.text}
        </div>
      </div>

      <div className="mb-5">
        <h4 className="font-display font-bold text-[15px]">{category}</h4>
        <div className="font-mono text-[10px] text-[#4a5368] mt-1 space-x-2">
          <span>Monthly limit:</span>
          {limit > 0 ? (
            <span className="text-[#7c8599] font-bold">{formatCurrency(limit)}</span>
          ) : (
            <span className="text-[#ff4d6a]">No limit set</span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-baseline mb-3">
        <div className={cn("font-display font-extrabold text-[22px] tracking-tight", config.numberColor)}>
          {formatCurrency(spent)}
        </div>
        <div className="font-mono text-[12px] text-[#4a5368]">/ {formatCurrency(limit)}</div>
      </div>

      {limit > 0 ? (
        <>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-4 relative">
             <motion.div 
              className={cn("h-full rounded-full", config.bar)}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(pct, 100)}%` }}
              transition={{ delay: index * 0.1 + 0.5, duration: 1, type: "spring" }}
            />
          </div>
          
          <div className="flex justify-between items-center mb-6">
            <div className={cn("font-mono text-[10px] font-bold", config.numberColor)}>
              {status === 'exceeded' ? `Over by ${formatCurrency(spent - limit)}` : `${formatCurrency(limit - spent)} remaining`}
            </div>
            <div className="font-display font-bold text-xs text-[#7c8599]">{displayPct}%</div>
          </div>
        </>
      ) : (
        <button 
          onClick={() => onEdit(item)}
          className="w-full py-3 mb-6 border border-dashed border-[#4f7eff]/30 rounded-xl text-[#4f7eff] font-mono text-[10px] uppercase tracking-widest hover:bg-[#4f7eff]/5 transition-all"
        >
          Set Budget Limit
        </button>
      )}

      <div className="h-[1px] bg-white/5 mb-5" />

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5">
          {trend ? (
            <div className={cn(
              "flex items-center font-mono text-[9px]",
              trend > 0 ? "text-[#ff4d6a]" : "text-[#10d97e]"
            )}>
              {trend > 0 ? <TrendingUp size={10} className="mr-0.5" /> : <TrendingDown size={10} className="mr-0.5" />}
              {Math.abs(trend)}% vs last month
            </div>
          ) : (
            <div className="text-[9px] font-mono text-[#4a5368] uppercase tracking-wider">New this month</div>
          )}
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => onEdit(item)}
            className={cn(
              "p-2 rounded-lg transition-all",
              status === 'exceeded' ? "bg-[#ff4d6a]/12 text-[#ff4d6a]" : "bg-white/5 text-[#7c8599] hover:text-white"
            )}
            title={status === 'exceeded' ? "Increase Limit" : "Edit"}
          >
            <Edit3 size={14} />
          </button>
          <button className="p-2 rounded-lg bg-white/5 text-[#7c8599] hover:text-white transition-all">
            <History size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BudgetCard;
