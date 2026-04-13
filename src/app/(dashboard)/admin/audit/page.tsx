'use client';

import { useState } from 'react';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassModal } from '@/components/ui/GlassModal';
import { dummyAuditLogs, dummyUsers } from '@/data/dummy-data';
import { formatDateTime } from '@/lib/utils';
import { ScrollText, Eye } from 'lucide-react';
import type { AuditLog } from '@/types';
import { useAuthStore } from '@/stores/authStore';
import { useTenantUsers } from '@/hooks/useTenantData';

export default function AuditPage() {
  const [search, setSearch] = useState('');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const currentTenant = useAuthStore((s) => s.currentTenant);
  const tenantUsers = useTenantUsers();

  const getUserName = (id: string) => tenantUsers.find((u) => u.id === id)?.name || '-';

  const actionColors: Record<string, 'success' | 'primary' | 'warning' | 'error' | 'info'> = {
    create: 'success', read: 'info', update: 'warning', delete: 'error', approve: 'primary',
  };

  const tenantAuditLogs = dummyAuditLogs.filter((log) => !log.tenantId || log.tenantId === currentTenant?.id);
  const sorted = [...tenantAuditLogs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  const filtered = sorted.filter((log) => {
    if (!search) return true;
    const s = search.toLowerCase();
    return getUserName(log.userId).toLowerCase().includes(s) || log.action.includes(s) || log.resource.includes(s);
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Audit Log</h1>
          <p className="text-sm text-slate-500">Riwayat aktivitas user</p>
        </div>
      </div>

      <input
        type="text"
        placeholder="Filter by user, action, resource..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="glass rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder-white/40 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-primary/50"
      />

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Timestamp</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">User</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Action</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Resource</th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Resource ID</th>
              <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((log) => (
              <tr key={log.id} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-500">{formatDateTime(log.timestamp)}</td>
                <td className="px-4 py-3 text-sm text-slate-800 font-medium">{getUserName(log.userId)}</td>
                <td className="px-4 py-3 text-center"><GlassBadge variant={actionColors[log.action] || 'default'}>{log.action}</GlassBadge></td>
                <td className="px-4 py-3 text-sm text-slate-600 capitalize">{log.resource}</td>
                <td className="px-4 py-3 text-sm text-slate-400 font-mono">{log.resourceId}</td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => setSelectedLog(log)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-800">
                    <Eye size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <GlassModal isOpen={!!selectedLog} onClose={() => setSelectedLog(null)} title="Audit Detail" size="lg">
        {selectedLog && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-slate-500">User</p><p className="text-sm text-slate-800">{getUserName(selectedLog.userId)}</p></div>
              <div><p className="text-xs text-slate-500">Action</p><GlassBadge variant={actionColors[selectedLog.action]}>{selectedLog.action}</GlassBadge></div>
              <div><p className="text-xs text-slate-500">Resource</p><p className="text-sm text-slate-800 capitalize">{selectedLog.resource}</p></div>
              <div><p className="text-xs text-slate-500">Timestamp</p><p className="text-sm text-slate-800">{formatDateTime(selectedLog.timestamp)}</p></div>
            </div>
            {selectedLog.oldValue != null ? (
              <div className="glass rounded-lg p-4">
                <p className="text-xs text-slate-500 mb-2">Before</p>
                <pre className="text-xs text-red-300 whitespace-pre-wrap">{JSON.stringify(selectedLog.oldValue, null, 2) ?? ''}</pre>
              </div>
            ) : null}
            {selectedLog.newValue != null ? (
              <div className="glass rounded-lg p-4">
                <p className="text-xs text-slate-500 mb-2">After</p>
                <pre className="text-xs text-green-300 whitespace-pre-wrap">{JSON.stringify(selectedLog.newValue, null, 2) ?? ''}</pre>
              </div>
            ) : null}
          </div>
        )}
      </GlassModal>
    </div>
  );
}
