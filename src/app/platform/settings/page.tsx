'use client';

import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { Settings, Save } from 'lucide-react';

export default function PlatformSettingsPage() {
  return (
    <div className="min-h-screen p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Platform Settings</h1>
          <p className="text-slate-500">Global configuration and subscription tiers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <div className="flex items-center gap-3 mb-4">
            <Settings size={24} className="text-primary" />
            <h2 className="text-lg font-semibold text-slate-800">General Settings</h2>
          </div>
          <div className="space-y-4">
            <div className="glass rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">Platform Name</p>
              <p className="text-slate-800">OmniPOS</p>
            </div>
            <div className="glass rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">Version</p>
              <p className="text-slate-800">v1.0.0</p>
            </div>
            <div className="glass rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">Default Timezone</p>
              <p className="text-slate-800">Asia/Jakarta</p>
            </div>
            <div className="glass rounded-lg p-4">
              <p className="text-sm text-slate-500 mb-1">Default Currency</p>
              <p className="text-slate-800">IDR (Indonesian Rupiah)</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Subscription Tiers</h2>
          <div className="space-y-3">
            <div className="glass rounded-lg p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-slate-800 font-medium">Basic</h3>
                <span className="text-xs px-2 py-1 rounded bg-white/10 text-slate-500">Starting tier</span>
              </div>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Up to 5 users</li>
                <li>• Up to 100 products</li>
                <li>• POS & Inventory</li>
                <li>• Basic reporting</li>
              </ul>
            </div>

            <div className="glass rounded-lg p-4 border border-primary/30">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-slate-800 font-medium">Professional</h3>
                <span className="text-xs px-2 py-1 rounded bg-primary/20 text-primary">Most popular</span>
              </div>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Up to 20 users</li>
                <li>• Up to 1,000 products</li>
                <li>• POS, Inventory, Finance, HRIS</li>
                <li>• Advanced reporting</li>
              </ul>
            </div>

            <div className="glass rounded-lg p-4 border border-accent/30">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-slate-800 font-medium">Enterprise</h3>
                <span className="text-xs px-2 py-1 rounded bg-accent/20 text-accent">Full features</span>
              </div>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Unlimited users</li>
                <li>• Unlimited products</li>
                <li>• All modules including MRP</li>
                <li>• API access & custom branding</li>
              </ul>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="flex justify-end">
        <GlassButton variant="primary">
          <Save size={18} />
          Save Settings
        </GlassButton>
      </div>
    </div>
  );
}
