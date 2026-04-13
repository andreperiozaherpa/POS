'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { tenants, allTenantUsers, platformUsers } from '@/data/dummy-data';
import { Building2, Users, Settings, Shield, TrendingUp } from 'lucide-react';

export default function PlatformDashboardPage() {
  const router = useRouter();
  const { userType, isAuthenticated, platformUser } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (userType !== 'platform') {
      router.push('/dashboard');
      return;
    }
  }, [isAuthenticated, userType, router]);

  if (!isAuthenticated || userType !== 'platform' || !platformUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  const stats = {
    totalTenants: tenants.length,
    activeTenants: tenants.filter(t => t.status === 'active').length,
    totalTenantUsers: allTenantUsers.length,
    totalPlatformUsers: platformUsers.length,
  };

  return (
    <div className="min-h-screen p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Platform Dashboard</h1>
          <p className="text-slate-500">Welcome, {platformUser.name}</p>
        </div>
        <GlassBadge variant="primary">Super Admin</GlassBadge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Building2 size={24} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Tenants</p>
            <p className="text-2xl font-bold text-slate-800">{stats.totalTenants}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <Shield size={24} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Active Tenants</p>
            <p className="text-2xl font-bold text-slate-800">{stats.activeTenants}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Users size={24} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Tenant Users</p>
            <p className="text-2xl font-bold text-slate-800">{stats.totalTenantUsers}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-500/10">
            <TrendingUp size={24} className="text-orange-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Platform Users</p>
            <p className="text-2xl font-bold text-slate-800">{stats.totalPlatformUsers}</p>
          </div>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link href="/platform/tenants">
          <GlassCard hover className="flex items-center gap-4 p-6">
            <div className="p-4 rounded-xl bg-blue-500/10">
              <Building2 size={32} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Manage Tenants</h3>
              <p className="text-sm text-slate-500">View and manage all tenants</p>
            </div>
          </GlassCard>
        </Link>

        <Link href="/platform/users">
          <GlassCard hover className="flex items-center gap-4 p-6">
            <div className="p-4 rounded-xl bg-purple-500/10">
              <Users size={32} className="text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Platform Users</h3>
              <p className="text-sm text-slate-500">Manage super admin accounts</p>
            </div>
          </GlassCard>
        </Link>

        <Link href="/platform/settings">
          <GlassCard hover className="flex items-center gap-4 p-6">
            <div className="p-4 rounded-xl bg-orange-500/10">
              <Settings size={32} className="text-orange-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Settings</h3>
              <p className="text-sm text-slate-500">Global platform configuration</p>
            </div>
          </GlassCard>
        </Link>
      </div>

      {/* Tenants List */}
      <GlassCard>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Active Tenants</h2>
        <div className="space-y-3">
          {tenants.map((tenant) => (
            <div key={tenant.id} className="glass rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-slate-800">{tenant.code}</span>
                </div>
                <div>
                  <h3 className="font-medium text-slate-800">{tenant.name}</h3>
                  <p className="text-sm text-slate-500">{tenant.type} • {tenant.subscriptionTier} tier</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GlassBadge variant={tenant.status === 'active' ? 'success' : 'warning'}>
                  {tenant.status}
                </GlassBadge>
                <span className="text-sm text-slate-400">
                  Valid until: {tenant.validUntil}
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
