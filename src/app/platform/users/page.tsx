'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { platformUsers } from '@/data/dummy-data';
import { Shield, Users } from 'lucide-react';

export default function PlatformUsersPage() {
  return (
    <div className="min-h-screen p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Platform Users</h1>
          <p className="text-white/50">Manage Super Admin accounts</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/10">
            <Shield size={24} className="text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Total Platform Users</p>
            <p className="text-2xl font-bold text-white">{platformUsers.length}</p>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/10">
            <Users size={24} className="text-green-400" />
          </div>
          <div>
            <p className="text-xs text-white/50">Active Users</p>
            <p className="text-2xl font-bold text-white">{platformUsers.filter(u => u.isActive).length}</p>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h2 className="text-lg font-semibold text-white mb-4">Platform Users List</h2>
        <div className="space-y-3">
          {platformUsers.map((user) => (
            <div key={user.id} className="glass rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                  <span className="text-sm font-bold text-white">{user.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-white font-medium">{user.name}</p>
                  <p className="text-sm text-white/50">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/40 capitalize">{user.role.replace('_', ' ')}</span>
                <span className={`px-2 py-1 rounded text-xs ${user.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {user.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
