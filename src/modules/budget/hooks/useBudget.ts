import { useState, useEffect, useMemo } from 'react';
import { BudgetProgressItem, BudgetSummary, BudgetStatus } from '../types';
import { formatCurrency } from '@/src/lib/utils';

export function getBudgetStatus(percent: number): BudgetStatus {
  if (percent >= 100) return 'exceeded';
  if (percent >= 85) return 'warning';
  return 'safe';
}

export function formatINR(amount: number): string {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });
}

export function useBudget() {
  const [items, setItems] = useState<BudgetProgressItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/budgets');
      const data = await res.json();
      const processed = data.map((b: any) => ({
        ...b,
        accountId: b.id, // Mapping for logic
        status: getBudgetStatus((b.spent / b.limit) * 100)
      }));
      setItems(processed);
      setError(null);
    } catch (err) {
      setError('Failed to fetch budgets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const summary = useMemo<BudgetSummary>(() => {
    const totalBudget = items.reduce((acc, curr) => acc + curr.limit, 0);
    const totalSpent = items.reduce((acc, curr) => acc + curr.spent, 0);
    const remaining = Math.max(totalBudget - totalSpent, 0);
    const utilization = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

    return {
      totalBudget,
      totalSpent,
      remaining,
      utilization,
      onTrackCount: items.filter(i => i.status === 'safe').length,
      warningCount: items.filter(i => i.status === 'warning').length,
      exceededCount: items.filter(i => i.status === 'exceeded').length,
    };
  }, [items]);

  const setBudget = async (accountId: string, amount: number, emoji: string) => {
    try {
      const res = await fetch('/api/budgets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId, limit: amount, emoji })
      });
      if (!res.ok) throw new Error('Failed to update budget');
      await fetchBudgets();
    } catch (err: any) {
      setError(err.message);
      setTimeout(() => setError(null), 5000);
      throw err;
    }
  };

  const deleteBudget = async (id: string) => {
    try {
      const res = await fetch(`/api/budgets/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete budget');
      await fetchBudgets();
    } catch (err: any) {
      setError(err.message);
      setTimeout(() => setError(null), 5000);
    }
  };

  return { items, summary, loading, error, setBudget, deleteBudget, refetch: fetchBudgets };
}
