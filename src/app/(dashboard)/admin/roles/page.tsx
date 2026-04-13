'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { allTenantRoles } from '@/data/dummy-data';
import { useNotificationStore } from '@/stores/notificationStore';
import { PermissionButton } from '@/components/auth/PermissionButton';
import { generateId } from '@/lib/utils';
import { KeyRound, Plus, Edit3, Check, X, Shield, Users, Trash2 } from 'lucide-react';
import type { TenantRole, Permission, Action } from '@/types';

const resources = ['dashboard', 'pos', 'inventory', 'mrp', 'finance', 'hris', 'reports', 'admin', 'audit'] as const;
const actions: Action[] = ['create', 'read', 'update', 'delete', 'approve'];

export default function RolesPage() {
  const { currentTenant, hasPermission } = useAuthStore();
  const addToast = useNotificationStore((s) => s.addToast);
  
  // Local state for roles
  const [roles, setRoles] = useState<TenantRole[]>(allTenantRoles);
  const [showForm, setShowForm] = useState(false);
  const [editingRole, setEditingRole] = useState<TenantRole | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'matrix'>('grid');
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; role?: TenantRole }>({ open: false });

  const canCreate = hasPermission('admin', 'create');
  const canUpdate = hasPermission('admin', 'update');
  const canDelete = hasPermission('admin', 'delete');

  // Get roles for current tenant only
  const tenantRoles = useMemo(() => {
    if (!currentTenant) return [];
    return roles.filter(r => r.tenantId === currentTenant.id);
  }, [roles, currentTenant]);

  const [form, setForm] = useState({
    name: '',
    description: '',
    permissions: [] as Permission[],
  });

  const handlePermissionToggle = (resource: string, action: Action) => {
    setForm(prev => {
      const existingPermIndex = prev.permissions.findIndex(p => p.resource === resource);
      
      if (existingPermIndex >= 0) {
        // Update existing permission
        const newPermissions = [...prev.permissions];
        const existingPerm = newPermissions[existingPermIndex];
        const hasAction = existingPerm.actions.includes(action);
        
        if (hasAction) {
          // Remove action
          existingPerm.actions = existingPerm.actions.filter(a => a !== action);
          if (existingPerm.actions.length === 0) {
            // Remove permission entirely if no actions left
            newPermissions.splice(existingPermIndex, 1);
          }
        } else {
          // Add action
          existingPerm.actions = [...existingPerm.actions, action];
        }
        
        return { ...prev, permissions: newPermissions };
      } else {
        // Create new permission
        return {
          ...prev,
          permissions: [...prev.permissions, { resource, actions: [action] }],
        };
      }
    });
  };

  const hasPermissionAction = (resource: string, action: Action) => {
    return form.permissions.some(
      p => p.resource === resource && p.actions.includes(action)
    );
  };

  const handleSave = () => {
    if (!currentTenant) {
      addToast('error', 'Error', 'No tenant selected');
      return;
    }

    if (!form.name) {
      addToast('error', 'Validation Error', 'Role name is required');
      return;
    }

    if (editingRole) {
      // Update existing role
      setRoles(prev => prev.map(r => 
        r.id === editingRole.id 
          ? { ...r, name: form.name, description: form.description, permissions: form.permissions }
          : r
      ));
      addToast('success', 'Role Updated', `Role "${form.name}" has been updated`);
    } else {
      // Create new role
      const newRole: TenantRole = {
        id: `role-${Date.now()}`,
        tenantId: currentTenant.id,
        name: form.name,
        description: form.description,
        permissions: form.permissions,
        isActive: true,
        isDefault: false,
      };
      setRoles(prev => [...prev, newRole]);
      addToast('success', 'Role Created', `Role "${form.name}" has been created`);
    }

    setShowForm(false);
    setEditingRole(null);
    resetForm();
  };

  const handleDelete = (role: TenantRole) => {
    if (role.isDefault) {
      addToast('error', 'Cannot Delete', 'Default roles cannot be deleted');
      return;
    }
    setDeleteConfirm({ open: true, role });
  };

  const confirmDelete = () => {
    if (!deleteConfirm.role) return;
    setRoles(prev => prev.filter(r => r.id !== deleteConfirm.role!.id));
    addToast('info', 'Role Deleted', `Role "${deleteConfirm.role.name}" has been deleted`);
  };

  const openCreateModal = () => {
    setEditingRole(null);
    setForm({ name: '', description: '', permissions: [] });
    setShowForm(true);
  };

  const openEditModal = (role: TenantRole) => {
    setEditingRole(role);
    setForm({
      name: role.name,
      description: role.description || '',
      permissions: [...role.permissions],
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ name: '', description: '', permissions: [] });
  };

  const getPermissionCount = (role: TenantRole) => {
    return role.permissions.reduce((sum, p) => sum + p.actions.length, 0);
  };

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">No tenant selected</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Roles & Permissions</h1>
          <p className="text-sm text-slate-500">
            Manage roles for {currentTenant.name}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                viewMode === 'grid' ? 'bg-white/10 text-slate-800' : 'text-slate-500'
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                viewMode === 'matrix' ? 'bg-white/10 text-slate-800' : 'text-slate-500'
              }`}
            >
              Matrix
            </button>
          </div>
          <PermissionButton
            resource="admin"
            action="create"
            variant="primary"
            onClick={openCreateModal}
          >
            <Plus size={16} /> Create Role
          </PermissionButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Shield size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Roles</p>
            <p className="text-xl font-bold text-slate-800">{tenantRoles.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <KeyRound size={20} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Custom Roles</p>
            <p className="text-xl font-bold text-slate-800">
              {tenantRoles.filter(r => !r.isDefault).length}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Users size={20} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Default Roles</p>
            <p className="text-xl font-bold text-slate-800">
              {tenantRoles.filter(r => r.isDefault).length}
            </p>
          </div>
        </GlassCard>
      </div>

      {/* View: Grid */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tenantRoles.map((role) => (
            <GlassCard key={role.id} className="relative">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <KeyRound size={18} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">{role.name}</h3>
                    {role.isDefault && (
                      <span className="text-xs text-slate-400">Default Role</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-1">
                  {canUpdate && (
                    <button
                      onClick={() => openEditModal(role)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800"
                      title="Edit"
                    >
                      <Edit3 size={14} />
                    </button>
                  )}
                  {canDelete && !role.isDefault && (
                    <button
                      onClick={() => handleDelete(role)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
              
              {role.description && (
                <p className="text-sm text-slate-500 mb-3">{role.description}</p>
              )}

              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span>{getPermissionCount(role)} permissions</span>
                <span>{role.permissions.length} resources</span>
              </div>

              <div className="space-y-1 max-h-32 overflow-y-auto">
                {role.permissions.slice(0, 4).map((perm) => (
                  <div key={perm.resource} className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 capitalize">{perm.resource}</span>
                    <div className="flex gap-0.5">
                      {perm.actions.slice(0, 3).map((a) => (
                        <span key={a} className="text-[10px] px-1 py-0.5 rounded bg-white/10 text-slate-600">
                          {a[0].toUpperCase()}
                        </span>
                      ))}
                      {perm.actions.length > 3 && (
                        <span className="text-[10px] px-1 py-0.5 text-slate-400">+{perm.actions.length - 3}</span>
                      )}
                    </div>
                  </div>
                ))}
                {role.permissions.length > 4 && (
                  <p className="text-xs text-slate-400 text-center">
                    +{role.permissions.length - 4} more resources
                  </p>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* View: Matrix */}
      {viewMode === 'matrix' && (
        <GlassCard>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Resource</th>
                  {tenantRoles.map((role) => (
                    <th key={role.id} className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {resources.map((resource) => (
                  <tr key={resource} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-sm text-slate-800 font-medium capitalize">{resource}</td>
                    {tenantRoles.map((role) => {
                      const perm = role.permissions.find((p) => p.resource === resource);
                      return (
                        <td key={role.id} className="px-4 py-3 text-center">
                          {perm ? (
                            <div className="flex justify-center gap-1 flex-wrap">
                              {perm.actions.map((action) => (
                                <GlassBadge key={action} variant="success" size="sm">
                                  {action.slice(0, 1).toUpperCase()}
                                </GlassBadge>
                              ))}
                            </div>
                          ) : (
                            <X size={16} className="mx-auto text-slate-300" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Create/Edit Role Modal */}
      {(canCreate || canUpdate) && (
        <GlassModal
          isOpen={showForm}
          onClose={() => { setShowForm(false); setEditingRole(null); }}
          title={editingRole ? 'Edit Role' : 'Create Custom Role'}
          size="lg"
        >
          <div className="space-y-6">
            <div className="glass rounded-lg p-3">
              <p className="text-sm text-slate-500">Tenant</p>
              <p className="text-slate-800 font-medium">{currentTenant.name}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassInput
                label="Role Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Store Manager"
              />
              <GlassInput
                label="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief description of this role"
              />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-800 mb-3">Permissions</h4>
              <div className="glass rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 py-2 text-left text-xs font-medium text-slate-500">Resource</th>
                      {actions.map(action => (
                        <th key={action} className="px-2 py-2 text-center text-xs font-medium text-slate-500 uppercase">
                          {action.slice(0, 1)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {resources.map((resource) => (
                      <tr key={resource} className="hover:bg-white/5">
                        <td className="px-4 py-2 text-sm text-slate-800 capitalize">{resource}</td>
                        {actions.map((action) => (
                          <td key={action} className="px-2 py-2 text-center">
                            <button
                              onClick={() => handlePermissionToggle(resource, action)}
                              className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                                hasPermissionAction(resource, action)
                                  ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
                              }`}
                            >
                              {hasPermissionAction(resource, action) ? (
                                <Check size={14} />
                              ) : (
                                <X size={14} />
                              )}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Click on the cells to toggle permissions. C = Create, R = Read, U = Update, D = Delete, A = Approve
              </p>
            </div>

            <div className="flex gap-3 pt-4">
              <GlassButton
                variant="primary"
                className="flex-1"
                onClick={handleSave}
                disabled={!form.name}
              >
                {editingRole ? 'Update Role' : 'Create Role'}
              </GlassButton>
              <GlassButton
                className="flex-1"
                onClick={() => { setShowForm(false); setEditingRole(null); }}
              >
                Cancel
              </GlassButton>
            </div>
          </div>
        </GlassModal>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false })}
        onConfirm={confirmDelete}
        title="Hapus Role"
        message={`Apakah Anda yakin ingin menghapus role "${deleteConfirm.role?.name}"?`}
        confirmText="Hapus"
        cancelText="Batal"
        variant="danger"
      />
    </div>
  );
}
