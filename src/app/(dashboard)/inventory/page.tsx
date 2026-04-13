'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassTable } from '@/components/ui/GlassTable';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useAuthStore } from '@/stores/authStore';
import { useTenantSuppliers } from '@/hooks/useTenantData';
import { formatCurrency } from '@/lib/utils';
import { PRODUCT_CATEGORIES } from '@/lib/constants';
import { Search, Package, AlertTriangle, Eye, Edit3, Lock } from 'lucide-react';
import type { Product } from '@/types';

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [supplierFilter, setSupplierFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingStock, setEditingStock] = useState<{ id: string; stock: number } | null>(null);

  const products = useInventoryStore((s) => s.products);
  const updateStock = useInventoryStore((s) => s.updateStock);
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const suppliers = useTenantSuppliers();

  const canUpdate = hasPermission('inventory', 'update');

  const filtered = products.filter((p) => {
    if (p.isDeleted) return false;
    if (p.sellPrice === 0) return false;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
    const matchSupplier = supplierFilter === 'all' || p.supplierId === supplierFilter;
    return matchSearch && matchCategory && matchSupplier;
  });

  const getSupplierName = (id: string) => suppliers.find((s) => s.id === id)?.name || '-';
  const getSupplierOrigin = (id: string) => suppliers.find((s) => s.id === id)?.origin || '-';

  const handleSaveStock = () => {
    if (editingStock) {
      const product = products.find((p) => p.id === editingStock.id);
      if (product) {
        const diff = editingStock.stock - product.currentStock;
        updateStock(editingStock.id, diff);
      }
      setEditingStock(null);
    }
  };

  const columns = [
    { key: 'sku', header: 'SKU' },
    { key: 'name', header: 'Nama Produk', render: (p: Product) => <span className="font-medium">{p.name}</span> },
    { key: 'category', header: 'Kategori', render: (p: Product) => <GlassBadge>{p.category}</GlassBadge> },
    { key: 'supplierId', header: 'Supplier', render: (p: Product) => getSupplierName(p.supplierId) },
    {
      key: 'currentStock', header: 'Stok', render: (p: Product) => (
        <span className={p.currentStock <= p.minStock ? 'text-red-400 font-bold' : ''}>
          {p.currentStock} {p.currentStock <= p.minStock && <AlertTriangle size={12} className="inline ml-1" />}
        </span>
      ),
    },
    { key: 'minStock', header: 'Min Stok' },
    { key: 'sellPrice', header: 'Harga Jual', render: (p: Product) => formatCurrency(p.sellPrice) },
    {
      key: 'actions', header: '', render: (p: Product) => (
        <div className="flex gap-1">
          <button onClick={(e) => { e.stopPropagation(); setSelectedProduct(p); }} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800"><Eye size={14} /></button>
          {canUpdate && (
            <button onClick={(e) => { e.stopPropagation(); setEditingStock({ id: p.id, stock: p.currentStock }); }} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800"><Edit3 size={14} /></button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Inventory</h1>
          <p className="text-sm text-slate-500">Manage products and stock</p>
        </div>
        <div className="flex items-center gap-2">
          <GlassBadge variant="primary">{filtered.length} products</GlassBadge>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Cari SKU atau nama produk..." value={search} onChange={(e) => setSearch(e.target.value)} className="glass rounded-lg pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-white/40 w-full focus:outline-none focus:ring-2 focus:ring-primary/50" />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="glass rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none appearance-none pr-8">
          <option value="all" className="bg-slate-800">All Categories</option>
          {PRODUCT_CATEGORIES.map((c) => <option key={c} value={c} className="bg-slate-800">{c}</option>)}
        </select>
        <select value={supplierFilter} onChange={(e) => setSupplierFilter(e.target.value)} className="glass rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none appearance-none pr-8">
          <option value="all" className="bg-slate-800">All Suppliers</option>
          {suppliers.map((s) => <option key={s.id} value={s.id} className="bg-slate-800">{s.name}</option>)}
        </select>
      </div>

      {/* Permission notice for read-only */}
      {!canUpdate && (
        <GlassCard className="border-warning/30 py-3 px-4">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-orange-400" />
            <p className="text-sm text-orange-300">Mode Read-Only: Anda tidak memiliki izin untuk mengedit inventory</p>
          </div>
        </GlassCard>
      )}

      {/* Table */}
      <GlassTable<Product> columns={columns} data={filtered} keyExtractor={(p) => p.id} onRowClick={(p) => setSelectedProduct(p)} />

      {/* Product Detail Modal */}
      <GlassModal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} title="Detail Produk" size="lg">
        {selectedProduct && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <div><p className="text-xs text-slate-500">SKU</p><p className="text-sm text-slate-800 font-medium">{selectedProduct.sku}</p></div>
                <div><p className="text-xs text-slate-500">Nama Produk</p><p className="text-sm text-slate-800 font-medium">{selectedProduct.name}</p></div>
                <div><p className="text-xs text-slate-500">Kategori</p><GlassBadge>{selectedProduct.category}</GlassBadge></div>
                <div><p className="text-xs text-slate-500">Unit</p><p className="text-sm text-slate-800">{selectedProduct.unit}</p></div>
              </div>
              <div className="space-y-3">
                <div><p className="text-xs text-slate-500">Harga Beli</p><p className="text-sm text-slate-800">{formatCurrency(selectedProduct.costPrice)}</p></div>
                <div><p className="text-xs text-slate-500">Harga Jual</p><p className="text-sm text-slate-800 font-bold">{formatCurrency(selectedProduct.sellPrice)}</p></div>
                <div><p className="text-xs text-slate-500">Stok Saat Ini</p><p className={`text-sm font-bold ${selectedProduct.currentStock <= selectedProduct.minStock ? 'text-red-400' : 'text-green-400'}`}>{selectedProduct.currentStock}</p></div>
                <div><p className="text-xs text-slate-500">Min Stok</p><p className="text-sm text-slate-800">{selectedProduct.minStock}</p></div>
              </div>
            </div>
            <div className="glass rounded-lg p-4">
              <h3 className="text-sm font-semibold text-slate-800 mb-2">Supplier Info</h3>
              <p className="text-sm text-slate-800/70">{getSupplierName(selectedProduct.supplierId)}</p>
              <p className="text-xs text-slate-500">Origin: {getSupplierOrigin(selectedProduct.supplierId)}</p>
            </div>
            {selectedProduct.expiryDate && (
              <div className="glass rounded-lg p-4">
                <p className="text-xs text-slate-500">Expiry Date</p>
                <p className="text-sm text-slate-800">{selectedProduct.expiryDate}</p>
              </div>
            )}
          </div>
        )}
      </GlassModal>

      {/* Edit Stock Modal - Only show if has update permission */}
      {canUpdate && (
        <GlassModal isOpen={!!editingStock} onClose={() => setEditingStock(null)} title="Edit Stock" size="sm">
          {editingStock && (
            <div className="space-y-4">
              <GlassInput label="Stock Baru" type="number" value={editingStock.stock} onChange={(e) => setEditingStock({ ...editingStock, stock: Number(e.target.value) })} />
              <div className="flex gap-2">
                <GlassButton variant="primary" className="flex-1" onClick={handleSaveStock}>Save</GlassButton>
                <GlassButton className="flex-1" onClick={() => setEditingStock(null)}>Cancel</GlassButton>
              </div>
            </div>
          )}
        </GlassModal>
      )}
    </div>
  );
}
