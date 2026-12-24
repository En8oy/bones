/**
 * CENTRAL CONFIG: import app-wide settings from here.
 *   import { brand, env } from '@/config';
 * - brand.ts → identity, colors, copy, locale (edit to re-brand)
 * - env.ts   → EXPO_PUBLIC_* variables, validated with Zod
 */
export { brand, type Brand } from './brand';
export { env, isProd } from './env';
