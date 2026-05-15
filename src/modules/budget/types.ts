import { z } from 'zod';

export type BudgetStatus = 'safe' | 'warning' | 'exceeded';

export interface BudgetProgressItem {
  id: string;
  accountId: string;
  category: string;
  emoji: string;
  limit: number;
  spent: number;
  status: BudgetStatus;
  trend?: number; // percentage change vs last month
  previousMonthExpenses?: number;
}

export interface BudgetSummary {
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  utilization: number;
  onTrackCount: number;
  warningCount: number;
  exceededCount: number;
}

export const budgetUpdateSchema = z.object({
  accountId: z.string(),
  limit: z.number().positive('Limit must be greater than 0'),
});
