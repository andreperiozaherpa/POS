'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

// Platform routes (Super Admin only)
const platformRoutes = ['/platform', '/platform/tenants', '/platform/users', '/platform/settings'];

// Tenant routes with required permissions
const routePermissions: Record<string, { resource: string; action: 'read' }> = {
  '/dashboard': { resource: 'dashboard', action: 'read' },
  '/pos': { resource: 'pos', action: 'read' },
  '/inventory': { resource: 'inventory', action: 'read' },
  '/inventory/stock-in': { resource: 'inventory', action: 'read' },
  '/inventory/stock-out': { resource: 'inventory', action: 'read' },
  '/inventory/stock-opname': { resource: 'inventory', action: 'read' },
  '/mrp': { resource: 'mrp', action: 'read' },
  '/mrp/bom': { resource: 'mrp', action: 'read' },
  '/mrp/production': { resource: 'mrp', action: 'read' },
  '/finance': { resource: 'finance', action: 'read' },
  '/finance/cashflow': { resource: 'finance', action: 'read' },
  '/finance/payable': { resource: 'finance', action: 'read' },
  '/finance/receivable': { resource: 'finance', action: 'read' },
  '/hris': { resource: 'hris', action: 'read' },
  '/hris/employees': { resource: 'hris', action: 'read' },
  '/hris/shifts': { resource: 'hris', action: 'read' },
  '/hris/attendance': { resource: 'hris', action: 'read' },
  '/admin': { resource: 'admin', action: 'read' },
  '/admin/tenants': { resource: 'admin', action: 'read' },
  '/admin/users': { resource: 'admin', action: 'read' },
  '/admin/roles': { resource: 'admin', action: 'read' },
  '/admin/audit': { resource: 'audit', action: 'read' },
  '/admin/recycle-bin': { resource: 'admin', action: 'read' },
};

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, userType, hasPermission } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Check if this is a platform route
    const isPlatformRoute = platformRoutes.some(route => pathname === route || pathname.startsWith(route + '/'));
    
    if (isPlatformRoute) {
      // Only platform users can access platform routes
      if (userType !== 'platform') {
        router.push('/dashboard');
        return;
      }
      // Platform users have all permissions
      return;
    }

    // Check route permission for tenant routes
    const required = routePermissions[pathname];
    if (required && !hasPermission(required.resource, required.action)) {
      // Redirect to dashboard if no permission
      router.push('/dashboard');
    }
  }, [isAuthenticated, userType, pathname, router, hasPermission]);

  // Check if current route is allowed
  const isPlatformRoute = platformRoutes.some(route => pathname === route || pathname.startsWith(route + '/'));
  
  if (isPlatformRoute) {
    if (userType !== 'platform') {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
            <p className="text-white/50">Platform access required.</p>
          </div>
        </div>
      );
    }
    // Platform users have full access
    return <>{children}</>;
  }

  // Check tenant route permissions
  const required = routePermissions[pathname];
  if (required && !hasPermission(required.resource, required.action)) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-white/50">You don&apos;t have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
