'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Package, AlertTriangle, XCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  currentStock: number;
}

interface InventoryOverviewProps {
  products: Product[];
}

export function InventoryOverview({ products }: InventoryOverviewProps) {
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.currentStock > 0 && p.currentStock < 10).length;
  const outOfStock = products.filter((p) => p.currentStock === 0).length;
  const inStock = products.filter((p) => p.currentStock >= 10).length;

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Inventory Overview</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Package size={18} className="text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Products</p>
              <p className="text-xl font-bold text-slate-800">{totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-3 rounded-lg bg-green-50">
            <p className="text-lg font-bold text-green-600">{inStock}</p>
            <p className="text-xs text-green-600">In Stock</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-orange-50">
            <p className="text-lg font-bold text-orange-600">{lowStock}</p>
            <p className="text-xs text-orange-600">Low</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-red-50">
            <p className="text-lg font-bold text-red-600">{outOfStock}</p>
            <p className="text-xs text-red-600">Empty</p>
          </div>
        </div>

        {outOfStock > 0 && (
          <GlassBadge variant="error" className="w-full justify-center py-2">
            <XCircle size={14} className="mr-1" />
            {outOfStock} products out of stock
          </GlassBadge>
        )}
      </div>
    </GlassCard>
  );
}
