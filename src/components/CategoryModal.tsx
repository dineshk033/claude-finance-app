import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Category } from '../types';
import { cn } from '../lib/utils';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: Omit<Category, 'id'>) => void;
  editCategory?: Category | null;
}

const EMOJIS = [
  '💼', '📈', '🛒', '🍕', '🚗', '⚡', '🛍️', '🏠', '🎬', '✈️', '🏋️', '☕', 
  '🏥', '🎮', '🎓', '🎁', '🍷', '🛠️', '📱', '🌐', '🚿', '💄', '🍼', '🧾', '🎉'
];

export function CategoryModal({ isOpen, onClose, onSave, editCategory }: CategoryModalProps) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📁');
  const [type, setType] = useState<'income' | 'expense'>('expense');

  useEffect(() => {
    if (editCategory) {
      setName(editCategory.name);
      setEmoji(editCategory.emoji);
      setType(editCategory.type);
    } else {
      setName('');
      setEmoji('📁');
      setType('expense');
    }
  }, [editCategory, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onSave({ name, emoji, type });
  };

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
      <div 
        className="bg-[#0d1016] dark:bg-[#0d1016] light:bg-[#fcfdfe] border border-white/10 dark:border-white/10 light:border-black/10 rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl animate-in scale-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-8 pt-8 pb-4 flex items-center justify-between border-b border-white/5">
          <div>
            <h2 className="text-xl font-bold text-white dark:text-white light:text-[#1a1d23]">
              {editCategory ? 'Edit Category' : 'New Category'}
            </h2>
            <p className="font-mono text-[9px] text-[#717b91] uppercase tracking-[2px] mt-1">Transaction categorization</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl text-[#7c8599]"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="mb-6">
            <label className="block font-mono text-[9px] text-[#7c8599] uppercase tracking-[3px] mb-3 font-bold">Category Type</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('income')}
                className={cn(
                  "py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-wider font-bold transition-all",
                  type === 'income' ? "bg-[#10d97e]/20 text-[#10d97e] border-[#10d97e]/30" : "bg-white/5 border-white/5 text-[#7c8599]"
                )}
              >💰 Income</button>
              <button
                type="button"
                onClick={() => setType('expense')}
                className={cn(
                  "py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-wider font-bold transition-all",
                  type === 'expense' ? "bg-[#ff4d6a]/20 text-[#ff4d6a] border-[#ff4d6a]/30" : "bg-white/5 border-white/5 text-[#7c8599]"
                )}
              >📈 Expense</button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-mono text-[9px] text-[#7c8599] uppercase tracking-[3px] mb-2 font-bold">Category Name</label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Health & Wellness"
              className="w-full bg-white/[0.04] dark:bg-white/[0.04] light:bg-white border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#4f7eff] text-white dark:text-white light:text-[#1a1d23]"
              required
            />
          </div>

          <div className="mb-8">
            <label className="block font-mono text-[9px] text-[#7c8599] dark:text-[#7c8599] light:text-[#4a5368] uppercase tracking-[3px] mb-2 font-bold">Icon</label>
            <div className="bg-black/20 dark:bg-black/20 light:bg-white p-3 rounded-2xl border border-white/5 dark:border-white/5 light:border-black/5 flex flex-wrap gap-1.5 h-32 overflow-y-auto custom-scrollbar">
              {EMOJIS.map(e => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={cn(
                    "w-9 h-9 flex items-center justify-center rounded-lg border transition-all text-lg",
                    emoji === e ? "bg-[#4f7eff]/20 border-[#4f7eff]/30" : "bg-transparent border-transparent hover:bg-white/5"
                  )}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold text-[#7c8599] bg-white/5">Discard</button>
            <button type="submit" className="flex-1 py-3.5 rounded-2xl font-mono text-[10px] uppercase tracking-[3px] font-bold bg-[#4f7eff] text-white shadow-lg shadow-[#4f7eff]/20">Save Category</button>
          </div>
        </form>
      </div>
    </div>
  );
}
