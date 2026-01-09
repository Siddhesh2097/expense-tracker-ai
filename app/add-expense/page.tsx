'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Expense, Category, CATEGORIES } from '@/types';
import { loadExpenses, saveExpenses } from '@/utils/localStorage';
import { parseAmount, formatDateInput } from '@/utils/formatters';
import { getTodayString } from '@/utils/dateHelpers';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { Button } from '@/components/Button';

interface FormErrors {
  date?: string;
  amount?: string;
  category?: string;
  description?: string;
}

export default function AddExpense() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    date: getTodayString(),
    amount: '',
    category: 'Food' as Category,
    description: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.amount || formData.amount.trim() === '') {
      newErrors.amount = 'Amount is required';
    } else {
      const amount = parseAmount(formData.amount);
      if (amount <= 0) {
        newErrors.amount = 'Amount must be greater than 0';
      }
      if (amount > 1000000) {
        newErrors.amount = 'Amount must be less than 1,000,000';
      }
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description || formData.description.trim() === '') {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    } else if (formData.description.length > 200) {
      newErrors.description = 'Description must be less than 200 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const newExpense: Expense = {
        id: `expense-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        date: formData.date,
        amount: parseAmount(formData.amount),
        category: formData.category,
        description: formData.description.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const existingExpenses = loadExpenses();
      const updatedExpenses = [...existingExpenses, newExpense];
      saveExpenses(updatedExpenses);

      setSuccessMessage('Expense added successfully!');

      setTimeout(() => {
        router.push('/');
      }, 1000);
    } catch (error) {
      console.error('Error adding expense:', error);
      setErrors({ description: 'Failed to add expense. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setFormData({ ...formData, amount: value });
      if (errors.amount) {
        setErrors({ ...errors, amount: undefined });
      }
    }
  };

  const handleReset = () => {
    setFormData({
      date: getTodayString(),
      amount: '',
      category: 'Food',
      description: '',
    });
    setErrors({});
    setSuccessMessage('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Add New Expense
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Track a new expense by filling out the form below
        </p>
      </div>

      <Card>
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-green-800 dark:text-green-200 font-medium">
              {successMessage}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Date"
            type="date"
            value={formData.date}
            onChange={(e) => {
              setFormData({ ...formData, date: e.target.value });
              if (errors.date) setErrors({ ...errors, date: undefined });
            }}
            error={errors.date}
            max={getTodayString()}
            required
          />

          <Input
            label="Amount ($)"
            type="text"
            inputMode="decimal"
            value={formData.amount}
            onChange={handleAmountChange}
            error={errors.amount}
            placeholder="0.00"
            required
          />

          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => {
              setFormData({ ...formData, category: e.target.value as Category });
              if (errors.category) setErrors({ ...errors, category: undefined });
            }}
            error={errors.category}
            options={CATEGORIES.map((cat) => ({ value: cat, label: cat }))}
            required
          />

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
                if (errors.description)
                  setErrors({ ...errors, description: undefined });
              }}
              className={`
                w-full px-3 py-2 border rounded-lg shadow-sm
                focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                dark:bg-slate-700 dark:border-slate-600 dark:text-white dark:placeholder-slate-400
                ${errors.description ? 'border-red-500' : 'border-slate-300'}
              `}
              rows={4}
              placeholder="Enter a description for this expense..."
              maxLength={200}
              required
            />
            <div className="mt-1 flex justify-between items-center">
              {errors.description ? (
                <p className="text-sm text-red-600 dark:text-red-400">
                  {errors.description}
                </p>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {formData.description.length}/200 characters
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Adding...' : 'Add Expense'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isSubmitting}
            >
              Reset
            </Button>
          </div>
        </form>
      </Card>

      <div className="mt-6">
        <Card padding="sm">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💡</span>
            <div>
              <h4 className="font-medium text-slate-900 dark:text-white">
                Quick Tips
              </h4>
              <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                <li>• Be specific with descriptions for better tracking</li>
                <li>• Choose the most accurate category</li>
                <li>• You can edit expenses later if needed</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
