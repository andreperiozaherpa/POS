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
    default: 'glass rounded-2xl',
    light: 'glass-light rounded-2xl',
    dark: 'glass-dark rounded-2xl',
  };

  return (
    <div
      className={cn(
        variants[variant],
        'p-6',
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
