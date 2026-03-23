'use client';

import { TenantSwitcher } from './TenantSwitcher';
import { UserMenu } from './UserMenu';
import { Bell } from 'lucide-react';
import { useInventoryStore } from '@/stores/inventoryStore';
import { cn } from '@/lib/utils';

export function Header() {
  const getLowStockProducts = useInventoryStore((s) => s.getLowStockProducts);
  const lowStockCount = getLowStockProducts().length;

  return (
    <header className="glass sticky top-0 z-30 flex items-center justify-between px-4 md:px-5 lg:px-6 py-3 border-b border-white/10">
      <div className="flex items-center gap-4 pl-12 lg:pl-0">
        <TenantSwitcher />
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative">
          <button className="p-2 rounded-xl hover:bg-white/10 transition-colors text-white/60 hover:text-white">
            <Bell size={20} />
          </button>
          {lowStockCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
              {lowStockCount}
            </span>
          )}
        </div>
        <div className={cn(
          "text-sm text-white/40 hidden sm:block",
          "px-3 py-1.5 rounded-lg bg-white/5"
        )}>
          {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
