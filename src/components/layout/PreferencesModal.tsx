import React from 'react';
import { X, Moon, Sun, Monitor, Bell, Shield, User, Laptop } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTheme } from '@/src/context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PreferencesModal({ isOpen, onClose }: PreferencesModalProps) {
  const { theme, setTheme } = useTheme();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-[#10141c] dark:bg-[#10141c] light:bg-white border border-white/5 dark:border-white/5 light:border-black/5 rounded-[32px] overflow-hidden z-[110] shadow-2xl"
          >
            <div className="p-6 border-b border-white/5 dark:border-white/5 light:border-black/5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight font-display dark:text-white light:text-[#1a1d23]">Preferences</h2>
                <p className="font-mono text-[9px] text-[#4a5368] uppercase tracking-[3px] mt-1">System Configuration · Theme</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5 rounded-xl transition-colors dark:text-[#4a5368] light:text-[#7c8599]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex min-h-[400px]">
              {/* Sidebar Tabs */}
              <div className="w-[180px] border-r border-white/5 dark:border-white/5 light:border-black/5 p-4 space-y-1">
                {[
                  { id: 'general', label: 'General', icon: Laptop },
                  { id: 'appearance', label: 'Appearance', icon: Sun },
                  { id: 'account', label: 'Account', icon: User },
                  { id: 'notifications', label: 'Alerts', icon: Bell },
                  { id: 'security', label: 'Security', icon: Shield },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    className={cn(
                      "w-full flex items-center gap-3 p-2.5 rounded-xl text-sm transition-all",
                      tab.id === 'appearance' 
                        ? "bg-[#4f7eff]/15 text-[#4f7eff] font-medium" 
                        : "text-[#7c8599] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5"
                    )}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content Area */}
              <div className="flex-1 p-8 space-y-8 overflow-y-auto max-h-[500px]">
                {/* Theme Section */}
                <section className="space-y-4">
                  <h3 className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px]">Interface Theme</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setTheme('light')}
                      className={cn(
                        "p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 group relative overflow-hidden",
                        theme === 'light' 
                          ? "bg-[#4f7eff]/5 border-[#4f7eff]/40" 
                          : "bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border-white/5 dark:border-white/5 light:border-black/5 hover:border-white/20"
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                        theme === 'light' ? "bg-[#4f7eff] text-white" : "bg-white/5 dark:bg-white/5 light:bg-black/5 text-[#7c8599]"
                      )}>
                        <Sun size={24} />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold dark:text-white light:text-[#1a1d23]">Light Mode</div>
                        <div className="text-[10px] text-[#4a5368]">Classic Clarity</div>
                      </div>
                      {theme === 'light' && (
                        <motion.div layoutId="active-theme" className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#10d97e]" />
                      )}
                    </button>

                    <button
                      onClick={() => setTheme('dark')}
                      className={cn(
                        "p-4 rounded-2xl border transition-all flex flex-col items-center gap-3 group relative overflow-hidden",
                        theme === 'dark' 
                          ? "bg-[#4f7eff]/5 border-[#4f7eff]/40" 
                          : "bg-[#161b26] dark:bg-[#161b26] light:bg-[#f8f9fc] border-white/5 dark:border-white/5 light:border-black/5 hover:border-white/20"
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                        theme === 'dark' ? "bg-[#4f7eff] text-white" : "bg-white/5 dark:bg-white/5 light:bg-black/5 text-[#7c8599]"
                      )}>
                        <Moon size={24} />
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-bold dark:text-white light:text-[#1a1d23]">Dark Mode</div>
                        <div className="text-[10px] text-[#4a5368]">Midnight Focus</div>
                      </div>
                      {theme === 'dark' && (
                        <motion.div layoutId="active-theme" className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#10d97e]" />
                      )}
                    </button>
                  </div>
                </section>

                {/* Accent Color (Mock) */}
                <section className="space-y-4">
                  <h3 className="font-mono text-[10px] text-[#4a5368] uppercase tracking-[2px]">Accent Color</h3>
                  <div className="flex gap-3">
                    {['#4f7eff', '#9b6dff', '#10d97e', '#ff4d6a', '#f5a623'].map((color) => (
                      <button
                        key={color}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                          color === '#4f7eff' ? "border-white/40" : "border-transparent"
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </section>

                {/* Data Sensitivity */}
                <section className="space-y-4 pt-4 border-t border-white/5 dark:border-white/5 light:border-black/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold dark:text-white light:text-[#1a1d23]">Hide Balances</div>
                      <div className="text-[11px] text-[#4a5368]">Obfuscate numbers in public view</div>
                    </div>
                    <button className="w-10 h-5 bg-[#161b26] dark:bg-[#161b26] light:bg-[#f0f2f7] rounded-full relative">
                      <div className="absolute left-1 top-1 w-3 h-3 bg-[#4a5368] rounded-full" />
                    </button>
                  </div>
                </section>
              </div>
            </div>

            <div className="p-4 bg-white/2 dark:bg-white/2 light:bg-black/2 border-t border-white/5 dark:border-white/5 light:border-black/5 flex justify-end">
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-[#4f7eff] text-white rounded-xl font-bold text-sm hover:bg-[#4f7eff]/90 transition-colors shadow-lg shadow-[#4f7eff]/20"
              >
                Apply Changes
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
