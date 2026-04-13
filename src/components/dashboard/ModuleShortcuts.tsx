'use client';

import Link from 'next/link';
import { GlassCard } from '@/components/ui/GlassCard';
import { 
  ShoppingCart, 
  Package, 
  Factory, 
  Users, 
  FileText, 
  Wallet,
  BarChart3,
  Settings,
} from 'lucide-react';

const modules = [
  { name: 'POS', href: '/pos', icon: ShoppingCart, color: 'from-orange-500 to-orange-600' },
  { name: 'Inventory', href: '/inventory', icon: Package, color: 'from-blue-500 to-blue-600' },
  { name: 'MRP', href: '/mrp', icon: Factory, color: 'from-purple-500 to-purple-600' },
  { name: 'HRIS', href: '/hris', icon: Users, color: 'from-green-500 to-green-600' },
  { name: 'Finance', href: '/finance', icon: Wallet, color: 'from-cyan-500 to-cyan-600' },
  { name: 'Reports', href: '/reports', icon: BarChart3, color: 'from-pink-500 to-pink-600' },
];

export function ModuleShortcuts() {
  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Access</h3>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.name}
              href={module.href}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center shadow-md`}>
                <Icon size={20} className="text-white" />
              </div>
              <span className="text-xs font-medium text-slate-600 mt-2">{module.name}</span>
            </Link>
          );
        })}
      </div>
    </GlassCard>
  );
}
