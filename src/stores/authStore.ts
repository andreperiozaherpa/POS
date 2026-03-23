import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  PlatformUser, 
  TenantUser, 
  Tenant, 
  TenantRole, 
  TenantSubscription,
  AuthState as AuthStateType 
} from '@/types';
import { 
  platformUsers, 
  allTenantUsers, 
  tenants, 
  allTenantRoles, 
  tenantSubscriptions,
  getTenantById,
  getTenantSubscription
} from '@/data/dummy-data';

interface AuthState {
  // User Type
  userType: 'platform' | 'tenant' | null;
  
  // Platform User (Super Admin)
  platformUser: PlatformUser | null;
  
  // Tenant User
  tenantUser: TenantUser | null;
  currentTenant: Tenant | null;
  currentTenantRole: TenantRole | null;
  currentTenantSubscription: TenantSubscription | null;
  
  // Auth Status
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<{ success: boolean; redirectTo: string }>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
  hasFeature: (feature: string) => boolean;
  getUserDisplayName: () => string;
  getUserEmail: () => string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      userType: null,
      platformUser: null,
      tenantUser: null,
      currentTenant: null,
      currentTenantRole: null,
      currentTenantSubscription: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        try {
          // Step 1: Check if this is a Platform User (Super Admin)
          const platformUser = platformUsers.find(
            (u) => u.email === email && u.password === password && u.isActive
          );
          
          if (platformUser) {
            set({
              userType: 'platform',
              platformUser,
              tenantUser: null,
              currentTenant: null,
              currentTenantRole: null,
              currentTenantSubscription: null,
              isAuthenticated: true,
              isLoading: false,
            });
            return { success: true, redirectTo: '/platform' };
          }
          
          // Step 2: Check if this is a Tenant User
          const tenantUser = allTenantUsers.find(
            (u) => u.email === email && u.password === password && u.isActive && !u.isDeleted
          );
          
          if (tenantUser) {
            // Load tenant context
            const tenant = getTenantById(tenantUser.tenantId);
            const tenantRole = allTenantRoles.find(r => r.id === tenantUser.roleId);
            const tenantSubscription = getTenantSubscription(tenantUser.tenantId);
            
            if (!tenant || !tenantRole) {
              set({ isLoading: false });
              return { success: false, redirectTo: '/login' };
            }
            
            // Check if tenant is active
            if (tenant.status !== 'active') {
              set({ isLoading: false });
              return { success: false, redirectTo: '/login' };
            }
            
            set({
              userType: 'tenant',
              platformUser: null,
              tenantUser,
              currentTenant: tenant,
              currentTenantRole: tenantRole,
              currentTenantSubscription: tenantSubscription || null,
              isAuthenticated: true,
              isLoading: false,
            });
            
            // Determine redirect based on role
            const hasPosAccess = tenantRole.permissions.some(p => 
              p.resource === 'pos' && p.actions.includes('create')
            );
            
            return { 
              success: true, 
              redirectTo: hasPosAccess ? '/dashboard' : '/dashboard' 
            };
          }
          
          // No user found
          set({ isLoading: false });
          return { success: false, redirectTo: '/login' };
          
        } catch (error) {
          console.error('Login error:', error);
          set({ isLoading: false });
          return { success: false, redirectTo: '/login' };
        }
      },

      logout: () => {
        set({
          userType: null,
          platformUser: null,
          tenantUser: null,
          currentTenant: null,
          currentTenantRole: null,
          currentTenantSubscription: null,
          isAuthenticated: false,
        });
      },

      hasPermission: (resource: string, action: string) => {
        const { userType, platformUser, currentTenantRole } = get();
        
        if (!userType) return false;
        
        // Platform User (Super Admin) has all permissions
        if (userType === 'platform' && platformUser) {
          return true;
        }
        
        // Tenant User - check tenant-specific role
        if (userType === 'tenant' && currentTenantRole) {
          return currentTenantRole.permissions.some(
            (p) => p.resource === resource && p.actions.includes(action as never)
          );
        }
        
        return false;
      },

      hasFeature: (feature: string) => {
        const { userType, currentTenantSubscription } = get();
        
        // Platform users have all features
        if (userType === 'platform') return true;
        
        // Check tenant subscription features
        if (currentTenantSubscription && currentTenantSubscription.features) {
          return currentTenantSubscription.features[feature as keyof typeof currentTenantSubscription.features] || false;
        }
        
        return false;
      },

      getUserDisplayName: () => {
        const { userType, platformUser, tenantUser } = get();
        if (userType === 'platform' && platformUser) return platformUser.name;
        if (userType === 'tenant' && tenantUser) return tenantUser.name;
        return 'Guest';
      },

      getUserEmail: () => {
        const { userType, platformUser, tenantUser } = get();
        if (userType === 'platform' && platformUser) return platformUser.email;
        if (userType === 'tenant' && tenantUser) return tenantUser.email;
        return '';
      },
    }),
    {
      name: 'auth-storage-v2',
      partialize: (state) => ({
        userType: state.userType,
        platformUser: state.platformUser,
        tenantUser: state.tenantUser,
        currentTenant: state.currentTenant,
        currentTenantRole: state.currentTenantRole,
        currentTenantSubscription: state.currentTenantSubscription,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
