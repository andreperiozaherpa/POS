'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassModal } from '@/components/ui/GlassModal';
import { GlassSelect } from '@/components/ui/GlassSelect';
import { GlassInput } from '@/components/ui/GlassInput';
import { useTenantShifts, useTenantEmployees } from '@/hooks/useTenantData';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { generateId } from '@/lib/utils';
import { SHIFT_TYPES } from '@/lib/constants';
import { CalendarDays, Plus, Clock, Users, Calendar } from 'lucide-react';
import type { Shift } from '@/types';

export default function ShiftsPage() {
  const { currentTenant } = useAuthStore();
  const tenantShifts = useTenantShifts();
  const tenantEmployees = useTenantEmployees();
  const addToast = useNotificationStore((s) => s.addToast);

  const [shifts, setShifts] = useState<Shift[]>(tenantShifts);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');

  const [form, setForm] = useState({ 
    employeeId: '', 
    date: '', 
    type: 'pagi' as keyof typeof SHIFT_TYPES 
  });

  // Get active employees only
  const activeEmployees = useMemo(() => {
    return tenantEmployees.filter((e) => e.status === 'active' && !e.isDeleted);
  }, [tenantEmployees]);

  const getEmployeeName = (id: string) => tenantEmployees.find((e) => e.id === id)?.name || '-';

  // Group shifts by date
  const shiftsByDate = useMemo(() => {
    const grouped: Record<string, Shift[]> = {};
    [...shifts].sort((a, b) => b.date.localeCompare(a.date)).forEach((s) => {
      if (!grouped[s.date]) grouped[s.date] = [];
      grouped[s.date].push(s);
    });
    return grouped;
  }, [shifts]);

  // Filter shifts by selected date
  const filteredShiftsByDate = useMemo(() => {
    if (!selectedDate) return shiftsByDate;
    const filtered: Record<string, Shift[]> = {};
    if (shiftsByDate[selectedDate]) {
      filtered[selectedDate] = shiftsByDate[selectedDate];
    }
    return filtered;
  }, [shiftsByDate, selectedDate]);

  const shiftTypeColors: Record<string, string> = {
    pagi: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    siang: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    malam: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  };

  const handleAdd = () => {
    if (!currentTenant) {
      addToast('error', 'Error', 'No tenant selected');
      return;
    }

    const shiftType = SHIFT_TYPES[form.type];
    const employee = tenantEmployees.find(e => e.id === form.employeeId);
    
    const newShift: Shift = {
      id: generateId(),
      tenantId: currentTenant.id,
      employeeId: form.employeeId,
      date: form.date,
      startTime: shiftType.start,
      endTime: shiftType.end,
      type: form.type,
      location: employee?.branchId || 'br-1',
    };
    
    setShifts((prev) => [newShift, ...prev]);
    addToast('success', 'Shift Ditambahkan', `Shift ${shiftType.label} untuk ${getEmployeeName(form.employeeId)}`);
    setShowAdd(false);
    setForm({ employeeId: '', date: '', type: 'pagi' });
  };

  const today = new Date().toISOString().slice(0, 10);
  const todayShifts = shiftsByDate[today] || [];
  const upcomingShifts = Object.keys(shiftsByDate).filter(d => d >= today).length;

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
          <h1 className="text-2xl font-bold text-slate-800">Jadwal Shift</h1>
          <p className="text-sm text-slate-500">
            Kelola jadwal shift karyawan {currentTenant.name}
          </p>
        </div>
        <GlassButton variant="primary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Tambah Shift
        </GlassButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <CalendarDays size={20} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Hari</p>
            <p className="text-xl font-bold text-slate-800">{Object.keys(shiftsByDate).length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <Clock size={20} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Shift Hari Ini</p>
            <p className="text-xl font-bold text-slate-800">{todayShifts.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10">
            <Users size={20} className="text-purple-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Shift</p>
            <p className="text-xl font-bold text-slate-800">{shifts.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-500/10">
            <Calendar size={20} className="text-orange-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Mendatang</p>
            <p className="text-xl font-bold text-slate-800">{upcomingShifts}</p>
          </div>
        </GlassCard>
      </div>

      {/* Shift Types Legend */}
      <div className="flex flex-wrap gap-3">
        {Object.entries(SHIFT_TYPES).map(([key, val]) => (
          <GlassBadge key={key} className={shiftTypeColors[key]}>
            <Clock size={12} className="mr-1" /> {val.label} ({val.start}-{val.end})
          </GlassBadge>
        ))}
      </div>

      {/* Date Filter */}
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <label className="text-sm text-slate-500 mb-1 block">Filter Tanggal</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="glass rounded-lg px-4 py-2 text-sm text-slate-800 w-full focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        {selectedDate && (
          <button
            onClick={() => setSelectedDate('')}
            className="mt-6 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-slate-800 hover:bg-white/10 transition-colors"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Shifts by Date */}
      {Object.keys(filteredShiftsByDate).length === 0 ? (
        <GlassCard>
          <p className="text-center text-slate-500 py-8">
            {selectedDate 
              ? 'Tidak ada shift pada tanggal ini' 
              : 'Belum ada jadwal shift'}
          </p>
        </GlassCard>
      ) : (
        Object.entries(filteredShiftsByDate).map(([date, dayShifts]) => (
          <GlassCard key={date}>
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays size={16} className="text-slate-400" />
              <h3 className="text-sm font-semibold text-slate-800">
                {new Date(date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </h3>
              <GlassBadge>{dayShifts.length} shift</GlassBadge>
              {date === today && (
                <GlassBadge variant="primary">Hari Ini</GlassBadge>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {dayShifts.map((shift) => (
                <div key={shift.id} className="glass rounded-lg p-3 flex items-center gap-3">
                  <div className={`px-2 py-1 rounded text-xs font-medium border ${shiftTypeColors[shift.type]}`}>
                    {SHIFT_TYPES[shift.type].label}
                  </div>
                  <div>
                    <p className="text-sm text-slate-800 font-medium">{getEmployeeName(shift.employeeId)}</p>
                    <p className="text-xs text-slate-400">{shift.startTime} - {shift.endTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        ))
      )}

      {/* Add Shift Modal */}
      <GlassModal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Tambah Shift">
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
          
          <GlassSelect 
            label="Tipe Shift *" 
            options={Object.entries(SHIFT_TYPES).map(([k, v]) => ({ 
              value: k, 
              label: `${v.label} (${v.start}-${v.end})` 
            }))} 
            value={form.type} 
            onChange={(e) => setForm({ ...form, type: e.target.value as keyof typeof SHIFT_TYPES })} 
          />
          
          <div className="flex gap-3 pt-4">
            <GlassButton 
              variant="primary" 
              className="flex-1" 
              onClick={handleAdd} 
              disabled={!form.employeeId || !form.date}
            >
              <Plus size={16} /> Tambah Shift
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
