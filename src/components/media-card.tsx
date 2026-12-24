import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';

import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  title: string;
  subtitle?: string;
  image?: string;
  tag?: string;
  /** right side of the footer row (price, rating, status…) */
  meta?: ReactNode;
  /** floating action over the image (e.g. an IconButton) */
  action?: ReactNode;
  onPress?: () => void;
};

/** Generic image card for grids/lists. Pairs with SkeletonCard (same shape). */
export function MediaCard({ title, subtitle, image, tag, meta, action, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Card mode="elevated" onPress={onPress}>
      {image ? (
        <View>
          <Card.Cover source={{ uri: image }} style={styles.cover} />
          {action ? <View style={styles.action}>{action}</View> : null}
        </View>
      ) : null}
      <Card.Content style={styles.content}>
        {tag ? (
          <Chip compact style={styles.chip} textStyle={styles.chipText}>
            {tag}
          </Chip>
        ) : null}
        <Text variant="titleMedium" numberOfLines={1} style={styles.bold}>
          {title}
        </Text>
        {subtitle || meta ? (
          <View style={styles.row}>
            {subtitle ? (
              <Text variant="bodyMedium" numberOfLines={1} style={[styles.flex, { color: colors.textSecondary }]}>
                {subtitle}
              </Text>
            ) : null}
            {meta}
          </View>
        ) : null}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  cover: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
  action: { position: 'absolute', top: Spacing.xs, right: Spacing.xs },
  content: { paddingTop: Spacing.md, gap: Spacing.xs },
  chip: { alignSelf: 'flex-start' },
  chipText: { fontSize: 12, marginVertical: 2 },
  bold: { fontWeight: '700' },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
});
