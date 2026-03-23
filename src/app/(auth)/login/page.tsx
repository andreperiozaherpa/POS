'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { GlassInput } from '@/components/ui/GlassInput';
import { GlassButton } from '@/components/ui/GlassButton';
import { ShoppingCart, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    
    setLoading(false);
    
    if (result.success) {
      router.push(result.redirectTo);
    } else {
      setError('Email atau password salah, atau akun tidak aktif');
    }
  };

  const fillCredentials = (type: string) => {
    const credentials: Record<string, { email: string; password: string }> = {
      // Platform
      'superadmin': { email: 'superadmin@omnisaas.id', password: 'super123' },
      // WN (Wangi Nusantara)
      'wn-admin': { email: 'admin@wanginusantara.id', password: 'admin123' },
      'wn-manager': { email: 'manager@wanginusantara.id', password: 'mgr123' },
      'wn-cashier': { email: 'cashier@wanginusantara.id', password: 'cash123' },
      'wn-warehouse': { email: 'warehouse1@wanginusantara.id', password: 'wh123' },
      'wn-finance': { email: 'finance@wanginusantara.id', password: 'fin123' },
      // BDI (Beauty Indo)
      'bdi-admin': { email: 'admin@beautyindo.id', password: 'admin123' },
      'bdi-manager': { email: 'manager@beautyindo.id', password: 'mgr123' },
      'bdi-sales': { email: 'sales1@beautyindo.id', password: 'sales123' },
      'bdi-warehouse': { email: 'warehouse1@beautyindo.id', password: 'wh123' },
      // FD (Fragrance Distributor)
      'fd-admin': { email: 'admin@fragrancedist.id', password: 'admin123' },
      'fd-prod': { email: 'prod1@fragrancedist.id', password: 'prod123' },
      'fd-sales': { email: 'sales1@fragrancedist.id', password: 'sales123' },
      'fd-warehouse': { email: 'warehouse1@fragrancedist.id', password: 'wh123' },
      'fd-finance': { email: 'finance@fragrancedist.id', password: 'fin123' },
    };
    
    const cred = credentials[type];
    if (cred) {
      setEmail(cred.email);
      setPassword(cred.password);
    }
  };

  return (
    <div className="animated-gradient min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      {/* Login Card */}
      <div className="glass-light rounded-3xl p-8 w-full max-w-md shadow-2xl shadow-black/40 relative z-10 animate-fade-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary via-secondary to-purple-600 flex items-center justify-center mb-4 shadow-xl shadow-primary/30">
            <ShoppingCart size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text">OmniPOS</h1>
          <p className="text-sm text-white/50 mt-1">Multi-Tenant ERP-MRP System</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <GlassInput
            label="Email"
            type="email"
            placeholder="Masukkan email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
          />

          <div className="relative">
            <GlassInput
              label="Password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Masukkan password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[34px] text-white/40 hover:text-white/60 transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <div className="bg-error/20 border border-error/30 rounded-lg px-4 py-2 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-white/20 bg-white/10 text-primary focus:ring-primary/50"
            />
            <label htmlFor="remember" className="text-sm text-white/60">
              Remember me
            </label>
          </div>

          <GlassButton
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading || !email || !password}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Logging in...
              </span>
            ) : (
              'Login'
            )}
          </GlassButton>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-xs text-white/40 text-center mb-3">Demo Credentials</p>
          
          {/* Platform */}
          <p className="text-[10px] text-white/30 uppercase tracking-wider mb-2">Platform</p>
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {[
              { key: 'superadmin', label: 'Super Admin' },
            ].map((cred) => (
              <button
                key={cred.key}
                type="button"
                onClick={() => fillCredentials(cred.key)}
                className="glass rounded-lg p-2 text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* WN */}
          <p className="text-[10px] text-primary/60 uppercase tracking-wider mb-2">Wangi Nusantara</p>
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {[
              { key: 'wn-admin', label: 'Admin' },
              { key: 'wn-manager', label: 'Manager' },
              { key: 'wn-cashier', label: 'Cashier' },
              { key: 'wn-warehouse', label: 'Warehouse' },
              { key: 'wn-finance', label: 'Finance' },
            ].map((cred) => (
              <button
                key={cred.key}
                type="button"
                onClick={() => fillCredentials(cred.key)}
                className="glass rounded-lg p-2 text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* BDI */}
          <p className="text-[10px] text-purple-400/60 uppercase tracking-wider mb-2">Beauty Indo</p>
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {[
              { key: 'bdi-admin', label: 'Admin' },
              { key: 'bdi-manager', label: 'Manager' },
              { key: 'bdi-sales', label: 'Sales' },
              { key: 'bdi-warehouse', label: 'Warehouse' },
            ].map((cred) => (
              <button
                key={cred.key}
                type="button"
                onClick={() => fillCredentials(cred.key)}
                className="glass rounded-lg p-2 text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* FD */}
          <p className="text-[10px] text-accent/60 uppercase tracking-wider mb-2">Fragrance Distributor</p>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { key: 'fd-admin', label: 'Admin' },
              { key: 'fd-prod', label: 'Production' },
              { key: 'fd-sales', label: 'Sales' },
              { key: 'fd-warehouse', label: 'Warehouse' },
              { key: 'fd-finance', label: 'Finance' },
            ].map((cred) => (
              <button
                key={cred.key}
                type="button"
                onClick={() => fillCredentials(cred.key)}
                className="glass rounded-lg p-2 text-xs text-white/60 hover:text-white hover:bg-white/10 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
