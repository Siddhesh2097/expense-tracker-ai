'use client';

import React, { useEffect, useState } from 'react';
import { Expense, Category, CATEGORIES, CATEGORY_ICONS } from '@/types';
import { loadExpenses, saveExpenses } from '@/utils/localStorage';
import { filterExpenses, downloadCSV } from '@/utils/expenseCalculations';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { sortByDate } from '@/utils/dateHelpers';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Modal } from '@/components/Modal';
import { EmptyState } from '@/components/EmptyState';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import Link from 'next/link';

export default function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);
  const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);

  useEffect(() => {
    const loaded = loadExpenses();
    const sorted = sortByDate(loaded, true);
    setExpenses(sorted);
    setFilteredExpenses(sorted);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const filtered = filterExpenses(expenses, {
      searchQuery,
      category: categoryFilter,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
    });
    setFilteredExpenses(sortByDate(filtered, true));
  }, [expenses, searchQuery, categoryFilter, startDate, endDate]);

  const handleDelete = (expense: Expense) => {
    setExpenseToDelete(expense);
  };

  const confirmDelete = () => {
    if (!expenseToDelete) return;

    const updated = expenses.filter((e) => e.id !== expenseToDelete.id);
    saveExpenses(updated);
    setExpenses(updated);
    setExpenseToDelete(null);
  };

  const handleExport = () => {
    downloadCSV(
      filteredExpenses,
      `expenses-${new Date().toISOString().split('T')[0]}.csv`
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setStartDate('');
    setEndDate('');
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            All Expenses
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Manage and filter your expenses
          </p>
        </div>
        <Link href="/add-expense">
          <Button>Add Expense</Button>
        </Link>
      </div>

      <Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Filters
            </h3>
            {(searchQuery || categoryFilter !== 'All' || startDate || endDate) && (
              <Button variant="outline" size="sm" onClick={clearFilters}>
                Clear Filters
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as Category | 'All')}
              options={[
                { value: 'All', label: 'All Categories' },
                ...CATEGORIES.map((cat) => ({ value: cat, label: cat })),
              ]}
            />

            <Input
              type="date"
              placeholder="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />

            <Input
              type="date"
              placeholder="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Showing {filteredExpenses.length} of {expenses.length} expenses
          {filteredExpenses.length > 0 && (
            <span className="ml-2 font-semibold">
              • Total: {formatCurrency(filteredExpenses.reduce((sum, e) => sum + e.amount, 0))}
            </span>
          )}
        </p>
        {filteredExpenses.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleExport}>
            Export to CSV
          </Button>
        )}
      </div>

      {expenses.length === 0 ? (
        <EmptyState
          icon="💳"
          title="No Expenses Yet"
          description="Start tracking your expenses by adding your first expense."
          action={
            <Link href="/add-expense">
              <Button>Add Your First Expense</Button>
            </Link>
          }
        />
      ) : filteredExpenses.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No Matching Expenses"
          description="Try adjusting your filters to see more results."
          action={
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredExpenses.map((expense) => (
            <Card key={expense.id} padding="none" hover>
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="text-3xl">{CATEGORY_ICONS[expense.category]}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white truncate">
                      {expense.description}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {expense.category} • {formatDate(expense.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="text-xl font-bold text-slate-900 dark:text-white">
                    {formatCurrency(expense.amount)}
                  </span>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setExpenseToEdit(expense)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(expense)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!expenseToDelete}
        onClose={() => setExpenseToDelete(null)}
        title="Delete Expense"
        footer={
          <>
            <Button variant="outline" onClick={() => setExpenseToDelete(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      >
        <p className="text-slate-600 dark:text-slate-400">
          Are you sure you want to delete this expense? This action cannot be undone.
        </p>
        {expenseToDelete && (
          <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
            <p className="font-semibold text-slate-900 dark:text-white">
              {expenseToDelete.description}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {formatCurrency(expenseToDelete.amount)} • {expenseToDelete.category}
            </p>
          </div>
        )}
      </Modal>

      <EditExpenseModal
        expense={expenseToEdit}
        onClose={() => setExpenseToEdit(null)}
        onSave={(updated) => {
          const updatedExpenses = expenses.map((e) =>
            e.id === updated.id ? updated : e
          );
          saveExpenses(updatedExpenses);
          setExpenses(updatedExpenses);
          setExpenseToEdit(null);
        }}
      />
    </div>
  );
}

interface EditExpenseModalProps {
  expense: Expense | null;
  onClose: () => void;
  onSave: (expense: Expense) => void;
}

const EditExpenseModal: React.FC<EditExpenseModalProps> = ({
  expense,
  onClose,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    category: 'Food' as Category,
    description: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (expense) {
      setFormData({
        date: expense.date,
        amount: expense.amount.toString(),
        category: expense.category,
        description: expense.description,
      });
      setErrors({});
    }
  }, [expense]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (!expense) return;

    const updated: Expense = {
      ...expense,
      date: formData.date,
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description.trim(),
      updatedAt: new Date().toISOString(),
    };

    onSave(updated);
  };

  if (!expense) return null;

  return (
    <Modal
      isOpen={!!expense}
      onClose={onClose}
      title="Edit Expense"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Save Changes
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />

        <Input
          label="Amount ($)"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          error={errors.amount}
        />

        <Select
          label="Category"
          value={formData.category}
          onChange={(e) =>
            setFormData({ ...formData, category: e.target.value as Category })
          }
          options={CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
        />

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className={`
              w-full px-3 py-2 border rounded-lg shadow-sm
              focus:outline-none focus:ring-2 focus:ring-primary-500
              dark:bg-slate-700 dark:border-slate-600 dark:text-white
              ${errors.description ? 'border-red-500' : 'border-slate-300'}
            `}
            rows={3}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
          )}
        </div>
      </form>
    </Modal>
  );
};
