'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { Users, UserPlus, UserCheck } from 'lucide-react';

interface Member {
  id: string;
  joinDate: string;
}

interface MemberStatsProps {
  members: Member[];
  activeTransactions: { memberId?: string }[];
}

export function MemberStats({ members, activeTransactions }: MemberStatsProps) {
  const totalMembers = members.length;
  const currentMonth = new Date().toISOString().slice(0, 7);
  const newMembersThisMonth = members.filter((m) => m.joinDate.slice(0, 7) === currentMonth).length;
  
  const activeMemberIds = new Set(activeTransactions.map((t) => t.memberId).filter(Boolean));
  const activeMembers = activeMemberIds.size;

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Member Stats</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Users size={18} className="text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Members</p>
              <p className="text-xl font-bold text-slate-800">{totalMembers}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="text-center p-3 rounded-lg bg-green-50">
            <UserCheck size={18} className="mx-auto text-green-500 mb-1" />
            <p className="text-lg font-bold text-green-600">{activeMembers}</p>
            <p className="text-xs text-green-600">Active</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-blue-50">
            <UserPlus size={18} className="mx-auto text-blue-500 mb-1" />
            <p className="text-lg font-bold text-blue-600">{newMembersThisMonth}</p>
            <p className="text-xs text-blue-600">New This Month</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
