'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassTabs } from '@/components/ui/GlassTabs';
import { useTenantCashFlows } from '@/hooks/useTenantData';
import { formatCurrency, formatDate } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function CashFlowPage() {
  const cashFlows = useTenantCashFlows();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? cashFlows
    : cashFlows.filter((c) => c.type === filter);

  const sorted = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Running balance
  let runningBalance = 0;
  const allSorted = [...cashFlows].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const balanceMap: Record<string, number> = {};
  allSorted.forEach((c) => {
    runningBalance += c.type === 'income' ? c.amount : -c.amount;
    balanceMap[c.id] = runningBalance;
  });

  const tabs = [
    { id: 'all', label: 'Semua', count: cashFlows.length },
    { id: 'income', label: 'Income', count: cashFlows.filter((c) => c.type === 'income').length },
    { id: 'expense', label: 'Expense', count: cashFlows.filter((c) => c.type === 'expense').length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Cash Flow</h1>
        <p className="text-sm text-slate-800/50">Arus kas masuk dan keluar</p>
      </div>

      <GlassTabs tabs={tabs} activeTab={filter} onChange={setFilter} />

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Tanggal</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Tipe</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Kategori</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Deskripsi</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Jumlah</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Saldo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {sorted.map((cf) => (
              <tr key={cf.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-500">{formatDate(cf.date)}</td>
                <td className="px-4 py-3">
                  {cf.type === 'income' ? (
                    <GlassBadge variant="success">Income</GlassBadge>
                  ) : (
                    <GlassBadge variant="error">Expense</GlassBadge>
                  )}
                </td>
                <td className="px-4 py-3 text-sm text-slate-600">{cf.category}</td>
                <td className="px-4 py-3 text-sm text-slate-800">{cf.description}</td>
                <td className={`px-4 py-3 text-sm font-semibold text-right ${cf.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                  {cf.type === 'income' ? '+' : '-'}{formatCurrency(cf.amount)}
                </td>
                <td className="px-4 py-3 text-sm text-slate-500 text-right font-mono">{formatCurrency(balanceMap[cf.id] || 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
