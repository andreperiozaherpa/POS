export const PRODUCT_CATEGORIES = [
  'Parfum',
  'Skincare',
  'Makeup',
  'Hair Care',
  'Body Care',
  'Accessories',
] as const;

export const SHIFT_TYPES = {
  pagi: { label: 'Pagi', start: '08:00', end: '16:00' },
  siang: { label: 'Siang', start: '16:00', end: '00:00' },
  malam: { label: 'Malam', start: '00:00', end: '08:00' },
} as const;

export const INCOME_CATEGORIES = ['Penjualan', 'Pendapatan Lain'] as const;
export const EXPENSE_CATEGORIES = ['Pembelian', 'Operasional', 'Gaji'] as const;

export const MEMBER_TIERS = {
  bronze: { label: 'Bronze', minPoints: 0, color: '#CD7F32' },
  silver: { label: 'Silver', minPoints: 500, color: '#C0C0C0' },
  gold: { label: 'Gold', minPoints: 2000, color: '#FFD700' },
  platinum: { label: 'Platinum', minPoints: 5000, color: '#E5E4E2' },
} as const;

export const REWARD_MILESTONES = [
  { points: 100, reward: 'Diskon 5% transaksi berikutnya' },
  { points: 500, reward: 'Gratis produk sample' },
  { points: 1000, reward: 'Kaos eksklusif gratis!' },
  { points: 2500, reward: 'Voucher belanja Rp 100.000' },
  { points: 5000, reward: 'Hampers premium eksklusif!' },
] as const;
