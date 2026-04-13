'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/stores/authStore';
import { useTenantCashFlows, useTenantPayables, useTenantReceivables } from '@/hooks/useTenantData';
import { formatCurrency } from '@/lib/utils';
import { Wallet, CreditCard, DollarSign, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function FinancePage() {
  const { currentTenant } = useAuthStore();
  const tenantCashFlows = useTenantCashFlows();
  const tenantPayables = useTenantPayables();
  const tenantReceivables = useTenantReceivables();

  const totalIncome = tenantCashFlows.filter((c) => c.type === 'income').reduce((s, c) => s + c.amount, 0);
  const totalExpense = tenantCashFlows.filter((c) => c.type === 'expense').reduce((s, c) => s + c.amount, 0);
  const balance = totalIncome - totalExpense;
  const totalAR = tenantReceivables.filter((r) => r.status !== 'paid').reduce((s, r) => s + (r.amount - r.paidAmount), 0);
  const totalAP = tenantPayables.filter((p) => p.status !== 'paid').reduce((s, p) => s + (p.amount - p.paidAmount), 0);

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Finance Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview keuangan - {currentTenant.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10"><Wallet size={24} className="text-green-400" /></div>
          <div><p className="text-xs text-slate-500">Saldo Kas</p><p className="text-xl font-bold text-slate-800">{formatCurrency(balance)}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10"><TrendingUp size={24} className="text-blue-400" /></div>
          <div><p className="text-xs text-slate-500">Total Piutang</p><p className="text-xl font-bold text-slate-800">{formatCurrency(totalAR)}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-500/10"><TrendingDown size={24} className="text-red-400" /></div>
          <div><p className="text-xs text-slate-500">Total Hutang</p><p className="text-xl font-bold text-slate-800">{formatCurrency(totalAP)}</p></div>
        </GlassCard>
      </div>

      {/* Cash Flow Summary */}
      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Ringkasan Cash Flow</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass rounded-lg p-4 text-center">
            <TrendingUp size={20} className="text-green-400 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Total Income</p>
            <p className="text-lg font-bold text-green-400">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="glass rounded-lg p-4 text-center">
            <TrendingDown size={20} className="text-red-400 mx-auto mb-2" />
            <p className="text-xs text-slate-500">Total Expense</p>
            <p className="text-lg font-bold text-red-400">{formatCurrency(totalExpense)}</p>
          </div>
        </div>
      </GlassCard>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/finance/cashflow">
          <GlassCard hover className="flex items-center gap-3">
            <Wallet size={20} className="text-green-400" />
            <span className="text-sm font-medium text-slate-800 flex-1">Cash Flow</span>
            <ArrowRight size={16} className="text-slate-300" />
          </GlassCard>
        </Link>
        <Link href="/finance/payable">
          <GlassCard hover className="flex items-center gap-3">
            <CreditCard size={20} className="text-red-400" />
            <span className="text-sm font-medium text-slate-800 flex-1">Accounts Payable</span>
            <ArrowRight size={16} className="text-slate-300" />
          </GlassCard>
        </Link>
        <Link href="/finance/receivable">
          <GlassCard hover className="flex items-center gap-3">
            <DollarSign size={20} className="text-blue-400" />
            <span className="text-sm font-medium text-slate-800 flex-1">Accounts Receivable</span>
            <ArrowRight size={16} className="text-slate-300" />
          </GlassCard>
        </Link>
      </div>
    </div>
  );
}
