import { StyleSheet, View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';

import { Logo } from '@/components/logo';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Header for auth screens. No `icon` → shows the brand Logo. */
export function AuthHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      {icon ? (
        <Avatar.Icon icon={icon} size={64} color={colors.primaryText} style={{ backgroundColor: colors.primary }} />
      ) : (
        <Logo size={64} />
      )}
      <Text variant="headlineSmall" style={styles.title}>{title}</Text>
      {subtitle ? (
        <Text variant="bodyMedium" style={[styles.center, { color: colors.textSecondary }]}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: Spacing.sm, marginTop: Spacing.xl, marginBottom: Spacing.md },
  title: { fontWeight: '700', textAlign: 'center' },
  center: { textAlign: 'center' },
});
