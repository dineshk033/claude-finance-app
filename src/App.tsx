/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Sidebar } from '@/src/components/layout/Sidebar';
import { Topbar } from '@/src/components/layout/Topbar';
import { Dashboard } from '@/src/components/pages/Dashboard';
import { Statistics } from '@/src/components/pages/Statistics';
import { BudgetPage as Budget } from '@/src/modules/budget/screens/BudgetPage';
import { Transactions } from '@/src/components/pages/Transactions';
import { Accounts } from '@/src/components/pages/Accounts';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { PreferencesModal } from '@/src/components/layout/PreferencesModal';

const queryClient = new QueryClient();

function AppContent() {
  const [activePage, setActivePage] = useState<'dashboard' | 'statistics' | 'budget' | 'transactions' | 'accounts'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0a0c10] dark:bg-[#0a0c10] light:bg-[#f8f9fc] text-[#f0f2f7] dark:text-[#f0f2f7] light:text-[#1a1d23] font-sans overflow-x-hidden transition-colors duration-300">
      <Sidebar 
        activePage={activePage} 
        onNavigate={(page) => {
          setActivePage(page as any);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenPreferences={() => setIsPreferencesOpen(true)}
      />
      
      <main className="flex-1 ml-[260px] flex flex-col min-h-screen max-lg:ml-0 transition-all duration-300">
        <Topbar 
          activePage={activePage} 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        
        <div className="flex-1 overflow-y-auto">
          {activePage === 'dashboard' && <Dashboard />}
          {activePage === 'statistics' && <Statistics />}
          {activePage === 'budget' && <Budget />}
          {activePage === 'transactions' && <Transactions />}
          {activePage === 'accounts' && <Accounts />}
        </div>
      </main>

      <PreferencesModal 
        isOpen={isPreferencesOpen} 
        onClose={() => setIsPreferencesOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
