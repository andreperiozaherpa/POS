'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import Link from 'next/link';
import { LogOut, Building2, Users, Settings } from 'lucide-react';

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, userType, platformUser, logout } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (userType !== 'platform') {
      router.push('/dashboard');
      return;
    }
  }, [isAuthenticated, userType, router]);

  if (!isAuthenticated || userType !== 'platform') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-mesh">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navItems = [
    { href: '/platform', label: 'Dashboard', icon: Building2 },
    { href: '/platform/tenants', label: 'Tenants', icon: Building2 },
    { href: '/platform/users', label: 'Users', icon: Users },
    { href: '/platform/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-mesh bg-grain">
      {/* Animated floating blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>

      {/* Sidebar */}
      <aside className="w-64 glass flex flex-col relative z-10">
        <div className="p-4 border-b border-slate-200/50">
          <h1 className="text-xl font-bold text-slate-800">OmniPOS Platform</h1>
          <p className="text-xs text-slate-500">Super Admin Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname === item.href
                  ? 'bg-primary/80 text-slate-800'
                  : 'text-slate-600 hover:text-slate-800 hover:bg-white/20'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
              <span className="text-sm font-bold text-white">
                {platformUser?.name.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800">{platformUser?.name}</p>
              <p className="text-xs text-slate-500">{platformUser?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 relative z-10">
        {children}
      </main>
    </div>
  );
}
