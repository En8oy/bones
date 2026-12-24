import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { Avatar, Text } from 'react-native-paper';

import { brand } from '@/config/brand';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  size?: number;
  /** show brand.name next to the mark */
  withName?: boolean;
  /** inverted = for colored backgrounds (white circle, primary icon) */
  inverted?: boolean;
};

/** Brand mark: logo image from brand.ts if set, otherwise the brand icon in a circle. */
export function Logo({ size = 64, withName, inverted }: Props) {
  const { colors } = useTheme();
  const mark = brand.logo.image ? (
    <Image source={brand.logo.image} style={{ width: size, height: size }} contentFit="contain" accessibilityLabel={brand.name} />
  ) : (
    <Avatar.Icon
      icon={brand.logo.icon}
      size={size}
      color={inverted ? colors.primary : colors.primaryText}
      style={{ backgroundColor: inverted ? colors.primaryText : colors.primary }}
      accessibilityLabel={brand.name}
    />
  );
  if (!withName) return mark;
  return (
    <View style={styles.row}>
      {mark}
      <Text variant="titleLarge" style={[styles.name, inverted && { color: colors.primaryText }]}>
        {brand.name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  name: { fontWeight: '800' },
});
