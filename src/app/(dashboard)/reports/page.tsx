'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassTabs } from '@/components/ui/GlassTabs';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { useTenantTransactions, useTenantMembers, useTenantData, useTenantEmployees, useTenantCashFlows, useTenantProductionOrders } from '@/hooks/useTenantData';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { 
  BarChart3, 
  TrendingUp, 
  Package, 
  DollarSign, 
  Users, 
  Download, 
  Calendar,
  Filter,
} from 'lucide-react';

type ReportType = 'sales' | 'inventory' | 'finance' | 'hris' | 'production';

const reportTabs = [
  { id: 'sales', label: 'Sales', icon: TrendingUp },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'finance', label: 'Finance', icon: DollarSign },
  { id: 'hris', label: 'HRIS', icon: Users },
  { id: 'production', label: 'Production', icon: BarChart3 },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportType>('sales');
  const [dateRange, setDateRange] = useState('7days');
  
  const transactions = useTenantTransactions();
  const members = useTenantMembers();
  const { products } = useTenantData();
  const employees = useTenantEmployees();
  const cashFlows = useTenantCashFlows();
  const productionOrders = useTenantProductionOrders();

  const getDateRangeFilter = () => {
    const now = new Date();
    const days = dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : dateRange === '90days' ? 90 : 365;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    return {
      start: startDate.toISOString().slice(0, 10),
      end: now.toISOString().slice(0, 10),
    };
  };

  const dateFilter = getDateRangeFilter();

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => t.date >= dateFilter.start && t.date <= dateFilter.end && t.status === 'completed');
  }, [transactions, dateFilter]);

  const filteredCashFlows = useMemo(() => {
    return cashFlows.filter(cf => cf.date >= dateFilter.start && cf.date <= dateFilter.end);
  }, [cashFlows, dateFilter]);

  const salesSummary = useMemo(() => {
    const totalSales = filteredTransactions.reduce((sum, t) => sum + t.total, 0);
    const totalTransactions = filteredTransactions.length;
    const avgTransaction = totalTransactions > 0 ? totalSales / totalTransactions : 0;
    const byPayment: Record<string, number> = {};
    filteredTransactions.forEach(t => {
      byPayment[t.paymentMethod] = (byPayment[t.paymentMethod] || 0) + t.total;
    });
    return { totalSales, totalTransactions, avgTransaction, byPayment };
  }, [filteredTransactions]);

  const inventorySummary = useMemo(() => {
    const totalProducts = products.length;
    const lowStock = products.filter(p => p.currentStock < 10 && p.currentStock > 0).length;
    const outOfStock = products.filter(p => p.currentStock === 0).length;
    const inStock = products.filter(p => p.currentStock >= 10).length;
    const totalValue = products.reduce((sum, p) => sum + (p.sellPrice * p.currentStock), 0);
    return { totalProducts, lowStock, outOfStock, inStock, totalValue };
  }, [products]);

  const financeSummary = useMemo(() => {
    const income = filteredCashFlows.filter(cf => cf.type === 'income').reduce((sum, cf) => sum + cf.amount, 0);
    const expenses = filteredCashFlows.filter(cf => cf.type === 'expense').reduce((sum, cf) => sum + cf.amount, 0);
    const net = income - expenses;
    return { income, expenses, net };
  }, [filteredCashFlows]);

  const hrisSummary = useMemo(() => {
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(e => e.status === 'active').length;
    return { totalEmployees, activeEmployees };
  }, [employees]);

  const productionSummary = useMemo(() => {
    const total = productionOrders.length;
    const completed = productionOrders.filter(po => po.status === 'completed').length;
    const inProgress = productionOrders.filter(po => po.status === 'in-progress').length;
    const planned = productionOrders.filter(po => po.status === 'planned').length;
    return { total, completed, inProgress, planned };
  }, [productionOrders]);

  const renderSalesReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Sales</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{formatCurrency(salesSummary.totalSales)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Transactions</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{salesSummary.totalTransactions}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Avg Transaction</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{formatCurrency(salesSummary.avgTransaction)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Payment Methods</p>
          <div className="mt-2 space-y-1">
            {Object.entries(salesSummary.byPayment).map(([method, amount]) => (
              <div key={method} className="flex justify-between text-sm">
                <span className="text-slate-500 capitalize">{method}</span>
                <span className="font-medium text-slate-700">{formatCurrency(amount)}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Transaction Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Code</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Payment</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Total</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.slice(0, 10).map((trx) => (
                <tr key={trx.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm font-medium text-slate-800">{trx.code}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{formatDateTime(trx.date)}</td>
                  <td className="py-3 px-4 text-sm text-slate-500 capitalize">{trx.paymentMethod}</td>
                  <td className="py-3 px-4">
                    <GlassBadge variant={trx.status === 'completed' ? 'success' : 'warning'}>
                      {trx.status}
                    </GlassBadge>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-slate-800 text-right">{formatCurrency(trx.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  const renderInventoryReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Products</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{inventorySummary.totalProducts}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">In Stock</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{inventorySummary.inStock}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Low Stock</p>
          <p className="text-2xl font-bold text-orange-500 mt-1">{inventorySummary.lowStock}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Out of Stock</p>
          <p className="text-2xl font-bold text-red-500 mt-1">{inventorySummary.outOfStock}</p>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Total Inventory Value</h3>
          <p className="text-2xl font-bold text-slate-800">{formatCurrency(inventorySummary.totalValue)}</p>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Product List</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Product</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">SKU</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Category</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Stock</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Price</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(0, 10).map((product) => (
                <tr key={product.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm font-medium text-slate-800">{product.name}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{product.sku}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{product.category}</td>
                  <td className="py-3 px-4 text-right">
                    <GlassBadge variant={product.currentStock < 10 ? 'error' : product.currentStock === 0 ? 'error' : 'success'}>
                      {product.currentStock}
                    </GlassBadge>
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-slate-800 text-right">{formatCurrency(product.sellPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  const renderFinanceReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Income</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(financeSummary.income)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Expenses</p>
          <p className="text-2xl font-bold text-red-500 mt-1">{formatCurrency(financeSummary.expenses)}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Net Cash Flow</p>
          <p className={`text-2xl font-bold mt-1 ${financeSummary.net >= 0 ? 'text-green-600' : 'text-red-500'}`}>
            {formatCurrency(financeSummary.net)}
          </p>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Cash Flow Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Type</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Category</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Description</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredCashFlows.slice(0, 10).map((cf) => (
                <tr key={cf.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm text-slate-500">{cf.date}</td>
                  <td className="py-3 px-4">
                    <GlassBadge variant={cf.type === 'income' ? 'success' : 'error'}>
                      {cf.type}
                    </GlassBadge>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-500">{cf.category}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{cf.description}</td>
                  <td className={`py-3 px-4 text-sm font-semibold text-right ${cf.type === 'income' ? 'text-green-600' : 'text-red-500'}`}>
                    {cf.type === 'income' ? '+' : '-'}{formatCurrency(cf.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  const renderHRISReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Employees</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{hrisSummary.totalEmployees}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Active</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{hrisSummary.activeEmployees}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Members</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{members.length}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">New This Month</p>
          <p className="text-2xl font-bold text-blue-500 mt-1">
            {members.filter(m => m.joinDate.slice(0, 7) === new Date().toISOString().slice(0, 7)).length}
          </p>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Employee List</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Name</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">NIK</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Position</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Join Date</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.slice(0, 10).map((emp) => (
                <tr key={emp.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm font-medium text-slate-800">{emp.name}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{emp.nik}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{emp.position}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{emp.joinDate}</td>
                  <td className="py-3 px-4">
                    <GlassBadge variant={emp.status === 'active' ? 'success' : 'default'}>
                      {emp.status}
                    </GlassBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  const renderProductionReport = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Total Orders</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{productionSummary.total}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Completed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{productionSummary.completed}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">In Progress</p>
          <p className="text-2xl font-bold text-yellow-500 mt-1">{productionSummary.inProgress}</p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-slate-500 uppercase">Planned</p>
          <p className="text-2xl font-bold text-blue-500 mt-1">{productionSummary.planned}</p>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Production Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Order ID</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Created</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Quantity</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {productionOrders.map((po) => (
                <tr key={po.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 text-sm font-medium text-slate-800">{po.id}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{po.createdDate}</td>
                  <td className="py-3 px-4 text-sm text-slate-500">{po.quantity}</td>
                  <td className="py-3 px-4">
                    <GlassBadge 
                      variant={po.status === 'completed' ? 'success' : po.status === 'in-progress' ? 'warning' : 'default'}
                    >
                      {po.status}
                    </GlassBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );

  const renderReport = () => {
    switch (activeTab) {
      case 'sales': return renderSalesReport();
      case 'inventory': return renderInventoryReport();
      case 'finance': return renderFinanceReport();
      case 'hris': return renderHRISReport();
      case 'production': return renderProductionReport();
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
          <p className="text-sm text-slate-500 mt-1">View and analyze your business data</p>
        </div>
        <GlassButton>
          <Download size={16} />
          Export
        </GlassButton>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <GlassTabs tabs={reportTabs} activeTab={activeTab} onChange={(id) => setActiveTab(id as ReportType)} />
        
        <div className="flex items-center gap-3">
          <Filter size={16} className="text-slate-400" />
          <GlassSelect
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            options={[
              { value: '7days', label: 'Last 7 Days' },
              { value: '30days', label: 'Last 30 Days' },
              { value: '90days', label: 'Last 90 Days' },
              { value: '365days', label: 'Last Year' },
            ]}
            className="w-40"
          />
        </div>
      </div>

      {renderReport()}
    </div>
  );
}
