import React from 'react';
import { CategoryBreakdown, CATEGORY_COLORS } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { Card } from './Card';

interface PieChartProps {
  data: CategoryBreakdown[];
}

export const PieChart: React.FC<PieChartProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <Card>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Category Distribution
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-center py-8">
          No data available
        </p>
      </Card>
    );
  }

  const total = data.reduce((sum, item) => sum + item.amount, 0);
  let currentAngle = -90;

  const slices = data.map((item) => {
    const percentage = (item.amount / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRadians = (startAngle * Math.PI) / 180;
    const endRadians = (endAngle * Math.PI) / 180;
    const largeArcFlag = angle > 180 ? 1 : 0;

    const x1 = 50 + 45 * Math.cos(startRadians);
    const y1 = 50 + 45 * Math.sin(startRadians);
    const x2 = 50 + 45 * Math.cos(endRadians);
    const y2 = 50 + 45 * Math.sin(endRadians);

    const pathData = [
      `M 50 50`,
      `L ${x1} ${y1}`,
      `A 45 45 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `Z`,
    ].join(' ');

    return {
      ...item,
      pathData,
      percentage,
    };
  });

  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Category Distribution
      </h3>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-48 h-48">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {slices.map((slice) => (
              <path
                key={slice.category}
                d={slice.pathData}
                fill={CATEGORY_COLORS[slice.category]}
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
            ))}
          </svg>
        </div>
        <div className="flex-1 space-y-2">
          {slices.map((slice) => (
            <div
              key={slice.category}
              className="flex items-center justify-between p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <div className="flex items-center space-x-2">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: CATEGORY_COLORS[slice.category] }}
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {slice.category}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(slice.amount)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                  ({slice.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
