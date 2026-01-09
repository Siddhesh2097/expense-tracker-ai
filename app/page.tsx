'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Expense } from '@/types';
import { loadExpenses } from '@/utils/localStorage';
import { calculateSpendingSummary } from '@/utils/expenseCalculations';
import { formatCurrency } from '@/utils/formatters';
import { getMonthName } from '@/utils/dateHelpers';
import { SummaryCard } from '@/components/SummaryCard';
import { CategoryChart } from '@/components/CategoryChart';
import { PieChart } from '@/components/PieChart';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = loadExpenses();
    setExpenses(loaded);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <EmptyState
        icon="💳"
        title="No Expenses Yet"
        description="Start tracking your expenses by adding your first expense. It's quick and easy!"
        action={
          <Link href="/add-expense">
            <Button>Add Your First Expense</Button>
          </Link>
        }
      />
    );
  }

  const summary = calculateSpendingSummary(expenses);
  const currentMonth = getMonthName(new Date());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Overview of your expenses and spending patterns
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard
          title="Total Spending"
          value={formatCurrency(summary.totalSpending)}
          icon="💰"
          subtitle="All time"
        />
        <SummaryCard
          title="This Month"
          value={formatCurrency(summary.monthlySpending)}
          icon="📅"
          subtitle={currentMonth}
        />
        <SummaryCard
          title="Top Category"
          value={
            summary.topCategory
              ? formatCurrency(summary.topCategory.amount)
              : 'N/A'
          }
          icon="🏆"
          subtitle={summary.topCategory?.category || 'No data'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <CategoryChart data={summary.categoryBreakdown} />
        </div>

        <div>
          <Card>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">
                  Total Expenses
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {expenses.length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">
                  Categories Used
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {summary.categoryBreakdown.length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">
                  Avg. Expense
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(
                    expenses.length > 0
                      ? summary.totalSpending / expenses.length
                      : 0
                  )}
                </span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
              <Link href="/add-expense">
                <Button className="w-full" variant="primary">
                  Add New Expense
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>

      <PieChart data={summary.categoryBreakdown} />

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Recent Expenses
          </h3>
          <Link href="/expenses">
            <Button variant="outline" size="sm">
              View All
            </Button>
          </Link>
        </div>
        <div className="space-y-3">
          {expenses.slice(0, 5).map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">
                  {expense.category === 'Food' && '🍔'}
                  {expense.category === 'Transportation' && '🚗'}
                  {expense.category === 'Entertainment' && '🎬'}
                  {expense.category === 'Shopping' && '🛍️'}
                  {expense.category === 'Bills' && '💰'}
                  {expense.category === 'Other' && '📌'}
                </span>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {expense.description}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {expense.category} • {new Date(expense.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <span className="font-semibold text-slate-900 dark:text-white">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
