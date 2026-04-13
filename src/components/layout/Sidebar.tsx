'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import {
  LayoutDashboard, ShoppingCart, Package, Factory, DollarSign,
  Users, Shield, ChevronDown, ChevronRight, X, Menu,
  Boxes, PackagePlus, PackageMinus, ClipboardCheck,
  FileText, CreditCard, Wallet, UserCog, CalendarDays,
  ClipboardList, Building2, UserCircle, KeyRound, ScrollText, Trash2, BarChart3,
} from 'lucide-react';
import { useState, useMemo } from 'react';

interface NavItem {
  label: string;
  href?: string;
  resource: string;
  icon: React.ReactNode;
  children?: { label: string; href: string; resource: string; icon: React.ReactNode }[];
}

const allNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', resource: 'dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'POS', href: '/pos', resource: 'pos', icon: <ShoppingCart size={20} /> },
  {
    label: 'Inventory', resource: 'inventory', icon: <Package size={20} />,
    children: [
      { label: 'Products', href: '/inventory', resource: 'inventory', icon: <Boxes size={18} /> },
      { label: 'Stock In', href: '/inventory/stock-in', resource: 'inventory', icon: <PackagePlus size={18} /> },
      { label: 'Stock Out', href: '/inventory/stock-out', resource: 'inventory', icon: <PackageMinus size={18} /> },
      { label: 'Stock Opname', href: '/inventory/stock-opname', resource: 'inventory', icon: <ClipboardCheck size={18} /> },
    ],
  },
  {
    label: 'MRP', resource: 'mrp', icon: <Factory size={20} />,
    children: [
      { label: 'BOM', href: '/mrp/bom', resource: 'mrp', icon: <FileText size={18} /> },
      { label: 'Production', href: '/mrp/production', resource: 'mrp', icon: <Factory size={18} /> },
    ],
  },
  {
    label: 'Finance', resource: 'finance', icon: <DollarSign size={20} />,
    children: [
      { label: 'Cash Flow', href: '/finance/cashflow', resource: 'finance', icon: <Wallet size={18} /> },
      { label: 'Payable', href: '/finance/payable', resource: 'finance', icon: <CreditCard size={18} /> },
      { label: 'Receivable', href: '/finance/receivable', resource: 'finance', icon: <DollarSign size={18} /> },
    ],
  },
  {
    label: 'HRIS', resource: 'hris', icon: <Users size={20} />,
    children: [
      { label: 'Employees', href: '/hris/employees', resource: 'hris', icon: <UserCog size={18} /> },
      { label: 'Shifts', href: '/hris/shifts', resource: 'hris', icon: <CalendarDays size={18} /> },
      { label: 'Attendance', href: '/hris/attendance', resource: 'hris', icon: <ClipboardList size={18} /> },
    ],
  },
  { label: 'Reports', href: '/reports', resource: 'reports', icon: <BarChart3 size={20} /> },
  {
    label: 'Admin', resource: 'admin', icon: <Shield size={20} />,
    children: [
      { label: 'Users', href: '/admin/users', resource: 'admin', icon: <UserCircle size={18} /> },
      { label: 'Roles', href: '/admin/roles', resource: 'admin', icon: <KeyRound size={18} /> },
      { label: 'Branches', href: '/admin/branches', resource: 'admin', icon: <Building2 size={18} /> },
      { label: 'Audit Log', href: '/admin/audit', resource: 'audit', icon: <ScrollText size={18} /> },
      { label: 'Recycle Bin', href: '/admin/recycle-bin', resource: 'admin', icon: <Trash2 size={18} /> },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const hasFeature = useAuthStore((s) => s.hasFeature);
  const userType = useAuthStore((s) => s.userType);
  const [expanded, setExpanded] = useState<string[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const navItems = useMemo(() => {
    return allNavItems.filter((item) => {
      const canRead = hasPermission(item.resource, 'read');
      if (!canRead) return false;

      if (userType === 'tenant' && item.resource !== 'admin' && item.resource !== 'audit' && item.resource !== 'dashboard') {
        const featureEnabled = hasFeature(item.resource);
        if (!featureEnabled) return false;
      }

      if (item.children) {
        const filteredChildren = item.children.filter((child) => {
          const canReadChild = hasPermission(child.resource, 'read');
          if (userType === 'tenant' && child.resource !== 'admin' && child.resource !== 'audit' && child.resource !== 'dashboard') {
            return canReadChild && hasFeature(child.resource);
          }
          return canReadChild;
        });
        if (filteredChildren.length === 0) return false;
      }

      return true;
    });
  }, [hasPermission, hasFeature, userType]);

  const toggleExpand = (label: string) => {
    setExpanded((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => pathname === href;
  const isChildActive = (item: NavItem) =>
    item.children?.some((c) => pathname === c.href || pathname.startsWith(c.href + '/'));

  const renderNav = () => (
    <nav className={cn(
      "flex-1 overflow-y-auto py-4",
      collapsed ? "px-1" : "px-3"
    )}>
      {navItems.map((item) => {
        const filteredChildren = item.children?.filter((child) => {
          const canReadChild = hasPermission(child.resource, 'read');
          if (userType === 'tenant' && child.resource !== 'admin' && child.resource !== 'audit' && child.resource !== 'dashboard') {
            return canReadChild && hasFeature(child.resource);
          }
          return canReadChild;
        });

        if (item.href) {
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 py-2.5 px-3 text-sm font-medium transition-all duration-200 rounded-xl',
                collapsed ? 'justify-center px-0' : 'px-3',
                isActive(item.href)
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/50 hover:shadow-sm'
              )}
              title={collapsed ? item.label : undefined}
            >
              <span className={isActive(item.href) ? 'text-white' : 'text-slate-500'}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        }

        const isExp = expanded.includes(item.label) || isChildActive(item);
        return (
          <div key={item.label}>
            <button
              onClick={() => toggleExpand(item.label)}
              className={cn(
                'flex items-center gap-3 py-2.5 px-3 text-sm font-medium w-full transition-all duration-200 rounded-xl',
                collapsed ? 'justify-center px-0' : 'px-3',
                isChildActive(item)
                  ? 'text-primary bg-primary/10 shadow-sm'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/50 hover:shadow-sm'
              )}
              title={collapsed ? item.label : undefined}
            >
              <span className={isChildActive(item) ? 'text-primary' : 'text-slate-500'}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {isExp ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </>
              )}
            </button>
            {isExp && filteredChildren && filteredChildren.length > 0 && !collapsed && (
              <div className="ml-4 mt-1.5 border-l-2 border-slate-200/50 pl-4 space-y-1">
                {filteredChildren.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-3 py-2 text-sm transition-all duration-200 rounded-xl',
                      isActive(child.href)
                        ? 'bg-primary text-white shadow-md shadow-primary/30'
                        : 'text-slate-600 hover:text-slate-800 hover:bg-white/50 hover:shadow-sm'
                    )}
                  >
                    <span className={isActive(child.href) ? 'text-white' : 'text-slate-500'}>{child.icon}</span>
                    <span>{child.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 glass text-slate-600 rounded-xl shadow-lg"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={24} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:relative inset-y-0 left-0 z-50 glass flex flex-col transition-all duration-200',
          'lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'w-20' : 'w-60'
        )}
      >
        {/* Logo */}
        <div className={cn(
          "flex items-center border-b border-slate-200/50",
          collapsed ? "justify-center px-0 py-4" : "justify-between px-4 py-4"
        )}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <ShoppingCart size={18} className="text-white" />
            </div>
            {!collapsed && <span className="text-base font-bold text-slate-800">OmniPOS</span>}
          </div>
          <button
            className="hidden lg:block p-1.5 text-slate-500 hover:text-primary hover:bg-white/20 transition-colors rounded-lg"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand" : "Collapse"}
          >
            <svg 
              className={cn("w-4 h-4 transition-transform", collapsed && "rotate-180")} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="lg:hidden p-1 text-slate-500"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {renderNav()}

        {/* Footer */}
        <div className={cn("border-t border-slate-200/50 py-3", collapsed ? "px-0" : "px-4")}>
          <p className={cn(
            "text-xs text-slate-400",
            collapsed && "text-center"
          )}>
            {collapsed ? "v1" : "v1.0"}
          </p>
        </div>
      </aside>
    </>
  );
}
