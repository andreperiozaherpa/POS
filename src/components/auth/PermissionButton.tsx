'use client';

import { GlassButton } from '@/components/ui/GlassButton';
import { useAuthStore } from '@/stores/authStore';
import { Lock } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

interface PermissionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  resource: string;
  action: 'create' | 'read' | 'update' | 'delete' | 'approve';
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showLockIcon?: boolean;
}

export function PermissionButton({
  resource,
  action,
  children,
  variant = 'primary',
  size = 'md',
  showLockIcon = true,
  ...props
}: PermissionButtonProps) {
  const hasPermission = useAuthStore((s) => s.hasPermission);
  const canPerform = hasPermission(resource, action);

  if (!canPerform) {
    if (showLockIcon) {
      return (
        <button
          disabled
          className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-300 bg-slate-100 cursor-not-allowed"
          {...props}
        >
          <Lock size={14} />
          <span className="opacity-50">{children}</span>
        </button>
      );
    }
    return null;
  }

  return (
    <GlassButton variant={variant} size={size} {...props}>
      {children}
    </GlassButton>
  );
}
