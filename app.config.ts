import type { ConfigContext, ExpoConfig } from 'expo/config';

import { brand } from './src/config/brand.ts';

/** Expo config generated from src/config/brand.ts: don't hardcode branding here. */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: brand.name,
  slug: brand.slug,
  scheme: brand.scheme,
  version: brand.version,
  description: brand.description,
  orientation: 'default',
  icon: './assets/brand/icon.png',
  userInterfaceStyle: 'automatic',
  android: {
    adaptiveIcon: {
      backgroundColor: brand.colors.primary,
      foregroundImage: './assets/brand/android-icon-foreground.png',
      backgroundImage: './assets/brand/android-icon-background.png',
      monochromeImage: './assets/brand/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'single',
    bundler: 'metro',
    favicon: './assets/brand/favicon.png',
    name: brand.name,
    shortName: brand.shortName,
    description: brand.description,
    themeColor: brand.colors.primary,
    lang: brand.locale,
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      { backgroundColor: brand.colors.primary, image: './assets/brand/splash-icon.png', imageWidth: 76 },
    ],
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
});
