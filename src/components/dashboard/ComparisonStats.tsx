'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface ComparisonStat {
  label: string;
  currentValue: number;
  previousValue: number;
  format?: 'currency' | 'number';
}

interface ComparisonStatsProps {
  stats: ComparisonStat[];
}

export function ComparisonStats({ stats }: ComparisonStatsProps) {
  const getTrend = (current: number, previous: number) => {
    if (previous === 0) return { icon: Minus, color: 'text-slate-400', label: 'No data', percent: 0 };
    const percent = ((current - previous) / previous) * 100;
    if (percent > 0) return { icon: TrendingUp, color: 'text-green-500', label: '+', percent };
    if (percent < 0) return { icon: TrendingDown, color: 'text-red-500', label: '', percent };
    return { icon: Minus, color: 'text-slate-400', label: '', percent: 0 };
  };

  const formatValue = (value: number, format?: 'currency' | 'number') => {
    if (format === 'currency') return formatCurrency(value);
    return value.toString();
  };

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">vs Yesterday</h3>
      <div className="space-y-4">
        {stats.map((stat) => {
          const trend = getTrend(stat.currentValue, stat.previousValue);
          const TrendIcon = trend.icon;

          return (
            <div key={stat.label} className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-lg font-bold text-slate-800 mt-0.5">
                  {formatValue(stat.currentValue, stat.format)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <TrendIcon size={16} className={trend.color} />
                <span className={`text-sm font-medium ${trend.color}`}>
                  {trend.label}{Math.abs(trend.percent).toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
