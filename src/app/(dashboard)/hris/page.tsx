'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { useAuthStore } from '@/stores/authStore';
import { useTenantEmployees, useTenantAttendances } from '@/hooks/useTenantData';
import { Users, UserCheck, UserX, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HRISPage() {
  const { currentTenant } = useAuthStore();
  const tenantEmployees = useTenantEmployees();
  const tenantAttendances = useTenantAttendances();

  const activeEmployees = tenantEmployees.filter((e) => e.status === 'active' && !e.isDeleted).length;
  const today = new Date().toISOString().slice(0, 10);
  const todayAttendance = tenantAttendances.filter((a) => a.date === today);
  const presentToday = todayAttendance.filter((a) => a.status === 'present').length;
  const lateToday = todayAttendance.filter((a) => a.status === 'late').length;

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-white/50">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">HRIS Dashboard</h1>
        <p className="text-sm text-white/50">
          Human Resource Information System - {currentTenant.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10"><Users size={24} className="text-blue-400" /></div>
          <div><p className="text-xs text-white/50">Total Karyawan</p><p className="text-xl font-bold text-white">{tenantEmployees.length}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10"><UserCheck size={24} className="text-green-400" /></div>
          <div><p className="text-xs text-white/50">Aktif</p><p className="text-xl font-bold text-white">{activeEmployees}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10"><Clock size={24} className="text-green-400" /></div>
          <div><p className="text-xs text-white/50">Hadir Hari Ini</p><p className="text-xl font-bold text-white">{presentToday}</p></div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-500/10"><Clock size={24} className="text-orange-400" /></div>
          <div><p className="text-xs text-white/50">Terlambat</p><p className="text-xl font-bold text-white">{lateToday}</p></div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { href: '/hris/employees', icon: Users, label: 'Employees', desc: 'Kelola data karyawan', color: 'text-blue-400' },
          { href: '/hris/shifts', icon: Clock, label: 'Shifts', desc: 'Jadwal shift karyawan', color: 'text-purple-400' },
          { href: '/hris/attendance', icon: UserCheck, label: 'Attendance', desc: 'Log kehadiran', color: 'text-green-400' },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <GlassCard hover className="flex items-center gap-3">
              <item.icon size={20} className={item.color} />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-white/40">{item.desc}</p>
              </div>
              <ArrowRight size={16} className="text-white/30" />
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
