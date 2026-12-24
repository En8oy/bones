/**
 * ============================================================================
 *  BRAND CONFIG: the ONLY file you need to edit to re-brand the app.
 * ============================================================================
 *  Read by the app (theme, texts, logo, legal pages, formatting) AND by
 *  app.config.ts (app name, icons, splash, PWA colors). Keep it pure data:
 *  no imports, so app.config.ts can load it at build time.
 *
 *  Quick re-brand checklist:
 *   1. name / shortName / tagline / slug / scheme
 *   2. colors.primary (and optionally secondary): full light/dark palettes are derived from them
 *   3. Replace images in /assets/brand (icon.png 1024², splash-icon.png, favicon.png, logo.png)
 *      and set logo.image to require('../../assets/brand/logo.png') if you add a logo
 *   4. company / legal / locale
 * ============================================================================
 */

export const brand = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: 'Mi App',
  shortName: 'Mi App',
  tagline: 'Una app rápida, simple y lista para crecer',
  description: 'Esqueleto de app móvil y web con Expo + React Native Web.',
  slug: 'mi-app', // url-safe, used by Expo
  scheme: 'miapp', // deep link scheme: miapp://
  version: '1.0.0',

  // ── Logo ──────────────────────────────────────────────────────────────────
  // `image`: require('../../assets/brand/logo.png') → shown in headers / auth.
  // Leave null to use `icon` (any MaterialCommunityIcons name) inside a colored circle.
  logo: {
    image: null as number | null,
    icon: 'shape-outline',
  },

  // ── Colors ────────────────────────────────────────────────────────────────
  // Only `primary` is required. Light + dark palettes, soft tints and text-on-primary
  // contrast are computed in src/constants/theme.ts. Use `overrides` to force any token.
  colors: {
    primary: '#4F46E5',
    secondary: '#0EA5E9',
    success: '#16A34A',
    warning: '#D97706',
    danger: '#DC2626',
    overrides: {
      light: {} as Record<string, string>,
      dark: {} as Record<string, string>,
    },
  },

  // ── Shape & type ──────────────────────────────────────────────────────────
  radius: 12, // base corner radius (buttons, inputs, cards scale from it)
  fonts: {
    // Web font stack. For a custom font, load it with expo-font and put its name first.
    web: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    native: undefined as string | undefined, // undefined = system font
  },

  // ── Locale ────────────────────────────────────────────────────────────────
  locale: 'es-MX',
  currency: 'MXN',

  // ── Company & legal ───────────────────────────────────────────────────────
  company: {
    legalName: 'Mi Empresa S.A. de C.V.',
    supportEmail: 'soporte@example.com',
    website: 'https://example.com',
  },
  legal: {
    updatedAt: '1 de enero de 2027',
    jurisdiction: 'los Estados Unidos Mexicanos',
  },

  // ── Marketing copy (auth side panel on desktop) ────────────────────────────
  features: [
    { icon: 'lightning-bolt-outline', text: 'Rápida y fácil de usar' },
    { icon: 'cellphone-link', text: 'Funciona en web y móvil' },
    { icon: 'shield-check-outline', text: 'Tus datos, seguros' },
  ],

  // ── Demo account (seeded by the mock auth so reviewers can log in) ─────────
  demoUser: { name: 'Usuario Demo', email: 'demo@demo.com', password: 'Demo1234' },
};

export type Brand = typeof brand;
