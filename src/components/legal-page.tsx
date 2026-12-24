import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { Screen } from '@/components/ui';
import { brand } from '@/config/brand';
import { Spacing } from '@/constants/theme';
import type { LegalSection } from '@/content/legal';
import { useTheme } from '@/hooks/use-theme';

export function LegalPage({ intro, sections }: { intro: string; sections: LegalSection[] }) {
  const { colors } = useTheme();
  return (
    <Screen>
      <Text variant="bodySmall" style={{ color: colors.textSecondary }}>
        Última actualización: {brand.legal.updatedAt}
      </Text>
      <Text variant="bodyMedium">{intro}</Text>
      {sections.map((s, i) => (
        <View key={s.title} style={styles.section}>
          <Text variant="titleMedium" style={styles.bold}>
            {i + 1}. {s.title}
          </Text>
          <Text variant="bodyMedium" style={[styles.body, { color: colors.textSecondary }]}>
            {s.body}
          </Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: Spacing.xs },
  bold: { fontWeight: '700' },
  body: { lineHeight: 22 },
});
