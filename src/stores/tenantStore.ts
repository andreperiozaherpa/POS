import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Tenant, Branch } from '@/types';

interface TenantState {
  currentTenant: Tenant | null;
  currentBranchId: string | null;
  setCurrentTenant: (tenant: Tenant) => void;
  setCurrentBranch: (branchId: string) => void;
  reset: () => void;
}

export const useTenantStore = create<TenantState>()(
  persist(
    (set) => ({
      currentTenant: null,
      currentBranchId: null,
      setCurrentTenant: (tenant) => set({ currentTenant: tenant }),
      setCurrentBranch: (branchId) => set({ currentBranchId: branchId }),
      reset: () => set({ currentTenant: null, currentBranchId: null }),
    }),
    {
      name: 'tenant-storage-v2',
    }
  )
);
