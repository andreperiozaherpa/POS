'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassBadgeProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

export function GlassBadge({ children, variant = 'default', size = 'sm', className }: GlassBadgeProps) {
  const variants = {
    default: 'bg-white/10 text-white/80 border-white/10',
    primary: 'bg-primary/20 text-blue-300 border-primary/30',
    success: 'bg-success/20 text-green-300 border-success/30',
    warning: 'bg-warning/20 text-orange-300 border-warning/30',
    error: 'bg-error/20 text-red-300 border-error/30',
    info: 'bg-accent/20 text-teal-300 border-accent/30',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
