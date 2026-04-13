'use client';

import { useState, useMemo } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Search, Package, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  sku: string;
  currentStock: number;
}

interface Member {
  id: string;
  name: string;
  phone: string;
  points: number;
}

interface QuickSearchProps {
  products: Product[];
  members: Member[];
}

export function QuickSearch({ products, members }: QuickSearchProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'product' | 'member'>('product');

  const filteredProducts = useMemo(() => {
    if (!query) return products.slice(0, 5);
    return products
      .filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }, [query, products]);

  const filteredMembers = useMemo(() => {
    if (!query) return members.slice(0, 5);
    return members
      .filter(m => m.name.toLowerCase().includes(query.toLowerCase()) || m.phone.includes(query))
      .slice(0, 5);
  }, [query, members]);

  const results = activeTab === 'product' ? filteredProducts : filteredMembers;

  return (
    <GlassCard>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Quick Search</h3>
      
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab('product')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'product' 
              ? 'bg-orange-500 text-white' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Package size={14} className="inline mr-1" />
          Products
        </button>
        <button
          onClick={() => setActiveTab('member')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            activeTab === 'member' 
              ? 'bg-orange-500 text-white' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Users size={14} className="inline mr-1" />
          Members
        </button>
      </div>

      <div className="relative mb-3">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <GlassInput
          type="text"
          placeholder={`Search ${activeTab === 'product' ? 'products...' : 'members...'}`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto">
        {results.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">
            No {activeTab === 'product' ? 'products' : 'members'} found
          </p>
        ) : (
          results.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {'name' in item ? item.name : 'Unknown'}
                </p>
                {'sku' in item ? (
                  <p className="text-xs text-slate-400">SKU: {item.sku}</p>
                ) : 'phone' in item ? (
                  <p className="text-xs text-slate-400">{item.phone}</p>
                ) : null}
              </div>
              {'currentStock' in item && (
                <GlassBadge variant={item.currentStock < 10 ? 'error' : 'success'}>
                  Stock: {item.currentStock}
                </GlassBadge>
              )}
              {'points' in item && (
                <span className="text-xs text-orange-500 font-medium">{item.points} pts</span>
              )}
            </div>
          ))
        )}
      </div>

      <Link 
        href={activeTab === 'product' ? '/inventory' : '/members'}
        className="flex items-center justify-center gap-1 mt-3 text-xs text-slate-500 hover:text-orange-500 transition-colors"
      >
        View all {activeTab === 'product' ? 'products' : 'members'}
        <ArrowRight size={12} />
      </Link>
    </GlassCard>
  );
}
