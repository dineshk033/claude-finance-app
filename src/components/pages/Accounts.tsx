import React, { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Landmark, Plus, ArrowRight, MoreHorizontal, Wallet, CreditCard, TrendingUp, ShoppingCart, Trash2, Edit2, ShieldAlert } from 'lucide-react';
import { Account, Budget, Category } from '@/src/types';
import { dbService } from '@/src/services/db.service';
import { formatCurrency, cn } from '@/src/lib/utils';
import { AccountModal } from '../AccountModal';
import { CategoryModal } from '../CategoryModal';

export function Accounts() {
  const queryClient = useQueryClient();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const refreshData = () => {
    setLoading(true);
    Promise.all([
      dbService.getAccounts(),
      dbService.getBudgets(),
      dbService.getCategories()
    ]).then(([accs, buds, cats]) => {
      setAccounts(accs);
      setBudgets(buds);
      setCategories(cats);
      setLoading(false);
    });
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleSaveAccount = async (accountData: Omit<Account, 'id'>) => {
    if (editingAccount) {
      await dbService.updateAccount(editingAccount.id, accountData);
    } else {
      await dbService.addAccount(accountData);
    }
    
    // Invalidate React Query cache
    queryClient.invalidateQueries({ queryKey: ['accounts'] });
    queryClient.invalidateQueries({ queryKey: ['stats'] });
    queryClient.invalidateQueries({ queryKey: ['statistics'] });

    setIsModalOpen(false);
    setEditingAccount(null);
    refreshData();
  };

  const handleDeleteAccount = async (id: string) => {
    if (confirm('Are you sure you want to delete this account? This will not affect existing transactions but might orphan them in the view.')) {
      await dbService.deleteAccount(id);
      
      // Invalidate React Query cache
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['statistics'] });

      refreshData();
    }
  };

  const handleSaveCategory = async (categoryData: Omit<Category, 'id'>) => {
    if (editingCategory) {
      await dbService.updateCategory(editingCategory.id, categoryData);
    } else {
      await dbService.addCategory(categoryData);
    }

    // Invalidate React Query cache
    queryClient.invalidateQueries({ queryKey: ['categories'] });
    queryClient.invalidateQueries({ queryKey: ['stats'] });

    setIsCategoryModalOpen(false);
    setEditingCategory(null);
    refreshData();
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Delete this category? Transactions using it will lose their category label.')) {
      await dbService.deleteCategory(id);

      // Invalidate React Query cache
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });

      refreshData();
    }
  };

  const debitEntities = accounts.filter(a => a.type === 'asset');
  const creditEntities = accounts.filter(a => a.type === 'liability');
  
  const totalAssets = accounts.filter(a => a.type === 'asset').reduce((s, a) => s + Math.abs(a.balance), 0);
  const totalLiabilities = accounts.filter(a => a.type === 'liability').reduce((s, a) => s + Math.abs(a.balance), 0);
  const netWorth = totalAssets - totalLiabilities;

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-[#4f7eff]/20 border-t-[#4f7eff] rounded-full animate-spin" />
          <div className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[4px]">Audit in Progress...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-lg:p-6 max-md:p-4 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 max-sm:flex-col max-sm:gap-4">
        <div>
          <h1 className="text-3xl max-sm:text-2xl font-bold tracking-tight font-display mb-1.5 text-white dark:text-white light:text-[#1a1d23]">Accounts</h1>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px]">Chart of accounts · {accounts.length + categories.length} entities</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setEditingAccount(null);
              setIsModalOpen(true);
            }}
            className="px-5 py-2.5 bg-[#4f7eff] text-white rounded-xl font-mono text-[10px] uppercase tracking-[2px] font-bold hover:bg-[#4f7eff]/90 transition-all flex items-center gap-2 shadow-lg shadow-[#4f7eff]/20 active:scale-[0.98]"
          >
            <Plus size={16} /> New Account
          </button>
        </div>
      </div>

      {/* Net Worth Hero */}
      <div className="bg-[#0a0d16] dark:bg-[#0a0d16] light:bg-[#f8f9fb] border border-white/5 dark:border-white/5 light:border-black/5 rounded-[32px] p-10 max-lg:p-8 max-md:p-6 mb-12 relative overflow-hidden">
        <div className="flex flex-row justify-between items-center gap-8 max-xl:flex-col max-xl:items-start max-xl:gap-10">
          
          {/* Left: Net Worth Display */}
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[6px] mb-4 font-bold opacity-80">Net Worth</div>
            <div className={cn(
              "text-6xl max-lg:text-5xl max-md:text-4xl font-bold font-display tracking-tighter mb-6 truncate",
              netWorth >= 0 ? "text-[#10d97e]" : "text-[#ff4d6a]"
            )}>
              {formatCurrency(netWorth)}
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] text-[#4a5368] uppercase tracking-[1px] flex-wrap max-md:text-[9px]">
              <div className="flex items-center gap-1.5 bg-white/5 dark:bg-white/5 light:bg-black/5 px-2.5 py-1 rounded-lg">
                <span className="opacity-60">Assets</span>
                <span className="text-[#10d97e] font-bold">{formatCurrency(totalAssets)}</span>
              </div>
              <span className="opacity-20">—</span>
              <div className="flex items-center gap-1.5 bg-white/5 dark:bg-white/5 light:bg-black/5 px-2.5 py-1 rounded-lg">
                <span className="opacity-60">Liabilities</span>
                <span className="text-[#ff4d6a] font-bold">{formatCurrency(totalLiabilities)}</span>
              </div>
            </div>
          </div>

          {/* Right: Stacked Detail Cards */}
          <div className="flex flex-col gap-3 min-w-[320px] max-lg:min-w-0 max-xl:w-full">
            {/* Debt / Asset Ratio Card */}
            <div className="bg-[#10141c]/60 dark:bg-[#10141c]/60 light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-2xl p-4 flex items-center justify-between transition-all hover:bg-white/[0.04]">
              <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-[3px] font-bold">Debt / Asset Health</div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold font-display text-[#f0a020]">
                  {((totalLiabilities / (totalAssets || 1)) * 100).toFixed(1)}%
                </span>
                <span className="font-mono text-[8px] text-[#4a5368] uppercase">Ratio</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Asset Accounts */}
      <div className="mb-10 animate-in slide-in-from-bottom-4 duration-500 delay-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="font-mono text-[10px] text-[#10d97e] uppercase tracking-[4px] font-bold">🏦 Assets</div>
          <div className="h-[1px] flex-1 bg-white/5 dark:bg-white/5 light:bg-black/5" />
          <div className="font-mono text-[9px] text-[#4a5368]">
            {accounts.filter(a => a.type === 'asset').length} ACCOUNTS · {formatCurrency(totalAssets)} TOTAL
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-2 max-md:grid-cols-1">
          {accounts.filter(a => a.type === 'asset').map(acc => (
            <div key={acc.id} className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-3xl p-6 hover:border-[#10d97e]/30 transition-all group relative overflow-hidden shadow-sm">
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#10d97e] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-xl flex items-center justify-center text-2xl border border-white/5 dark:border-white/5 light:border-black/10">
                  {acc.icon || '🏦'}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button 
                    onClick={() => {
                      setEditingAccount(acc);
                      setIsModalOpen(true);
                    }}
                    className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#4f7eff]"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDeleteAccount(acc.id)}
                    className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#ff4d6a]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="font-bold text-base mb-0.5 text-white dark:text-white light:text-[#1a1d23]">{acc.name}</div>
              <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-wider">#{acc.id} · {acc.type} · {acc.currency || 'INR'}</div>
              <div className="text-3xl font-bold font-display text-[#10d97e] mt-4 mb-3">{formatCurrency(acc.balance)}</div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-0.5 bg-[#10d97e]/10 text-[#10d97e] rounded font-mono text-[8px] uppercase tracking-wider font-bold">ASSET</span>
                <span className="font-mono text-[9px] text-[#4a5368]">Normal: Debit</span>
              </div>
              <div className="pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5 flex justify-between items-center text-[#4a5368]">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#4a5368]">Balance Sheet</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform group-hover:text-[#4f7eff]" />
              </div>
            </div>
          ))}
          <button 
            onClick={() => {
              setEditingAccount(null);
              setIsModalOpen(true);
            }}
            className="border-2 border-dashed border-white/5 dark:border-white/5 light:border-black/10 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 text-[#4a5368] hover:border-[#4f7eff]/40 hover:bg-[#4f7eff]/5 transition-all group min-h-[220px]"
          >
             <div className="w-12 h-12 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">＋</div>
             <span className="font-mono text-[10px] uppercase tracking-[3px]">Add Asset Account</span>
          </button>
        </div>
      </div>

      {/* Liability Accounts */}
      <div className="mb-10 animate-in slide-in-from-bottom-4 duration-500 delay-200">
        <div className="flex items-center gap-4 mb-6">
          <div className="font-mono text-[10px] text-[#ff4d6a] uppercase tracking-[4px] font-bold">💳 Liabilities</div>
          <div className="h-[1px] flex-1 bg-white/5 dark:bg-white/5 light:bg-black/5" />
          <div className="font-mono text-[9px] text-[#4a5368]">
            {accounts.filter(a => a.type === 'liability').length} ACCOUNTS · {formatCurrency(totalLiabilities)} OUTSTANDING
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-2 max-md:grid-cols-1">
          {accounts.filter(a => a.type === 'liability').map(acc => (
            <div key={acc.id} className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-3xl p-6 hover:border-[#ff4d6a]/30 transition-all group relative overflow-hidden shadow-sm">
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#ff4d6a] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-xl flex items-center justify-center text-2xl border border-white/5 dark:border-white/5 light:border-black/10">
                   {acc.icon || '🏠'}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <button 
                    onClick={() => {
                      setEditingAccount(acc);
                      setIsModalOpen(true);
                    }}
                    className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#4f7eff]"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={() => handleDeleteAccount(acc.id)}
                    className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#ff4d6a]"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="font-bold text-base mb-0.5 text-white dark:text-white light:text-[#1a1d23]">{acc.name}</div>
              <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-wider">#{acc.id} · {acc.type} · {acc.currency || 'INR'}</div>
              <div className="text-3xl font-bold font-display text-[#ff4d6a] mt-4 mb-3">{formatCurrency(Math.abs(acc.balance))}</div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-0.5 bg-[#ff4d6a]/10 text-[#ff4d6a] rounded font-mono text-[8px] uppercase tracking-wider font-bold">LIABILITY</span>
                <span className="font-mono text-[9px] text-[#4a5368]">Normal: Credit</span>
              </div>
              <div className="pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5 flex justify-between items-center text-[#4a5368]">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#4a5368]">Debt Journal</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform group-hover:text-[#4f7eff]" />
              </div>
            </div>
          ))}
          <button 
            onClick={() => {
              setEditingAccount(null);
              setIsModalOpen(true);
            }}
            className="border-2 border-dashed border-white/5 dark:border-white/5 light:border-black/10 rounded-3xl p-6 flex flex-col items-center justify-center gap-3 text-[#4a5368] hover:border-[#4f7eff]/40 hover:bg-[#4f7eff]/5 transition-all group min-h-[220px]"
          >
             <div className="w-12 h-12 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">＋</div>
             <span className="font-mono text-[10px] uppercase tracking-[3px]">Add Liability account</span>
          </button>
        </div>
      </div>

      {/* Global Category Matrix */}
      <div className="grid grid-cols-2 gap-10 max-xl:grid-cols-1 mb-10">
        {/* Income Categories */}
        <div className="animate-in slide-in-from-left-4 duration-500 delay-300">
          <div className="flex items-center gap-4 mb-6">
            <div className="font-mono text-[10px] text-[#f0a020] uppercase tracking-[4px] font-bold">💰 Income Categories</div>
            <div className="h-[1px] flex-1 bg-white/5 dark:bg-white/5 light:bg-black/5" />
            <div className="font-mono text-[9px] text-[#4a5368] font-bold">{categories.filter(c => c.type === 'income').length} ITEMS</div>
          </div>
          
          <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[32px] overflow-hidden shadow-sm">
            <div className="p-2">
              {/* Categories of type income */}
              {categories.filter(c => c.type === 'income').map((cat) => (
                <div 
                  key={cat.id} 
                  className="group flex items-center justify-between p-4 hover:bg-white/[0.02] rounded-2xl transition-all border-b border-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/[0.03] rounded-xl flex items-center justify-center text-xl border border-white/5 group-hover:scale-110 transition-transform">
                      {cat.emoji}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white dark:text-white light:text-[#1a1d23]">{cat.name}</div>
                      <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-wider">Income Label</div>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => {
                        setEditingCategory(cat);
                        setIsCategoryModalOpen(true);
                      }}
                      className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#4f7eff]"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#ff4d6a]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              
              <button 
                onClick={() => {
                  setEditingCategory(null);
                  setIsCategoryModalOpen(true);
                }}
                className="w-full mt-2 p-4 border-2 border-dashed border-white/5 rounded-2xl flex items-center justify-center gap-3 text-[#4a5368] hover:border-[#f0a020]/30 hover:bg-[#f0a020]/5 transition-all group"
              >
                <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                <span className="font-mono text-[9px] uppercase tracking-[2px] font-bold">New Income Label</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expense Categories */}
        <div className="animate-in slide-in-from-right-4 duration-500 delay-400">
          <div className="flex items-center gap-4 mb-6">
            <div className="font-mono text-[10px] text-[#9b6dff] uppercase tracking-[4px] font-bold">🛒 Spending Categories</div>
            <div className="h-[1px] flex-1 bg-white/5 dark:bg-white/5 light:bg-black/5" />
            <div className="font-mono text-[9px] text-[#4a5368] font-bold">{categories.filter(c => c.type === 'expense').length} CATEGORIES</div>
          </div>

          <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[32px] overflow-hidden shadow-sm">
            <div className="p-2">
              {categories.filter(c => c.type === 'expense').map((cat) => (
                <div 
                  key={cat.id} 
                  className="group flex items-center justify-between p-4 hover:bg-white/[0.02] rounded-2xl transition-all border-b border-white/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/[0.03] rounded-xl flex items-center justify-center text-xl border border-white/5 group-hover:scale-110 transition-transform">
                      {cat.emoji || '📁'}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white dark:text-white light:text-[#1a1d23]">{cat.name}</div>
                      <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-wider">Expense Category</div>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => {
                        setEditingCategory(cat);
                        setIsCategoryModalOpen(true);
                      }}
                      className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#4f7eff]"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-2 hover:bg-white/5 rounded-lg text-[#4a5368] hover:text-[#ff4d6a]"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}

              <button 
                onClick={() => {
                  setEditingCategory(null);
                  setIsCategoryModalOpen(true);
                }}
                className="w-full mt-2 p-4 border-2 border-dashed border-white/5 rounded-2xl flex items-center justify-center gap-3 text-[#4a5368] hover:border-[#9b6dff]/30 hover:bg-[#9b6dff]/5 transition-all group"
              >
                <Plus size={14} className="group-hover:rotate-90 transition-transform" />
                <span className="font-mono text-[9px] uppercase tracking-[2px] font-bold">Add Spending Category</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <AccountModal 
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAccount(null);
        }}
        onSave={handleSaveAccount}
        editAccount={editingAccount}
      />

      <CategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => {
          setIsCategoryModalOpen(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
        editCategory={editingCategory}
      />
    </div>
  );
}
