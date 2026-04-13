'use client';

import { useTenantStore } from '@/stores/tenantStore';
import { useAuthStore } from '@/stores/authStore';
import { useCompanyStore } from '@/stores/companyStore';
import { Building2, ChevronDown, MapPin } from 'lucide-react';
import { useState, useRef, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';

export function TenantSwitcher() {
  const { currentTenant, currentBranchId, setCurrentBranch } = useTenantStore();
  const { userType, currentTenant: authTenant, tenantUser } = useAuthStore();
  const companies = useCompanyStore((s) => s.companies);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const tenantToCompany: Record<string, string> = {
    'tenant-wn': 'comp-wn-1',
    'tenant-bdi': 'comp-bdi-1',
    'tenant-fd': 'comp-fd-1',
  };

  // Get branches for current tenant from companyStore
  const availableBranches = useMemo(() => {
    if (!currentTenant) return [];
    
    const companyId = tenantToCompany[currentTenant.id];
    const company = companyId ? companies.find(c => c.id === companyId) : undefined;
    if (!company) return [];
    
    const branches: { id: string; name: string; type: string; businessLineName: string }[] = [];
    company.businessLines.forEach(bl => {
      bl.branches.forEach(branch => {
        branches.push({
          id: branch.id,
          name: branch.name,
          type: branch.type,
          businessLineName: bl.name,
        });
      });
    });
    
    return branches;
  }, [currentTenant, companies]);

  // Set default branch when tenant changes
  useEffect(() => {
    if (currentTenant && availableBranches.length > 0 && !currentBranchId) {
      // If user has a branchId from auth, use that; otherwise use first branch
      const defaultBranchId = tenantUser?.branchId || availableBranches[0].id;
      setCurrentBranch(defaultBranchId);
    }
  }, [currentTenant, availableBranches, currentBranchId, tenantUser, setCurrentBranch]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get current branch display info
  const currentBranch = availableBranches.find(b => b.id === currentBranchId);
  
  const displayText = currentBranch
    ? `${currentBranch.name}`
    : currentTenant
    ? currentTenant.name
    : 'Select Branch';

  const subtitleText = currentBranch?.businessLineName || '';

  // Platform users don't need tenant switcher
  if (userType === 'platform') {
    return (
      <div className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600">
        <Building2 size={16} className="text-primary" />
        <span>Platform Admin</span>
      </div>
    );
  }

  if (!currentTenant) return null;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 glass rounded-xl px-3 py-2 text-sm text-slate-700 hover:text-slate-800 transition-colors max-w-[350px]"
      >
        <Building2 size={16} className="shrink-0 text-primary" />
        <div className="flex flex-col items-start truncate">
          <span className="truncate font-medium">{displayText}</span>
          {subtitleText && (
            <span className="text-xs text-slate-500 truncate">{subtitleText}</span>
          )}
        </div>
        {availableBranches.length > 1 && (
          <ChevronDown size={14} className={cn('shrink-0 transition-transform', isOpen && 'rotate-180')} />
        )}
      </button>

      {isOpen && availableBranches.length > 1 && (
        <div className="absolute top-full left-0 mt-2 w-72 glass-light rounded-xl shadow-2xl shadow-black/20 overflow-hidden z-50">
          <div className="p-3 border-b border-slate-200/50">
            <p className="text-sm font-semibold text-slate-800">{currentTenant.name}</p>
            <p className="text-xs text-slate-500">Select Branch</p>
          </div>
          <div className="p-2 max-h-64 overflow-y-auto space-y-1">
            {availableBranches.map((branch) => (
              <button
                key={branch.id}
                onClick={() => {
                  setCurrentBranch(branch.id);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2',
                  currentBranchId === branch.id
                    ? 'bg-primary/80 text-white'
                    : 'text-slate-700 hover:bg-slate-100/50 hover:text-slate-800'
                )}
              >
                <MapPin size={14} className={currentBranchId === branch.id ? 'text-white' : 'text-slate-500'} />
                <div className="flex-1">
                  <span className="block">{branch.name}</span>
                  <span className="text-xs text-slate-500">{branch.businessLineName}</span>
                </div>
                <span className="text-xs px-1.5 py-0.5 rounded bg-slate-200/50 text-slate-600 capitalize">
                  {branch.type}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
