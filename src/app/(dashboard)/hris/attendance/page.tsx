'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { GlassInput } from '@/components/ui/GlassInput';
import { useTenantAttendances, useTenantEmployees } from '@/hooks/useTenantData';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { generateId } from '@/lib/utils';
import { Plus, UserCheck, Calendar, Users, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import type { Attendance } from '@/types';

export default function AttendancePage() {
  const { currentTenant } = useAuthStore();
  const tenantAttendances = useTenantAttendances();
  const tenantEmployees = useTenantEmployees();
  const addToast = useNotificationStore((s) => s.addToast);

  const [attendances, setAttendances] = useState<Attendance[]>(tenantAttendances);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().slice(0, 7));

  const [form, setForm] = useState({ 
    employeeId: '', 
    date: '', 
    clockIn: '', 
    clockOut: '', 
    status: 'present' as Attendance['status'] 
  });

  // Get active employees
  const activeEmployees = useMemo(() => {
    return tenantEmployees.filter((e) => e.status === 'active' && !e.isDeleted);
  }, [tenantEmployees]);

  const getEmployeeName = (id: string) => tenantEmployees.find((e) => e.id === id)?.name || '-';

  const statusColors: Record<string, 'success' | 'error' | 'warning' | 'info'> = {
    present: 'success', absent: 'error', late: 'warning', permission: 'info',
  };
  
  const statusLabels: Record<string, string> = {
    present: 'Hadir', absent: 'Absen', late: 'Terlambat', permission: 'Izin',
  };

  const statusIcons: Record<string, typeof CheckCircle> = {
    present: CheckCircle,
    absent: XCircle,
    late: Clock,
    permission: AlertCircle,
  };

  const handleAdd = () => {
    if (!currentTenant) {
      addToast('error', 'Error', 'No tenant selected');
      return;
    }

    const newAtt: Attendance = { 
      id: generateId(), 
      tenantId: currentTenant.id, 
      ...form 
    };
    
    setAttendances((prev) => [newAtt, ...prev]);
    addToast('success', 'Kehadiran Tercatat', `Kehadiran ${getEmployeeName(form.employeeId)} telah dicatat`);
    setShowAdd(false);
    setForm({ employeeId: '', date: '', clockIn: '', clockOut: '', status: 'present' });
  };

  // Filter by selected month
  const filteredAttendances = useMemo(() => {
    return attendances.filter(a => a.date.startsWith(selectedMonth));
  }, [attendances, selectedMonth]);

  const sorted = useMemo(() => {
    return [...filteredAttendances].sort((a, b) => b.date.localeCompare(a.date));
  }, [filteredAttendances]);

  // Monthly summary
  const presentCount = filteredAttendances.filter((a) => a.status === 'present').length;
  const lateCount = filteredAttendances.filter((a) => a.status === 'late').length;
  const absentCount = filteredAttendances.filter((a) => a.status === 'absent').length;
  const permissionCount = filteredAttendances.filter((a) => a.status === 'permission').length;
  const totalCount = filteredAttendances.length;

  // Attendance rate
  const attendanceRate = totalCount > 0 
    ? Math.round(((presentCount + lateCount) / totalCount) * 100) 
    : 0;

  if (!currentTenant) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-500">No tenant selected</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Log Kehadiran</h1>
          <p className="text-sm text-slate-500">
            Kelola log kehadiran karyawan {currentTenant.name}
          </p>
        </div>
        <GlassButton variant="primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Catat Kehadiran
        </GlassButton>
      </div>

      {/* Month Filter */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-slate-500" />
          <label className="text-sm text-slate-500">Bulan:</label>
        </div>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="glass rounded-lg px-4 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {/* Monthly Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-green-500/10">
            <CheckCircle size={18} className="text-green-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{presentCount}</p>
            <p className="text-xs text-slate-500">Hadir</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-500/10">
            <Clock size={18} className="text-orange-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{lateCount}</p>
            <p className="text-xs text-slate-500">Terlambat</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-500/10">
            <XCircle size={18} className="text-red-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{absentCount}</p>
            <p className="text-xs text-slate-500">Absen</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10">
            <AlertCircle size={18} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{permissionCount}</p>
            <p className="text-xs text-slate-500">Izin</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-500/10">
            <Users size={18} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{totalCount}</p>
            <p className="text-xs text-slate-500">Total</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <UserCheck size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-800">{attendanceRate}%</p>
            <p className="text-xs text-slate-500">Rate</p>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Tanggal</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">Karyawan</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Clock In</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Clock Out</th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {sorted.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    Tidak ada data kehadiran untuk bulan ini
                  </td>
                </tr>
              ) : (
                sorted.map((att) => {
                  const StatusIcon = statusIcons[att.status];
                  return (
                    <tr key={att.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 text-sm text-slate-500">{att.date}</td>
                      <td className="px-4 py-3 text-sm text-slate-800 font-medium">{getEmployeeName(att.employeeId)}</td>
                      <td className="px-4 py-3 text-sm text-slate-600 text-center font-mono">{att.clockIn || '-'}</td>
                      <td className="px-4 py-3 text-sm text-slate-600 text-center font-mono">{att.clockOut || '-'}</td>
                      <td className="px-4 py-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <StatusIcon size={14} className={`text-${statusColors[att.status] === 'success' ? 'green' : statusColors[att.status] === 'error' ? 'red' : statusColors[att.status] === 'warning' ? 'orange' : 'blue'}-400`} />
                          <GlassBadge variant={statusColors[att.status]}>{statusLabels[att.status]}</GlassBadge>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <GlassModal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Catat Kehadiran">
        <div className="space-y-4">
          <div className="glass rounded-lg p-3 mb-4">
            <p className="text-sm text-slate-500">Tenant</p>
            <p className="text-slate-800 font-medium">{currentTenant.name}</p>
          </div>

          <GlassSelect 
            label="Karyawan *" 
            options={[
              { value: '', label: 'Pilih karyawan...' },
              ...activeEmployees.map((e) => ({ value: e.id, label: `${e.nik} - ${e.name}` }))
            ]} 
            value={form.employeeId} 
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })} 
          />
          
          <GlassInput 
            label="Tanggal *" 
            type="date" 
            value={form.date} 
            onChange={(e) => setForm({ ...form, date: e.target.value })} 
          />
          
          <div className="grid grid-cols-2 gap-3">
            <GlassInput 
              label="Clock In" 
              type="time" 
              value={form.clockIn} 
              onChange={(e) => setForm({ ...form, clockIn: e.target.value })} 
            />
            <GlassInput 
              label="Clock Out" 
              type="time" 
              value={form.clockOut} 
              onChange={(e) => setForm({ ...form, clockOut: e.target.value })} 
            />
          </div>
          
          <GlassSelect 
            label="Status *" 
            options={[
              { value: 'present', label: 'Hadir' }, 
              { value: 'late', label: 'Terlambat' },
              { value: 'absent', label: 'Absen' }, 
              { value: 'permission', label: 'Izin' },
            ]} 
            value={form.status} 
            onChange={(e) => setForm({ ...form, status: e.target.value as Attendance['status'] })} 
          />
          
          <div className="flex gap-3 pt-4">
            <GlassButton 
              variant="primary" 
              className="flex-1" 
              onClick={handleAdd} 
              disabled={!form.employeeId || !form.date}
            >
              <UserCheck size={16} /> Simpan
            </GlassButton>
            <GlassButton 
              className="flex-1" 
              onClick={() => setShowAdd(false)}
            >
              Batal
            </GlassButton>
          </div>
        </div>
      </GlassModal>
    </div>
  );
}
