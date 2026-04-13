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
      'superadmin': { email: 'superadmin@omnisaas.id', password: 'super123' },
      'wn-admin': { email: 'admin@wanginusantara.id', password: 'admin123' },
      'wn-manager': { email: 'manager@wanginusantara.id', password: 'mgr123' },
      'wn-cashier': { email: 'cashier@wanginusantara.id', password: 'cash123' },
      'wn-warehouse': { email: 'warehouse1@wanginusantara.id', password: 'wh123' },
      'wn-finance': { email: 'finance@wanginusantara.id', password: 'fin123' },
      'bdi-admin': { email: 'admin@beautyindo.id', password: 'admin123' },
      'bdi-manager': { email: 'manager@beautyindo.id', password: 'mgr123' },
      'bdi-sales': { email: 'sales1@beautyindo.id', password: 'sales123' },
      'bdi-warehouse': { email: 'warehouse1@beautyindo.id', password: 'wh123' },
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
    <div className="bg-mesh min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Login page floating blobs */}
      <div className="login-blobs">
        <div className="login-orb login-orb-1" />
        <div className="login-orb login-orb-2" />
        <div className="login-orb login-orb-3" />
      </div>
      
      {/* Login Card */}
      <div className="glass-light p-8 w-full max-w-md shadow-2xl relative z-10 animate-fade-in rounded-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <ShoppingCart size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">OmniPOS</h1>
          <p className="text-sm text-slate-500 mt-1">Multi-Tenant ERP-MRP System</p>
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
              className="absolute right-3 top-[34px] text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded-xl border-slate-300/50 text-primary focus:ring-primary"
            />
            <label htmlFor="remember" className="text-sm text-slate-600">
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
                <span className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                Logging in...
              </span>
            ) : (
              'Login'
            )}
          </GlassButton>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 pt-4 border-t border-slate-200">
          <p className="text-xs text-slate-400 text-center mb-3">Demo Credentials</p>
          
          {/* Platform */}
          <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-2">Platform</p>
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {[
              { key: 'superadmin', label: 'Super Admin' },
            ].map((cred) => (
              <button
                key={cred.key}
                type="button"
                onClick={() => fillCredentials(cred.key)}
                className="glass hover:bg-white/30 p-2 text-xs text-slate-600/70 hover:text-slate-700 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* WN */}
          <p className="text-[10px] text-primary uppercase tracking-wider mb-2">Wangi Nusantara</p>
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
                className="glass hover:bg-white/30 p-2 text-xs text-slate-600/70 hover:text-slate-700 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* BDI */}
          <p className="text-[10px] text-secondary uppercase tracking-wider mb-2">Beauty Indo</p>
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
                className="glass hover:bg-white/30 p-2 text-xs text-slate-600/70 hover:text-slate-700 transition-colors text-center"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* FD */}
          <p className="text-[10px] text-accent uppercase tracking-wider mb-2">Fragrance Distributor</p>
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
                className="glass hover:bg-white/30 p-2 text-xs text-slate-600/70 hover:text-slate-700 transition-colors text-center"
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
