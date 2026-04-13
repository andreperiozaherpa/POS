'use client';

import { useState } from 'react';
import { usePOSStore } from '@/stores/posStore';
import { useTenantMembers } from '@/hooks/useTenantData';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Search, X, User, Star } from 'lucide-react';
import { MEMBER_TIERS } from '@/lib/constants';

const tierColors: Record<string, 'default' | 'info' | 'warning' | 'primary' | 'success'> = {
  bronze: 'default',
  silver: 'info',
  gold: 'warning',
  platinum: 'success',
};

export function MemberLookup() {
  const [query, setQuery] = useState('');
  const selectedMember = usePOSStore((s) => s.selectedMember);
  const setMember = usePOSStore((s) => s.setMember);
  const members = useTenantMembers();

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.length >= 3) {
      const found = members.find(
        (m) =>
          m.phone.includes(value) ||
          m.email.toLowerCase().includes(value.toLowerCase()) ||
          m.name.toLowerCase().includes(value.toLowerCase())
      );
      if (found) {
        setMember(found);
      }
    }
  };

  const clearMember = () => {
    setMember(null);
    setQuery('');
  };

  if (selectedMember) {
    return (
      <div className="glass rounded-xl p-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
          <User size={14} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-slate-800 truncate">{selectedMember.name}</p>
            <GlassBadge variant={tierColors[selectedMember.tier]} size="sm">
              {selectedMember.tier}
            </GlassBadge>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Star size={10} className="text-yellow-500" />
            <span>{selectedMember.points} poin</span>
            <span>&middot;</span>
            <span>{selectedMember.phone}</span>
          </div>
        </div>
        <button
          onClick={clearMember}
          className="p-1.5 rounded-lg hover:bg-white/20 text-slate-500 hover:text-slate-700 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        type="text"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Cari member (HP/Email/Nama)..."
        className="glass rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 w-full focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
      />
    </div>
  );
}
