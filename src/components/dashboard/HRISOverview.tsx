'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Users, UserCheck, UserX, Clock, Calendar } from 'lucide-react';

interface Employee {
  id: string;
  name: string;
  joinDate: string;
}

interface Attendance {
  id: string;
  employeeId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'permission';
}

interface Shift {
  id: string;
  employeeId: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'pagi' | 'siang' | 'malam';
}

interface HRISOverviewProps {
  employees: Employee[];
  attendances: Attendance[];
  shifts: Shift[];
}

export function HRISOverview({ employees, attendances, shifts }: HRISOverviewProps) {
  const today = new Date().toISOString().slice(0, 10);

  const todayAttendances = attendances.filter(a => a.date === today);
  const presentCount = todayAttendances.filter(a => a.status === 'present').length;
  const lateCount = todayAttendances.filter(a => a.status === 'late').length;
  const absentCount = todayAttendances.filter(a => a.status === 'absent').length;

  const currentMonth = new Date().toISOString().slice(0, 7);
  const newHires = employees.filter(e => e.joinDate.slice(0, 7) === currentMonth).length;

  const todayShifts = shifts.filter(s => s.date === today);

  const getShiftLabel = (type: string) => {
    switch (type) {
      case 'pagi': return 'Morning';
      case 'siang': return 'Afternoon';
      case 'malam': return 'Night';
      default: return type;
    }
  };

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">HRIS Overview</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Users size={18} className="text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Employees</p>
              <p className="text-xl font-bold text-slate-800">{employees.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="text-center p-3 rounded-lg bg-green-50">
            <UserCheck size={18} className="mx-auto text-green-500 mb-1" />
            <p className="text-lg font-bold text-green-600">{presentCount}</p>
            <p className="text-xs text-green-600">Present</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-yellow-50">
            <Clock size={18} className="mx-auto text-yellow-500 mb-1" />
            <p className="text-lg font-bold text-yellow-600">{lateCount}</p>
            <p className="text-xs text-yellow-600">Late</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-red-50">
            <UserX size={18} className="mx-auto text-red-500 mb-1" />
            <p className="text-lg font-bold text-red-600">{absentCount}</p>
            <p className="text-xs text-red-600">Absent</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-slate-400" />
            <span className="text-xs text-slate-500">{newHires} new hire(s) this month</span>
          </div>
        </div>

        {todayShifts.length > 0 && (
          <div className="pt-2">
            <p className="text-xs text-slate-500 mb-2">Today's Shifts</p>
            <div className="space-y-1">
              {todayShifts.slice(0, 3).map((shift) => {
                const employee = employees.find(e => e.id === shift.employeeId);
                return (
                  <div key={shift.id} className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 truncate">{employee?.name || 'Unknown'}</span>
                    <GlassBadge variant="default">
                      {getShiftLabel(shift.type)} ({shift.startTime}-{shift.endTime})
                    </GlassBadge>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
