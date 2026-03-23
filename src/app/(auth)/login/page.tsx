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
    <div className="animated-gradient min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Soft floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      {/* Login Card */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl shadow-blue-500/10 relative z-10 animate-fade-in border border-white">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-violet-600 flex items-center justify-center mb-4 shadow-xl shadow-blue-500/20">
            <ShoppingCart size={36} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">OmniPOS</h1>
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
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="rounded border-slate-300 text-blue-500 focus:ring-blue-500"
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
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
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
                className="bg-slate-100 hover:bg-blue-50 rounded-lg p-2 text-xs text-slate-600 hover:text-blue-600 transition-colors text-center border border-transparent hover:border-blue-200"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* WN */}
          <p className="text-[10px] text-blue-600 uppercase tracking-wider mb-2">Wangi Nusantara</p>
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
                className="bg-slate-100 hover:bg-blue-50 rounded-lg p-2 text-xs text-slate-600 hover:text-blue-600 transition-colors text-center border border-transparent hover:border-blue-200"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* BDI */}
          <p className="text-[10px] text-violet-600 uppercase tracking-wider mb-2">Beauty Indo</p>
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
                className="bg-slate-100 hover:bg-violet-50 rounded-lg p-2 text-xs text-slate-600 hover:text-violet-600 transition-colors text-center border border-transparent hover:border-violet-200"
              >
                <p className="font-semibold">{cred.label}</p>
              </button>
            ))}
          </div>

          {/* FD */}
          <p className="text-[10px] text-cyan-600 uppercase tracking-wider mb-2">Fragrance Distributor</p>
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
                className="bg-slate-100 hover:bg-cyan-50 rounded-lg p-2 text-xs text-slate-600 hover:text-cyan-600 transition-colors text-center border border-transparent hover:border-cyan-200"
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
