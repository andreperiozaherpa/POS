'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { formatCurrency } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  currentStock: number;
  category: string;
}

interface TopProductsProps {
  products: Product[];
}

export function TopProducts({ products }: TopProductsProps) {
  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Top Selling Products</h3>
      <div className="space-y-3">
        {products.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No sales data yet</p>
        ) : (
          products.map((product, index) => (
            <div
              key={product.id}
              className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF5F00] to-[#FFC300] flex items-center justify-center text-white text-xs font-bold">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800 truncate max-w-[150px]">{product.name}</p>
                  <p className="text-xs text-slate-400">{product.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-800">{formatCurrency(product.price)}</p>
                <GlassBadge variant={product.currentStock < 10 ? 'error' : 'success'}>
                  Stock: {product.currentStock}
                </GlassBadge>
              </div>
            </div>
          ))
        )}
      </div>
    </GlassCard>
  );
}
