'use client';

import { useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { useAuthStore } from '@/stores/authStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useTenantTransactions, useTenantMembers } from '@/hooks/useTenantData';
import { useCompanyStore } from '@/stores/companyStore';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import {
  DollarSign, ShoppingCart, Users, AlertTriangle,
  TrendingUp, ArrowRight, Package, UserPlus,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const getUserDisplayName = useAuthStore((s) => s.getUserDisplayName);
  const currentBranchId = useTenantStore((s) => s.currentBranchId);
  const getLowStockProducts = useInventoryStore((s) => s.getLowStockProducts);
  const transactions = useTenantTransactions();
  const members = useTenantMembers();
  const companies = useCompanyStore((s) => s.companies);
  
  const userName = getUserDisplayName();

  // Get branch name
  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };

  const branchName = useMemo(() => {
    if (!currentTenant || !currentBranchId) return 'Loading...';
    const companyId = tenantToCompany[currentTenant.id];
    const company = companyId ? companies.find(c => c.id === companyId) : undefined;
    if (!company) return currentBranchId;
    
    for (const bl of company.businessLines) {
      const branch = bl.branches.find(b => b.id === currentBranchId);
      if (branch) return branch.name;
    }
    return currentBranchId;
  }, [currentTenant, currentBranchId, companies]);

  const today = new Date().toISOString().slice(0, 10);
  const todayTransactions = transactions.filter(
    (t) => t.date.startsWith(today) && t.status === 'completed'
  );
  const todaySales = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  const lowStockProducts = getLowStockProducts();

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const newMembersThisMonth = members.filter((m) => {
    const joinMonth = m.joinDate.slice(0, 7);
    const currentMonth = new Date().toISOString().slice(0, 7);
    return joinMonth === currentMonth;
  }).length;

  const stats = [
    {
      label: 'Penjualan Hari Ini',
      value: formatCurrency(todaySales),
      icon: <DollarSign size={24} />,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Total Transaksi',
      value: todayTransactions.length.toString(),
      icon: <ShoppingCart size={24} />,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Member Baru',
      value: newMembersThisMonth.toString(),
      icon: <Users size={24} />,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
    },
    {
      label: 'Stok Menipis',
      value: lowStockProducts.length.toString(),
      icon: <AlertTriangle size={24} />,
      color: lowStockProducts.length > 0 ? 'text-red-400' : 'text-green-400',
      bgColor: lowStockProducts.length > 0 ? 'bg-red-500/10' : 'bg-green-500/10',
    },
  ];

  const statusColors: Record<string, 'success' | 'error' | 'warning'> = {
    completed: 'success',
    voided: 'error',
    refunded: 'warning',
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, {userName}
          </h1>
          <p className="text-sm text-white/50 mt-1">
            {branchName} &mdash; {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Link href="/pos">
          <GlassButton variant="primary">
            <ShoppingCart size={16} />
            New Sale
          </GlassButton>
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bgColor}`}>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <div>
              <p className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-white mt-0.5">{stat.value}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Recent Transactions</h2>
            <TrendingUp size={20} className="text-white/30" />
          </div>
          <div className="space-y-3">
            {recentTransactions.map((trx) => (
              <div
                key={trx.id}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <ShoppingCart size={14} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{trx.code}</p>
                    <p className="text-xs text-white/40">{formatDateTime(trx.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GlassBadge variant={statusColors[trx.status]}>
                    {trx.status}
                  </GlassBadge>
                  <p className="text-sm font-semibold text-white">{formatCurrency(trx.total)}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions & Low Stock */}
        <div className="space-y-6">
          <GlassCard>
            <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link href="/pos" className="block">
                <GlassButton variant="primary" className="w-full justify-start">
                  <ShoppingCart size={16} />
                  New Sale
                  <ArrowRight size={14} className="ml-auto" />
                </GlassButton>
              </Link>
              <Link href="/inventory" className="block">
                <GlassButton className="w-full justify-start">
                  <Package size={16} />
                  Stock Check
                  <ArrowRight size={14} className="ml-auto" />
                </GlassButton>
              </Link>
              <Link href="/hris/employees" className="block">
                <GlassButton className="w-full justify-start">
                  <UserPlus size={16} />
                  Employees
                  <ArrowRight size={14} className="ml-auto" />
                </GlassButton>
              </Link>
            </div>
          </GlassCard>

          {lowStockProducts.length > 0 && (
            <GlassCard className="border-warning/30">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} className="text-orange-400" />
                <h2 className="text-sm font-semibold text-orange-300">Low Stock Alert</h2>
              </div>
              <div className="space-y-2">
                {lowStockProducts.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <span className="text-white/70 truncate">{p.name}</span>
                    <GlassBadge variant="error">{p.currentStock} left</GlassBadge>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
