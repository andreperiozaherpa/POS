import { create } from 'zustand';
import type { Toast, ToastType } from '@/types';
import { generateId } from '@/lib/utils';

interface NotificationState {
  toasts: Toast[];
  addToast: (type: ToastType, title: string, message: string, duration?: number) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  toasts: [],
  addToast: (type, title, message, duration = 5000) => {
    const toast: Toast = {
      id: generateId(),
      type,
      title,
      message,
      duration,
    };
    set((state) => ({ toasts: [...state.toasts, toast] }));
  },
  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },
  clearAll: () => set({ toasts: [] }),
}));
