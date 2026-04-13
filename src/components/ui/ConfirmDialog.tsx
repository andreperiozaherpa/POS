'use client';

import { GlassButton } from './GlassButton';
import { GlassModal } from './GlassModal';
import { AlertTriangle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning';
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Konfirmasi',
  cancelText = 'Batal',
  variant = 'danger',
}: ConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <GlassModal isOpen={isOpen} onClose={onClose} title="" size="sm">
      <div className="text-center">
        <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
          variant === 'danger' ? 'bg-red-100' : 'bg-yellow-100'
        }`}>
          <AlertTriangle 
            size={24} 
            className={variant === 'danger' ? 'text-red-500' : 'text-yellow-500'} 
          />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-600 mb-6">{message}</p>
        <div className="flex gap-3 justify-center">
          <GlassButton variant="ghost" onClick={onClose}>
            {cancelText}
          </GlassButton>
          <GlassButton 
            variant={variant === 'danger' ? 'error' : 'warning'} 
            onClick={handleConfirm}
          >
            {confirmText}
          </GlassButton>
        </div>
      </div>
    </GlassModal>
  );
}
