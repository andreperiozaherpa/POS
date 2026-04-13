'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassTabs } from '@/components/ui/GlassTabs';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { useTenantSuppliers } from '@/hooks/useTenantData';
import { ClipboardCheck, Save, CheckCircle } from 'lucide-react';
import type { Product } from '@/types';

interface OpnameItem {
  product: Product;
  physicalStock: number | null;
  difference: number;
}

export default function StockOpnamePage() {
  const products = useInventoryStore((s) => s.products);
  const addToast = useNotificationStore((s) => s.addToast);
  const suppliers = useTenantSuppliers();
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState<OpnameItem[]>(() =>
    products.filter((p) => !p.isDeleted && p.sellPrice > 0).map((p) => ({
      product: p,
      physicalStock: null,
      difference: 0,
    }))
  );
  const [submitted, setSubmitted] = useState(false);

  const updatePhysicalStock = (productId: string, value: number | null) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, physicalStock: value, difference: value !== null ? value - item.product.currentStock : 0 }
          : item
      )
    );
  };

  const filteredItems = useMemo(() => {
    if (filter === 'difference') return items.filter((i) => i.physicalStock !== null && i.difference !== 0);
    if (filter === 'match') return items.filter((i) => i.physicalStock !== null && i.difference === 0);
    return items;
  }, [items, filter]);

  const getSupplierName = (id: string) => suppliers.find((s) => s.id === id)?.name || '-';

  const handleSubmit = () => {
    setSubmitted(true);
    addToast('success', 'Stock Opname Submitted', 'Menunggu approval dari manager');
  };

  const handleApprove = () => {
    addToast('success', 'Stock Opname Approved', 'Data stok telah diperbarui');
    setSubmitted(false);
  };

  const tabs = [
    { id: 'all', label: 'Semua', count: items.length },
    { id: 'difference', label: 'Ada Selisih', count: items.filter((i) => i.physicalStock !== null && i.difference !== 0).length },
    { id: 'match', label: 'Match', count: items.filter((i) => i.physicalStock !== null && i.difference === 0).length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Stock Opname</h1>
          <p className="text-sm text-slate-500">Bandingkan stok sistem dengan stok fisik</p>
        </div>
        <div className="flex gap-2">
          {!submitted ? (
            <GlassButton variant="primary" onClick={handleSubmit}>
              <Save size={16} />
              Submit for Approval
            </GlassButton>
          ) : (
            <GlassButton variant="success" onClick={handleApprove}>
              <CheckCircle size={16} />
              Approve (Manager)
            </GlassButton>
          )}
        </div>
      </div>

      {submitted && (
        <GlassCard className="border-warning/30 py-3 px-4">
          <div className="flex items-center gap-2">
            <ClipboardCheck size={18} className="text-orange-400" />
            <p className="text-sm text-orange-300">Stock Opname telah disubmit, menunggu approval manager</p>
          </div>
        </GlassCard>
      )}

      <GlassTabs tabs={tabs} activeTab={filter} onChange={setFilter} />

      {/* Table */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">SKU</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Produk</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Supplier</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Stok Sistem</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Stok Fisik</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Selisih</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredItems.map((item) => (
                <tr key={item.product.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-sm text-slate-500">{item.product.sku}</td>
                  <td className="px-4 py-3 text-sm text-slate-800 font-medium">{item.product.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-500">{getSupplierName(item.product.supplierId)}</td>
                  <td className="px-4 py-3 text-sm text-slate-800 text-center font-mono">{item.product.currentStock}</td>
                  <td className="px-4 py-3 text-center">
                    <input
                      type="number"
                      value={item.physicalStock ?? ''}
                      onChange={(e) => updatePhysicalStock(item.product.id, e.target.value ? Number(e.target.value) : null)}
                      disabled={submitted}
                      className="w-20 glass rounded-md px-3 py-1.5 text-sm text-slate-800 text-center focus:outline-none focus:ring-1 focus:ring-primary/50 disabled:opacity-50"
                      placeholder="-"
                    />
                  </td>
                  <td className={`px-4 py-3 text-sm text-center font-mono font-bold ${
                    item.physicalStock === null ? 'text-slate-300' : item.difference === 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {item.physicalStock !== null ? (item.difference > 0 ? `+${item.difference}` : item.difference) : '-'}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {item.physicalStock !== null ? (
                      item.difference === 0 ? (
                        <span className="inline-flex w-4 h-4 rounded-full bg-green-500" title="Match" />
                      ) : (
                        <span className="inline-flex w-4 h-4 rounded-full bg-red-500" title="Selisih" />
                      )
                    ) : (
                      <span className="inline-flex w-4 h-4 rounded-full bg-white/20" title="Belum diinput" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
