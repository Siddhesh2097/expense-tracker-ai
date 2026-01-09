import React from 'react';
import { CategoryBreakdown, CATEGORY_COLORS, CATEGORY_ICONS } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { Card } from './Card';

interface CategoryChartProps {
  data: CategoryBreakdown[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <Card>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Spending by Category
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-center py-8">
          No data available
        </p>
      </Card>
    );
  }

  const maxAmount = Math.max(...data.map((item) => item.amount));

  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Spending by Category
      </h3>
      <div className="space-y-4">
        {data.map((item) => {
          const widthPercentage = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0;

          return (
            <div key={item.category} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <span>{CATEGORY_ICONS[item.category]}</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {item.category}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    ({item.count} {item.count === 1 ? 'expense' : 'expenses'})
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2">
                    {item.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <div
                  className="h-2.5 rounded-full transition-all duration-500"
                  style={{
                    width: `${widthPercentage}%`,
                    backgroundColor: CATEGORY_COLORS[item.category],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
