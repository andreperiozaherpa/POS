'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { useTenantSuppliers, useTenantPayables } from '@/hooks/useTenantData';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CreditCard, AlertTriangle, DollarSign } from 'lucide-react';
import type { Payable } from '@/types';

export default function PayablePage() {
  const tenantPayables = useTenantPayables();
  const suppliers = useTenantSuppliers();
  const [payables, setPayables] = useState<Payable[]>([...tenantPayables]);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const addToast = useNotificationStore((s) => s.addToast);

  const getSupplierName = (id: string) => suppliers.find((s) => s.id === id)?.name || '-';

  const handlePay = () => {
    if (!payingId || !payAmount) return;
    const amount = Number(payAmount);
    setPayables((prev) => prev.map((p) => {
      if (p.id !== payingId) return p;
      const newPaid = p.paidAmount + amount;
      const newStatus = newPaid >= p.amount ? 'paid' : 'partial';
      return { ...p, paidAmount: Math.min(newPaid, p.amount), status: newStatus };
    }));
    addToast('success', 'Pembayaran Berhasil', `Pembayaran ${formatCurrency(amount)} telah dicatat`);
    setPayingId(null);
    setPayAmount('');
  };

  const isOverdue = (dueDate: string) => new Date(dueDate) < new Date();

  const statusColors: Record<string, 'error' | 'warning' | 'success'> = { unpaid: 'error', partial: 'warning', paid: 'success' };
  const statusLabels: Record<string, string> = { unpaid: 'Belum Lunas', partial: 'Sebagian', paid: 'Lunas' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Accounts Payable</h1>
        <p className="text-sm text-slate-800/50">Hutang kepada supplier</p>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Supplier</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Invoice</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Jumlah</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Dibayar</th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">Sisa</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Jatuh Tempo</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Status</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {payables.map((p) => (
              <tr key={p.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-800 font-medium">{getSupplierName(p.supplierId)}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{p.invoiceNo}</td>
                <td className="px-4 py-3 text-sm text-slate-800 text-right">{formatCurrency(p.amount)}</td>
                <td className="px-4 py-3 text-sm text-slate-500 text-right">{formatCurrency(p.paidAmount)}</td>
                <td className="px-4 py-3 text-sm font-semibold text-red-400 text-right">{formatCurrency(p.amount - p.paidAmount)}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={isOverdue(p.dueDate) && p.status !== 'paid' ? 'text-red-400' : 'text-slate-500'}>
                    {formatDate(p.dueDate)}
                    {isOverdue(p.dueDate) && p.status !== 'paid' && <AlertTriangle size={12} className="inline ml-1" />}
                  </span>
                </td>
                <td className="px-4 py-3 text-center"><GlassBadge variant={statusColors[p.status]}>{statusLabels[p.status]}</GlassBadge></td>
                <td className="px-4 py-3 text-center">
                  {p.status !== 'paid' && (
                    <GlassButton size="sm" variant="primary" onClick={() => setPayingId(p.id)}>
                      <DollarSign size={12} /> Bayar
                    </GlassButton>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <GlassModal isOpen={!!payingId} onClose={() => setPayingId(null)} title="Record Payment" size="sm">
        <div className="space-y-4">
          {payingId && (
            <>
              <p className="text-sm text-slate-500">Sisa: {formatCurrency((payables.find((p) => p.id === payingId)?.amount || 0) - (payables.find((p) => p.id === payingId)?.paidAmount || 0))}</p>
              <GlassInput label="Jumlah Bayar" type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} placeholder="Masukkan jumlah..." />
              <GlassButton variant="success" className="w-full" onClick={handlePay} disabled={!payAmount}>
                <DollarSign size={16} /> Bayar
              </GlassButton>
            </>
          )}
        </div>
      </GlassModal>
    </div>
  );
}
