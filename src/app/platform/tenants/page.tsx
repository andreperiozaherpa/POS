'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { tenants, allTenantUsers, tenantSubscriptions } from '@/data/dummy-data';
import { useNotificationStore } from '@/stores/notificationStore';
import { Building2, Plus, Edit2, Power, PowerOff, Users, Package, Calendar } from 'lucide-react';
import type { Tenant, TenantSubscription } from '@/types';

export default function TenantsManagementPage() {
  const [tenantList, setTenantList] = useState<Tenant[]>([...tenants]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);
  const [viewingTenant, setViewingTenant] = useState<Tenant | null>(null);
  const addToast = useNotificationStore((s) => s.addToast);

  // Form states for create/edit
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    type: 'retail' as Tenant['type'],
    subscriptionTier: 'professional' as Tenant['subscriptionTier'],
    validUntil: '',
  });

  const getTenantStats = (tenantId: string) => {
    const userCount = allTenantUsers.filter(u => u.tenantId === tenantId && !u.isDeleted).length;
    const subscription = tenantSubscriptions.find(s => s.tenantId === tenantId);
    return { userCount, subscription };
  };

  const handleCreate = () => {
    if (!formData.code || !formData.name || !formData.validUntil) {
      addToast('error', 'Validation Error', 'Please fill in all required fields');
      return;
    }

    const newTenant: Tenant = {
      id: `tenant-${Date.now()}`,
      code: formData.code.toUpperCase(),
      name: formData.name,
      type: formData.type,
      status: 'active',
      subscriptionTier: formData.subscriptionTier,
      createdAt: new Date().toISOString().slice(0, 10),
      validUntil: formData.validUntil,
      settings: {
        timezone: 'Asia/Jakarta',
        currency: 'IDR',
      },
    };

    setTenantList(prev => [...prev, newTenant]);
    addToast('success', 'Tenant Created', `${newTenant.name} has been created successfully`);
    setShowCreateModal(false);
    resetForm();
  };

  const handleEdit = () => {
    if (!editingTenant || !formData.name || !formData.validUntil) {
      addToast('error', 'Validation Error', 'Please fill in all required fields');
      return;
    }

    setTenantList(prev => prev.map(t => 
      t.id === editingTenant.id 
        ? { 
            ...t, 
            name: formData.name,
            type: formData.type,
            subscriptionTier: formData.subscriptionTier,
            validUntil: formData.validUntil,
          }
        : t
    ));
    
    addToast('success', 'Tenant Updated', `${formData.name} has been updated`);
    setEditingTenant(null);
    resetForm();
  };

  const handleToggleStatus = (tenant: Tenant) => {
    const newStatus = tenant.status === 'active' ? 'suspended' : 'active';
    setTenantList(prev => prev.map(t => 
      t.id === tenant.id ? { ...t, status: newStatus } : t
    ));
    
    addToast(
      newStatus === 'active' ? 'success' : 'warning',
      `Tenant ${newStatus === 'active' ? 'Activated' : 'Suspended'}`,
      `${tenant.name} has been ${newStatus}`
    );
  };

  const openEditModal = (tenant: Tenant) => {
    setEditingTenant(tenant);
    setFormData({
      code: tenant.code,
      name: tenant.name,
      type: tenant.type,
      subscriptionTier: tenant.subscriptionTier,
      validUntil: tenant.validUntil,
    });
  };

  const openCreateModal = () => {
    setShowCreateModal(true);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      type: 'retail',
      subscriptionTier: 'professional',
      validUntil: '',
    });
  };

  const getStatusColor = (status: Tenant['status']) => {
    switch (status) {
      case 'active': return 'success';
      case 'suspended': return 'error';
      case 'trial': return 'warning';
      default: return 'default';
    }
  };

  const getTierColor = (tier: Tenant['subscriptionTier']): 'default' | 'primary' | 'info' => {
    switch (tier) {
      case 'basic': return 'default';
      case 'professional': return 'primary';
      case 'enterprise': return 'info';
      default: return 'default';
    }
  };

  return (
    <div className="min-h-screen p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Tenant Management</h1>
          <p className="text-slate-500">Manage all tenants in the platform</p>
        </div>
        <GlassButton variant="primary" onClick={openCreateModal}>
          <Plus size={18} />
          Create Tenant
        </GlassButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Building2 size={24} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Tenants</p>
            <p className="text-2xl font-bold text-slate-800">{tenantList.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <Power size={24} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Active</p>
            <p className="text-2xl font-bold text-slate-800">{tenantList.filter(t => t.status === 'active').length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-500/10">
            <PowerOff size={24} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Suspended</p>
            <p className="text-2xl font-bold text-slate-800">{tenantList.filter(t => t.status === 'suspended').length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Users size={24} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Users</p>
            <p className="text-2xl font-bold text-slate-800">{allTenantUsers.filter(u => !u.isDeleted).length}</p>
          </div>
        </GlassCard>
      </div>

      {/* Tenants Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Code</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Tier</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Users</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Valid Until</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tenantList.map((tenant) => {
                const stats = getTenantStats(tenant.id);
                return (
                  <tr key={tenant.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 text-slate-800 font-bold text-sm">
                        {tenant.code}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-slate-800 font-medium">{tenant.name}</p>
                      <p className="text-xs text-slate-400">ID: {tenant.id}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-600 capitalize">{tenant.type}</span>
                    </td>
                    <td className="py-3 px-4">
                      <GlassBadge variant={getTierColor(tenant.subscriptionTier)}>
                        {tenant.subscriptionTier}
                      </GlassBadge>
                    </td>
                    <td className="py-3 px-4">
                      <GlassBadge variant={getStatusColor(tenant.status)}>
                        {tenant.status}
                      </GlassBadge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Users size={14} />
                        <span>{stats.userCount}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Calendar size={14} />
                        <span>{tenant.validUntil}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setViewingTenant(tenant)}
                          className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800 transition-colors"
                          title="View Details"
                        >
                          <Package size={16} />
                        </button>
                        <button
                          onClick={() => openEditModal(tenant)}
                          className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(tenant)}
                          className={`p-2 rounded-lg hover:bg-white/10 transition-colors ${
                            tenant.status === 'active' ? 'text-green-400 hover:text-green-300' : 'text-red-400 hover:text-red-300'
                          }`}
                          title={tenant.status === 'active' ? 'Suspend' : 'Activate'}
                        >
                          {tenant.status === 'active' ? <PowerOff size={16} /> : <Power size={16} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Create Tenant Modal */}
      <GlassModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Tenant"
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <GlassInput
              label="Tenant Code *"
              placeholder="e.g., ABC"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              maxLength={3}
            />
            <GlassInput
              label="Tenant Name *"
              placeholder="e.g., PT Example Company"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <GlassSelect
            label="Business Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as Tenant['type'] })}
            options={[
              { value: 'retail', label: 'Retail' },
              { value: 'wholesale', label: 'Wholesale' },
              { value: 'manufacturing', label: 'Manufacturing' },
              { value: 'hybrid', label: 'Hybrid' },
            ]}
          />

          <GlassSelect
            label="Subscription Tier"
            value={formData.subscriptionTier}
            onChange={(e) => setFormData({ ...formData, subscriptionTier: e.target.value as Tenant['subscriptionTier'] })}
            options={[
              { value: 'basic', label: 'Basic' },
              { value: 'professional', label: 'Professional' },
              { value: 'enterprise', label: 'Enterprise' },
            ]}
          />

          <GlassInput
            label="Valid Until *"
            type="date"
            value={formData.validUntil}
            onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
          />

          <div className="flex gap-3 pt-4">
            <GlassButton variant="primary" className="flex-1" onClick={handleCreate}>
              Create Tenant
            </GlassButton>
            <GlassButton className="flex-1" onClick={() => setShowCreateModal(false)}>
              Cancel
            </GlassButton>
          </div>
        </div>
      </GlassModal>

      {/* Edit Tenant Modal */}
      <GlassModal
        isOpen={!!editingTenant}
        onClose={() => setEditingTenant(null)}
        title="Edit Tenant"
        size="md"
      >
        <div className="space-y-4">
          <div className="glass rounded-lg p-3 mb-4">
            <p className="text-sm text-slate-500">Tenant Code</p>
            <p className="text-lg font-bold text-slate-800">{editingTenant?.code}</p>
          </div>

          <GlassInput
            label="Tenant Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <GlassSelect
            label="Business Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as Tenant['type'] })}
            options={[
              { value: 'retail', label: 'Retail' },
              { value: 'wholesale', label: 'Wholesale' },
              { value: 'manufacturing', label: 'Manufacturing' },
              { value: 'hybrid', label: 'Hybrid' },
            ]}
          />

          <GlassSelect
            label="Subscription Tier"
            value={formData.subscriptionTier}
            onChange={(e) => setFormData({ ...formData, subscriptionTier: e.target.value as Tenant['subscriptionTier'] })}
            options={[
              { value: 'basic', label: 'Basic' },
              { value: 'professional', label: 'Professional' },
              { value: 'enterprise', label: 'Enterprise' },
            ]}
          />

          <GlassInput
            label="Valid Until *"
            type="date"
            value={formData.validUntil}
            onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
          />

          <div className="flex gap-3 pt-4">
            <GlassButton variant="primary" className="flex-1" onClick={handleEdit}>
              Save Changes
            </GlassButton>
            <GlassButton className="flex-1" onClick={() => setEditingTenant(null)}>
              Cancel
            </GlassButton>
          </div>
        </div>
      </GlassModal>

      {/* View Tenant Details Modal */}
      <GlassModal
        isOpen={!!viewingTenant}
        onClose={() => setViewingTenant(null)}
        title="Tenant Details"
        size="lg"
      >
        {viewingTenant && (
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-2xl font-bold text-slate-800">{viewingTenant.code}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800">{viewingTenant.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <GlassBadge variant={getStatusColor(viewingTenant.status)}>
                    {viewingTenant.status}
                  </GlassBadge>
                  <GlassBadge variant={getTierColor(viewingTenant.subscriptionTier)}>
                    {viewingTenant.subscriptionTier}
                  </GlassBadge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-slate-500 mb-1">Business Type</p>
                <p className="text-slate-800 capitalize">{viewingTenant.type}</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-slate-500 mb-1">Tenant ID</p>
                <p className="text-slate-800 font-mono text-sm">{viewingTenant.id}</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-slate-500 mb-1">Created At</p>
                <p className="text-slate-800">{viewingTenant.createdAt}</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-slate-500 mb-1">Valid Until</p>
                <p className="text-slate-800">{viewingTenant.validUntil}</p>
              </div>
            </div>

            {(() => {
              const stats = getTenantStats(viewingTenant.id);
              return (
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10">
                        <Users size={20} className="text-blue-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-slate-800">{stats.userCount}</p>
                        <p className="text-sm text-slate-500">Active Users</p>
                      </div>
                    </div>
                  </div>
                  <div className="glass rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10">
                        <Package size={20} className="text-purple-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-slate-800">{stats.subscription?.maxUsers || '∞'}</p>
                        <p className="text-sm text-slate-500">Max Users</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="glass rounded-lg p-4">
              <h4 className="text-sm font-semibold text-slate-800 mb-3">Subscription Features</h4>
              {(() => {
                const stats = getTenantStats(viewingTenant.id);
                const features = stats.subscription?.features;
                if (!features) return <p className="text-slate-500">No subscription data</p>;
                
                return (
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(features).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-1">
                        <span className="text-sm text-slate-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <GlassBadge variant={value ? 'success' : 'default'}>
                          {value ? 'Enabled' : 'Disabled'}
                        </GlassBadge>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            <div className="flex justify-end">
              <GlassButton onClick={() => setViewingTenant(null)}>Close</GlassButton>
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
