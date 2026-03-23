'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { ToastContainer } from '@/components/ui/GlassToast';
import { RouteGuard } from '@/components/auth/RouteGuard';
import { useAuthStore } from '@/stores/authStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, userType, currentTenant } = useAuthStore();
  const { currentTenant: storeTenant, setCurrentTenant } = useTenantStore();
  const setTenantFilter = useInventoryStore((s) => s.setTenantFilter);
  const router = useRouter();

  // Sync tenant from auth store to tenant store and filter data
  useEffect(() => {
    if (userType === 'tenant' && currentTenant) {
      // Always sync tenant to tenantStore
      setCurrentTenant(currentTenant);
      // Always filter inventory data by tenant
      setTenantFilter(currentTenant.id);
    } else if (userType === 'platform') {
      // Platform users see all data
      setTenantFilter(null);
    }
  }, [userType, currentTenant, setCurrentTenant, setTenantFilter]);

  // Handle unauthenticated state
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-white/40">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <RouteGuard>
            {children}
          </RouteGuard>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
