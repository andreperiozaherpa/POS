'use client';

import { useMemo } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { 
  allProducts, 
  allSuppliers, 
  allMembers, 
  dummyBOMs, 
  allTransactions,
  allTenantUsers,
  allTenantRoles,
  dummyCompanies,
  dummyPayables,
  dummyReceivables,
  dummyCashFlows,
  dummyEmployees,
  dummyShifts,
  dummyAttendances,
  dummyProductionOrders,
  dummyAuditLogs,
} from '@/data/dummy-data';

// Hook to get tenant-filtered data
export function useTenantData() {
  const { userType, currentTenant, tenantUser } = useAuthStore();
  const products = useInventoryStore((s) => s.products);

  const tenantId = currentTenant?.id;

  // Get tenant-filtered suppliers
  const suppliers = useMemo(() => {
    if (userType === 'platform') return allSuppliers;
    if (!tenantId) return [];
    return allSuppliers.filter(s => s.tenantId === tenantId);
  }, [userType, tenantId]);

  // Get tenant-filtered members
  const members = useMemo(() => {
    if (userType === 'platform') return allMembers;
    if (!tenantId) return [];
    return allMembers.filter(m => m.tenantId === tenantId);
  }, [userType, tenantId]);

  // Get tenant-filtered BOMs
  const boms = useMemo(() => {
    if (userType === 'platform') return dummyBOMs;
    if (!tenantId) return [];
    return dummyBOMs.filter(b => b.tenantId === tenantId);
  }, [userType, tenantId]);

  // Get tenant-filtered transactions
  const transactions = useMemo(() => {
    if (userType === 'platform') return allTransactions;
    if (!tenantId) return [];
    return allTransactions.filter(t => t.tenantId === tenantId);
  }, [userType, tenantId]);

  // Get tenant-filtered users
  const users = useMemo(() => {
    if (userType === 'platform') return allTenantUsers;
    if (!tenantId) return [];
    return allTenantUsers.filter(u => u.tenantId === tenantId && !u.isDeleted);
  }, [userType, tenantId]);

  // Get current tenant's company structure
  const company = useMemo(() => {
    if (!currentTenant) return null;
    return dummyCompanies.find(c => c.name === currentTenant.name) || null;
  }, [currentTenant]);

  // Helper functions
  const getSupplierById = (id: string) => suppliers.find(s => s.id === id);
  const getMemberById = (id: string) => members.find(m => m.id === id);
  const getProductById = (id: string) => products.find(p => p.id === id);
  const getUserById = (id: string) => users.find(u => u.id === id);

  return {
    // Data
    products,
    suppliers,
    members,
    boms,
    transactions,
    users,
    company,
    // Current tenant info
    tenantId,
    userType,
    currentTenant,
    tenantUser,
    // Helpers
    getSupplierById,
    getMemberById,
    getProductById,
    getUserById,
  };
}

// Hook to get only suppliers (lighter alternative)
export function useTenantSuppliers() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return allSuppliers;
    if (!currentTenant) return [];
    return allSuppliers.filter(s => s.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only members (lighter alternative)
export function useTenantMembers() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return allMembers;
    if (!currentTenant) return [];
    return allMembers.filter(m => m.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only BOMs (lighter alternative)
export function useTenantBOMs() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyBOMs;
    if (!currentTenant) return [];
    return dummyBOMs.filter(b => b.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only transactions (lighter alternative)
export function useTenantTransactions() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return allTransactions;
    if (!currentTenant) return [];
    return allTransactions.filter(t => t.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only users (lighter alternative)
export function useTenantUsers() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return allTenantUsers;
    if (!currentTenant) return [];
    return allTenantUsers.filter(u => u.tenantId === currentTenant.id && !u.isDeleted);
  }, [userType, currentTenant]);
}

// Hook to get only payables (lighter alternative)
export function useTenantPayables() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyPayables;
    if (!currentTenant) return [];
    return dummyPayables.filter(p => p.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only receivables (lighter alternative)
export function useTenantReceivables() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyReceivables;
    if (!currentTenant) return [];
    return dummyReceivables.filter(r => r.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only cash flows (lighter alternative)
export function useTenantCashFlows() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyCashFlows;
    if (!currentTenant) return [];
    return dummyCashFlows.filter(c => c.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only employees (lighter alternative)
export function useTenantEmployees() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyEmployees;
    if (!currentTenant) return [];
    return dummyEmployees.filter(e => e.tenantId === currentTenant.id && !e.isDeleted);
  }, [userType, currentTenant]);
}

// Hook to get only shifts (lighter alternative)
export function useTenantShifts() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyShifts;
    if (!currentTenant) return [];
    return dummyShifts.filter(s => s.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only attendances (lighter alternative)
export function useTenantAttendances() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyAttendances;
    if (!currentTenant) return [];
    return dummyAttendances.filter(a => a.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get only roles (lighter alternative)
export function useTenantRoles() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return allTenantRoles;
    if (!currentTenant) return [];
    return allTenantRoles.filter(r => r.tenantId === currentTenant.id && r.isActive);
  }, [userType, currentTenant]);
}

// Hook to get production orders
export function useTenantProductionOrders() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyProductionOrders;
    if (!currentTenant) return [];
    return dummyProductionOrders.filter(p => p.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}

// Hook to get audit logs
export function useTenantAuditLogs() {
  const { userType, currentTenant } = useAuthStore();
  
  return useMemo(() => {
    if (userType === 'platform') return dummyAuditLogs;
    if (!currentTenant) return [];
    return dummyAuditLogs.filter(l => l.tenantId === currentTenant.id);
  }, [userType, currentTenant]);
}
