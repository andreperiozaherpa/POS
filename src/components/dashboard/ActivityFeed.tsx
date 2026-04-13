'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Activity, Plus, Edit, Trash2, LogIn, ShoppingCart, Package } from 'lucide-react';

interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  timestamp: string;
}

interface ActivityFeedProps {
  logs: AuditLog[];
}

const actionConfig: Record<string, { icon: typeof Plus; color: string; label: string }> = {
  CREATE: { icon: Plus, color: 'text-green-500', label: 'Created' },
  UPDATE: { icon: Edit, color: 'text-blue-500', label: 'Updated' },
  DELETE: { icon: Trash2, color: 'text-red-500', label: 'Deleted' },
  LOGIN: { icon: LogIn, color: 'text-purple-500', label: 'Logged in' },
};

const resourceConfig: Record<string, { icon: typeof Package; color: string }> = {
  Transaction: { icon: ShoppingCart, color: 'text-orange-500' },
  Product: { icon: Package, color: 'text-blue-500' },
  Member: { icon: Package, color: 'text-purple-500' },
  Inventory: { icon: Package, color: 'text-green-500' },
  Auth: { icon: LogIn, color: 'text-slate-500' },
};

export function ActivityFeed({ logs }: ActivityFeedProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor(diff / 60000);

    if (hours > 24) {
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    }
    if (hours > 0) {
      return `${hours}h ago`;
    }
    if (minutes > 0) {
      return `${minutes}m ago`;
    }
    return 'Just now';
  };

  const sortedLogs = [...logs]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 8);

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800">Recent Activities</h3>
        <Activity size={18} className="text-slate-400" />
      </div>
      <div className="space-y-3">
        {sortedLogs.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No recent activities</p>
        ) : (
          sortedLogs.map((log) => {
            const config = actionConfig[log.action] || { icon: Activity, color: 'text-slate-500', label: log.action };
            const ResourceIcon = config.icon;
            const resourceConfigData = resourceConfig[log.resource] || { icon: Package, color: 'text-slate-500' };
            const ResourceIconType = resourceConfigData.icon;

            return (
              <div key={log.id} className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-slate-100`}>
                  <ResourceIcon size={14} className={resourceConfigData.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
                    <span className="text-xs text-slate-500">{log.resource}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{formatTime(log.timestamp)}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </GlassCard>
  );
}
