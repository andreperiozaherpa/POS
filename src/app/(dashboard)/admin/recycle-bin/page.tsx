'use client';

import { useState } from 'react';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { dummyRecycleBin, dummyUsers } from '@/data/dummy-data';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatDateTime } from '@/lib/utils';
import { Trash2, RotateCcw, AlertTriangle } from 'lucide-react';
import type { RecycleBinItem } from '@/types';
import { useAuthStore } from '@/stores/authStore';
import { useTenantUsers } from '@/hooks/useTenantData';

export default function RecycleBinPage() {
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const tenantUsers = useTenantUsers();
  const [items, setItems] = useState<RecycleBinItem[]>(
    dummyRecycleBin.filter((item) => !item.tenantId || item.tenantId === currentTenant?.id)
  );
  const addToast = useNotificationStore((s) => s.addToast);
  const [confirmDialog, setConfirmDialog] = useState<{ 
    open: boolean; 
    type?: 'restore' | 'delete';
    item?: RecycleBinItem 
  }>({ open: false });

  const getUserName = (id: string) => tenantUsers.find((u) => u.id === id)?.name || '-';

  const handleRestore = (item: RecycleBinItem) => {
    setConfirmDialog({ open: true, type: 'restore', item });
  };

  const confirmRestore = () => {
    if (!confirmDialog.item) return;
    setItems((prev) => prev.filter((i) => i.id !== confirmDialog.item!.id));
    addToast('success', 'Dipulihkan', `${confirmDialog.item.name} telah dikembalikan`);
    setConfirmDialog({ open: false });
  };

  const handlePermanentDelete = (item: RecycleBinItem) => {
    setConfirmDialog({ open: true, type: 'delete', item });
  };

  const confirmDelete = () => {
    if (!confirmDialog.item) return;
    setItems((prev) => prev.filter((i) => i.id !== confirmDialog.item!.id));
    addToast('error', 'Dihapus Permanen', `${confirmDialog.item.name} telah dihapus permanen`);
    setConfirmDialog({ open: false });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Recycle Bin</h1>
          <p className="text-sm text-slate-500">Data yang telah dihapus</p>
        </div>
        <GlassBadge variant="error">{items.length} items</GlassBadge>
      </div>

      {items.length === 0 ? (
        <div className="glass rounded-xl p-12 text-center">
          <Trash2 size={40} className="mx-auto text-slate-300 mb-3" />
          <p className="text-slate-400">Recycle bin kosong</p>
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Type</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Deleted By</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Deleted At</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors opacity-50 hover:opacity-80">
                  <td className="px-4 py-3"><GlassBadge>{item.type}</GlassBadge></td>
                  <td className="px-4 py-3 text-sm text-slate-800 line-through">{item.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{getUserName(item.deletedBy)}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{formatDateTime(item.deletedAt)}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <GlassButton size="sm" variant="success" onClick={() => handleRestore(item)}>
                        <RotateCcw size={12} /> Restore
                      </GlassButton>
                      <GlassButton size="sm" variant="error" onClick={() => handlePermanentDelete(item)}>
                        <Trash2 size={12} /> Delete
                      </GlassButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmDialog.open}
        onClose={() => setConfirmDialog({ open: false })}
        onConfirm={confirmDialog.type === 'delete' ? confirmDelete : confirmRestore}
        title={confirmDialog.type === 'delete' ? 'Hapus Permanen' : 'Pulihkan Data'}
        message={confirmDialog.type === 'delete' 
          ? `Apakah Anda yakin ingin menghapus "${confirmDialog.item?.name}" secara permanen? Tindakan ini tidak dapat dibatalkan.`
          : `Apakah Anda ingin memulihkan data "${confirmDialog.item?.name}"?`
        }
        confirmText={confirmDialog.type === 'delete' ? 'Hapus Permanen' : 'Pulihkan'}
        cancelText="Batal"
        variant={confirmDialog.type === 'delete' ? 'danger' : 'warning'}
      />
    </div>
  );
}
