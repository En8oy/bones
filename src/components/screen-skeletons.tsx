import { ScrollView, StyleSheet, View } from 'react-native';

import { Screen, Skeleton, SkeletonCard, SkeletonGroup, SkeletonText } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

/** Dashboard placeholder: greeting, 3 KPI cards, quick actions, featured row. */
export function DashboardSkeleton() {
  const { colors } = useTheme();
  const { isWide, columns } = useResponsive();
  const featured = isWide && columns >= 3 ? columns : isWide ? 4 : 2;
  const box = { backgroundColor: colors.surface, borderRadius: Radius.lg };

  return (
    <Screen width="wide" scroll={false}>
      <SkeletonGroup style={styles.gap}>
        <View style={styles.row}>
          <View style={[styles.flex, styles.gapSm]}>
            <Skeleton width={110} height={14} />
            <Skeleton width={170} height={26} />
          </View>
          <Skeleton circle height={44} />
        </View>
        <View style={styles.row}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={[styles.flex, box, styles.kpi]}>
              <Skeleton circle height={20} />
              <Skeleton width="70%" height={20} />
              <Skeleton width="50%" height={10} />
            </View>
          ))}
        </View>
        <Skeleton width={150} height={20} />
        <View style={styles.row}>
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={76} radius={Radius.lg} style={styles.flex} />
          ))}
        </View>
        <Skeleton width={170} height={20} />
        {isWide ? (
          <View style={styles.grid}>
            {Array.from({ length: featured }, (_, i) => (
              <View key={i} style={{ width: `${100 / Math.max(columns, 2)}%`, padding: Spacing.sm }}>
                <SkeletonCard />
              </View>
            ))}
          </View>
        ) : (
          <ScrollView horizontal scrollEnabled={false} contentContainerStyle={styles.carousel}>
            {Array.from({ length: featured }, (_, i) => (
              <View key={i} style={styles.carouselItem}>
                <SkeletonCard />
              </View>
            ))}
          </ScrollView>
        )}
      </SkeletonGroup>
    </Screen>
  );
}

/** Product detail placeholder: image + info (side by side on wide screens). */
export function DetailSkeleton() {
  const { isWide } = useResponsive();
  return (
    <Screen width="wide" scroll={false}>
      <SkeletonGroup style={[styles.gap, isWide && styles.detailWide]}>
        <Skeleton aspectRatio={4 / 3} radius={Radius.lg} style={isWide ? styles.imageWide : undefined} />
        <View style={[styles.gapSm, isWide && styles.flex]}>
          <Skeleton width={110} height={26} radius={Radius.md} />
          <Skeleton width="70%" height={28} />
          <Skeleton width={180} height={40} />
          <Skeleton width={50} height={14} />
          <SkeletonText lines={3} />
          {isWide ? <Skeleton width={280} height={48} radius={Radius.lg} style={styles.cta} /> : null}
        </View>
      </SkeletonGroup>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gap: { gap: Spacing.lg },
  gapSm: { gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  kpi: { padding: Spacing.md, gap: Spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -Spacing.sm },
  carousel: { gap: Spacing.md },
  carouselItem: { width: 260 },
  detailWide: { flexDirection: 'row', gap: Spacing.xxl, alignItems: 'flex-start' },
  imageWide: { flex: 1.2 },
  cta: { marginTop: Spacing.lg },
});
