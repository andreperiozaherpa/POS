'use client';

import { useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

interface CashFlow {
  id: string;
  date: string;
  type: 'income' | 'expense';
  amount: number;
}

interface FinancialSummaryProps {
  cashFlows: CashFlow[];
}

export function FinancialSummary({ cashFlows }: FinancialSummaryProps) {
  const today = new Date().toISOString().slice(0, 10);

  const todayData = useMemo(() => {
    const todayFlows = cashFlows.filter(cf => cf.date.startsWith(today));
    const income = todayFlows.filter(cf => cf.type === 'income').reduce((sum, cf) => sum + cf.amount, 0);
    const expenses = todayFlows.filter(cf => cf.type === 'expense').reduce((sum, cf) => sum + cf.amount, 0);
    const net = income - expenses;
    return { income, expenses, net };
  }, [cashFlows, today]);

  const thisWeekData = useMemo(() => {
    const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
    const weekFlows = cashFlows.filter(cf => cf.date >= weekAgo);
    const income = weekFlows.filter(cf => cf.type === 'income').reduce((sum, cf) => sum + cf.amount, 0);
    const expenses = weekFlows.filter(cf => cf.type === 'expense').reduce((sum, cf) => sum + cf.amount, 0);
    const net = income - expenses;
    return { income, expenses, net };
  }, [cashFlows]);

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Financial Summary</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/10">
              <Wallet size={18} className="text-green-500" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Today's Net</p>
              <p className={`text-xl font-bold ${todayData.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(todayData.net)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="text-center p-3 rounded-lg bg-green-50">
            <ArrowUpRight size={18} className="mx-auto text-green-500 mb-1" />
            <p className="text-lg font-bold text-green-600">{formatCurrency(todayData.income)}</p>
            <p className="text-xs text-green-600">Income</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-red-50">
            <ArrowDownRight size={18} className="mx-auto text-red-500 mb-1" />
            <p className="text-lg font-bold text-red-600">{formatCurrency(todayData.expenses)}</p>
            <p className="text-xs text-red-600">Expenses</p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <p className="text-xs text-slate-500 mb-2">This Week</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {thisWeekData.net >= 0 ? (
                <TrendingUp size={16} className="text-green-500" />
              ) : (
                <TrendingDown size={16} className="text-red-500" />
              )}
              <span className={`text-sm font-semibold ${thisWeekData.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(thisWeekData.net)}
              </span>
            </div>
            <span className="text-xs text-slate-400">Net this week</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
