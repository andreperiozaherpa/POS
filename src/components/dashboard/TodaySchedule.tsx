'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Calendar, Clock, Package, Factory, ShoppingCart } from 'lucide-react';

interface ScheduleItem {
  id: string;
  type: 'shift' | 'production' | 'delivery' | 'meeting';
  title: string;
  time?: string;
  status: 'upcoming' | 'in-progress' | 'completed';
}

interface TodayScheduleProps {
  shifts?: { id: string; startTime: string; endTime: string; type: string }[];
  productionOrders?: { id: string; status: string }[];
}

export function TodaySchedule({ shifts = [], productionOrders = [] }: TodayScheduleProps) {
  const scheduleItems: ScheduleItem[] = [
    ...shifts.map(s => ({
      id: s.id,
      type: 'shift' as const,
      title: `${s.type.charAt(0).toUpperCase() + s.type.slice(1)} Shift`,
      time: `${s.startTime} - ${s.endTime}`,
      status: 'upcoming' as const,
    })),
    ...productionOrders
      .filter(po => po.status === 'in-progress' || po.status === 'planned')
      .map(po => ({
        id: po.id,
        type: 'production' as const,
        title: `Production Order #${po.id.slice(-4)}`,
        status: po.status === 'in-progress' ? 'in-progress' as const : 'upcoming' as const,
      })),
  ];

  const getIcon = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'shift': return Clock;
      case 'production': return Factory;
      case 'delivery': return Package;
      default: return Calendar;
    }
  };

  const getStatusColor = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'in-progress': return 'warning';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  const today = new Date();
  const formattedDate = today.toLocaleDateString('id-ID', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  });

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800">Today Schedule</h3>
        <Calendar size={18} className="text-slate-400" />
      </div>

      <p className="text-xs text-slate-500 mb-4">{formattedDate}</p>

      <div className="space-y-3">
        {scheduleItems.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">No scheduled items for today</p>
        ) : (
          scheduleItems.map((item) => {
            const Icon = getIcon(item.type);
            
            return (
              <div 
                key={item.id} 
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  item.status === 'in-progress' ? 'border-orange-200 bg-orange-50/50' : 'border-slate-100'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  item.status === 'in-progress' ? 'bg-orange-100' : 'bg-slate-100'
                }`}>
                  <Icon size={16} className={item.status === 'in-progress' ? 'text-orange-500' : 'text-slate-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{item.title}</p>
                  {item.time && (
                    <p className="text-xs text-slate-500">{item.time}</p>
                  )}
                </div>
                <GlassBadge variant={getStatusColor(item.status)}>
                  {item.status === 'in-progress' ? 'In Progress' : item.status === 'completed' ? 'Done' : 'Upcoming'}
                </GlassBadge>
              </div>
            );
          })
        )}
      </div>
    </GlassCard>
  );
}
