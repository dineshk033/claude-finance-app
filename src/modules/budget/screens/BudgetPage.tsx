import { useState, useEffect } from 'react';
import { useBudget } from '../hooks/useBudget';
import BudgetSummaryHeader from '../components/BudgetSummaryHeader';
import BudgetCard from '../components/BudgetCard';
import BudgetModal from '../components/BudgetModal';
import BudgetAlerts from '../components/BudgetAlerts';
import BudgetVsActualChart from '../components/BudgetVsActualChart';
import { BudgetProgressItem } from '../types';
import { Plus, LayoutGrid, Info, Search, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency } from '@/src/lib/utils';

export function BudgetPage() {
  const { items, summary, loading, setBudget, deleteBudget, refetch } = useBudget();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetProgressItem | null>(null);
  
  // Page setup
  useEffect(() => {
    document.title = "Budget — FinLedger";
    
    // Focus refetch
    const onFocus = () => refetch();
    window.addEventListener('focus', onFocus);
    
    // N key shortcut
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'n' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        openCreate();
      }
    };
    window.addEventListener('keydown', handleKey);
    
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const openEdit = (item: BudgetProgressItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const month = new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  // Dummy available accounts for the modal (In real app fetch from DB)
  const availableAccounts = [
    { id: 'acc_6', name: 'Subscriptions', emoji: '📺', type: 'EXPENSE' },
    { id: 'acc_7', name: 'Healthcare', emoji: '🏥', type: 'EXPENSE' },
    { id: 'acc_8', name: 'Fitness', emoji: '💪', type: 'EXPENSE' },
    { id: 'acc_1', name: 'Groceries', emoji: '🛒', type: 'EXPENSE' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-8 max-lg:p-6 max-md:p-4 max-w-[1600px] mx-auto min-h-screen"
    >
      <header className="mb-10 flex items-end justify-between max-md:flex-col max-md:items-start max-md:gap-5">
        <div>
          <h1 className="text-4xl font-extrabold font-display tracking-tight text-white mb-2">Budget Policy</h1>
          <div className="flex items-center gap-4 text-[#4a5368] font-mono text-[10px] uppercase tracking-[3px]">
            <span>Monthly Cap Enforcement</span>
            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            <span>{month}</span>
          </div>
        </div>
        <button 
          onClick={openCreate}
          className="px-6 py-3.5 bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] text-white font-display font-bold text-sm rounded-2xl shadow-xl shadow-[#4f7eff]/20 hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center gap-2 group"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
          Set New Budget Policy
        </button>
      </header>

      <BudgetSummaryHeader summary={summary} loading={loading} month={month} />

      <BudgetAlerts items={items} onFix={(accId) => openEdit(items.find(i => i.accountId === accId)!)} />

      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/5 rounded-xl text-[#7c8599]">
              <LayoutGrid size={18} />
            </div>
            <h2 className="text-xl font-bold font-display tracking-tight">Category Budgets</h2>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="relative group max-sm:hidden">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4a5368] group-focus-within:text-[#4f7eff] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Filter categories..." 
                  className="bg-[#161b26] border border-white/5 rounded-xl py-2 pl-10 pr-4 text-xs font-mono outline-none focus:border-[#4f7eff]/30 transition-all w-48"
                />
             </div>
             <button className="p-2.5 bg-white/5 border border-white/[0.03] rounded-xl text-[#7c8599] hover:text-white transition-all">
                <Info size={18} />
             </button>
          </div>
        </div>

        {items.length === 0 && !loading ? (
          <div className="bg-[#111927] border-2 border-dashed border-white/10 rounded-[32px] p-20 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-white/5 rounded-[28px] flex items-center justify-center text-3xl mb-6 shadow-inner">🎯</div>
            <h3 className="text-2xl font-bold font-display text-white mb-3">No Active Budget Policies</h3>
            <p className="text-[#4a5368] max-w-md mx-auto mb-10 leading-relaxed">
              You haven't set any budgets yet. Start by setting monthly spending limits for your expense categories to keep your finances on track.
            </p>
            <button 
              onClick={openCreate}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-display font-bold hover:bg-[#4f7eff]/10 hover:border-[#4f7eff]/30 hover:text-[#4f7eff] transition-all"
            >
              Set Your First Budget
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6 max-2xl:grid-cols-2 max-sm:grid-cols-1">
            {loading ? (
              [1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-64 bg-white/5 border border-white/5 rounded-[24px] animate-pulse" />
              ))
            ) : (
              items.map((item, idx) => (
                <BudgetCard 
                  key={item.id} 
                  item={item} 
                  index={idx} 
                  onEdit={openEdit} 
                  onDelete={deleteBudget} 
                />
              ))
            )}

            {/* In-Grid Add Button */}
            {!loading && (
              <button 
                onClick={openCreate}
                className="border-2 border-dashed border-white/10 rounded-[24px] p-8 flex flex-col items-center justify-center gap-4 text-[#4a5368] hover:border-[#4f7eff]/40 hover:text-[#4f7eff] hover:bg-[#4f7eff]/5 transition-all group min-h-[280px]"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-[#4f7eff]/20 transition-all duration-500">
                  <Plus size={32} className="group-hover:rotate-90 transition-transform duration-500" />
                </div>
                <div className="text-center">
                  <span className="block font-display font-bold text-lg mb-1">Add Allocation</span>
                  <span className="block font-mono text-[9px] uppercase tracking-[2px] font-bold opacity-60">Set Category Limit</span>
                </div>
              </button>
            )}
          </div>
        )}
      </section>

      {!loading && items.length > 0 && (
        <section className="mb-8">
           <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-white/5 rounded-xl text-[#7c8599]">
              <TrendingUp size={18} />
            </div>
            <h2 className="text-xl font-bold font-display tracking-tight">Budget vs Actual Performance</h2>
          </div>
          <BudgetVsActualChart items={items} />
        </section>
      )}

      <BudgetModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={setBudget}
        editingItem={editingItem}
        availableAccounts={availableAccounts}
      />
    </motion.div>
  );
}
