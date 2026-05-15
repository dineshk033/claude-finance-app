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

const queryClient = new QueryClient();

function AppContent() {
  const [activePage, setActivePage] = useState<'dashboard' | 'statistics' | 'budget'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0a0c10] text-[#f0f2f7] font-sans overflow-x-hidden">
      <Sidebar 
        activePage={activePage} 
        onNavigate={(page) => {
          setActivePage(page);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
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
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
