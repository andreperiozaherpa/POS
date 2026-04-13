'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { useNotificationStore } from '@/stores/notificationStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useTenantBOMs } from '@/hooks/useTenantData';
import { formatCurrency } from '@/lib/utils';
import { FileText, Plus, Eye, Trash2, Package } from 'lucide-react';
import type { BOM } from '@/types';

export default function BOMPage() {
  const boms = useTenantBOMs();
  const products = useInventoryStore((s) => s.products);
  const [selectedBom, setSelectedBom] = useState<BOM | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; bomId?: string; bomName?: string }>({ open: false });
  const addToast = useNotificationStore((s) => s.addToast);

  const activeBOMs = boms.filter((b) => !b.isDeleted);

  const getProductName = (id: string) => products.find((p) => p.id === id)?.name || '-';

  const estimateCost = (bom: BOM): number => {
    return bom.materials.reduce((sum, mat) => {
      const material = products.find((p) => p.id === mat.materialId);
      return sum + (material?.costPrice || 0) * mat.quantity;
    }, 0);
  };

  const handleDelete = (bom: BOM) => {
    setDeleteConfirm({ open: true, bomId: bom.id, bomName: bom.name });
  };

  const confirmDelete = () => {
    if (!deleteConfirm.bomId) return;
    addToast('info', 'BOM Deleted', `BOM "${deleteConfirm.bomName}" telah dipindahkan ke recycle bin`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Bill of Materials</h1>
          <p className="text-sm text-slate-500">Manage BOM untuk produksi</p>
        </div>
        <GlassButton variant="primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Add BOM
        </GlassButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeBOMs.map((bom) => (
          <GlassCard key={bom.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <FileText size={20} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">{bom.name}</h3>
                  <p className="text-xs text-slate-400">Product: {getProductName(bom.productId)}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => setSelectedBom(bom)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800"><Eye size={14} /></button>
                <button onClick={() => handleDelete(bom)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
            <div className="space-y-1">
              {bom.materials.map((mat) => (
                <div key={mat.materialId} className="flex justify-between text-sm">
                  <span className="text-slate-500">{mat.materialName}</span>
                  <span className="text-slate-600">{mat.quantity} {mat.unit}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-white/10">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Estimated Cost</span>
                <span className="font-bold text-accent">{formatCurrency(estimateCost(bom))}/unit</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Detail Modal */}
      <GlassModal isOpen={!!selectedBom} onClose={() => setSelectedBom(null)} title="BOM Detail" size="lg">
        {selectedBom && (
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">Produk Jadi</p>
              <p className="text-lg font-semibold text-slate-800">{getProductName(selectedBom.productId)}</p>
            </div>
            <div className="glass rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-2 text-left text-xs text-slate-500">Bahan</th>
                    <th className="px-4 py-2 text-right text-xs text-slate-500">Qty</th>
                    <th className="px-4 py-2 text-right text-xs text-slate-500">Unit</th>
                    <th className="px-4 py-2 text-right text-xs text-slate-500">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {selectedBom.materials.map((mat) => {
                    const material = products.find((p) => p.id === mat.materialId);
                    return (
                      <tr key={mat.materialId}>
                        <td className="px-4 py-2 text-sm text-slate-800">{mat.materialName}</td>
                        <td className="px-4 py-2 text-sm text-slate-800 text-right">{mat.quantity}</td>
                        <td className="px-4 py-2 text-sm text-slate-500 text-right">{mat.unit}</td>
                        <td className="px-4 py-2 text-sm text-slate-800 text-right">{formatCurrency((material?.costPrice || 0) * mat.quantity)}</td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t border-white/10">
                    <td colSpan={3} className="px-4 py-2 text-sm font-semibold text-slate-800">Total Cost</td>
                    <td className="px-4 py-2 text-sm font-bold text-accent text-right">{formatCurrency(estimateCost(selectedBom))}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </GlassModal>

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false })}
        onConfirm={confirmDelete}
        title="Hapus BOM"
        message={`Apakah Anda yakin ingin menghapus BOM "${deleteConfirm.bomName}"?`}
        confirmText="Hapus"
        cancelText="Batal"
        variant="danger"
      />
    </div>
  );
}
