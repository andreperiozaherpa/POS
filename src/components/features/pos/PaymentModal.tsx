'use client';

import { useState } from 'react';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { usePOSStore } from '@/stores/posStore';
import { useAuthStore } from '@/stores/authStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatCurrency } from '@/lib/utils';
import { REWARD_MILESTONES } from '@/lib/constants';
import { dummyTransactions, dummyMembers } from '@/data/dummy-data';
import { Banknote, CreditCard, Smartphone, CheckCircle } from 'lucide-react';
import type { Transaction } from '@/types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PaymentMethod = 'cash' | 'card' | 'e-wallet';

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [cashReceived, setCashReceived] = useState<number>(0);
  const [completedTrx, setCompletedTrx] = useState<Transaction | null>(null);

  const checkout = usePOSStore((s) => s.checkout);
  const getTotal = usePOSStore((s) => s.getTotal);
  const selectedMember = usePOSStore((s) => s.selectedMember);
  const getPointsEarned = usePOSStore((s) => s.getPointsEarned);
  const getUserDisplayName = useAuthStore((s) => s.getUserDisplayName);
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const currentBranchId = useTenantStore((s) => s.currentBranchId);
  const updateStock = useInventoryStore((s) => s.updateStock);
  const cart = usePOSStore((s) => s.cart);
  const addToast = useNotificationStore((s) => s.addToast);

  const total = getTotal();
  const pointsEarned = getPointsEarned();
  const change = cashReceived - total;

  const handlePayment = () => {
    if (method === 'cash' && cashReceived < total) return;

    // Deduct stock for each cart item
    cart.forEach((item) => {
      updateStock(item.productId, -item.quantity);
    });

    const trx = checkout(method, currentBranchId || 'br-1', getUserDisplayName() || 'user-1', currentTenant?.id || 'tenant-1');
    dummyTransactions.push(trx);

    // Update member points
    if (selectedMember && pointsEarned > 0) {
      const memberIdx = dummyMembers.findIndex((m) => m.id === selectedMember.id);
      if (memberIdx >= 0) {
        dummyMembers[memberIdx].points += pointsEarned;

        // Check reward milestones
        const newPoints = dummyMembers[memberIdx].points;
        const milestone = REWARD_MILESTONES.find(
          (m) => newPoints >= m.points && (newPoints - pointsEarned) < m.points
        );
        if (milestone) {
          setTimeout(() => {
            addToast('success', 'Reward Milestone!', `Selamat! ${selectedMember.name} berhak mendapat: ${milestone.reward}`, 8000);
          }, 1500);
        }
      }
    }

    setCompletedTrx(trx);
    addToast('success', 'Transaksi Berhasil', `${trx.code} - ${formatCurrency(trx.total)}`);
  };

  const handleClose = () => {
    setCompletedTrx(null);
    setCashReceived(0);
    setMethod('cash');
    onClose();
  };

  if (completedTrx) {
    return (
      <GlassModal isOpen={isOpen} onClose={handleClose} title="Transaksi Berhasil" size="sm">
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={36} className="text-green-500" />
          </div>
          <p className="text-xl font-bold text-slate-800 mb-1">{formatCurrency(completedTrx.total)}</p>
          <p className="text-sm text-slate-500 mb-4">{completedTrx.code}</p>

          {completedTrx.paymentMethod === 'cash' && cashReceived > 0 && (
            <div className="glass rounded-xl p-3 mb-4 text-left">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Uang Diterima</span>
                <span>{formatCurrency(cashReceived)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-green-600">
                <span>Kembalian</span>
                <span>{formatCurrency(cashReceived - completedTrx.total)}</span>
              </div>
            </div>
          )}

          {completedTrx.pointsEarned > 0 && (
            <div className="glass rounded-xl p-3 mb-4">
              <p className="text-xs text-slate-500">Poin didapat</p>
              <p className="text-lg font-bold text-primary">+{completedTrx.pointsEarned} poin</p>
            </div>
          )}

          <GlassButton variant="primary" className="w-full" onClick={handleClose}>
            Selesai
          </GlassButton>
        </div>
      </GlassModal>
    );
  }

  return (
    <GlassModal isOpen={isOpen} onClose={handleClose} title="Pembayaran" size="md">
      <div className="space-y-4">
        {/* Total */}
        <div className="text-center py-2">
          <p className="text-sm text-slate-500">Total Pembayaran</p>
          <p className="text-3xl font-bold text-slate-800">{formatCurrency(total)}</p>
        </div>

        {/* Payment Method */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">Metode Pembayaran</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'cash' as const, icon: Banknote, label: 'Cash' },
              { id: 'card' as const, icon: CreditCard, label: 'Card' },
              { id: 'e-wallet' as const, icon: Smartphone, label: 'E-Wallet' },
            ].map((pm) => (
              <button
                key={pm.id}
                onClick={() => setMethod(pm.id)}
                className={`glass rounded-xl p-4 flex flex-col items-center gap-2 transition-all ${
                  method === pm.id
                    ? 'ring-2 ring-primary bg-primary/20 text-slate-800'
                    : 'text-slate-600 hover:bg-white/30 hover:text-slate-700'
                }`}
              >
                <pm.icon size={24} />
                <span className="text-sm font-medium">{pm.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cash input */}
        {method === 'cash' && (
          <div>
            <GlassInput
              label="Uang Diterima"
              type="number"
              value={cashReceived || ''}
              onChange={(e) => setCashReceived(Number(e.target.value))}
              placeholder="Masukkan jumlah..."
            />
            {cashReceived > 0 && cashReceived >= total && (
              <div className="mt-2 glass rounded-xl p-3 flex justify-between">
                <span className="text-sm text-slate-600">Kembalian</span>
                <span className="text-sm font-bold text-green-600">{formatCurrency(change)}</span>
              </div>
            )}
            {/* Quick cash buttons */}
            <div className="grid grid-cols-4 gap-2 mt-2">
              {[total, Math.ceil(total / 50000) * 50000, Math.ceil(total / 100000) * 100000, Math.ceil(total / 100000) * 100000 + 100000].map((amount, i) => (
                <button
                  key={i}
                  onClick={() => setCashReceived(amount)}
                  className="glass rounded-lg py-2 text-xs text-slate-600 hover:text-slate-700 hover:bg-white/20 transition-colors"
                >
                  {formatCurrency(amount)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pay Button */}
        <GlassButton
          variant="success"
          size="lg"
          className="w-full"
          onClick={handlePayment}
          disabled={method === 'cash' && cashReceived < total}
        >
          {method === 'cash' ? (
            <>
              <Banknote size={18} />
              Bayar Cash
            </>
          ) : method === 'card' ? (
            <>
              <CreditCard size={18} />
              Bayar dengan Card
            </>
          ) : (
            <>
              <Smartphone size={18} />
              Bayar dengan E-Wallet
            </>
          )}
        </GlassButton>
      </div>
    </GlassModal>
  );
}
