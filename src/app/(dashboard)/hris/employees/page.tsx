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
import { useTenantStore } from '@/stores/tenantStore';
import { useTenantEmployees } from '@/hooks/useTenantData';
import { useCompanyStore } from '@/stores/companyStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatDate, generateId } from '@/lib/utils';
import { Plus, Eye, Edit3, Trash2, Lock, RefreshCw, UserCheck, UserX } from 'lucide-react';
import type { Employee } from '@/types';

export default function EmployeesPage() {
  const { currentTenant, hasPermission } = useAuthStore();
  const tenantEmployees = useTenantEmployees();
  const addToast = useNotificationStore((s) => s.addToast);
  
  const [employees, setEmployees] = useState<Employee[]>(tenantEmployees);
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEmp, setEditingEmp] = useState<Employee | null>(null);
  const [viewDeleted, setViewDeleted] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; employee?: Employee }>({ open: false });

  const canCreate = hasPermission('hris', 'create');
  const canUpdate = hasPermission('hris', 'update');
  const canDelete = hasPermission('hris', 'delete');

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

  const getBranchName = (id: string) => branches.find((b) => b.id === id)?.name || '-';

  const [form, setForm] = useState({ nik: '', name: '', position: '', branchId: '' });

  const filteredEmployees = viewDeleted 
    ? employees.filter(e => e.isDeleted)
    : employees.filter(e => !e.isDeleted);

  const handleSave = () => {
    if (!currentTenant) {
      addToast('error', 'Error', 'No tenant selected');
      return;
    }

    if (editingEmp) {
      setEmployees((prev) => prev.map((e) => e.id === editingEmp.id ? { ...e, ...form } : e));
      addToast('success', 'Karyawan Diperbarui', `Data ${form.name} telah diperbarui`);
    } else {
      const newEmp: Employee = { 
        id: generateId(), 
        tenantId: currentTenant.id, 
        ...form, 
        joinDate: new Date().toISOString().slice(0, 10), 
        status: 'active',
        isDeleted: false,
      };
      setEmployees((prev) => [...prev, newEmp]);
      addToast('success', 'Karyawan Ditambahkan', `${form.name} telah ditambahkan ke ${currentTenant.name}`);
    }
    setShowForm(false);
    setEditingEmp(null);
    resetForm();
  };

  const handleEdit = (emp: Employee) => {
    setEditingEmp(emp);
    setForm({ nik: emp.nik, name: emp.name, position: emp.position, branchId: emp.branchId });
    setShowForm(true);
  };

  const handleDelete = (emp: Employee) => {
    setDeleteConfirm({ open: true, employee: emp });
  };

  const confirmDelete = () => {
    if (!deleteConfirm.employee) return;
    setEmployees((prev) => prev.map((e) => e.id === deleteConfirm.employee!.id ? { ...e, isDeleted: true, status: 'inactive' } : e));
    addToast('warning', 'Karyawan Dinonaktifkan', `Data ${deleteConfirm.employee.name} telah dinonaktifkan`);
  };

  const handleRestore = (emp: Employee) => {
    setEmployees((prev) => prev.map((e) => e.id === emp.id ? { ...e, isDeleted: false, status: 'active' } : e));
    addToast('success', 'Karyawan Diaktifkan', `${emp.name} telah diaktifkan kembali`);
  };

  const openCreateModal = () => {
    setEditingEmp(null);
    const defaultBranch = branches[0]?.id || '';
    setForm({ nik: '', name: '', position: '', branchId: defaultBranch });
    setShowForm(true);
  };

  const resetForm = () => {
    setForm({ nik: '', name: '', position: '', branchId: '' });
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
          <h1 className="text-2xl font-bold text-slate-800">Manajemen Karyawan</h1>
          <p className="text-sm text-slate-500">
            Kelola data karyawan untuk {currentTenant.name}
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
            {viewDeleted ? 'Lihat Aktif' : 'Lihat Nonaktif'}
          </button>
          <PermissionButton
            resource="hris"
            action="create"
            variant="primary"
            onClick={openCreateModal}
          >
            <Plus size={16} /> Tambah Karyawan
          </PermissionButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <UserCheck size={20} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Karyawan Aktif</p>
            <p className="text-xl font-bold text-slate-800">
              {employees.filter(e => !e.isDeleted).length}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-red-500/10">
            <UserX size={20} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Karyawan Nonaktif</p>
            <p className="text-xl font-bold text-slate-800">
              {employees.filter(e => e.isDeleted).length}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Lock size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Cabang</p>
            <p className="text-xl font-bold text-slate-800">{branches.length}</p>
          </div>
        </GlassCard>
      </div>

      {/* Permission notice for read-only */}
      {(!canCreate && !canUpdate && !canDelete) && (
        <GlassCard className="border-warning/30 py-3 px-4">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-orange-400" />
            <p className="text-sm text-orange-300">Mode Read-Only: Anda hanya dapat melihat data karyawan</p>
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">NIK</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Nama</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Posisi</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Cabang</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Bergabung</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Status</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className={`hover:bg-white/5 transition-colors ${emp.isDeleted ? 'opacity-50' : ''}`}>
                  <td className="px-4 py-3 text-sm text-slate-500 font-mono">{emp.nik}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-slate-800 font-medium">{emp.name}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{emp.position}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{getBranchName(emp.branchId)}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{formatDate(emp.joinDate)}</td>
                  <td className="px-4 py-3 text-center">
                    <GlassBadge variant={emp.status === 'active' ? 'success' : 'error'}>
                      {emp.status === 'active' ? 'Aktif' : 'Nonaktif'}
                    </GlassBadge>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-1">
                      <button onClick={() => setSelectedEmp(emp)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800" title="Detail">
                        <Eye size={14} />
                      </button>
                      {!emp.isDeleted && canUpdate && (
                        <button onClick={() => handleEdit(emp)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800" title="Edit">
                          <Edit3 size={14} />
                        </button>
                      )}
                      {!emp.isDeleted && canDelete && (
                        <button onClick={() => handleDelete(emp)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400" title="Nonaktifkan">
                          <UserX size={14} />
                        </button>
                      )}
                      {emp.isDeleted && canUpdate && (
                        <button onClick={() => handleRestore(emp)} className="p-1.5 rounded-lg hover:bg-green-500/10 text-slate-400 hover:text-green-400" title="Aktifkan">
                          <RefreshCw size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    {viewDeleted ? 'Tidak ada karyawan nonaktif' : 'Tidak ada karyawan aktif'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Detail Modal */}
      <GlassModal isOpen={!!selectedEmp} onClose={() => setSelectedEmp(null)} title="Detail Karyawan">
        {selectedEmp && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><p className="text-xs text-slate-500">NIK</p><p className="text-sm text-slate-800">{selectedEmp.nik}</p></div>
              <div><p className="text-xs text-slate-500">Nama</p><p className="text-sm text-slate-800 font-medium">{selectedEmp.name}</p></div>
              <div><p className="text-xs text-slate-500">Posisi</p><p className="text-sm text-slate-800">{selectedEmp.position}</p></div>
              <div><p className="text-xs text-slate-500">Cabang</p><p className="text-sm text-slate-800">{getBranchName(selectedEmp.branchId)}</p></div>
              <div><p className="text-xs text-slate-500">Bergabung</p><p className="text-sm text-slate-800">{formatDate(selectedEmp.joinDate)}</p></div>
              <div><p className="text-xs text-slate-500">Status</p><GlassBadge variant={selectedEmp.status === 'active' ? 'success' : 'error'}>{selectedEmp.status === 'active' ? 'Aktif' : 'Nonaktif'}</GlassBadge></div>
            </div>
          </div>
        )}
      </GlassModal>

      {/* Form Modal */}
      {(canCreate || canUpdate) && (
        <GlassModal isOpen={showForm} onClose={() => { setShowForm(false); setEditingEmp(null); }} title={editingEmp ? 'Edit Karyawan' : 'Tambah Karyawan'}>
          <div className="space-y-4">
            <div className="glass rounded-lg p-3 mb-4">
              <p className="text-sm text-slate-500">Tenant</p>
              <p className="text-slate-800 font-medium">{currentTenant.name}</p>
            </div>

            <GlassInput label="NIK *" value={form.nik} onChange={(e) => setForm({ ...form, nik: e.target.value })} placeholder="EMP-XXX" />
            <GlassInput label="Nama Lengkap *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama lengkap..." />
            <GlassInput label="Posisi *" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="Posisi jabatan..." />
            <GlassSelect 
              label="Cabang *"
              value={form.branchId}
              onChange={(e) => setForm({ ...form, branchId: e.target.value })}
              options={[
                { value: '', label: 'Pilih cabang' },
                ...branches.map((b) => ({ value: b.id, label: b.name }))
              ]} 
            />
            
            <div className="flex gap-3 pt-4">
              <GlassButton 
                variant="primary" 
                className="flex-1" 
                onClick={handleSave} 
                disabled={!form.nik || !form.name || !form.position || !form.branchId}
              >
                {editingEmp ? 'Perbarui' : 'Tambah'} Karyawan
              </GlassButton>
              <GlassButton 
                className="flex-1" 
                onClick={() => { setShowForm(false); setEditingEmp(null); }}
              >
                Batal
              </GlassButton>
            </div>
          </div>
        </GlassModal>
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false })}
        onConfirm={confirmDelete}
        title="Nonaktifkan Karyawan"
        message={`Apakah Anda yakin ingin menonaktifkan karyawan "${deleteConfirm.employee?.name}"?`}
        confirmText="Nonaktifkan"
        cancelText="Batal"
        variant="warning"
      />
    </div>
  );
}
