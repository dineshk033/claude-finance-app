import React, { useState, useEffect } from 'react';
import { X, Info } from 'lucide-react';
import { Account } from '../types';
import { cn } from '../lib/utils';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (account: Omit<Account, 'id'>) => void;
  editAccount?: Account | null;
}

const ACC_TYPE_INFO: Record<string, { label: string; description: string; normalBalance: 'DEBIT' | 'CREDIT'; hint: string; icon: string }> = {
  ASSET: { 
    label: 'Asset', 
    description: 'This account increases when debited and decreases when credited. Used for bank accounts, cash, and investments.', 
    normalBalance: 'DEBIT',
    hint: 'Assets increase on DEBIT. Cash, bank accounts, investments, property.',
    icon: '🏦'
  },
  LIABILITY: { 
    label: 'Liability', 
    description: 'This account increases when credited and decreases when debited. Used for loans, mortgages, and credit cards.', 
    normalBalance: 'CREDIT',
    hint: 'Liabilities increase on CREDIT. Loans, mortgages, credit cards.',
    icon: '💳'
  }
};

const EMOJIS = [
  '🏦', '💳', '💵', '📈', '🏠', '🚗', '💼', '🛒', '🍕', '⚡', '🛍️', 
  '🎓', '💊', '🎬', '✈️', '🏋️', '☕', '📦', '⚙️', '🔋', '🌍', '🐾'
];

const CURRENCIES = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' }
];

