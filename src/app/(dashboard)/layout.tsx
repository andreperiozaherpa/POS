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
      setCurrentTenant(currentTenant);
      setTenantFilter(currentTenant.id);
    } else if (userType === 'platform') {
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
      <div className="min-h-screen flex items-center justify-center bg-mesh">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-mesh bg-grain">
      {/* Animated floating blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>
      
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-5 lg:p-6">
          <RouteGuard>
            {children}
          </RouteGuard>
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
