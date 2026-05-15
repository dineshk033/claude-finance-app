import { useQuery } from '@tanstack/react-query';
import { dbService } from '@/src/services/db.service';
import { StatCard } from '../ui/StatCard';
import { TransactionList } from '../ui/TransactionList';
import { BudgetProgress } from '../ui/BudgetProgress';
import { InsightStrip } from '../ui/InsightStrip';
import { CashFlowChart } from '../ui/CashFlowChart';
import { ExpenseDonut } from '../ui/ExpenseDonut';
import { TrendingUp, TrendingDown, Shield, CreditCard, Download, Plus } from 'lucide-react';
import { formatCurrency } from '@/src/lib/utils';

export function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: () => dbService.getStats(),
  });

  const { data: budgets } = useQuery({
    queryKey: ['budgets'],
    queryFn: () => dbService.getBudgets(),
  });

  const { data: transactions } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => dbService.getTransactions(),
  });

  const { data: accounts } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => dbService.getAccounts(),
  });

  return (
    <div className="p-8 max-lg:p-6 max-md:p-4 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      <header className="mb-8 flex items-end justify-between max-md:flex-col max-md:items-start max-md:gap-4">
        <div>
          <h1 className="text-3xl max-sm:text-2xl font-bold tracking-tight font-display mb-1.5">Financial Monitor</h1>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px]">May 2026 · Real-time double-entry ledger</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2 font-mono text-[10px] text-[#4f7eff] uppercase tracking-[2px] rounded-lg hover:bg-[#4f7eff]/10 transition-colors flex items-center justify-center gap-2 border border-[#4f7eff]/10 md:border-none">
            <Download size={14} /> Export
          </button>
          <button className="flex-[2] md:flex-none px-4 py-2 font-mono text-[10px] bg-[#4f7eff]/15 text-[#4f7eff] border border-[#4f7eff]/30 uppercase tracking-[2px] rounded-lg hover:bg-[#4f7eff]/20 transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
            <Plus size={14} /> Add Transaction
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-6 max-xl:grid-cols-2 max-sm:grid-cols-1">
        <StatCard 
          label="Total Income" 
          value={formatCurrency(stats?.totalIncome || 0)} 
          trend="+12.4%" 
          type="income" 
          icon="💰" 
        />
        <StatCard 
          label="Total Expenses" 
          value={formatCurrency(stats?.totalExpenses || 0)} 
          trend="-5.2%" 
          type="expense" 
          icon="💸" 
        />
        <StatCard 
          label="Safe to Spend" 
          value={formatCurrency(stats?.safeToSpend || 0)} 
          type="safe" 
          icon="🛡️" 
          subText="Budget buffer"
        />
        <StatCard 
          label="Net Savings" 
          value={formatCurrency(stats?.netSavings || 0)} 
          trend={`${((stats?.savingsRate || 0)).toFixed(1)}% rate`} 
          type="savings" 
          icon="📈" 
        />
      </div>

      <InsightStrip insight={stats?.insight} />

      <div className="grid grid-cols-12 gap-6 mb-8">
        <div className="col-span-7 max-2xl:col-span-12">
          <CashFlowChart />
        </div>
        <div className="col-span-5 max-2xl:col-span-12">
          <ExpenseDonut />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-5 max-2xl:col-span-12">
          <BudgetProgress budgets={budgets || []} />
        </div>
        <div className="col-span-7 max-2xl:col-span-12">
          <TransactionList 
            transactions={transactions || []} 
            accounts={accounts || []}
          />
        </div>
      </div>
    </div>
  );
}
