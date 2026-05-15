import { z } from 'zod';

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer',
}

export const transactionSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  amount: z.number().positive(),
  category: z.string(),
  date: z.string(),
  accountId: z.string(),
  toAccountId: z.string().optional(),
  type: z.nativeEnum(TransactionType),
  icon: z.string().optional(),
});

export type Transaction = z.infer<typeof transactionSchema>;

export const budgetSchema = z.object({
  id: z.string(),
  category: z.string(),
  limit: z.number().positive(),
  spent: z.number().nonnegative(),
  icon: z.string().optional(),
  emoji: z.string().optional(),
  trend: z.number().optional(),
  previousMonthExpenses: z.number().optional(),
});

export type Budget = z.infer<typeof budgetSchema>;

export const accountSchema = z.object({
  id: z.string(),
  name: z.string(),
  balance: z.number(),
  type: z.string(),
  icon: z.string().optional(),
  currency: z.string().optional(),
  monthlyBudget: z.number().optional(),
  notes: z.string().optional(),
});

export type Account = z.infer<typeof accountSchema>;

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
  emoji: z.string(),
  type: z.enum(['income', 'expense']),
});

export type Category = z.infer<typeof categorySchema>;

export interface DashboardStats {
  totalIncome: number;
  totalExpenses: number;
  safeToSpend: number;
  netSavings: number;
  incomeTrend: number;
  expenseTrend: number;
  savingsRate: number;
  insight?: {
    category: string;
    amount: number;
    trend: number;
  };
}

export interface StatisticsData {
  monthlyData: Array<{
    month: string;
    income: number;
    expenses: number;
    rate: number;
  }>;
  categoryData: Array<{
    name: string;
    value: number;
  }>;
  currentMonthCategoryData: Array<{
    name: string;
    value: number;
  }>;
}
