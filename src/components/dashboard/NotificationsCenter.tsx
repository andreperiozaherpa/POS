'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Bell, AlertTriangle, Package, Users, CheckCircle, XCircle, Clock } from 'lucide-react';

interface Notification {
  id: string;
  type: 'low_stock' | 'member' | 'attendance' | 'production' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface NotificationsCenterProps {
  lowStockCount?: number;
  newMembersThisMonth?: number;
  absentToday?: number;
  productionAlerts?: number;
}

export function NotificationsCenter({ 
  lowStockCount = 0, 
  newMembersThisMonth = 0, 
  absentToday = 0,
  productionAlerts = 0,
}: NotificationsCenterProps) {
  const notifications: Notification[] = [
    ...(lowStockCount > 0 ? [{
      id: '1',
      type: 'low_stock' as const,
      title: 'Low Stock Alert',
      message: `${lowStockCount} product(s) running low`,
      time: 'Now',
      read: false,
    }] : []),
    ...(newMembersThisMonth > 0 ? [{
      id: '2',
      type: 'member' as const,
      title: 'New Members',
      message: `${newMembersThisMonth} new member(s) this month`,
      time: 'Today',
      read: false,
    }] : []),
    ...(absentToday > 0 ? [{
      id: '3',
      type: 'attendance' as const,
      title: 'Attendance Alert',
      message: `${absentToday} employee(s) absent today`,
      time: 'Today',
      read: false,
    }] : []),
    ...(productionAlerts > 0 ? [{
      id: '4',
      type: 'production' as const,
      title: 'Production Alert',
      message: `${productionAlerts} order(s) need attention`,
      time: 'Today',
      read: false,
    }] : []),
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'low_stock': return Package;
      case 'member': return Users;
      case 'attendance': return Clock;
      case 'production': return AlertTriangle;
      default: return Bell;
    }
  };

  const getColor = (type: Notification['type']) => {
    switch (type) {
      case 'low_stock': return 'text-orange-500 bg-orange-500/10';
      case 'member': return 'text-purple-500 bg-purple-500/10';
      case 'attendance': return 'text-red-500 bg-red-500/10';
      case 'production': return 'text-yellow-500 bg-yellow-500/10';
      default: return 'text-slate-500 bg-slate-500/10';
    }
  };

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800">Notifications</h3>
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-slate-400" />
          {unreadCount > 0 && (
            <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </div>
      </div>
      
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-6">
            <CheckCircle size={32} className="mx-auto text-green-400 mb-2" />
            <p className="text-sm text-slate-500">All caught up!</p>
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const colorClass = getColor(notification.type);
            
            return (
              <div 
                key={notification.id} 
                className={`flex items-start gap-3 p-3 rounded-lg ${!notification.read ? 'bg-slate-50' : ''}`}
              >
                <div className={`p-2 rounded-lg ${colorClass}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{notification.title}</p>
                  <p className="text-xs text-slate-500 truncate">{notification.message}</p>
                  <p className="text-xs text-slate-400 mt-1">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                )}
              </div>
            );
          })
        )}
      </div>
    </GlassCard>
  );
}
