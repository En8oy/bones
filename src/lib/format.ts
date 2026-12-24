import { brand } from '@/config/brand';

/** Locale + currency come from src/config/brand.ts */
const money = new Intl.NumberFormat(brand.locale, { style: 'currency', currency: brand.currency });
export const formatMoney = (n: number) => money.format(n);

const number = new Intl.NumberFormat(brand.locale);
export const formatNumber = (n: number) => number.format(n);

export const formatDate = (d: Date | string | number) =>
  new Date(d).toLocaleDateString(brand.locale, { day: 'numeric', month: 'short', year: 'numeric' });

/** Case/accent-insensitive search match. */
export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** "Ana María López" → "AL" (avatars). */
export const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || '?';
