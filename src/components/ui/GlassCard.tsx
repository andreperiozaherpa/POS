'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'light' | 'dark';
  hover?: boolean;
  onClick?: () => void;
}

export function GlassCard({ children, className, variant = 'default', hover = false, onClick }: GlassCardProps) {
  const variants = {
    default: 'glass',
    light: 'glass-light',
    dark: 'glass-dark',
  };

  return (
    <div
      className={cn(
        variants[variant],
        'rounded-xl p-6',
        hover && 'glass-hover cursor-pointer transition-all duration-200',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
