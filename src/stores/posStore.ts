import { create } from 'zustand';
import type { CartItem, Member, Transaction } from '@/types';
import { generateId, generateTransactionCode, calculatePointsEarned, getTierDiscount } from '@/lib/utils';

interface POSState {
  cart: CartItem[];
  selectedMember: Member | null;
  discount: number;
  addToCart: (item: Omit<CartItem, 'total'>) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setMember: (member: Member | null) => void;
  setDiscount: (discount: number) => void;
  getSubtotal: () => number;
  getTierDiscount: () => number;
  getTotal: () => number;
  getPointsEarned: () => number;
  checkout: (paymentMethod: 'cash' | 'card' | 'e-wallet', branchId: string, cashierId: string, tenantId: string) => Transaction;
  clearCart: () => void;
}

export const usePOSStore = create<POSState>((set, get) => ({
  cart: [],
  selectedMember: null,
  discount: 0,

  addToCart: (item) => {
    set((state) => {
      const existing = state.cart.find((c) => c.productId === item.productId);
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.productId === item.productId
              ? { ...c, quantity: c.quantity + 1, total: (c.quantity + 1) * c.price }
              : c
          ),
        };
      }
      return {
        cart: [...state.cart, { ...item, total: item.quantity * item.price }],
      };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((c) => c.productId !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((c) =>
        c.productId === productId ? { ...c, quantity, total: quantity * c.price } : c
      ),
    }));
  },

  setMember: (member) => set({ selectedMember: member }),
  setDiscount: (discount) => set({ discount }),

  getSubtotal: () => {
    return get().cart.reduce((sum, item) => sum + item.total, 0);
  },

  getTierDiscount: () => {
    const member = get().selectedMember;
    if (!member) return 0;
    const subtotal = get().getSubtotal();
    return subtotal * getTierDiscount(member.tier);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const tierDisc = get().getTierDiscount();
    const manualDisc = get().discount;
    return Math.max(0, subtotal - tierDisc - manualDisc);
  },

  getPointsEarned: () => {
    return calculatePointsEarned(get().getTotal());
  },

  checkout: (paymentMethod, branchId, cashierId, tenantId) => {
    const state = get();
    const transaction: Transaction = {
      id: generateId(),
      tenantId,
      code: generateTransactionCode(),
      date: new Date().toISOString(),
      branchId,
      cashierId,
      memberId: state.selectedMember?.id,
      items: state.cart.map((c) => ({
        productId: c.productId,
        quantity: c.quantity,
        price: c.price,
        discount: 0,
        total: c.total,
      })),
      subtotal: state.getSubtotal(),
      discount: state.getTierDiscount() + state.discount,
      total: state.getTotal(),
      paymentMethod,
      pointsEarned: state.getPointsEarned(),
      status: 'completed',
    };

    set({ cart: [], selectedMember: null, discount: 0 });
    return transaction;
  },

  clearCart: () => set({ cart: [], selectedMember: null, discount: 0 }),
}));
