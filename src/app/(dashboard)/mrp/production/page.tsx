'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { useAuthStore } from '@/stores/authStore';
import { useTenantBOMs } from '@/hooks/useTenantData';
import { formatCurrency, formatDate, generateId } from '@/lib/utils';
import { Factory, Plus, CheckCircle, AlertTriangle, Play } from 'lucide-react';
import type { ProductionOrder, MaterialRequirement } from '@/types';

export default function ProductionPage() {
  const [orders, setOrders] = useState<ProductionOrder[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedBomId, setSelectedBomId] = useState('');
  const [productionQty, setProductionQty] = useState('');
  const [materialReqs, setMaterialReqs] = useState<MaterialRequirement[]>([]);

  const products = useInventoryStore((s) => s.products);
  const updateStock = useInventoryStore((s) => s.updateStock);
  const addToast = useNotificationStore((s) => s.addToast);
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const boms = useTenantBOMs();

  const activeBOMs = boms.filter((b) => !b.isDeleted);

  const handleBomSelect = (bomId: string) => {
    setSelectedBomId(bomId);
    calculateRequirements(bomId, Number(productionQty) || 0);
  };

  const handleQtyChange = (qty: string) => {
    setProductionQty(qty);
    calculateRequirements(selectedBomId, Number(qty) || 0);
  };

  const calculateRequirements = (bomId: string, qty: number) => {
    const bom = boms.find((b) => b.id === bomId);
    if (!bom || qty <= 0) { setMaterialReqs([]); return; }

    const reqs: MaterialRequirement[] = bom.materials.map((mat) => {
      const material = products.find((p) => p.id === mat.materialId);
      const required = mat.quantity * qty;
      return {
        materialId: mat.materialId,
        materialName: mat.materialName,
        requiredQty: required,
        availableQty: material?.currentStock || 0,
        sufficient: (material?.currentStock || 0) >= required,
      };
    });
    setMaterialReqs(reqs);
  };

  const handleCreateOrder = () => {
    const bom = boms.find((b) => b.id === selectedBomId);
    if (!bom || !currentTenant) return;
    const order: ProductionOrder = {
      id: generateId(),
      tenantId: currentTenant.id,
      bomId: selectedBomId,
      productId: bom.productId,
      quantity: Number(productionQty),
      status: 'planned',
      createdDate: new Date().toISOString().slice(0, 10),
      materialRequirements: materialReqs,
    };
    setOrders((prev) => [order, ...prev]);
    addToast('success', 'Production Order Created', `Order untuk ${bom.name} x${productionQty}`);
    setShowCreate(false);
    setSelectedBomId('');
    setProductionQty('');
    setMaterialReqs([]);
  };

  const handleComplete = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    // Deduct materials
    order.materialRequirements.forEach((req) => {
      updateStock(req.materialId, -req.requiredQty);
    });
    // Add finished product
    updateStock(order.productId, order.quantity);

    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'completed', completedDate: new Date().toISOString().slice(0, 10) } : o));
    addToast('success', 'Production Completed', `${order.quantity} unit produk telah ditambahkan ke inventory`);
  };

  const statusColors: Record<string, 'default' | 'warning' | 'primary' | 'success' | 'error'> = {
    planned: 'warning',
    'in-progress': 'primary',
    completed: 'success',
    cancelled: 'error',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Production</h1>
          <p className="text-sm text-slate-500">Plan and execute production orders</p>
        </div>
        <GlassButton variant="primary" onClick={() => setShowCreate(true)}>
          <Plus size={16} /> New Production Order
        </GlassButton>
      </div>

      {/* Production Orders */}
      <div className="space-y-3">
        {orders.map((order) => {
          const product = products.find((p) => p.id === order.productId);
          return (
            <GlassCard key={order.id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10">
                  <Factory size={20} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{product?.name || 'Unknown'}</p>
                  <p className="text-xs text-slate-400">Qty: {order.quantity} &middot; Created: {formatDate(order.createdDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GlassBadge variant={statusColors[order.status]}>{order.status}</GlassBadge>
                {order.status === 'planned' && (
                  <GlassButton size="sm" variant="success" onClick={() => handleComplete(order.id)}>
                    <CheckCircle size={14} /> Complete
                  </GlassButton>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Create Modal */}
      <GlassModal isOpen={showCreate} onClose={() => setShowCreate(false)} title="New Production Order" size="lg">
        <div className="space-y-4">
          <GlassSelect
            label="Select BOM"
            options={activeBOMs.map((b) => ({ value: b.id, label: b.name }))}
            value={selectedBomId}
            onChange={(e) => handleBomSelect(e.target.value)}
            placeholder="Pilih BOM..."
          />
          <GlassInput label="Production Quantity" type="number" value={productionQty} onChange={(e) => handleQtyChange(e.target.value)} placeholder="Jumlah produksi..." />

          {materialReqs.length > 0 && (
            <div className="glass rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-4 py-2 text-left text-xs text-slate-500">Bahan</th>
                    <th className="px-4 py-2 text-right text-xs text-slate-500">Required</th>
                    <th className="px-4 py-2 text-right text-xs text-slate-500">Available</th>
                    <th className="px-4 py-2 text-center text-xs text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {materialReqs.map((req) => (
                    <tr key={req.materialId}>
                      <td className="px-4 py-2 text-sm text-slate-800">{req.materialName}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 text-right">{req.requiredQty}</td>
                      <td className="px-4 py-2 text-sm text-slate-800 text-right">{req.availableQty}</td>
                      <td className="px-4 py-2 text-center">
                        {req.sufficient ? (
                          <CheckCircle size={16} className="inline text-green-400" />
                        ) : (
                          <AlertTriangle size={16} className="inline text-red-400" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {materialReqs.length > 0 && !materialReqs.every((r) => r.sufficient) && (
            <div className="glass rounded-lg p-3 border border-red-500/30">
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertTriangle size={16} />
                <span>Beberapa bahan tidak mencukupi!</span>
              </div>
            </div>
          )}

          <GlassButton
            variant="primary"
            className="w-full"
            disabled={!selectedBomId || !productionQty || Number(productionQty) <= 0}
            onClick={handleCreateOrder}
          >
            <Factory size={16} /> Create Production Order
          </GlassButton>
        </div>
      </GlassModal>
    </div>
  );
}
