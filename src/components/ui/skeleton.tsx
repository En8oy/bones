import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Easing, StyleSheet, View, type DimensionValue, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { ContentWidth, useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

/**
 * SKELETON LOADERS: pulse placeholders shaped like the real content.
 * Use instead of a spinner when the layout is known (lists, cards, detail).
 *   <Skeleton width="60%" height={20} />   <SkeletonText lines={3} />   <SkeletonGrid count={6} />
 */

/** One shared pulse for every skeleton inside it (keeps them in sync, one animation). */
function usePulse() {
  const [v] = useState(() => new Animated.Value(0.45));
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(v, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0.45, duration: 700, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v]);
  return v;
}

/** Wrap a group of skeletons so they pulse together; announces "loading" to screen readers. */
export function SkeletonGroup({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const opacity = usePulse();
  return (
    <Animated.View style={[{ opacity }, style]} accessibilityRole="progressbar" accessibilityLabel="Cargando">
      {children}
    </Animated.View>
  );
}

export function Skeleton({
  width = '100%',
  height = 16,
  radius = Radius.sm,
  circle,
  aspectRatio,
  style,
}: {
  width?: DimensionValue;
  height?: number;
  /** for image placeholders: size by ratio instead of height */
  aspectRatio?: number;
  radius?: number;
  circle?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        aspectRatio
          ? { width, aspectRatio, borderRadius: radius }
          : { width: circle ? height : width, height, borderRadius: circle ? height / 2 : radius },
        { backgroundColor: colors.border },
        style,
      ]}
    />
  );
}

export function SkeletonText({ lines = 3, lineHeight = 14 }: { lines?: number; lineHeight?: number }) {
  return (
    <View style={styles.text}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} height={lineHeight} width={i === lines - 1 && lines > 1 ? '60%' : '100%'} />
      ))}
    </View>
  );
}

/** Same shape as MediaCard. */
export function SkeletonCard() {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface }]}>
      <Skeleton aspectRatio={16 / 9} radius={0} />
      <View style={styles.cardBody}>
        <Skeleton width={90} height={22} radius={Radius.md} />
        <Skeleton width="75%" height={18} />
        <View style={styles.row}>
          <Skeleton width={110} height={24} />
          <Skeleton width={36} height={14} />
        </View>
      </View>
    </View>
  );
}

/** Responsive grid of card skeletons, same columns/padding as GridList. Optional header (e.g. search bar). */
export function SkeletonGrid({ count = 6, header }: { count?: number; header?: ReactNode }) {
  const { colors } = useTheme();
  const { columns, gutter } = useResponsive();
  const half = gutter / 2;
  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <SkeletonGroup style={[styles.center, { padding: half, maxWidth: ContentWidth.wide }]}>
        {header ? <View style={{ padding: half }}>{header}</View> : null}
        <View style={styles.wrap}>
          {Array.from({ length: count }, (_, i) => (
            <View key={i} style={{ width: `${100 / columns}%`, padding: half }}>
              <SkeletonCard />
            </View>
          ))}
        </View>
      </SkeletonGroup>
    </View>
  );
}

/** Search bar + category chips placeholder (catalog header). */
export function SkeletonSearchHeader({ chips = true }: { chips?: boolean }) {
  return (
    <View style={styles.header}>
      <Skeleton height={56} radius={28} />
      {chips ? (
        <View style={styles.chips}>
          {[60, 80, 90, 85, 110].map((w, i) => (
            <Skeleton key={i} width={w} height={32} radius={Radius.md} />
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { width: '100%', alignSelf: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  text: { gap: Spacing.sm },
  card: { borderRadius: Radius.lg, overflow: 'hidden' },
  cardBody: { padding: Spacing.lg, gap: Spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  header: { gap: Spacing.md },
  chips: { flexDirection: 'row', gap: Spacing.sm, overflow: 'hidden' },
});
