'use client';

import { cn } from '@/lib/utils';
import { useNotificationStore } from '@/stores/notificationStore';
import { Info, CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Toast } from '@/types';

const icons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
};

const styles = {
  info: 'border-blue-300/30 bg-blue-500/20',
  success: 'border-green-300/30 bg-green-500/20',
  warning: 'border-orange-300/30 bg-orange-500/20',
  error: 'border-red-300/30 bg-red-500/20',
};

const iconColors = {
  info: 'text-blue-300',
  success: 'text-green-300',
  warning: 'text-orange-300',
  error: 'text-red-300',
};

function ToastItem({ toast }: { toast: Toast }) {
  const removeToast = useNotificationStore((s) => s.removeToast);
  const Icon = icons[toast.type];

  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, toast.duration || 5000);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, removeToast]);

  return (
    <div
      className={cn(
        'toast-enter glass flex items-start gap-3 rounded-2xl border p-4 shadow-xl min-w-[320px] max-w-[420px]',
        styles[toast.type]
      )}
    >
      <Icon size={20} className={cn('mt-0.5 shrink-0', iconColors[toast.type])} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white/90">{toast.title}</p>
        <p className="text-xs text-white/70 mt-0.5">{toast.message}</p>
      </div>
      <button
        onClick={() => removeToast(toast.id)}
        className="shrink-0 p-0.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useNotificationStore((s) => s.toasts);

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
