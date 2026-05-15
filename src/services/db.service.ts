import { Transaction, Budget, Account, DashboardStats, TransactionType, StatisticsData, Category } from '../types';

// Concrete Mock Data
const MOCK_CATEGORIES: Category[] = [
  { id: 'c1', name: 'Salary', emoji: '💼', type: 'income' },
  { id: 'c2', name: 'Investments', emoji: '📈', type: 'income' },
  { id: 'c3', name: 'Groceries', emoji: '🛒', type: 'expense' },
  { id: 'c4', name: 'Dining', emoji: '🍕', type: 'expense' },
  { id: 'c5', name: 'Transport', emoji: '🚗', type: 'expense' },
  { id: 'c6', name: 'Utilities', emoji: '⚡', type: 'expense' },
  { id: 'c7', name: 'Shopping', emoji: '🛍️', type: 'expense' },
  { id: 'c8', name: 'Housing', emoji: '🏠', type: 'expense' },
];

const MOCK_ACCOUNTS: Account[] = [
  { id: '1', name: 'HDFC Bank', balance: 95444, type: 'asset', icon: '🏦', currency: 'INR' },
  { id: '2', name: 'RD Account', balance: 91916, type: 'asset', icon: '📈', currency: 'INR' },
  { id: '3', name: 'Home Loan', balance: -4844832, type: 'liability', icon: '🏠', currency: 'INR' },
];

const MOCK_BUDGETS: Budget[] = [
  { id: 'b1', category: 'Groceries', limit: 5000, spent: 4200, emoji: '🛒', trend: -5 },
  { id: 'b2', category: 'Food & Dining', limit: 2500, spent: 3218, emoji: '🍕', trend: 28, previousMonthExpenses: 2513 },
  { id: 'b3', category: 'Transport', limit: 5000, spent: 4100, emoji: '🚗', trend: 12 },
  { id: 'b4', category: 'Utilities', limit: 5000, spent: 2100, emoji: '⚡', trend: -22 },
  { id: 'b5', category: 'Shopping', limit: 5000, spent: 4891, emoji: '🛍️', trend: 5 },
];

const MOCK_STATISTICS: StatisticsData = {
  monthlyData: [
    { month: 'Nov', income: 56155, expenses: 39842, rate: 29.1 },
    { month: 'Dec', income: 55654, expenses: 38117, rate: 31.5 },
    { month: 'Jan', income: 67541, expenses: 47318, rate: 30.0 },
    { month: 'Feb', income: 65020, expenses: 35597, rate: 45.2 },
    { month: 'Mar', income: 74993, expenses: 41018, rate: 45.3 },
    { month: 'Apr', income: 69706, expenses: 45521, rate: 34.7 },
    { month: 'May', income: 78302, expenses: 43218, rate: 44.8 },
  ],
  categoryData: [
    { name: 'Groceries', value: 20540 },
    { name: 'Dining', value: 21556 },
    { name: 'Transport', value: 31666 },
    { name: 'Utilities', value: 19942 },
    { name: 'Shopping', value: 31139 },
    { name: 'Housing', value: 100000 },
  ],
  currentMonthCategoryData: [
    { name: 'Groceries', value: 20540 },
    { name: 'Dining', value: 21556 },
    { name: 'Transport', value: 31666 },
    { name: 'Utilities', value: 19942 },
    { name: 'Shopping', value: 31139 },
    { name: 'Housing', value: 100000 },
  ],
};

