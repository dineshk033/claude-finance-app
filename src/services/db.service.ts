import { Transaction, Budget, Account, DashboardStats, TransactionType, StatisticsData } from '../types';

// Concrete Mock Data
const MOCK_ACCOUNTS: Account[] = [
  { id: '1', name: 'HDFC Bank', balance: 95444, type: 'Savings' },
  { id: '2', name: 'RD Account', balance: 91916, type: 'Investment' },
  { id: '3', name: 'Home Loan', balance: -134651, type: 'Loan' },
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
  // Historical Data for April
  { id: 'h1', name: 'April Salary', amount: 69706, category: 'Income', date: '2026-04-01', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'h2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-04-06', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'h3', name: 'Groceries', amount: 12540, category: 'Groceries', date: '2026-04-10', accountId: '1', type: TransactionType.EXPENSE, icon: '🛒' },
  { id: 'h4', name: 'Dining', amount: 8520, category: 'Dining', date: '2026-04-15', accountId: '1', type: TransactionType.EXPENSE, icon: '🍕' },
  { id: 'h5', name: 'Utilities', amount: 4521, category: 'Utilities', date: '2026-04-20', accountId: '1', type: TransactionType.EXPENSE, icon: '⚡' },
  { id: 'h6', name: 'Shopping', amount: 6479, category: 'Shopping', date: '2026-04-25', accountId: '1', type: TransactionType.EXPENSE, icon: '🛍️' },

  // Historical Data for March
  { id: 'h7', name: 'March Salary', amount: 74993, category: 'Income', date: '2026-03-01', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 'h8', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-03-06', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 'h9', name: 'Groceries', amount: 10540, category: 'Groceries', date: '2026-03-10', accountId: '1', type: TransactionType.EXPENSE, icon: '🛒' },
  { id: 'h10', name: 'Dining', amount: 7017, category: 'Dining', date: '2026-03-15', accountId: '1', type: TransactionType.EXPENSE, icon: '🍕' },
  { id: 'h11', name: 'Transport', amount: 6000, category: 'Transport', date: '2026-03-20', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },
  { id: 'h12', name: 'Utilities', amount: 4000, category: 'Utilities', date: '2026-03-22', accountId: '1', type: TransactionType.EXPENSE, icon: '⚡' },

  // Current Month: May
  { id: 't1', name: 'May Salary Credit', amount: 78302, category: 'Income', date: '2026-05-01', accountId: '1', type: TransactionType.INCOME, icon: '💼' },
  { id: 't2', name: 'Home Loan EMI', amount: 13461, category: 'Housing', date: '2026-05-06', accountId: '3', type: TransactionType.EXPENSE, icon: '🏠' },
  { id: 't3', name: 'Transport Fuel', amount: 2842, category: 'Transport', date: '2026-05-04', accountId: '1', type: TransactionType.EXPENSE, icon: '🚗' },
  { id: 't4', name: 'RD Contribution', amount: 7986, category: 'Savings', date: '2026-05-15', accountId: '2', type: TransactionType.TRANSFER, icon: '📈' },
  { id: 't5', name: 'Utilities Bill', amount: 542, category: 'Utilities', date: '2026-05-08', accountId: '1', type: TransactionType.EXPENSE, icon: '⚡' },
];

class DatabaseService {
  async getStats(): Promise<DashboardStats> {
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
    return MOCK_TRANSACTIONS;
  }

  async getStatistics(): Promise<StatisticsData> {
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
    return MOCK_BUDGETS;
  }

  async setBudget(accountId: string, limit: number, emoji?: string): Promise<Budget> {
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
    const index = MOCK_BUDGETS.findIndex(b => b.id === id);
    if (index !== -1) {
      MOCK_BUDGETS.splice(index, 1);
    }
  }

  async getAccounts(): Promise<Account[]> {
    return MOCK_ACCOUNTS;
  }

  async addTransaction(transaction: Omit<Transaction, 'id'>): Promise<Transaction> {
    const newTx = { ...transaction, id: Math.random().toString(36).substr(2, 9) };
    MOCK_TRANSACTIONS.unshift(newTx);
    return newTx;
  }
}

export const dbService = new DatabaseService();
