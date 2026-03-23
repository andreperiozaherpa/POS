'use client';

import { useAuthStore } from '@/stores/authStore';
import { User, LogOut, ChevronDown, Building2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { GlassBadge } from '@/components/ui/GlassBadge';

export function UserMenu() {
  const { 
    userType, 
    platformUser, 
    tenantUser, 
    currentTenant, 
    currentTenantRole,
    logout 
  } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // Get user info based on user type
  const user = userType === 'platform' ? platformUser : tenantUser;
  const roleName = userType === 'platform' 
    ? 'Super Admin' 
    : currentTenantRole?.name || 'User';
  const tenantName = currentTenant?.name || '';

  if (!user) return null;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 glass rounded-lg px-3 py-2 text-sm text-white/80 hover:text-white transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
          <User size={14} className="text-white" />
        </div>
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-sm font-medium">{user.name}</span>
          {tenantName && (
            <span className="text-xs text-white/50 flex items-center gap-1">
              <Building2 size={10} />
              {tenantName}
            </span>
          )}
        </div>
        <ChevronDown size={14} className={cn('transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-64 glass-light rounded-xl shadow-2xl shadow-black/30 overflow-hidden z-50">
          <div className="p-4 border-b border-white/10">
            <p className="text-sm font-semibold text-white">{user.name}</p>
            <p className="text-xs text-white/50">{user.email}</p>
            {tenantName && (
              <p className="text-xs text-white/40 mt-1 flex items-center gap-1">
                <Building2 size={10} />
                {tenantName}
              </p>
            )}
            <GlassBadge variant="primary" className="mt-2">{roleName}</GlassBadge>
          </div>
          <div className="p-2">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
