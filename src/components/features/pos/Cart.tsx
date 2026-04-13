'use client';

import { usePOSStore } from '@/stores/posStore';
import { useAuthStore } from '@/stores/authStore';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { formatCurrency } from '@/lib/utils';
import { Minus, Plus, Trash2, ShoppingCart, Lock } from 'lucide-react';

interface CartProps {
  onCheckout: () => void;
}

export function Cart({ onCheckout }: CartProps) {
  const cart = usePOSStore((s) => s.cart);
  const selectedMember = usePOSStore((s) => s.selectedMember);
  const discount = usePOSStore((s) => s.discount);
  const updateQuantity = usePOSStore((s) => s.updateQuantity);
  const removeFromCart = usePOSStore((s) => s.removeFromCart);
  const setDiscount = usePOSStore((s) => s.setDiscount);
  const getSubtotal = usePOSStore((s) => s.getSubtotal);
  const getTierDiscount = usePOSStore((s) => s.getTierDiscount);
  const getTotal = usePOSStore((s) => s.getTotal);
  const getPointsEarned = usePOSStore((s) => s.getPointsEarned);
  const clearCart = usePOSStore((s) => s.clearCart);
  const hasPermission = useAuthStore((s) => s.hasPermission);

  const canCreateTransaction = hasPermission('pos', 'create');

  const subtotal = getSubtotal();
  const tierDisc = getTierDiscount();
  const total = getTotal();
  const pointsEarned = getPointsEarned();

  return (
    <div className="flex flex-col h-full glass-dark rounded-2xl">
      {/* Cart Header */}
      <div className="px-4 py-3 border-b border-slate-200/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart size={18} className="text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-800">CART</h2>
          {cart.length > 0 && (
            <GlassBadge variant="primary">{cart.length}</GlassBadge>
          )}
        </div>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs text-red-500 hover:text-red-600 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <ShoppingCart size={40} className="mb-2" />
            <p className="text-sm">Keranjang kosong</p>
            <p className="text-xs mt-1">Pilih produk untuk memulai</p>
          </div>
        ) : (
          <div className="space-y-2">
            {cart.map((item) => (
              <div key={item.productId} className="glass rounded-xl p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{item.productName}</p>
                    <p className="text-xs text-slate-500">{formatCurrency(item.price)} / item</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-1 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-white/30 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm font-medium text-slate-800 w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-white/30 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{formatCurrency(item.total)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Member Info */}
      {selectedMember && (
        <div className="px-4 py-2 border-t border-slate-200/50">
          <div className="glass rounded-xl p-2 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Member</p>
              <p className="text-sm font-medium text-slate-800">{selectedMember.name}</p>
            </div>
            <GlassBadge variant="info">{selectedMember.tier}</GlassBadge>
          </div>
        </div>
      )}

      {/* Discount Input */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-600 shrink-0">Diskon Manual:</label>
          <input
            type="number"
            value={discount || ''}
            onChange={(e) => setDiscount(Number(e.target.value) || 0)}
            placeholder="0"
            className="glass rounded-lg px-3 py-1.5 text-sm text-slate-800 w-full focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Totals */}
      <div className="px-4 py-3 border-t border-slate-200/50 space-y-1.5">
        <div className="flex justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        {tierDisc > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Diskon Tier ({selectedMember?.tier})</span>
            <span>-{formatCurrency(tierDisc)}</span>
          </div>
        )}
        {discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Diskon Manual</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-lg font-bold text-slate-800 pt-2 border-t border-slate-200/50">
          <span>TOTAL</span>
          <span>{formatCurrency(total)}</span>
        </div>
        {selectedMember && pointsEarned > 0 && (
          <div className="flex justify-between text-xs text-primary">
            <span>Poin yang didapat</span>
            <span>+{pointsEarned} poin</span>
          </div>
        )}
      </div>

      {/* Checkout Button - Only show if has create permission */}
      <div className="px-4 py-3">
        {canCreateTransaction ? (
          <GlassButton
            variant="primary"
            size="lg"
            className="w-full"
            disabled={cart.length === 0}
            onClick={onCheckout}
          >
            <ShoppingCart size={18} />
            CHECKOUT
          </GlassButton>
        ) : (
          <div className="glass rounded-xl p-3 text-center">
            <Lock size={16} className="mx-auto text-slate-400 mb-1" />
            <p className="text-xs text-slate-500">Anda tidak memiliki izin untuk membuat transaksi</p>
          </div>
        )}
      </div>
    </div>
  );
}
