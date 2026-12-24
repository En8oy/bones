import { DarkTheme as NavDark, DefaultTheme as NavLight, type Theme as NavTheme } from 'expo-router';
import { configureFonts, MD3DarkTheme, MD3LightTheme, type MD3Theme } from 'react-native-paper';

import { brand } from '@/config/brand';

import { Colors, FontFamily, type ThemeColors } from './theme';

const fonts = FontFamily ? configureFonts({ config: { fontFamily: FontFamily } }) : MD3LightTheme.fonts;

function build(base: MD3Theme, c: ThemeColors): MD3Theme {
  return {
    ...base,
    roundness: brand.radius / 4, // Paper multiplies roundness ×4
    fonts,
    colors: {
      ...base.colors,
      primary: c.primary,
      onPrimary: c.primaryText,
      primaryContainer: c.primarySoft,
      onPrimaryContainer: c.text,
      secondary: c.accent,
      secondaryContainer: c.primarySoft,
      onSecondaryContainer: c.text,
      background: c.background,
      onBackground: c.text,
      surface: c.surface,
      onSurface: c.text,
      surfaceVariant: c.surfaceAlt,
      onSurfaceVariant: c.textSecondary,
      outline: c.border,
      outlineVariant: c.border,
      error: c.danger,
      elevation: {
        ...base.colors.elevation,
        level0: 'transparent',
        level1: c.surface,
        level2: c.surface,
        level3: c.surfaceAlt,
      },
    },
  };
}

export const PaperLight = build(MD3LightTheme, Colors.light);
export const PaperDark = build(MD3DarkTheme, Colors.dark);

function nav(base: NavTheme, c: ThemeColors): NavTheme {
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: c.primary,
      background: c.background,
      card: c.surface,
      text: c.text,
      border: c.border,
    },
  };
}

export const NavThemeLight = nav(NavLight, Colors.light);
export const NavThemeDark = nav(NavDark, Colors.dark);
