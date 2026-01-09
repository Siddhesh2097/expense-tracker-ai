import { Expense, Category, CategoryBreakdown, SpendingSummary } from '@/types';
import { getMonthStart, getMonthEnd, isDateInRange } from './dateHelpers';

export const calculateTotalSpending = (expenses: Expense[]): number => {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
};

export const calculateMonthlySpending = (expenses: Expense[]): number => {
  const monthStart = getMonthStart();
  const monthEnd = getMonthEnd();

  const monthlyExpenses = expenses.filter((expense) =>
    isDateInRange(expense.date, monthStart, monthEnd)
  );

  return calculateTotalSpending(monthlyExpenses);
};

export const calculateCategoryBreakdown = (expenses: Expense[]): CategoryBreakdown[] => {
  const total = calculateTotalSpending(expenses);

  const categoryMap = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = { amount: 0, count: 0 };
    }
    acc[expense.category].amount += expense.amount;
    acc[expense.category].count += 1;
    return acc;
  }, {} as Record<Category, { amount: number; count: number }>);

  return Object.entries(categoryMap)
    .map(([category, data]) => ({
      category: category as Category,
      amount: data.amount,
      count: data.count,
      percentage: total > 0 ? (data.amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const getTopCategory = (
  breakdown: CategoryBreakdown[]
): { category: Category; amount: number } | null => {
  if (breakdown.length === 0) return null;
  const top = breakdown[0];
  return { category: top.category, amount: top.amount };
};

export const calculateSpendingSummary = (expenses: Expense[]): SpendingSummary => {
  const totalSpending = calculateTotalSpending(expenses);
  const monthlySpending = calculateMonthlySpending(expenses);
  const categoryBreakdown = calculateCategoryBreakdown(expenses);
  const topCategory = getTopCategory(categoryBreakdown);

  return {
    totalSpending,
    monthlySpending,
    categoryBreakdown,
    topCategory,
  };
};

export const filterExpenses = (
  expenses: Expense[],
  filters: {
    startDate?: string;
    endDate?: string;
    category?: Category | 'All';
    searchQuery?: string;
  }
): Expense[] => {
  return expenses.filter((expense) => {
    if (filters.startDate || filters.endDate) {
      if (!isDateInRange(expense.date, filters.startDate, filters.endDate)) {
        return false;
      }
    }

    if (filters.category && filters.category !== 'All') {
      if (expense.category !== filters.category) {
        return false;
      }
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      if (
        !expense.description.toLowerCase().includes(query) &&
        !expense.category.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    return true;
  });
};

export const exportToCSV = (expenses: Expense[]): string => {
  const headers = ['Date', 'Category', 'Amount', 'Description'];
  const rows = expenses.map((expense) => [
    expense.date,
    expense.category,
    expense.amount.toFixed(2),
    `"${expense.description.replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  return csv;
};

export const downloadCSV = (expenses: Expense[], filename = 'expenses.csv'): void => {
  const csv = exportToCSV(expenses);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
