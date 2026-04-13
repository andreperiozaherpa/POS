'use client';

import { useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/stores/authStore';
import { useTenantUsers, useTenantRoles } from '@/hooks/useTenantData';
import { useCompanyStore } from '@/stores/companyStore';
import { Users, Building2, KeyRound, ScrollText, Trash2, ArrowRight, Shield } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const { currentTenant } = useAuthStore();
  const tenantUsers = useTenantUsers();
  const tenantRoles = useTenantRoles();
  const companies = useCompanyStore((s) => s.companies);

  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };

  const totalBranches = useMemo(() => {
    if (!currentTenant) return 0;
    const companyId = tenantToCompany[currentTenant.id];
    const company = companyId ? companies.find(c => c.id === companyId) : undefined;
    return company?.businessLines.flatMap(bl => bl.branches).length || 0;
  }, [currentTenant, companies]);

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  const stats = [
    { label: 'Users', value: tenantUsers.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { label: 'Branches', value: totalBranches, icon: Building2, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Roles', value: tenantRoles.length, icon: KeyRound, color: 'text-green-400', bg: 'bg-green-500/10' },
    { label: 'Platform', value: 'Tenant', icon: Shield, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  ];

  const links = [
    { href: '/admin/tenants', icon: Building2, label: 'Struktur', desc: 'Manage branches', color: 'text-purple-400' },
    { href: '/admin/users', icon: Users, label: 'Users', desc: 'Manage user accounts', color: 'text-blue-400' },
    { href: '/admin/roles', icon: KeyRound, label: 'Roles & Permissions', desc: 'Permission matrix', color: 'text-green-400' },
    { href: '/admin/audit', icon: ScrollText, label: 'Audit Log', desc: 'Activity history', color: 'text-orange-400' },
    { href: '/admin/recycle-bin', icon: Trash2, label: 'Recycle Bin', desc: 'Deleted items', color: 'text-red-400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
        <p className="text-sm text-slate-500">
          System administration - {currentTenant.name}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <GlassCard key={s.label} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${s.bg}`}><s.icon size={24} className={s.color} /></div>
            <div><p className="text-xs text-slate-500">{s.label}</p><p className="text-xl font-bold text-slate-800">{s.value}</p></div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {links.map((item) => (
          <Link key={item.href} href={item.href}>
            <GlassCard hover className="flex items-center gap-3">
              <item.icon size={20} className={item.color} />
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">{item.label}</p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
              <ArrowRight size={16} className="text-slate-300" />
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