export function AccountModal({ isOpen, onClose, onSave, editAccount }: AccountModalProps) {
  const [name, setName] = useState('');
  const [balance, setBalance] = useState<string>('');
  const [type, setType] = useState('ASSET');
  const [icon, setIcon] = useState('🏦');
  const [currency, setCurrency] = useState('INR');
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editAccount) {
      setName(editAccount.name);
      setBalance(editAccount.balance.toString());
      setType(editAccount.type.toUpperCase() || 'ASSET');
      setIcon(editAccount.icon || '🏦');
      setCurrency(editAccount.currency || 'INR');
      setMonthlyBudget(editAccount.monthlyBudget?.toString() || '');
      setNotes(editAccount.notes || '');
    } else {
      setName('');
      setBalance('');
      setType('ASSET');
      setIcon('🏦');
      setCurrency('INR');
      setMonthlyBudget('');
      setNotes('');
    }
  }, [editAccount, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !balance) return;

    onSave({
      name,
      balance: parseFloat(balance),
      type: type.toLowerCase(),
      icon,
      currency,
      monthlyBudget: monthlyBudget ? parseFloat(monthlyBudget) : undefined,
      notes: notes || undefined
    });
  };

  const activeType = ACC_TYPE_INFO[type] || ACC_TYPE_INFO.ASSET;

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div 
        className="bg-[#0d1016] dark:bg-[#0d1016] light:bg-[#fcfdfe] border border-white/10 dark:border-white/10 light:border-black/10 rounded-[32px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-8 pb-4 flex items-center justify-between border-b border-white/5 dark:border-white/5 light:border-black/5">
          <div>
            <h2 className="text-2xl font-bold font-display tracking-tight text-white dark:text-white light:text-[#1a1d23] flex items-center gap-3">
              {editAccount ? 'Edit Account' : 'New Account'}
            </h2>
            <p className="font-mono text-[10px] text-[#717b91] dark:text-[#717b91] light:text-[#4a5368] uppercase tracking-[2px] mt-1.5 font-bold">
              Add to chart of accounts · Double-entry ledger
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-white/5 dark:bg-white/5 light:bg-black/5 hover:bg-white/10 rounded-xl text-[#7c8599] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* Account Type Selector */}
          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-3 font-bold">Account Type <span className="text-[#ff4d6a] font-normal">*</span></label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ACC_TYPE_INFO).map(([key, info]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setType(key)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-wider font-bold transition-all",
                    type === key 
                      ? "bg-[#4f7eff]/20 text-[#4f7eff] border-[#4f7eff]/30 shadow-sm shadow-[#4f7eff]/10" 
                      : "bg-white/5 border-white/5 text-[#7c8599] hover:text-[#f0f2f7] dark:hover:text-[#f0f2f7] light:hover:text-[#1a1d23]"
                  )}
                >
                  <span>{info.icon}</span> {info.label}
                </button>
              ))}
            </div>
            <p className="mt-2 font-mono text-[9px] text-[#4a5368] tracking-tight">{activeType.hint}</p>
          </div>

          {/* Name and Currency */}
          <div className="grid grid-cols-2 gap-6 mb-8 max-md:grid-cols-1">
            <div>
              <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Account Name <span className="text-[#ff4d6a] font-normal">*</span></label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. HDFC Savings Account"
                className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] placeholder:text-[#4a5368]"
                required
              />
            </div>
            <div>
              <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Currency</label>
              <select 
                value={currency}
                onChange={e => setCurrency(e.target.value)}
                className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] appearance-none"
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code} className="bg-[#0d1016]">
                    {c.symbol} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Icon Picker */}
          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Icon</label>
            <div className="bg-black/20 dark:bg-black/20 light:bg-white p-3 rounded-2xl border border-white/5 flex flex-wrap gap-1.5">
              {EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setIcon(emoji)}
                  className={cn(
                    "w-9 h-9 flex items-center justify-center rounded-lg border transition-all text-lg",
                    icon === emoji 
                      ? "bg-[#4f7eff]/20 border-[#4f7eff]/30" 
                      : "bg-transparent border-transparent hover:bg-white/5"
                  )}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Opening Balance */}
          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Opening Balance ({CURRENCIES.find(c => c.code === currency)?.symbol}) <span className="text-[#ff4d6a] font-normal">*</span></label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7c8599] text-base font-mono">
                {CURRENCIES.find(c => c.code === currency)?.symbol}
              </span>
              <input 
                type="number" 
                value={balance}
                onChange={e => setBalance(e.target.value)}
                placeholder="0.00"
                step="0.01"
                className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl pl-10 pr-4 py-3 text-lg font-display font-bold focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] placeholder:text-[#4a5368]"
                required
              />
            </div>
            <p className="mt-1 font-mono text-[8px] text-[#4a5368] uppercase tracking-wider">Current real-world balance to bootstrap the ledger.</p>
          </div>

          {/* Notes */}
          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Notes / Description</label>
            <input 
              type="text" 
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Optional description or institution name"
              className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] transition-colors text-white dark:text-white light:text-[#1a1d23] placeholder:text-[#4a5368]"
            />
          </div>

          {/* Normal Balance Info */}
          <div className="bg-[#4f7eff]/10 dark:bg-[#4f7eff]/10 light:bg-[#f0f4ff] border border-[#4f7eff]/20 rounded-2xl p-5 mb-4 flex gap-4 items-start">
            <div className="w-10 h-10 flex items-center justify-center bg-[#4f7eff]/20 rounded-xl text-[#4f7eff] shrink-0">
              <Info size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white dark:text-white light:text-[#1a1d23] mb-1">
                Normal Balance: {activeType.normalBalance} ({activeType.label})
              </h4>
              <p className="text-xs text-[#7c8599] leading-relaxed">
                {activeType.description}
              </p>
            </div>
          </div>

          <div className="flex gap-4 sticky bottom-0 pt-6 bg-[#0d1016] dark:bg-[#0d1016] light:bg-[#fcfdfe] border-t border-white/5 mt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold text-[#7c8599] bg-white/5 hover:bg-white/10 transition-all border border-white/5"
            >
              Discard
            </button>
            <button 
              type="submit"
              className="flex-[2] py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold bg-gradient-to-r from-[#4f7eff] to-[#6d93ff] text-white hover:brightness-110 shadow-xl shadow-[#4f7eff]/20 transition-all active:scale-[0.98]"
            >
              {editAccount ? 'Commit Changes' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
