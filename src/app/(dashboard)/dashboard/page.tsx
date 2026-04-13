'use client';

import { useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { useAuthStore } from '@/stores/authStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useTenantTransactions, useTenantMembers, useTenantData, useTenantEmployees, useTenantShifts, useTenantAttendances, useTenantProductionOrders, useTenantCashFlows, useTenantAuditLogs } from '@/hooks/useTenantData';
import { useCompanyStore } from '@/stores/companyStore';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import {
  DollarSign,
  ShoppingCart,
  Users,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Package,
  UserPlus,
} from 'lucide-react';
import Link from 'next/link';

import { SalesTrendChart, PaymentPieChart } from '@/components/dashboard/DashboardCharts';
import { TopProducts } from '@/components/dashboard/TopProducts';
import { ComparisonStats } from '@/components/dashboard/ComparisonStats';
import { ModuleShortcuts } from '@/components/dashboard/ModuleShortcuts';
import { InventoryOverview } from '@/components/dashboard/InventoryOverview';
import { MemberStats } from '@/components/dashboard/MemberStats';
import { ProductionStats } from '@/components/dashboard/ProductionStats';
import { FinancialSummary } from '@/components/dashboard/FinancialSummary';
import { HRISOverview } from '@/components/dashboard/HRISOverview';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { NotificationsCenter } from '@/components/dashboard/NotificationsCenter';
import { TodaySchedule } from '@/components/dashboard/TodaySchedule';
import { QuickSearch } from '@/components/dashboard/QuickSearch';

export default function DashboardPage() {
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const getUserDisplayName = useAuthStore((s) => s.getUserDisplayName);
  const currentBranchId = useTenantStore((s) => s.currentBranchId);
  const getLowStockProducts = useInventoryStore((s) => s.getLowStockProducts);
  const transactions = useTenantTransactions();
  const members = useTenantMembers();
  const companies = useCompanyStore((s) => s.companies);
  const { products } = useTenantData();
  const employees = useTenantEmployees();
  const shifts = useTenantShifts();
  const attendances = useTenantAttendances();
  const productionOrders = useTenantProductionOrders();
  const cashFlows = useTenantCashFlows();
  const auditLogs = useTenantAuditLogs();

  const userName = getUserDisplayName();

  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };

  const branchName = useMemo(() => {
    if (!currentTenant || !currentBranchId) return 'Loading...';
    const companyId = tenantToCompany[currentTenant.id];
    const company = companyId ? companies.find((c) => c.id === companyId) : undefined;
    if (!company) return currentBranchId;

    for (const bl of company.businessLines) {
      const branch = bl.branches.find((b) => b.id === currentBranchId);
      if (branch) return branch.name;
    }
    return currentBranchId;
  }, [currentTenant, currentBranchId, companies]);

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  const todayTransactions = transactions.filter(
    (t) => t.date.startsWith(today) && t.status === 'completed'
  );
  const yesterdayTransactions = transactions.filter(
    (t) => t.date.startsWith(yesterday) && t.status === 'completed'
  );

  const todaySales = todayTransactions.reduce((sum, t) => sum + t.total, 0);
  const yesterdaySales = yesterdayTransactions.reduce((sum, t) => sum + t.total, 0);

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
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      label: 'Total Transaksi',
      value: todayTransactions.length.toString(),
      icon: <ShoppingCart size={24} />,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Member Baru',
      value: newMembersThisMonth.toString(),
      icon: <Users size={24} />,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      label: 'Stok Menipis',
      value: lowStockProducts.length.toString(),
      icon: <AlertTriangle size={24} />,
      color: lowStockProducts.length > 0 ? 'text-red-500' : 'text-green-500',
      bgColor: lowStockProducts.length > 0 ? 'bg-red-500/10' : 'bg-green-500/10',
    },
  ];

  const comparisonStats = [
    { label: 'Sales', currentValue: todaySales, previousValue: yesterdaySales, format: 'currency' as const },
    { label: 'Transactions', currentValue: todayTransactions.length, previousValue: yesterdayTransactions.length, format: 'number' as const },
  ];

  const salesTrendData = useMemo(() => {
    const days: { date: string; sales: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const daySales = transactions
        .filter((t) => t.date.startsWith(date) && t.status === 'completed')
        .reduce((sum, t) => sum + t.total, 0);
      const dayName = new Date(date).toLocaleDateString('id-ID', { weekday: 'short' });
      days.push({ date: dayName, sales: daySales });
    }
    return days;
  }, [transactions]);

  const paymentMethodData = useMemo(() => {
    const methods: Record<string, number> = {};
    todayTransactions.forEach((t) => {
      const method = t.paymentMethod || 'Cash';
      methods[method] = (methods[method] || 0) + t.total;
    });
    return Object.entries(methods).map(([name, value]) => ({ name, value }));
  }, [todayTransactions]);

  const topProducts = useMemo(() => {
    const productSales: Record<string, { id: string; name: string; price: number; currentStock: number; category: string; totalSold: number }> = {};
    
    transactions
      .filter((t) => t.status === 'completed')
      .forEach((t) => {
        t.items.forEach((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!productSales[item.productId]) {
            productSales[item.productId] = {
              id: item.productId,
              name: product?.name || `Product ${item.productId.slice(-4)}`,
              price: item.price,
              currentStock: product?.currentStock || 0,
              category: product?.category || 'Unknown',
              totalSold: 0,
            };
          }
          productSales[item.productId].totalSold += item.quantity;
        });
      });

    return Object.values(productSales)
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, 5);
  }, [transactions, products]);

  const todayAttendances = attendances.filter(a => a.date === today);
  const absentToday = todayAttendances.filter(a => a.status === 'absent').length;
  const activeProductionOrders = productionOrders.filter(o => o.status === 'in-progress').length;

  const statusColors: Record<string, 'success' | 'error' | 'warning'> = {
    completed: 'success',
    voided: 'error',
    refunded: 'warning',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back, {userName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {branchName} &mdash;{' '}
            {new Date().toLocaleDateString('id-ID', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>
        <Link href="/pos">
          <GlassButton variant="primary">
            <ShoppingCart size={16} />
            New Sale
          </GlassButton>
        </Link>
      </div>

      <ModuleShortcuts />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <GlassCard key={stat.label} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bgColor}`}>
              <span className={stat.color}>{stat.icon}</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-slate-800 mt-0.5">{stat.value}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SalesTrendChart data={salesTrendData} />
            <PaymentPieChart data={paymentMethodData.length > 0 ? paymentMethodData : [{ name: 'Cash', value: 0 }]} />
          </div>

          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Recent Transactions</h2>
              <TrendingUp size={20} className="text-slate-300" />
            </div>
            <div className="space-y-3">
              {recentTransactions.map((trx) => (
                <div
                  key={trx.id}
                  className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <ShoppingCart size={14} className="text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{trx.code}</p>
                      <p className="text-xs text-slate-400">{formatDateTime(trx.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <GlassBadge variant={statusColors[trx.status]}>
                      {trx.status}
                    </GlassBadge>
                    <p className="text-sm font-semibold text-slate-800">
                      {formatCurrency(trx.total)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <ComparisonStats stats={comparisonStats} />
          <TopProducts products={topProducts} />
          <NotificationsCenter 
            lowStockCount={lowStockProducts.length}
            newMembersThisMonth={newMembersThisMonth}
            absentToday={absentToday}
            productionAlerts={activeProductionOrders}
          />

          {lowStockProducts.length > 0 && (
            <GlassCard className="border-orange-200 bg-orange-50/50">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} className="text-orange-500" />
                <h2 className="text-sm font-semibold text-orange-600">Low Stock Alert</h2>
              </div>
              <div className="space-y-2">
                {lowStockProducts.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 truncate">{p.name}</span>
                    <GlassBadge variant="error">{p.currentStock} left</GlassBadge>
                  </div>
                ))}
              </div>
            </GlassCard>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <InventoryOverview products={products} />
        <MemberStats members={members} activeTransactions={transactions} />
        <ProductionStats orders={productionOrders} />
        <FinancialSummary cashFlows={cashFlows} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <HRISOverview employees={employees} attendances={attendances} shifts={shifts} />
        <ActivityFeed logs={auditLogs} />
        <TodaySchedule shifts={shifts} productionOrders={productionOrders} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <QuickSearch products={products} members={members} />
        
        <GlassCard>
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Quick Actions</h2>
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
      </div>
    </div>
  );
}
