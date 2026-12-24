import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Logo } from '@/components/logo';
import { Screen } from '@/components/ui';
import { brand } from '@/config/brand';
import { Spacing } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

/**
 * Layout for login / register / forgot-password.
 * Mobile: single scrolling column. Tablet/desktop: brand panel (brand.ts) on the left + centered form.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const { isWide } = useResponsive();

  if (!isWide) {
    return (
      <Screen width="narrow" edges={['top', 'bottom']} contentStyle={styles.mobile}>
        {children}
      </Screen>
    );
  }

  return (
    <SafeAreaView style={[styles.row, { backgroundColor: colors.background }]}>
      <View style={[styles.brand, { backgroundColor: colors.primary }]}>
        <View style={styles.brandInner}>
          <Logo size={72} inverted />
          <Text variant="displaySmall" style={[styles.bold, { color: colors.primaryText }]}>{brand.name}</Text>
          <Text variant="titleMedium" style={{ color: colors.primaryText, opacity: 0.9 }}>{brand.tagline}</Text>
          <View style={styles.features}>
            {brand.features.map((f) => (
              <View key={f.text} style={styles.feature}>
                <Icon source={f.icon} size={22} color={colors.primaryText} />
                <Text variant="bodyLarge" style={{ color: colors.primaryText }}>{f.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={styles.formSide}>
        <Screen width="narrow" edges={[]} contentStyle={styles.formInner}>
          {children}
        </Screen>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mobile: { justifyContent: 'center' },
  row: { flex: 1, flexDirection: 'row' },
  brand: { flex: 1, justifyContent: 'center', padding: Spacing.xxxl },
  brandInner: { maxWidth: 460, gap: Spacing.lg, alignSelf: 'center' },
  bold: { fontWeight: '800' },
  features: { gap: Spacing.md, marginTop: Spacing.xl },
  feature: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  formSide: { flex: 1 },
  formInner: { justifyContent: 'center', maxWidth: 440 },
});
