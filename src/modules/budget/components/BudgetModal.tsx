import React, { useState, useEffect, useRef } from 'react';
import { BudgetProgressItem, budgetUpdateSchema } from '../types';
import { formatCurrency, cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, Wallet, Info } from 'lucide-react';

interface BudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (accountId: string, amount: number, emoji: string) => Promise<void>;
  editingItem?: BudgetProgressItem | null;
  availableAccounts: Array<{ id: string; name: string; emoji: string; type: string }>;
}

export default function BudgetModal({ isOpen, onClose, onSave, editingItem, availableAccounts }: BudgetModalProps) {
  const [accountId, setAccountId] = useState('');
  const [amount, setAmount] = useState<number | ''>(0);
  const [emoji, setEmoji] = useState('📂');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  const isCreate = !editingItem;

  const EMOJI_OPTIONS = ['📂', '🛒', '🍕', '🚗', '⚡', '🛍️', '🏠', '🏦', '🏥', '💪', '📺', '✈️', '🎓', '🎁'];

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        setAccountId(editingItem.accountId);
        setAmount(editingItem.limit);
        setEmoji(editingItem.emoji || '📂');
      } else {
        setAccountId('');
        setAmount('');
        setEmoji('📂');
      }
      setError(null);
      setIsDirty(false);
      
      // Auto-focus after animation
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, editingItem]);

  // Escape key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, isDirty]);

  const handleClose = () => {
    if (isDirty && !window.confirm('Discard changes?')) return;
    onClose();
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      if (!accountId) throw new Error('Please select an account');
      if (!amount || amount <= 0) throw new Error('Limit must be greater than zero');
      
      await onSave(accountId, amount as number, emoji);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const presets = [1000, 2500, 5000, 10000];
  const currentSpend = editingItem?.spent || 0;
  const previewPct = amount ? Math.min((currentSpend / Number(amount)) * 100, 100) : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0c10]/80 backdrop-blur-md"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="w-full max-w-md bg-[#161b26] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl relative z-10"
          >
            <div className="p-8">
              <header className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="text-2xl font-bold font-display tracking-tight text-white">
                    {isCreate ? 'Set New Budget' : `Edit Budget`}
                  </h3>
                  {!isCreate && (
                    <p className="text-[#4a5368] font-mono text-[10px] uppercase tracking-widest mt-1">
                      Category: {editingItem.category}
                    </p>
                  )}
                </div>
                <button 
                  onClick={handleClose}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#4a5368] hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </header>

              <form onSubmit={handleSave} className="space-y-8">
                {/* Emoji Selector */}
                {isCreate && (
                  <div className="space-y-3">
                    <label className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Category Icon</label>
                    <div className="flex flex-wrap gap-2">
                      {EMOJI_OPTIONS.map((e) => (
                        <button
                          key={e}
                          type="button"
                          onClick={() => { setEmoji(e); setIsDirty(true); }}
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all",
                            emoji === e ? "bg-[#4f7eff]/20 border border-[#4f7eff]/40 scale-110" : "bg-white/5 border border-transparent hover:bg-white/10"
                          )}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Account Selection */}
                {isCreate && (
                  <div className="space-y-3">
                    <label className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Select Category / Account</label>
                    <div className="grid grid-cols-1 gap-2">
                       <select 
                        value={accountId}
                        onChange={(e) => { setAccountId(e.target.value); setIsDirty(true); }}
                        className="w-full bg-[#1c2333] border border-white/5 rounded-2xl p-4 text-[#f0f2f7] outline-none focus:border-[#4f7eff]/50 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Choose an expense category...</option>
                        {availableAccounts
                          .filter(a => a.type === 'EXPENSE')
                          .map(acc => (
                            <option key={acc.id} value={acc.id}>{acc.emoji} {acc.name}</option>
                          ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Amount Input */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <label className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px]">Monthly Limit Cap</label>
                    {isSubmitting && <div className="w-4 h-4 border-2 border-[#4f7eff] border-t-transparent rounded-full animate-spin" />}
                  </div>
                  
                  <div className="relative group">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-[#4a5368] group-focus-within:text-[#4f7eff] transition-colors">₹</span>
                    <input
                      ref={inputRef}
                      type="number"
                      value={amount}
                      onChange={(e) => { setAmount(e.target.value ? Number(e.target.value) : ''); setIsDirty(true); }}
                      placeholder="0"
                      className="w-full bg-[#1c2333] border border-white/5 rounded-2xl p-6 pl-12 text-3xl font-extrabold font-display outline-none focus:border-[#4f7eff]/50 focus:bg-[#1c2333] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {presets.map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => { setAmount(p); setIsDirty(true); }}
                        className="bg-white/5 border border-white/[0.03] py-2.5 rounded-xl font-mono text-[10px] text-[#7c8599] hover:bg-[#4f7eff]/10 hover:border-[#4f7eff]/20 hover:text-[#4f7eff] transition-all"
                      >
                        ₹{p.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  {/* Progressive Preview */}
                  {amount !== '' && (
                    <div className="bg-[#0a0c10]/40 rounded-2xl p-4 border border-white/5">
                      <div className="flex justify-between text-[10px] font-mono text-[#7c8599] mb-3">
                        <span className="flex items-center gap-1.5"><Info size={12} /> Utilization Forecast</span>
                        <span>{previewPct.toFixed(1)}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-[#4f7eff]"
                          initial={{ width: 0 }}
                          animate={{ width: `${previewPct}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-[#4a5368] mt-3 leading-relaxed">
                        You've already spent <strong className="text-white">{formatCurrency(currentSpend)}</strong>. 
                        {Number(amount) > currentSpend 
                          ? ` Setting this limit leaves you with ${formatCurrency(Number(amount) - currentSpend)} for the rest of the month.`
                          : ` This limit is already exceeded.`}
                      </p>
                    </div>
                  )}

                  {editingItem?.previousMonthExpenses && editingItem.previousMonthExpenses > 0 && (
                    <button 
                      type="button"
                      onClick={() => setAmount(editingItem.previousMonthExpenses!)}
                      className="w-full text-left p-3 rounded-xl bg-[#4f7eff]/5 border border-[#4f7eff]/10 flex items-center gap-2 group hover:bg-[#4f7eff]/10 transition-all"
                    >
                      <Wallet size={14} className="text-[#4f7eff]" />
                      <span className="text-[10px] font-mono text-[#f0f2f7]/80">
                        Based on last month: <strong className="text-[#4f7eff]">{formatCurrency(editingItem.previousMonthExpenses)}</strong> — set as limit?
                      </span>
                    </button>
                  )}
                </div>

                {error && (
                  <div className="bg-[#ff4d6a]/10 border border-[#ff4d6a]/20 rounded-xl p-4 text-[#ff4d6a] text-xs font-medium flex gap-3 items-center">
                    <Info size={16} /> {error}
                  </div>
                )}

                <footer className="pt-4">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-br from-[#4f7eff] to-[#9b6dff] py-5 rounded-[20px] font-display font-bold text-white tracking-wide shadow-lg shadow-[#4f7eff]/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Saving Policy...' : isCreate ? 'Activate Budget Policy' : 'Update Budget Limit'}
                    <ArrowRight size={18} />
                  </button>
                </footer>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
