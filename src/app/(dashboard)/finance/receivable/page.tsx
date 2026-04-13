'use client';

import { useState } from 'react';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassInput } from '@/components/ui/GlassInput';
import { useTenantReceivables } from '@/hooks/useTenantData';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatCurrency, formatDate } from '@/lib/utils';
import { AlertTriangle, DollarSign } from 'lucide-react';
import type { Receivable } from '@/types';

export default function ReceivablePage() {
  const tenantReceivables = useTenantReceivables();
  const [receivables, setReceivables] = useState<Receivable[]>([...tenantReceivables]);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const addToast = useNotificationStore((s) => s.addToast);

  const handlePay = () => {
    if (!payingId || !payAmount) return;
    const amount = Number(payAmount);
    setReceivables((prev) => prev.map((r) => {
      if (r.id !== payingId) return r;
      const newPaid = r.paidAmount + amount;
      const newStatus = newPaid >= r.amount ? 'paid' : 'partial';
      return { ...r, paidAmount: Math.min(newPaid, r.amount), status: newStatus };
    }));
    addToast('success', 'Payment Recorded', `Pembayaran ${formatCurrency(amount)} telah dicatat`);
    setPayingId(null);
    setPayAmount('');
  };

  const isOverdue = (dueDate: string) => new Date(dueDate) < new Date();
  const statusColors: Record<string, 'error' | 'warning' | 'success'> = { unpaid: 'error', partial: 'warning', paid: 'success' };
  const statusLabels: Record<string, string> = { unpaid: 'Belum Lunas', partial: 'Sebagian', paid: 'Lunas' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Accounts Receivable</h1>
        <p className="text-sm text-slate-800/50">Piutang dari customer</p>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Customer</th>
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
            {receivables.map((r) => (
              <tr key={r.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-800 font-medium">{r.customerName}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{r.invoiceNo}</td>
                <td className="px-4 py-3 text-sm text-slate-800 text-right">{formatCurrency(r.amount)}</td>
                <td className="px-4 py-3 text-sm text-slate-500 text-right">{formatCurrency(r.paidAmount)}</td>
                <td className="px-4 py-3 text-sm font-semibold text-blue-400 text-right">{formatCurrency(r.amount - r.paidAmount)}</td>
                <td className="px-4 py-3 text-sm">
                  <span className={isOverdue(r.dueDate) && r.status !== 'paid' ? 'text-red-400' : 'text-slate-500'}>
                    {formatDate(r.dueDate)}
                    {isOverdue(r.dueDate) && r.status !== 'paid' && <AlertTriangle size={12} className="inline ml-1" />}
                  </span>
                </td>
                <td className="px-4 py-3 text-center"><GlassBadge variant={statusColors[r.status]}>{statusLabels[r.status]}</GlassBadge></td>
                <td className="px-4 py-3 text-center">
                  {r.status !== 'paid' && (
                    <GlassButton size="sm" variant="primary" onClick={() => setPayingId(r.id)}>
                      <DollarSign size={12} /> Record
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
          <GlassInput label="Jumlah Bayar" type="number" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} placeholder="Masukkan jumlah..." />
          <GlassButton variant="success" className="w-full" onClick={handlePay} disabled={!payAmount}><DollarSign size={16} /> Record Payment</GlassButton>
        </div>
      </GlassModal>
    </div>
  );
}