const MOCK_TRANSACTIONS: Transaction[] = [
  // May 2026
  { id: 't1', name: 'May Salary Credit', amount: 78302, category: 'Income', date: '2026-05-01T10:30:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 't2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-05-06T09:15:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 't3', name: 'Transport Fuel', amount: 2842, category: 'Transport', date: '2026-05-04T18:45:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },
  { id: 't4', name: 'RD Contribution', amount: 7986, category: 'Savings', date: '2026-05-15T07:30:00Z', accountId: '2', type: TransactionType.TRANSFER, icon: '📈' },
  { id: 't5', name: 'Utilities Bill', amount: 542, category: 'Utilities', date: '2026-05-08T11:20:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '⚡' },
  { id: 't6', name: 'Grocery Store', amount: 3420, category: 'Groceries', date: '2026-05-12T14:20:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🛒' },
  
  // April 2026
  { id: 'h1', name: 'April Salary', amount: 69706, category: 'Income', date: '2026-04-01T10:00:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'h2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-04-06T09:00:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'h3', name: 'Big Basket', amount: 12540, category: 'Groceries', date: '2026-04-10T16:30:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🛒' },
  { id: 'h4', name: 'Pizza Hut', amount: 8520, category: 'Dining', date: '2026-04-15T21:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🍕' },
  { id: 'h5', name: 'Electricity Bill', amount: 4521, category: 'Utilities', date: '2026-04-20T11:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '⚡' },
  { id: 'h6', name: 'Zara Shopping', amount: 6479, category: 'Shopping', date: '2026-04-25T17:45:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🛍️' },
  { id: 'h6a', name: 'Uber Ride', amount: 450, category: 'Transport', date: '2026-04-22T08:30:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },

  // March 2026
  { id: 'h7', name: 'March Salary', amount: 74993, category: 'Income', date: '2026-03-01T10:00:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'h8', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-03-06T09:00:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'h9', name: 'Local Market', amount: 10540, category: 'Groceries', date: '2026-03-10T11:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🛒' },
  { id: 'h10', name: 'Starbucks', amount: 7017, category: 'Dining', date: '2026-03-15T15:30:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '☕' },
  { id: 'h11', name: 'Shell Petrol', amount: 6000, category: 'Transport', date: '2026-03-20T19:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },
  { id: 'h12', name: 'Water Bill', amount: 4000, category: 'Utilities', date: '2026-03-22T10:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '💧' },
  { id: 'h12a', name: 'Amazon Shopping', amount: 2500, category: 'Shopping', date: '2026-03-18T14:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '📦' },

  // February 2026
  { id: 'f1', name: 'Feb Salary', amount: 65020, category: 'Income', date: '2026-02-01T10:00:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'f2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-02-06T09:00:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'f3', name: 'Medical Expense', amount: 3500, category: 'Healthcare', date: '2026-02-12T11:30:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🏥' },
  { id: 'f4', name: 'Dinner Party', amount: 5000, category: 'Dining', date: '2026-02-14T20:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🍷' },
  { id: 'f5', name: 'Mobile Recharge', amount: 799, category: 'Utilities', date: '2026-02-18T10:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '📱' },
  { id: 'f6', name: 'Fuel', amount: 3200, category: 'Transport', date: '2026-02-22T15:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },

  // January 2026
  { id: 'j1', name: 'Jan Salary', amount: 67541, category: 'Income', date: '2026-01-01T10:00:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'j2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-01-06T09:00:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'j3', name: 'New Year Party', amount: 12000, category: 'Entertainment', date: '2026-01-01T22:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🎉' },
  { id: 'j4', name: 'Gym Membership', amount: 15000, category: 'Health', date: '2026-01-05T18:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🏋️' },
  { id: 'j5', name: 'Internet Bill', amount: 1299, category: 'Utilities', date: '2026-01-10T10:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🌐' },

  // December 2025
  { id: 'd1', name: 'Dec Salary', amount: 55654, category: 'Income', date: '2025-12-01T10:00:00Z', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'd2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2025-12-06T09:00:00Z', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'd3', name: 'Christmas Shopping', amount: 15000, category: 'Shopping', date: '2025-12-20T15:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '🎄' },
  { id: 'd4', name: 'Travel Tickets', amount: 8500, category: 'Travel', date: '2025-12-15T08:00:00Z', accountId: '1', type: TransactionType.EXPENSE, icon: '✈️' },
];

class DatabaseService {
  private async fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
    if (typeof window === 'undefined') return [] as any; // Shorthand for server-side if someone calls it incorrectly
    const res = await fetch(path, options);
    if (!res.ok) throw new Error(`API error: ${res.statusText}`);
    return res.json();
  }

  async getStats(): Promise<DashboardStats> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<DashboardStats>('/api/stats');
    }

    // Current month stats only
    const now = new Date('2026-05-15');
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const currentTxs = MOCK_TRANSACTIONS.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const expenses = currentTxs
      .filter(t => t.type === TransactionType.EXPENSE)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const income = currentTxs
      .filter(t => t.type === TransactionType.INCOME)
      .reduce((sum, t) => sum + t.amount, 0);

    const netSavings = income - expenses;
    const savingsRate = income > 0 ? (netSavings / income) * 100 : 0;
    
    // Find highest trend budget
    const highTrendBudget = [...MOCK_BUDGETS].sort((a, b) => (b.trend || 0) - (a.trend || 0))[0];

    return {
      totalIncome: income,
      totalExpenses: expenses,
      safeToSpend: Math.max(0, 30000 - expenses),
      netSavings: netSavings,
      incomeTrend: 12.4,
      expenseTrend: -5.2,
      savingsRate: savingsRate,
      insight: highTrendBudget ? {
        category: highTrendBudget.category,
        amount: highTrendBudget.spent,
        trend: highTrendBudget.trend || 0
      } : undefined
    };
  }

  async getTransactions(): Promise<Transaction[]> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Transaction[]>('/api/transactions');
    }
    return MOCK_TRANSACTIONS;
  }

  async getStatistics(): Promise<StatisticsData> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<StatisticsData>('/api/statistics');
    }
    const now = new Date('2026-05-15');
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Category data from all expenses (for Statistics page)
    const categoryMap: Record<string, number> = {};
    MOCK_TRANSACTIONS.filter(t => t.type === TransactionType.EXPENSE).forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

    const categoryData = Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value
    }));

    // Category data from CURRENT MONTH expenses (for Dashboard donut)
    const currentCategoryMap: Record<string, number> = {};
    MOCK_TRANSACTIONS
      .filter(t => {
        const d = new Date(t.date);
        return t.type === TransactionType.EXPENSE && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .forEach(t => {
        currentCategoryMap[t.category] = (currentCategoryMap[t.category] || 0) + t.amount;
      });

    const currentMonthCategoryData = Object.entries(currentCategoryMap).map(([name, value]) => ({
      name,
      value
    }));

    // Monthly data from transactions
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyMap: Record<string, { income: number; expenses: number }> = {};
    
    // Initialize with 6 months
    for (let i = 0; i < 7; i++) {
      const d = new Date('2026-05-15');
      d.setMonth(d.getMonth() - (6 - i));
      const m = monthNames[d.getMonth()];
      monthlyMap[m] = { income: 0, expenses: 0 };
    }

    MOCK_TRANSACTIONS.forEach(t => {
      const d = new Date(t.date);
      const m = monthNames[d.getMonth()];
      if (monthlyMap[m]) {
        if (t.type === TransactionType.INCOME) monthlyMap[m].income += t.amount;
        if (t.type === TransactionType.EXPENSE) monthlyMap[m].expenses += t.amount;
      }
    });

    const monthlyData = Object.entries(monthlyMap).map(([month, data]) => {
      const rate = data.income > 0 ? ((data.income - data.expenses) / data.income) * 100 : 0;
      return {
        month,
        income: data.income,
        expenses: data.expenses,
        rate: Math.round(rate * 10) / 10
      };
    });

    // Fallback if no transactions in target months
    const finalMonthlyData = monthlyData.some(d => d.income > 0 || d.expenses > 0) 
      ? monthlyData 
      : MOCK_STATISTICS.monthlyData;

    return {
      monthlyData: finalMonthlyData,
      categoryData: categoryData.length > 0 ? categoryData : MOCK_STATISTICS.categoryData,
      currentMonthCategoryData: currentMonthCategoryData.length > 0 ? currentMonthCategoryData : MOCK_STATISTICS.categoryData,
    };
  }

  async getBudgets(): Promise<Budget[]> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Budget[]>('/api/budgets');
    }
    return MOCK_BUDGETS;
  }

  async setBudget(accountId: string, limit: number, emoji?: string): Promise<Budget> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Budget>('/api/budgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId, limit, emoji })
      });
    }
    const existing = MOCK_BUDGETS.find(b => b.id === accountId || b.category === accountId);
    if (existing) {
      existing.limit = limit;
      if (emoji) existing.emoji = emoji;
      return existing;
    }
    const newBudget: Budget = {
      id: Math.random().toString(36).substr(2, 9),
      category: accountId, // Simple mapping for mock
      limit,
      spent: 0,
      emoji: emoji || '📁'
    };
    MOCK_BUDGETS.push(newBudget);
    return newBudget;
  }

  async deleteBudget(id: string): Promise<void> {
    if (typeof window !== 'undefined') {
      await fetch(`/api/budgets/${id}`, { method: 'DELETE' });
      return;
    }
    const index = MOCK_BUDGETS.findIndex(b => b.id === id);
    if (index !== -1) {
      MOCK_BUDGETS.splice(index, 1);
    }
  }

  async getAccounts(): Promise<Account[]> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Account[]>('/api/accounts');
    }
    return MOCK_ACCOUNTS;
  }

  async addAccount(account: Omit<Account, 'id'>): Promise<Account> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Account>('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(account)
      });
    }
    const newAccount = { ...account, id: Math.random().toString(36).substr(2, 9) };
    MOCK_ACCOUNTS.push(newAccount);
    return newAccount;
  }

  async updateAccount(id: string, updates: Partial<Account>): Promise<Account> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Account>(`/api/accounts/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    }
    const index = MOCK_ACCOUNTS.findIndex(acc => acc.id === id);
    if (index === -1) throw new Error('Account not found');
    MOCK_ACCOUNTS[index] = { ...MOCK_ACCOUNTS[index], ...updates };
    return MOCK_ACCOUNTS[index];
  }

  async deleteAccount(id: string): Promise<void> {
    if (typeof window !== 'undefined') {
      await fetch(`/api/accounts/${id}`, { method: 'DELETE' });
      return;
    }
    const index = MOCK_ACCOUNTS.findIndex(acc => acc.id === id);
    if (index !== -1) {
      MOCK_ACCOUNTS.splice(index, 1);
    }
  }

  async addTransaction(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Transaction>('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
      });
    }
    const newTx = { ...transaction, id: Math.random().toString(36).substr(2, 9) };
    MOCK_TRANSACTIONS.unshift(newTx);
    return newTx;
  }

  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Transaction>(`/api/transactions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    }
    const index = MOCK_TRANSACTIONS.findIndex(tx => tx.id === id);
    if (index === -1) throw new Error('Transaction not found');
    MOCK_TRANSACTIONS[index] = { ...MOCK_TRANSACTIONS[index], ...updates };
    return MOCK_TRANSACTIONS[index];
  }

  async deleteTransaction(id: string): Promise<void> {
    if (typeof window !== 'undefined') {
      await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      return;
    }
    const index = MOCK_TRANSACTIONS.findIndex(tx => tx.id === id);
    if (index !== -1) {
      MOCK_TRANSACTIONS.splice(index, 1);
    }
  }

  async getCategories(): Promise<Category[]> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Category[]>('/api/categories');
    }
    return MOCK_CATEGORIES;
  }

  async addCategory(category: Omit<Category, 'id'>): Promise<Category> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Category>('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(category)
      });
    }
    const newCategory = { ...category, id: Math.random().toString(36).substr(2, 9) };
    MOCK_CATEGORIES.push(newCategory);
    return newCategory;
  }

  async updateCategory(id: string, updates: Partial<Category>): Promise<Category> {
    if (typeof window !== 'undefined') {
      return this.fetchApi<Category>(`/api/categories/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
    }
    const index = MOCK_CATEGORIES.findIndex(cat => cat.id === id);
    if (index === -1) throw new Error('Category not found');
    MOCK_CATEGORIES[index] = { ...MOCK_CATEGORIES[index], ...updates };
    return MOCK_CATEGORIES[index];
  }

  async deleteCategory(id: string): Promise<void> {
    if (typeof window !== 'undefined') {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      return;
    }
    const index = MOCK_CATEGORIES.findIndex(cat => cat.id === id);
    if (index !== -1) {
      MOCK_CATEGORIES.splice(index, 1);
    }
  }
}

export const dbService = new DatabaseService();
