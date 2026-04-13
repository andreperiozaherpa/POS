'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useAuthStore } from '@/stores/authStore';
import { useCompanyStore } from '@/stores/companyStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { Building2, MapPin, Plus, Pencil, Trash2, ChevronRight, ChevronDown, Briefcase } from 'lucide-react';
import type { Branch, BusinessLine } from '@/types';

export default function BranchesPage() {
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const companies = useCompanyStore((s) => s.companies);
  const addBranch = useCompanyStore((s) => s.addBranch);
  const updateBranch = useCompanyStore((s) => s.updateBranch);
  const deleteBranch = useCompanyStore((s) => s.deleteBranch);
  const deleteBusinessLine = useCompanyStore((s) => s.deleteBusinessLine);
  const addBusinessLine = useCompanyStore((s) => s.addBusinessLine);
  const addToast = useNotificationStore((s) => s.addToast);

  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };

  const company = useMemo(() => {
    if (!currentTenant) return undefined;
    const companyId = tenantToCompany[currentTenant.id];
    return companyId ? companies.find(c => c.id === companyId) : undefined;
  }, [currentTenant, companies]);

  const [expandedBL, setExpandedBL] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBLModalOpen, setIsBLModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<{ branch: Branch; businessLineId: string } | null>(null);
  const [form, setForm] = useState({ name: '', address: '', type: 'cabang' as Branch['type'], businessLineId: '' });
  const [blForm, setBlForm] = useState({ name: '' });
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; type?: 'branch' | 'bl'; id?: string; name?: string }>({ open: false });

  const toggleBL = (id: string) => {
    setExpandedBL((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const openAddModal = (businessLineId: string) => {
    setEditingBranch(null);
    setForm({ name: '', address: '', type: 'cabang', businessLineId });
    setIsModalOpen(true);
  };

  const openEditModal = (branch: Branch, businessLineId: string) => {
    setEditingBranch({ branch, businessLineId });
    setForm({ name: branch.name, address: branch.address, type: branch.type, businessLineId });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!company || !form.name || !form.address || !form.businessLineId) return;

    if (editingBranch) {
      updateBranch(company.id, editingBranch.branch.id, { name: form.name, address: form.address, type: form.type });
      addToast('success', 'Berhasil', 'Cabang berhasil diperbarui');
    } else {
      const newBranch: Branch = {
        id: `branch-${Date.now()}`,
        businessLineId: form.businessLineId,
        name: form.name,
        address: form.address,
        type: form.type,
      };
      addBranch(company.id, form.businessLineId, newBranch);
      addToast('success', 'Berhasil', 'Cabang berhasil ditambahkan');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (type: 'branch' | 'bl', id: string, name?: string) => {
    if (type === 'branch') {
      const branch = allBranches.find(b => b.id === id);
      setDeleteConfirm({ open: true, type: 'branch', id, name: branch?.name });
    } else {
      const bl = company?.businessLines.find(b => b.id === id);
      setDeleteConfirm({ open: true, type: 'bl', id, name: bl?.name });
    }
  };

  const confirmDelete = () => {
    if (!company || !deleteConfirm.id || !deleteConfirm.type) return;
    
    if (deleteConfirm.type === 'branch') {
      deleteBranch(company.id, deleteConfirm.id);
      addToast('success', 'Berhasil', `Cabang "${deleteConfirm.name}" berhasil dihapus`);
    } else {
      deleteBusinessLine(company.id, deleteConfirm.id);
      addToast('success', 'Berhasil', `Lini Bisnis "${deleteConfirm.name}" berhasil dihapus`);
    }
  };

  const handleAddBL = () => {
    if (!company || !blForm.name) return;
    const newBL: BusinessLine = {
      id: `bl-${Date.now()}`,
      companyId: company.id,
      name: blForm.name,
      branches: [],
    };
    addBusinessLine(company.id, newBL);
    addToast('success', 'Berhasil', `Lini Bisnis "${blForm.name}" berhasil ditambahkan`);
    setIsBLModalOpen(false);
    setBlForm({ name: '' });
  };

  const allBranches = useMemo(() => {
    return company?.businessLines.flatMap((bl) => bl.branches) || [];
  }, [company]);

  if (!company) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Manage Branches</h1>
        <GlassCard className="p-12 text-center">
          <p className="text-slate-500">Data perusahaan tidak ditemukan</p>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Branches</h1>
          <p className="text-sm text-slate-500">Kelola struktur cabang perusahaan</p>
        </div>
        <div className="flex items-center gap-3">
          <GlassBadge variant="info">{allBranches.length} cabang</GlassBadge>
          <GlassButton size="sm" variant="default" onClick={() => setIsBLModalOpen(true)}>
            <Briefcase size={14} /> Tambah Lini Bisnis
          </GlassButton>
        </div>
      </div>

      <GlassCard className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Building2 size={24} className="text-purple-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-800">{company.name}</h2>
            <p className="text-xs text-slate-400">{company.businessLines.length} lini bisnis</p>
          </div>
        </div>

        {company.businessLines.map((bl) => (
          <div key={bl.id} className="border-t border-white/10 pt-4">
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => toggleBL(bl.id)}
                className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-800"
              >
                {expandedBL.includes(bl.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                {bl.name}
                <GlassBadge variant="default">{bl.branches.length} branches</GlassBadge>
              </button>
              <div className="flex items-center gap-2">
                <GlassButton size="sm" variant="ghost" onClick={() => handleDelete('bl', bl.id)}>
                  <Trash2 size={12} className="text-red-400" />
                </GlassButton>
                <GlassButton size="sm" variant="primary" onClick={() => openAddModal(bl.id)}>
                  <Plus size={14} /> Tambah
                </GlassButton>
              </div>
            </div>

            {expandedBL.includes(bl.id) && (
              <div className="ml-6 space-y-2">
                {bl.branches.length === 0 ? (
                  <p className="text-sm text-slate-400 py-2">Belum ada cabang</p>
                ) : (
                  bl.branches.map((branch) => (
                    <div key={branch.id} className="glass rounded-lg p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MapPin size={16} className="text-slate-400" />
                        <div>
                          <p className="text-sm text-slate-800 font-medium">{branch.name}</p>
                          <p className="text-xs text-slate-400">{branch.address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <GlassBadge variant={branch.type === 'pusat' ? 'primary' : branch.type === 'cabang' ? 'info' : 'default'}>
                          {branch.type}
                        </GlassBadge>
                        <GlassButton size="sm" variant="ghost" onClick={() => openEditModal(branch, bl.id)}>
                          <Pencil size={12} />
                        </GlassButton>
                        <GlassButton size="sm" variant="ghost" onClick={() => handleDelete('branch', branch.id)}>
                          <Trash2 size={12} className="text-red-400" />
                        </GlassButton>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))}
      </GlassCard>

      <GlassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingBranch ? 'Edit Branch' : 'Add Branch'}>
        <div className="space-y-4">
          <GlassInput
            label="Nama Branch"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Contoh: Cabang - Yogyakarta"
          />
          <GlassInput
            label="Alamat"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder="Contoh: Jl. Malioboro No. 10, Yogyakarta"
          />
          <GlassSelect
            label="Tipe"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as Branch['type'] })}
            options={[
              { value: 'pusat', label: 'Kantor Pusat' },
              { value: 'cabang', label: 'Cabang' },
              { value: 'ranting', label: 'Ranting' },
            ]}
          />
          <GlassSelect
            label="Lini Bisnis"
            value={form.businessLineId}
            onChange={(e) => setForm({ ...form, businessLineId: e.target.value })}
            options={company.businessLines.map((bl) => ({ value: bl.id, label: bl.name }))}
          />
          <div className="flex justify-end gap-2 pt-4">
            <GlassButton variant="ghost" onClick={() => setIsModalOpen(false)}>Batal</GlassButton>
            <GlassButton variant="primary" onClick={handleSave} disabled={!form.name || !form.address}>
              Simpan
            </GlassButton>
          </div>
        </div>
      </GlassModal>

      <GlassModal isOpen={isBLModalOpen} onClose={() => setIsBLModalOpen(false)} title="Tambah Lini Bisnis">
        <div className="space-y-4">
          <GlassInput
            label="Nama Lini Bisnis"
            value={blForm.name}
            onChange={(e) => setBlForm({ name: e.target.value })}
            placeholder="Contoh: Retail Parfum, Skincare, dll"
          />
          <div className="flex justify-end gap-2 pt-4">
            <GlassButton variant="ghost" onClick={() => setIsBLModalOpen(false)}>Batal</GlassButton>
            <GlassButton variant="primary" onClick={handleAddBL} disabled={!blForm.name}>
              Simpan
            </GlassButton>
          </div>
        </div>
      </GlassModal>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false })}
        onConfirm={confirmDelete}
        title={deleteConfirm.type === 'bl' ? 'Hapus Lini Bisnis' : 'Hapus Branch'}
        message={`Apakah Anda yakin ingin menghapus ${deleteConfirm.type === 'bl' ? 'lini bisnis' : 'branch'} "${deleteConfirm.name}"?${deleteConfirm.type === 'bl' ? ' Semua cabang di dalamnya juga akan dihapus.' : ''} Tindakan ini tidak dapat dibatalkan.`}
        confirmText="Hapus"
        cancelText="Batal"
        variant="danger"
      />
    </div>
  );
}
