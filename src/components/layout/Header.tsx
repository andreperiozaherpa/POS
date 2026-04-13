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
    <header className="glass sticky top-0 z-30 flex items-center justify-between px-4 md:px-5 lg:px-6 py-3 rounded-b-2xl mx-2">
      <div className="flex items-center gap-4 pl-12 lg:pl-0">
        <TenantSwitcher />
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative">
          <button className="p-2 rounded-lg hover:bg-white/30 transition-colors text-slate-600 hover:text-slate-800">
            <Bell size={20} />
          </button>
          {lowStockCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold shadow-sm">
              {lowStockCount}
            </span>
          )}
        </div>
        <div className={cn(
          "text-sm text-slate-500 hidden sm:block",
          "px-3 py-1.5 rounded-md glass"
        )}>
          {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
