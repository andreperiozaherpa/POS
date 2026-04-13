'use client';

import { useState, useMemo } from 'react';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { GlassCard } from '@/components/ui/GlassCard';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { PermissionButton } from '@/components/auth/PermissionButton';
import { useAuthStore } from '@/stores/authStore';
import { useTenantUsers } from '@/hooks/useTenantData';
import { useCompanyStore } from '@/stores/companyStore';
import { allTenantRoles } from '@/data/dummy-data';
import { useNotificationStore } from '@/stores/notificationStore';
import { generateId } from '@/lib/utils';
import { Plus, Edit3, Trash2, Lock, UserCheck, UserX, RefreshCw } from 'lucide-react';
import type { TenantUser } from '@/types';

export default function UsersPage() {
  const { currentTenant, hasPermission } = useAuthStore();
  const tenantUsers = useTenantUsers();
  const addToast = useNotificationStore((s) => s.addToast);
  
  // Local state for users (in real app, this would be managed by API)
  const [users, setUsers] = useState<TenantUser[]>(tenantUsers);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<TenantUser | null>(null);
  const [viewDeleted, setViewDeleted] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; user?: TenantUser }>({ open: false });

  const canCreate = hasPermission('admin', 'create');
  const canUpdate = hasPermission('admin', 'update');
  const canDelete = hasPermission('admin', 'delete');

  // Get branches for current tenant only
  const companies = useCompanyStore((s) => s.companies);
  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };
  const branches = useMemo(() => {
    if (!currentTenant) return [];
    const companyId = tenantToCompany[currentTenant.id];
    const company = companyId ? companies.find(c => c.id === companyId) : undefined;
    if (!company) return [];
    return company.businessLines.flatMap(bl => bl.branches);
  }, [currentTenant, companies]);

  // Get roles for current tenant only
  const availableRoles = useMemo(() => {
    if (!currentTenant) return [];
    return allTenantRoles.filter(r => r.tenantId === currentTenant.id && r.isActive);
  }, [currentTenant]);

  const getRoleName = (id: string) => availableRoles.find((r) => r.id === id)?.name || '-';
  const getBranchName = (id: string) => branches.find((b) => b.id === id)?.name || '-';

  const [form, setForm] = useState({
    email: '',
    name: '',
    password: '',
    roleId: '',
    branchId: '',
  });

  const filteredUsers = viewDeleted 
    ? users.filter(u => u.isDeleted)
    : users.filter(u => !u.isDeleted);

  const handleSave = () => {
    if (!currentTenant) {
      addToast('error', 'Error', 'No tenant selected');
      return;
    }

    if (editingUser) {
      // Update existing user
      setUsers((prev) => prev.map((u) => u.id === editingUser.id ? { 
        ...u, 
        email: form.email,
        name: form.name,
        ...(form.password && { password: form.password }), // Only update password if provided
        roleId: form.roleId,
        branchId: form.branchId,
      } : u));
      addToast('success', 'User Updated', `User ${form.name} has been updated`);
    } else {
      // Create new user
      const newUser: TenantUser = { 
        id: generateId(), 
        tenantId: currentTenant.id, 
        email: form.email,
        name: form.name,
        password: form.password,
        roleId: form.roleId,
        branchId: form.branchId,
        isActive: true, 
        isDeleted: false,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setUsers((prev) => [...prev, newUser]);
      addToast('success', 'User Created', `${form.name} has been added to ${currentTenant.name}`);
    }
    
    setShowForm(false);
    setEditingUser(null);
    resetForm();
  };

  const handleEdit = (user: TenantUser) => {
    setEditingUser(user);
    setForm({ 
      email: user.email, 
      name: user.name, 
      password: '', // Don't show password
      roleId: user.roleId, 
      branchId: user.branchId 
    });
    setShowForm(true);
  };

  const handleDelete = (user: TenantUser) => {
    setDeleteConfirm({ open: true, user });
  };

  const confirmDelete = () => {
    if (!deleteConfirm.user) return;
    // Soft delete - mark as deleted
    setUsers((prev) => prev.map((u) => 
      u.id === deleteConfirm.user!.id ? { ...u, isDeleted: true, isActive: false } : u
    ));
    addToast('warning', 'User Deactivated', `${deleteConfirm.user.name} has been deactivated`);
  };

  const handleRestore = (user: TenantUser) => {
    // Restore user
    setUsers((prev) => prev.map((u) => 
      u.id === user.id ? { ...u, isDeleted: false, isActive: true } : u
    ));
    addToast('success', 'User Restored', `${user.name} has been reactivated`);
  };

  const openCreateModal = () => {
    setEditingUser(null);
    // Set default values
    const defaultRole = availableRoles[0]?.id || '';
    const defaultBranch = branches[0]?.id || '';
    setForm({ 
      email: '', 
      name: '', 
      password: '', 
      roleId: defaultRole, 
      branchId: defaultBranch 
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ email: '', name: '', password: '', roleId: '', branchId: '' });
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
          <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
          <p className="text-sm text-slate-500">
            Manage users for {currentTenant.name}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setViewDeleted(!viewDeleted)}
            className={`px-3 py-2 rounded-lg text-sm transition-colors ${
              viewDeleted 
                ? 'bg-warning/20 text-warning' 
                : 'text-slate-500 hover:text-slate-800 hover:bg-white/10'
            }`}
          >
            {viewDeleted ? 'View Active' : 'View Inactive'}
          </button>
          <PermissionButton
            resource="admin"
            action="create"
            variant="primary"
            onClick={openCreateModal}
          >
            <Plus size={16} /> Add User
          </PermissionButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <UserCheck size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Active Users</p>
            <p className="text-xl font-bold text-slate-800">
              {users.filter(u => !u.isDeleted).length}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-500/10">
            <UserX size={20} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Inactive Users</p>
            <p className="text-xl font-bold text-slate-800">
              {users.filter(u => u.isDeleted).length}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Lock size={20} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Roles</p>
            <p className="text-xl font-bold text-slate-800">{availableRoles.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <RefreshCw size={20} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Branches</p>
            <p className="text-xl font-bold text-slate-800">{branches.length}</p>
          </div>
        </GlassCard>
      </div>

      {/* Permission notice for read-only */}
      {(!canCreate && !canUpdate && !canDelete) && (
        <GlassCard className="border-warning/30 py-3 px-4">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-orange-400" />
            <p className="text-sm text-orange-300">Read-Only Mode: You can only view the user list</p>
          </div>
        </GlassCard>
      )}

      {/* Users Table */}
      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Name</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Role</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Branch</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Status</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredUsers.map((user) => (
                <tr key={user.id} className={`hover:bg-white/5 transition-colors ${user.isDeleted ? 'opacity-50' : ''}`}>
                  <td className="px-4 py-3 text-sm text-slate-500">{user.email}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-slate-800 font-medium">{user.name}</p>
                    <p className="text-xs text-slate-400">ID: {user.id}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <GlassBadge variant="primary">{getRoleName(user.roleId)}</GlassBadge>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-500">{getBranchName(user.branchId)}</td>
                  <td className="px-4 py-3 text-center">
                    <GlassBadge variant={user.isDeleted ? 'error' : 'success'}>
                      {user.isDeleted ? 'Inactive' : 'Active'}
                    </GlassBadge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-1">
                      {!user.isDeleted && canUpdate && (
                        <button 
                          onClick={() => handleEdit(user)} 
                          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800"
                          title="Edit"
                        >
                          <Edit3 size={14} />
                        </button>
                      )}
                      {!user.isDeleted && canDelete && (
                        <button 
                          onClick={() => handleDelete(user)} 
                          className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400"
                          title="Deactivate"
                        >
                          <UserX size={14} />
                        </button>
                      )}
                      {user.isDeleted && canUpdate && (
                        <button 
                          onClick={() => handleRestore(user)} 
                          className="p-1.5 rounded-lg hover:bg-green-500/10 text-slate-400 hover:text-green-400"
                          title="Reactivate"
                        >
                          <RefreshCw size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    {viewDeleted ? 'No inactive users' : 'No active users'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Create/Edit User Modal */}
      {(canCreate || canUpdate) && (
        <GlassModal 
          isOpen={showForm} 
          onClose={() => { setShowForm(false); setEditingUser(null); }} 
          title={editingUser ? 'Edit User' : 'Add New User'}
          size="md"
        >
          <div className="space-y-4">
            <div className="glass rounded-lg p-3 mb-4">
              <p className="text-sm text-slate-500">Tenant</p>
              <p className="text-slate-800 font-medium">{currentTenant.name}</p>
            </div>

            <GlassInput 
              label="Email *" 
              type="email" 
              value={form.email} 
              onChange={(e) => setForm({ ...form, email: e.target.value })} 
              placeholder="user@company.com"
            />
            
            <GlassInput 
              label="Full Name *" 
              value={form.name} 
              onChange={(e) => setForm({ ...form, name: e.target.value })} 
              placeholder="John Doe"
            />
            
            <GlassInput 
              label={editingUser ? "New Password (leave blank to keep current)" : "Password *"} 
              type="password" 
              value={form.password} 
              onChange={(e) => setForm({ ...form, password: e.target.value })} 
              placeholder={editingUser ? "••••••" : "Enter password"}
            />
            
            <GlassSelect 
              label="Role *"
              value={form.roleId} 
              onChange={(e) => setForm({ ...form, roleId: e.target.value })}
              options={[
                { value: '', label: 'Select a role' },
                ...availableRoles.map((r) => ({ value: r.id, label: r.name }))
              ]} 
            />
            
            <GlassSelect 
              label="Branch *"
              value={form.branchId} 
              onChange={(e) => setForm({ ...form, branchId: e.target.value })}
              options={[
                { value: '', label: 'Select a branch' },
                ...branches.map((b) => ({ value: b.id, label: b.name }))
              ]} 
            />

            <div className="flex gap-3 pt-4">
              <GlassButton 
                variant="primary" 
                className="flex-1" 
                onClick={handleSave} 
                disabled={!form.email || !form.name || (!editingUser && !form.password) || !form.roleId || !form.branchId}
              >
                {editingUser ? 'Update User' : 'Create User'}
              </GlassButton>
              <GlassButton 
                className="flex-1" 
                onClick={() => { setShowForm(false); setEditingUser(null); }}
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
        title="Nonaktifkan User"
        message={`Apakah Anda yakin ingin menonaktifkan user "${deleteConfirm.user?.name}"? User tidak akan dapat login.`}
        confirmText="Nonaktifkan"
        cancelText="Batal"
        variant="warning"
      />
    </div>
  );
}
