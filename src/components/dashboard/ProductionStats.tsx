'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Factory, Package, AlertCircle, CheckCircle } from 'lucide-react';

interface ProductionOrder {
  id: string;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
}

interface ProductionStatsProps {
  orders: ProductionOrder[];
}

export function ProductionStats({ orders }: ProductionStatsProps) {
  const totalOrders = orders.length;
  const activeOrders = orders.filter(o => o.status === 'in-progress').length;
  const plannedOrders = orders.filter(o => o.status === 'planned').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;

  const variantMap = {
    'in-progress': 'warning' as const,
    'planned': 'default' as const,
    'completed': 'success' as const,
    'cancelled': 'error' as const,
  };

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Production Status</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Factory size={18} className="text-orange-500" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Orders</p>
              <p className="text-xl font-bold text-slate-800">{totalOrders}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-3 rounded-lg bg-yellow-50">
            <Package size={18} className="mx-auto text-yellow-500 mb-1" />
            <p className="text-lg font-bold text-yellow-600">{plannedOrders}</p>
            <p className="text-xs text-yellow-600">Planned</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-blue-50">
            <Factory size={18} className="mx-auto text-blue-500 mb-1" />
            <p className="text-lg font-bold text-blue-600">{activeOrders}</p>
            <p className="text-xs text-blue-600">In Progress</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-green-50">
            <CheckCircle size={18} className="mx-auto text-green-500 mb-1" />
            <p className="text-lg font-bold text-green-600">{completedOrders}</p>
            <p className="text-xs text-green-600">Completed</p>
          </div>
        </div>

        {activeOrders > 0 && (
          <GlassBadge variant="warning" className="w-full justify-center py-2">
            <AlertCircle size={14} className="mr-1" />
            {activeOrders} order(s) in production
          </GlassBadge>
        )}
      </div>
    </GlassCard>
  );
}
