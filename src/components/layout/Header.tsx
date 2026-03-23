'use client';

import { TenantSwitcher } from './TenantSwitcher';
import { UserMenu } from './UserMenu';
import { Bell } from 'lucide-react';
import { useInventoryStore } from '@/stores/inventoryStore';

export function Header() {
  const getLowStockProducts = useInventoryStore((s) => s.getLowStockProducts);
  const lowStockCount = getLowStockProducts().length;

  return (
    <header className="glass-dark sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6 py-3 border-b border-white/10">
      <div className="flex items-center gap-4 pl-12 lg:pl-0">
        <TenantSwitcher />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white/60 hover:text-white">
            <Bell size={20} />
          </button>
          {lowStockCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-bold">
              {lowStockCount}
            </span>
          )}
        </div>
        <div className="text-sm text-white/40 hidden md:block">
          {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
