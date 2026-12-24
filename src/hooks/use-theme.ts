import { useColorScheme } from 'react-native';

import { Colors, type ThemeColors } from '@/constants/theme';
import { useAppStore } from '@/data/store';

/** Resolved theme: user preference (store) → falls back to system scheme. */
export function useTheme(): { colors: ThemeColors; isDark: boolean } {
  const system = useColorScheme();
  const { themeMode } = useAppStore();
  const isDark = themeMode === 'system' ? system === 'dark' : themeMode === 'dark';
  return { colors: isDark ? Colors.dark : Colors.light, isDark };
}
