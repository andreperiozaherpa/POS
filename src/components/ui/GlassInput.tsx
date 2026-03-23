'use client';

import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-white/70">{label}</label>
        )}
        <input
          ref={ref}
          className={cn(
            'glass rounded-lg px-4 py-2.5 text-sm text-white placeholder-white/40',
            'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-white/30',
            'transition-all duration-200',
            error && 'ring-2 ring-error/50 border-error/30',
            className
          )}
          {...props}
        />
        {error && <span className="text-xs text-error">{error}</span>}
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
