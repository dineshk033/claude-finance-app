import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Transaction, TransactionType, Account, Category } from '../types';
import { cn } from '../lib/utils';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction?: Transaction | null;
  accounts: Account[];
  categories: Category[];
}

export function TransactionModal({ isOpen, onClose, onSave, editTransaction, accounts, categories }: TransactionModalProps) {
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState('');
  const [accountId, setAccountId] = useState('');
  const [toAccountId, setToAccountId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredCategories = categories.filter(c => 
    type === TransactionType.INCOME ? c.type === 'income' : c.type === 'expense'
  );

  useEffect(() => {
    if (editTransaction) {
      setType(editTransaction.type);
      setName(editTransaction.name);
      setAmount(editTransaction.amount.toString());
      setCategory(editTransaction.category);
      setAccountId(editTransaction.accountId);
      setToAccountId(editTransaction.toAccountId || '');
      setDate(editTransaction.date.split('T')[0]);
    } else {
      setType(TransactionType.EXPENSE);
      setName('');
      setAmount('');
      setCategory('');
      setAccountId('');
      setToAccountId('');
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editTransaction, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (type === TransactionType.TRANSFER) {
      if (!name || !amount || !accountId || !toAccountId) return;
    } else {
      if (!name || !amount || !category || !accountId) return;
    }

    onSave({
      name,
      amount: parseFloat(amount),
      category: type === TransactionType.TRANSFER ? 'Transfer' : category,
      accountId,
      toAccountId: type === TransactionType.TRANSFER ? toAccountId : undefined,
      date: `${date}T${new Date().toISOString().split('T')[1]}`,
      type,
      icon: type === TransactionType.TRANSFER ? '🔄' : (categories.find(c => c.name === category)?.emoji || '🧾')
    });
  };

  const isBalanced = type === TransactionType.TRANSFER 
    ? (name && amount && accountId && toAccountId && accountId !== toAccountId)
    : (name && amount && accountId && category);

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div 
        className="bg-[#0d101a] dark:bg-[#0d101a] light:bg-[#fcfdfe] border border-white/10 dark:border-white/10 light:border-black/10 rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-4 flex items-center justify-between border-b border-white/5 dark:border-white/5 light:border-black/5">
          <div>
            <h2 className="text-2xl font-bold font-display tracking-tight text-white dark:text-white light:text-[#1a1d23]">
              {editTransaction ? 'Edit Transaction' : 'New Transaction'}
            </h2>
            <p className="font-mono text-[10px] text-[#717b91] dark:text-[#717b91] light:text-[#4a5368] uppercase tracking-[2px] mt-1.5 font-bold">
              Double-entry ledger · Real-time synchronization
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-white/5 dark:bg-white/5 light:bg-black/5 hover:bg-white/10 rounded-xl text-[#7c8599] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {/* Action Tabs - Transaction Type */}
          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-3 font-bold">Transaction Type <span className="text-[#ff4d6a]">*</span></label>
            <div className="flex gap-2 p-1.5 bg-black/20 dark:bg-black/20 light:bg-[#f5f7fa] rounded-2xl border border-white/5 dark:border-white/5 light:border-black/5">
              {[
                { type: TransactionType.INCOME, label: 'Income', icon: '💰', active: 'bg-[#10d97e]/20 text-[#10d97e] border-[#10d97e]/30 shadow-sm shadow-[#10d97e]/10' },
                { type: TransactionType.EXPENSE, label: 'Expense', icon: '💸', active: 'bg-[#ff4d6a]/20 text-[#ff4d6a] border-[#ff4d6a]/30 shadow-sm shadow-[#ff4d6a]/10' },
                { type: TransactionType.TRANSFER, label: 'Transfer', icon: '🔄', active: 'bg-[#4f7eff]/20 text-[#4f7eff] border-[#4f7eff]/30 shadow-sm shadow-[#4f7eff]/10' },
              ].map((t) => (
                <button
                  key={t.type}
                  type="button"
                  onClick={() => setType(t.type)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border font-mono text-[10px] uppercase tracking-wider font-bold transition-all",
                    type === t.type ? t.active : "bg-transparent border-transparent text-[#7c8599] hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23]"
                  )}
                >
                  <span className="text-base">{t.icon}</span> {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-8">
            <div className="space-y-6">
              <div>
                <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Description <span className="text-[#ff4d6a] font-normal">*</span></label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Starbucks Coffee"
                  className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] placeholder:text-[#4a5368]"
                  required
                />
              </div>
              
              <div>
                <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">
                  {type === TransactionType.TRANSFER ? 'From Account' : 'Source Account'} <span className="text-[#ff4d6a] font-normal">*</span>
                </label>
                <select 
                  value={accountId}
                  onChange={e => setAccountId(e.target.value)}
                  className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] appearance-none"
                  required
                >
                  <option value="" disabled className="bg-[#0d101a]">Select account…</option>
                  {accounts.map(acc => (
                    <option key={acc.id} value={acc.id} className="bg-[#0d101a]">{acc.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Amount (₹) <span className="text-[#ff4d6a] font-normal">*</span></label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8599] text-base font-mono">₹</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl pl-10 pr-4 py-3 text-lg font-display font-bold focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] placeholder:text-[#4a5368]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">
                  {type === TransactionType.TRANSFER ? 'To Account' : 'Category'} <span className="text-[#ff4d6a] font-normal">*</span>
                </label>
                {type === TransactionType.TRANSFER ? (
                  <select 
                    value={toAccountId}
                    onChange={e => setToAccountId(e.target.value)}
                    className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] appearance-none"
                    required
                  >
                    <option value="" disabled className="bg-[#0d101a]">Select destination…</option>
                    {accounts.filter(acc => acc.id !== accountId).map(acc => (
                      <option key={acc.id} value={acc.id} className="bg-[#0d101a]">{acc.name}</option>
                    ))}
                  </select>
                ) : (
                  <select 
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] appearance-none"
                    required
                  >
                    <option value="" disabled className="bg-[#0d101a]">Select category…</option>
                    {filteredCategories.map(cat => (
                      <option key={cat.id} value={cat.name} className="bg-[#0d101a]">{cat.emoji} {cat.name}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>

          <div className="mb-10">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Effective Date <span className="text-[#ff4d6a] font-normal">*</span></label>
            <input 
              type="date" 
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23]"
              style={{ colorScheme: 'dark' }}
              required
            />
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold text-[#7c8599] bg-white/5 hover:bg-white/10 transition-all border border-white/5"
            >
              Discard
            </button>
            <button 
              type="submit"
              disabled={!isBalanced}
              className="flex-[2] py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold bg-gradient-to-r from-[#4f7eff] to-[#6d93ff] text-white hover:brightness-110 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed shadow-xl shadow-[#4f7eff]/20 transition-all active:scale-[0.98]"
            >
              {editTransaction ? 'Commit Changes' : 'Post Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
