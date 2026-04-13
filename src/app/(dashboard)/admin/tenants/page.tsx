'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';
import { dummyCompanies } from '@/data/dummy-data';
import { Building2, MapPin, ChevronRight } from 'lucide-react';

export default function TenantsPage() {
  const [expanded, setExpanded] = useState<string[]>([dummyCompanies[0]?.businessLines[0]?.id || '']);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tenant Management</h1>
          <p className="text-sm text-slate-500">Company, Business Line & Branch</p>
        </div>
      </div>

      {dummyCompanies.map((company) => (
        <GlassCard key={company.id} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-500/10">
              <Building2 size={24} className="text-purple-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">{company.name}</h2>
              <p className="text-xs text-slate-400">{company.businessLines.length} business lines</p>
            </div>
          </div>

          {company.businessLines.map((bl) => (
            <div key={bl.id} className="ml-4">
              <button
                onClick={() => setExpanded((prev) => prev.includes(bl.id) ? prev.filter((id) => id !== bl.id) : [...prev, bl.id])}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800 mb-2"
              >
                <ChevronRight size={16} className={`transition-transform ${expanded.includes(bl.id) ? 'rotate-90' : ''}`} />
                {bl.name}
                <GlassBadge>{bl.branches.length} branches</GlassBadge>
              </button>

              {expanded.includes(bl.id) && (
                <div className="ml-6 space-y-2">
                  {bl.branches.map((branch) => (
                    <div key={branch.id} className="glass rounded-lg p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <MapPin size={16} className="text-slate-400" />
                        <div>
                          <p className="text-sm text-slate-800 font-medium">{branch.name}</p>
                          <p className="text-xs text-slate-400">{branch.address}</p>
                        </div>
                      </div>
                      <GlassBadge variant={branch.type === 'pusat' ? 'primary' : branch.type === 'cabang' ? 'info' : 'default'}>
                        {branch.type}
                      </GlassBadge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </GlassCard>
      ))}
    </div>
  );
}
