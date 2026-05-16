import React, { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ClipboardList, Plus, Search, Filter, ArrowUpDown, DownloadCloud, UploadCloud, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { Transaction, TransactionType, Account, Category } from '@/src/types';
import { dbService } from '@/src/services/db.service';
import { formatCurrency } from '@/src/lib/utils';
import { cn } from '@/src/lib/utils';
import { TransactionModal } from '../TransactionModal';

export function Transactions() {
  const queryClient = useQueryClient();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | TransactionType>('ALL');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const itemsPerPage = 8;

  useEffect(() => {
    Promise.all([
      dbService.getTransactions(),
      dbService.getAccounts(),
      dbService.getCategories()
    ]).then(([txs, accs, cats]) => {
      setTransactions(txs);
      setAccounts(accs);
      setCategories(cats);
      setLoading(false);
    });
  }, []);

  const refreshData = async () => {
    const txs = await dbService.getTransactions();
    setTransactions([...txs]);
  };

  const handleSaveTransaction = async (txData: Omit<Transaction, 'id'>) => {
    if (editingTx) {
      await dbService.updateTransaction(editingTx.id, txData);
    } else {
      await dbService.addTransaction(txData);
    }
    
    // Invalidate React Query cache for other pages (Dashboard, etc.)
    queryClient.invalidateQueries({ queryKey: ['transactions'] });
    queryClient.invalidateQueries({ queryKey: ['stats'] });
    queryClient.invalidateQueries({ queryKey: ['accounts'] });
    queryClient.invalidateQueries({ queryKey: ['statistics'] });

    await refreshData();
    setIsModalOpen(false);
    setEditingTx(null);
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      await dbService.deleteTransaction(id);
      
      // Invalidate React Query cache
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      queryClient.invalidateQueries({ queryKey: ['statistics'] });

      await refreshData();
    }
  };

  const filteredTransactions = transactions
    .filter(tx => filter === 'ALL' || tx.type === filter)
    .filter(tx => tx.name.toLowerCase().includes(search.toLowerCase()) || tx.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortField === 'date') {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      } else {
        return sortOrder === 'desc' ? b.amount - a.amount : a.amount - b.amount;
      }
    });

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + itemsPerPage);

  // Group by date (ignoring time)
  const groupedTransactions = paginatedTransactions.reduce((groups, tx) => {
    const dateKey = tx.date.split('T')[0];
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(tx);
    return groups;
  }, {} as Record<string, Transaction[]>);

  const sortedDates = Object.keys(groupedTransactions).sort((a, b) => 
    sortOrder === 'desc' ? new Date(b).getTime() - new Date(a).getTime() : new Date(a).getTime() - new Date(b).getTime()
  );

  const getDaySum = (txs: Transaction[]) => {
    return txs.reduce((sum, tx) => {
      if (tx.type === TransactionType.INCOME) return sum + tx.amount;
      if (tx.type === TransactionType.EXPENSE) return sum - tx.amount;
      return sum;
    }, 0);
  };

  const stats = {
    income: transactions.filter(t => t.type === TransactionType.INCOME).reduce((s, t) => s + t.amount, 0),
    expense: transactions.filter(t => t.type === TransactionType.EXPENSE).reduce((s, t) => s + t.amount, 0),
    transfer: transactions.filter(t => t.type === TransactionType.TRANSFER).reduce((s, t) => s + t.amount, 0),
  };

  const getRelativeDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date('2026-05-15');
    const yesterday = new Date('2026-05-14');
    
    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    
    return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="font-mono text-xs animate-pulse text-[#4a5368]">SYNCHRONIZING LEDGER...</div>
      </div>
    );
  }

  return (
    <div className="p-8 max-lg:p-6 max-md:p-4 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8 max-sm:flex-col max-sm:gap-4">
        <div>
          <h1 className="text-3xl max-sm:text-2xl font-bold tracking-tight font-display mb-1.5 dark:text-white light:text-[#1a1d23]">Transactions</h1>
          <p className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[3px]">Double-entry ledger · {transactions.length} entries</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-[#161b26] dark:bg-[#161b26] light:bg-white border border-white/5 dark:border-white/5 light:border-black/10 rounded-xl font-mono text-[10px] text-[#7c8599] hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23] transition-all flex items-center gap-2">
            <DownloadCloud size={14} /> <span className="max-sm:hidden">Export</span>
          </button>
          <button 
            onClick={() => {
              setEditingTx(null);
              setIsModalOpen(true);
            }}
            className="px-5 py-2.5 bg-[#4f7eff] text-white rounded-xl font-mono text-[10px] uppercase tracking-[2px] font-bold hover:bg-[#4f7eff]/90 transition-all flex items-center gap-2 shadow-lg shadow-[#4f7eff]/20"
          >
            <Plus size={16} /> New Transaction
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8 max-xl:grid-cols-2 max-sm:grid-cols-2">
        {[
          { label: 'Total Income', value: stats.income, color: 'text-[#10d97e]', icon: '💰' },
          { label: 'Total Expenses', value: stats.expense, color: 'text-[#ff4d6a]', icon: '💸' },
          { label: 'Transfers', value: stats.transfer, color: 'text-[#4f7eff]', icon: '🔄' },
          { label: 'Net Savings', value: stats.income - stats.expense, color: 'text-[#9b6dff]', icon: '🧾' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-5 shadow-sm">
            <div className="text-xl mb-2">{stat.icon}</div>
            <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px]">{stat.label}</div>
            <div className={cn("text-2xl font-bold font-display mt-1", stat.color)}>
              {formatCurrency(stat.value)}
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[24px] p-4 mb-6 flex items-center gap-2 flex-wrap sticky top-20 z-30 shadow-sm max-sm:p-3">
        <div className="flex-1 min-w-[180px] relative group max-sm:w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#4a5368] group-focus-within:text-[#4f7eff] transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search transactions, categories..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border border-white/5 dark:border-white/5 light:border-black/10 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:border-[#4f7eff]/50 transition-all dark:text-white light:text-[#1a1d23]"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {['ALL', TransactionType.INCOME, TransactionType.EXPENSE, TransactionType.TRANSFER].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t as any)}
              className={cn(
                "px-4 py-2 rounded-xl border font-mono text-[10px] uppercase tracking-[1px] transition-all whitespace-nowrap",
                filter === t 
                  ? "bg-[#4f7eff]/15 border-[#4f7eff]/30 text-[#4f7eff]" 
                  : "bg-transparent border-white/5 dark:border-white/5 light:border-black/5 text-[#7c8599] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="h-6 w-[1px] bg-white/10 hidden md:block" />

        <button 
          onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
          className="flex items-center gap-2 px-4 py-2 bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border border-white/5 dark:border-white/5 light:border-black/5 rounded-xl font-mono text-[10px] text-[#7c8599] hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23] transition-all"
        >
          <ArrowUpDown size={14} />
          {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
        </button>
      </div>

      {/* Transaction List */}
      <div className="bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[32px] overflow-hidden shadow-sm">
        <div className="grid grid-cols-[2fr_1.2fr_1.2fr_1fr_1.2fr_100px] gap-4 px-8 py-4 bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border-b border-white/5 dark:border-white/5 light:border-black/5 max-md:grid-cols-[1fr_auto] max-md:px-4">
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px]">Description</div>
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] max-md:hidden">From / Category</div>
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] max-md:hidden">To / Account</div>
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] text-center max-md:hidden">Date</div>
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] text-right max-md:hidden">Amount</div>
          <div className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[2px] text-right">Actions</div>
        </div>

        {sortedDates.map((date) => (
          <div key={date}>
            <div className="flex items-center gap-4 px-8 py-3 bg-white/[0.02] dark:bg-white/[0.02] light:bg-black/[0.01] border-b border-white/5 dark:border-white/5 light:border-black/5 max-md:px-4">
              <div className="font-mono text-[9px] font-bold text-[#7c8599] uppercase tracking-[2px] flex items-center gap-2">
                📅 <span className="max-md:hidden">{getRelativeDate(date)} — </span>
                <span className="md:hidden">{getRelativeDate(date).toUpperCase()}</span>
                <span className="max-md:hidden">{new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(date)).toUpperCase()}</span>
              </div>
              <div className="h-[1px] flex-1 bg-white/5 dark:bg-white/5 light:bg-black/5" />
              <div className="flex items-center gap-3">
                <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-wider">
                  {groupedTransactions[date].length} ENTRIES
                </div>
                <div className={cn(
                  "font-mono text-[10px] font-bold tracking-tight",
                  getDaySum(groupedTransactions[date]) >= 0 ? "text-[#10d97e]" : "text-[#ff4d6a]"
                )}>
                  {getDaySum(groupedTransactions[date]) >= 0 ? '+' : '−'}{formatCurrency(Math.abs(getDaySum(groupedTransactions[date])))}
                </div>
              </div>
            </div>

            {groupedTransactions[date].map((tx) => (
              <div 
                key={tx.id} 
                className="grid grid-cols-[2fr_1.2fr_1.2fr_1fr_1.2fr_100px] gap-4 px-8 py-5 border-b border-white/[0.02] dark:border-white/[0.02] light:border-black/[0.02] items-center hover:bg-white/[0.01] dark:hover:bg-white/[0.01] light:hover:bg-black/[0.01] transition-colors group max-md:grid-cols-[1fr_auto] max-md:gap-3 max-md:px-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0 border border-white/5",
                    tx.type === TransactionType.INCOME ? "bg-[#10d97e]/10 text-[#10d97e]" : 
                    tx.type === TransactionType.EXPENSE ? "bg-[#ff4d6a]/10 text-[#ff4d6a]" : 
                    "bg-[#4f7eff]/10 text-[#4f7eff]"
                  )}>
                    {tx.icon || '🧾'}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold truncate dark:text-white light:text-[#1a1d23]">{tx.name}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="font-mono text-[8px] text-[#4a5368] uppercase tracking-wider">#{tx.id} · {tx.type}</div>
                      <div className={cn(
                        "md:hidden font-mono text-[10px] font-bold",
                        tx.type === TransactionType.INCOME ? "text-[#10d97e]" : 
                        tx.type === TransactionType.EXPENSE ? "text-[#ff4d6a]" : 
                        "text-[#4f7eff]"
                      )}>
                        {tx.type === TransactionType.EXPENSE ? '−' : tx.type === TransactionType.INCOME ? '+' : ''}{formatCurrency(tx.amount)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="max-md:hidden">
                  <span className="px-2 py-0.5 bg-white/5 dark:bg-white/5 light:bg-black/5 rounded-lg font-mono text-[9px] text-[#4a5368]">
                    {tx.type === TransactionType.TRANSFER ? (
                      <span className="flex items-center gap-1">➡️ {tx.toAccountId ? accounts.find(a => a.id === tx.toAccountId)?.name : 'Account'}</span>
                    ) : (
                      tx.category
                    )}
                  </span>
                </div>

                <div className="max-md:hidden">
                  <span className="font-mono text-[10px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] truncate">
                    {tx.type === TransactionType.TRANSFER ? '🏦 ' : '🏦 '}
                    {accounts.find(a => a.id === tx.accountId)?.name || 'Account'}
                  </span>
                </div>

                <div className="text-center font-mono text-[10px] text-[#4a5368] leading-tight whitespace-nowrap max-md:hidden">
                   <span>
                     {new Date(tx.date).toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit' })}
                     <span className="opacity-50 ml-1">
                       {new Date(tx.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase().replace(' ', '')}
                     </span>
                   </span>
                </div>

                <div className="text-right max-md:hidden">
                  <div className={cn(
                    "font-display font-bold text-[15px]",
                    tx.type === TransactionType.INCOME ? "text-[#10d97e]" : 
                    tx.type === TransactionType.EXPENSE ? "text-[#ff4d6a]" : 
                    "text-[#4f7eff]"
                  )}>
                    {tx.type === TransactionType.EXPENSE ? '−' : tx.type === TransactionType.INCOME ? '+' : ''}{formatCurrency(tx.amount)}
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button 
                    onClick={() => handleEdit(tx)}
                    className="w-9 h-9 flex items-center justify-center bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border border-white/5 dark:border-white/5 light:border-black/10 rounded-xl text-[#4a5368] hover:text-[#4f7eff] hover:border-[#4f7eff]/30 transition-all opacity-0 group-hover:opacity-100 max-md:opacity-100"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={() => handleDelete(tx.id)}
                    className="w-9 h-9 flex items-center justify-center bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border border-white/5 dark:border-white/5 light:border-black/10 rounded-xl text-[#4a5368] hover:text-[#ff4d6a] hover:border-[#ff4d6a]/30 transition-all opacity-0 group-hover:opacity-100 max-md:opacity-100"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}

        {filteredTransactions.length === 0 && (
          <div className="py-20 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <div className="font-display text-lg font-bold dark:text-white light:text-[#1a1d23]">No records found</div>
            <p className="text-[#4a5368] text-sm mt-1">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredTransactions.length > 0 && (
        <div className="mt-6 flex items-center justify-between max-sm:flex-col max-sm:gap-4">
          <div className="font-mono text-[10px] text-[#4a5368]">
            SHOWING {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredTransactions.length)} OF {filteredTransactions.length} ENTRIES
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg bg-[#161b26] dark:bg-[#161b26] light:bg-white text-[#7c8599] border border-white/5 dark:border-white/5 light:border-black/10 font-mono text-[10px] hover:border-[#4f7eff]/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              PREV
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(p => {
                if (totalPages <= 5) return true;
                return p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1;
              })
              .map((p, i, arr) => (
                <React.Fragment key={p}>
                  {i > 0 && arr[i-1] !== p - 1 && <span className="text-[#4a5368] mx-1 text-xs">...</span>}
                  <button
                    onClick={() => setCurrentPage(p)}
                    className={cn(
                      "w-8 h-8 rounded-lg font-mono text-[10px] flex items-center justify-center transition-all",
                      p === currentPage 
                        ? "bg-[#4f7eff] text-white shadow-lg shadow-[#4f7eff]/20" 
                        : "bg-[#161b26] dark:bg-[#161b26] light:bg-white text-[#7c8599] border border-white/5 dark:border-white/5 light:border-black/10 hover:border-[#4f7eff]/30"
                    )}
                  >
                    {p}
                  </button>
                </React.Fragment>
              ))
            }

            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg bg-[#161b26] dark:bg-[#161b26] light:bg-white text-[#7c8599] border border-white/5 dark:border-white/5 light:border-black/10 font-mono text-[10px] hover:border-[#4f7eff]/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              NEXT
            </button>
          </div>
        </div>
      )}

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTransaction}
        editTransaction={editingTx}
        accounts={accounts}
        categories={categories}
      />
    </div>
  );
}
