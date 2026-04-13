'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { useInventoryStore } from '@/stores/inventoryStore';
import { usePOSStore } from '@/stores/posStore';
import { formatCurrency } from '@/lib/utils';
import { PRODUCT_CATEGORIES } from '@/lib/constants';
import { Search, ShoppingCart, AlertTriangle } from 'lucide-react';
import type { Product } from '@/types';

export function ProductGrid() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const products = useInventoryStore((s) => s.products);
  const addToCart = usePOSStore((s) => s.addToCart);

  const filteredProducts = products.filter((p) => {
    if (p.isDeleted) return false;
    if (p.sellPrice === 0) return false; // exclude raw materials
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || p.category === category;
    return matchSearch && matchCategory;
  });

  const handleAddToCart = (product: Product) => {
    if (product.currentStock <= 0) return;
    addToCart({
      productId: product.id,
      productName: product.name,
      price: product.sellPrice,
      quantity: 1,
      discount: 0,
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search & Filter */}
      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Cari produk atau SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 w-full focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="glass rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none pr-8 bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_6px_center] bg-no-repeat"
        >
          <option value="all" className="bg-white">All Categories</option>
          {PRODUCT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="bg-white">{cat}</option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {filteredProducts.map((product) => (
            <GlassCard
              key={product.id}
              hover
              className="p-4 flex flex-col gap-2 relative"
              onClick={() => handleAddToCart(product)}
            >
              {/* Stock alert */}
              {product.currentStock <= product.minStock && product.currentStock > 0 && (
                <div className="absolute top-2 right-2">
                  <AlertTriangle size={14} className="text-orange-500" />
                </div>
              )}
              {product.currentStock <= 0 && (
                <div className="absolute inset-0 bg-black/30 rounded-2xl flex items-center justify-center">
                  <GlassBadge variant="error">Habis</GlassBadge>
                </div>
              )}

              {/* Product Image Placeholder */}
              <div className="w-full h-20 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <ShoppingCart size={24} className="text-white/40" />
              </div>

              {/* Product Info */}
              <div>
                <p className="text-sm font-medium text-slate-800 truncate">{product.name}</p>
                <p className="text-xs text-slate-500">{product.sku}</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-sm font-bold text-primary">{formatCurrency(product.sellPrice)}</p>
                <p className="text-xs text-slate-500">Stok: {product.currentStock}</p>
              </div>
            </GlassCard>
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
            Tidak ada produk ditemukan
          </div>
        )}
      </div>
    </div>
  );
}
