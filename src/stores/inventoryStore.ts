import { create } from 'zustand';
import type { Product, StockMovement, StockOpnameSession } from '@/types';
import { allProducts } from '@/data/dummy-data';
import { generateId } from '@/lib/utils';

interface InventoryState {
  // All products (unfiltered) - for internal use
  _allProducts: Product[];
  // Current tenant's products (filtered)
  products: Product[];
  stockMovements: StockMovement[];
  stockOpnameSessions: StockOpnameSession[];
  // Actions
  updateStock: (productId: string, quantity: number) => void;
  addStockMovement: (movement: Omit<StockMovement, 'id'>) => void;
  addStockOpnameSession: (session: Omit<StockOpnameSession, 'id'>) => void;
  updateOpnameStatus: (sessionId: string, status: StockOpnameSession['status']) => void;
  getLowStockProducts: () => Product[];
  deleteProduct: (productId: string) => void;
  restoreProduct: (productId: string) => void;
  // Tenant filter
  setTenantFilter: (tenantId: string | null) => void;
  // Get products by tenant
  getProductsByTenant: (tenantId: string) => Product[];
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  // Store all products internally
  _allProducts: [...allProducts],
  // Initialize as empty - will be populated by setTenantFilter
  products: [],
  stockMovements: [],
  stockOpnameSessions: [],

  updateStock: (productId, quantity) => {
    set((state) => ({
      _allProducts: state._allProducts.map((p) =>
        p.id === productId ? { ...p, currentStock: p.currentStock + quantity } : p
      ),
      products: state.products.map((p) =>
        p.id === productId ? { ...p, currentStock: p.currentStock + quantity } : p
      ),
    }));
  },

  addStockMovement: (movement) => {
    const newMovement = { ...movement, id: generateId() };
    set((state) => ({ stockMovements: [...state.stockMovements, newMovement] }));

    // Auto-update stock
    const qty = movement.type === 'out' ? -movement.quantity : movement.quantity;
    get().updateStock(movement.productId, qty);
  },

  addStockOpnameSession: (session) => {
    set((state) => ({
      stockOpnameSessions: [...state.stockOpnameSessions, { ...session, id: generateId() }],
    }));
  },

  updateOpnameStatus: (sessionId, status) => {
    set((state) => ({
      stockOpnameSessions: state.stockOpnameSessions.map((s) =>
        s.id === sessionId ? { ...s, status } : s
      ),
    }));
  },

  getLowStockProducts: () => {
    return get().products.filter((p) => !p.isDeleted && p.currentStock <= p.minStock);
  },

  deleteProduct: (productId) => {
    set((state) => ({
      _allProducts: state._allProducts.map((p) =>
        p.id === productId ? { ...p, isDeleted: true } : p
      ),
      products: state.products.map((p) =>
        p.id === productId ? { ...p, isDeleted: true } : p
      ),
    }));
  },

  restoreProduct: (productId) => {
    set((state) => ({
      _allProducts: state._allProducts.map((p) =>
        p.id === productId ? { ...p, isDeleted: false } : p
      ),
      products: state.products.map((p) =>
        p.id === productId ? { ...p, isDeleted: false } : p
      ),
    }));
  },

  setTenantFilter: (tenantId) => {
    if (!tenantId) {
      set({ products: [] });
      return;
    }
    
    const filteredProducts = get()._allProducts.filter(
      (p) => p.tenantId === tenantId && !p.isDeleted
    );
    set({ products: filteredProducts });
  },

  getProductsByTenant: (tenantId) => {
    return get()._allProducts.filter((p) => p.tenantId === tenantId && !p.isDeleted);
  },
}));
