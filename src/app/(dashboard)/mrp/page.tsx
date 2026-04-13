'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useTenantBOMs } from '@/hooks/useTenantData';
import { useAuthStore } from '@/stores/authStore';
import { Factory, FileText, ClipboardList, Package } from 'lucide-react';
import Link from 'next/link';

export default function MRPPage() {
  const { currentTenant, hasFeature } = useAuthStore();
  const tenantBOMs = useTenantBOMs();
  
  // Check if MRP feature is enabled for this tenant
  const mrpEnabled = hasFeature('mrp');

  const activeBOMs = tenantBOMs.filter((b) => !b.isDeleted).length;
  
  // For demo purposes, we'll show production stats from BOMs
  // In a real app, there would be a separate production orders data
  const pendingProductions = 0;
  const inProgressProductions = 0;
  const completedProductions = 0;

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  if (!mrpEnabled) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">MRP Dashboard</h1>
          <p className="text-sm text-slate-500">Manufacturing Resource Planning</p>
        </div>
        
        <GlassCard className="border-warning/30 p-6">
          <div className="text-center py-8">
            <Package size={48} className="text-warning mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-800 mb-2">Fitur MRP Tidak Tersedia</h2>
            <p className="text-slate-500 mb-4">
              Modul MRP (Manufacturing Resource Planning) hanya tersedia untuk tier Enterprise.
            </p>
            <p className="text-sm text-slate-400">
              Tenant Anda: {currentTenant.name} ({currentTenant.subscriptionTier} tier)
            </p>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">MRP Dashboard</h1>
        <p className="text-sm text-slate-500">
          Manufacturing Resource Planning - {currentTenant.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10"><FileText size={24} className="text-blue-400" /></div>
          <div><p className="text-xs text-slate-500">Active BOMs</p><p className="text-xl font-bold text-slate-800">{activeBOMs}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-500/10"><ClipboardList size={24} className="text-orange-400" /></div>
          <div><p className="text-xs text-slate-500">Planned</p><p className="text-xl font-bold text-slate-800">{pendingProductions}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10"><Factory size={24} className="text-purple-400" /></div>
          <div><p className="text-xs text-slate-500">In Progress</p><p className="text-xl font-bold text-slate-800">{inProgressProductions}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10"><Factory size={24} className="text-green-400" /></div>
          <div><p className="text-xs text-slate-500">Completed</p><p className="text-xl font-bold text-slate-800">{completedProductions}</p></div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Link href="/mrp/bom">
          <GlassCard hover className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-blue-500/10"><FileText size={32} className="text-blue-400" /></div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Bill of Materials</h3>
              <p className="text-sm text-slate-500">Manage BOM dan komposisi bahan</p>
            </div>
          </GlassCard>
        </Link>
        <Link href="/mrp/production">
          <GlassCard hover className="flex items-center gap-4">
            <div className="p-4 rounded-xl bg-purple-500/10"><Factory size={32} className="text-purple-400" /></div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Production</h3>
              <p className="text-sm text-slate-500">Production planning & execution</p>
            </div>
          </GlassCard>
        </Link>
      </div>
    </div>
  );
}
