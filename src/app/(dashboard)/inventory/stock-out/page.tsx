'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useAuthStore } from '@/stores/authStore';
import { PackageMinus } from 'lucide-react';

export default function StockOutPage() {
  const products = useInventoryStore((s) => s.products);
  const addStockMovement = useInventoryStore((s) => s.addStockMovement);
  const addToast = useNotificationStore((s) => s.addToast);
  const currentBranchId = useTenantStore((s) => s.currentBranchId);
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const stockMovements = useInventoryStore((s) => s.stockMovements);

  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');

  const availableProducts = products.filter((p) => !p.isDeleted && p.currentStock > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId || !quantity || !currentTenant) return;
    addStockMovement({
      tenantId: currentTenant.id,
      date: new Date().toISOString(),
      productId,
      type: 'out',
      quantity: Number(quantity),
      reference,
      notes,
      branchId: currentBranchId || 'br-1',
    });
    addToast('warning', 'Barang Keluar', `Stok berkurang ${quantity} unit`);
    setProductId('');
    setQuantity('');
    setReference('');
    setNotes('');
  };

  const recentMovements = stockMovements.filter((m) => m.type === 'out').slice(-10).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Barang Keluar</h1>
        <p className="text-sm text-slate-500">Catat barang yang keluar dari inventory</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <PackageMinus size={20} className="text-orange-400" />
            <h2 className="text-lg font-semibold text-slate-800">Form Barang Keluar</h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <GlassSelect label="Produk" options={availableProducts.map((p) => ({ value: p.id, label: `${p.sku} - ${p.name} (Stok: ${p.currentStock})` }))} value={productId} onChange={(e) => setProductId(e.target.value)} placeholder="Pilih produk..." />
            <GlassInput label="Quantity" type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Jumlah keluar..." />
            <GlassInput label="Referensi (No. DO)" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="DO-2026-001" />
            <GlassInput label="Catatan" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Catatan tambahan..." />
            <GlassButton type="submit" variant="warning" className="w-full" disabled={!productId || !quantity}>
              <PackageMinus size={16} /> Simpan Barang Keluar
            </GlassButton>
          </form>
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Riwayat Barang Keluar</h2>
          {recentMovements.length === 0 ? (
            <p className="text-sm text-slate-400">Belum ada riwayat</p>
          ) : (
            <div className="space-y-2">
              {recentMovements.map((m) => {
                const product = products.find((p) => p.id === m.productId);
                return (
                  <div key={m.id} className="glass rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-800 font-medium">{product?.name || m.productId}</p>
                      <p className="text-xs text-slate-400">{m.reference || 'No ref'} &middot; {m.notes || '-'}</p>
                    </div>
                    <span className="text-sm font-bold text-red-400">-{m.quantity}</span>
                  </div>
                );
              })}
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
