import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function generateTransactionCode(): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const seq = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
  return `TRX-${dateStr}-${seq}`;
}

export function calculatePointsEarned(total: number): number {
  return Math.floor(total / 10000);
}

export function getTierDiscount(tier: 'bronze' | 'silver' | 'gold' | 'platinum'): number {
  const discounts: Record<string, number> = {
    bronze: 0,
    silver: 0.02,
    gold: 0.05,
    platinum: 0.1,
  };
  return discounts[tier] ?? 0;
}
