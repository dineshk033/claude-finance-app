import { Transaction, TransactionType } from '@/src/types';
import { cn, formatCurrency } from '@/src/lib/utils';
import { ArrowRight } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  return (
    <div className="bg-[#10141c] border border-white/5 rounded-[24px] p-6 h-full flex flex-col hover:border-white/10 transition-all">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold tracking-tight font-display">Ledger Journal</h3>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px] mt-0.5">Latest 8 entries</p>
        </div>
        <button className="font-mono text-[10px] text-[#4f7eff] uppercase tracking-[2px] flex items-center gap-1.5 hover:underline px-3 py-1.5 rounded-lg hover:bg-[#4f7eff]/10 transition-all">
          Full Archive <ArrowRight size={12} />
        </button>
      </div>

      <div className="flex flex-col flex-1">
        {transactions.map((tx) => (
          <div 
            key={tx.id}
            className="flex items-center gap-3.5 p-3 rounded-xl cursor-pointer hover:bg-[#161b26] transition-colors group"
          >
            <div className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 transition-transform group-hover:scale-105 shadow-sm",
              tx.type === TransactionType.INCOME ? "bg-[#10d97e]/12" : 
              tx.type === TransactionType.EXPENSE ? "bg-[#ff4d6a]/12" : "bg-[#4f7eff]/15"
            )}>
              {tx.icon || (tx.type === TransactionType.INCOME ? '💼' : '💸')}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold truncate group-hover:text-white transition-colors">{tx.name}</div>
              <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-wider mt-0.5">
                {tx.accountId} · {tx.date}
              </div>
            </div>
            
            <div className="text-right">
              <div className={cn(
                "font-display font-bold text-sm",
                tx.type === TransactionType.INCOME ? "text-[#10d97e]" : 
                tx.type === TransactionType.EXPENSE ? "text-[#ff4d6a]" : "text-[#4f7eff]"
              )}>
                {tx.type === TransactionType.EXPENSE ? '−' : tx.type === TransactionType.INCOME ? '+' : ''}
                {formatCurrency(tx.amount)}
              </div>
              <div className="font-mono text-[8px] uppercase tracking-wider text-[#4a5368] mt-0.5">
                {tx.type}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
