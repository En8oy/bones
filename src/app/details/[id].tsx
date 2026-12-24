import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Chip, Text } from 'react-native-paper';

import { DetailSkeleton } from '@/components/screen-skeletons';
import { useToast } from '@/components/toast';
import { EmptyState, ErrorState, Screen } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { getItemById } from '@/data/sample';
import { useAsync } from '@/hooks/use-async';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

/** DETAILS: TEMPLATE PAGE. Image + info (side by side on wide screens) + primary action. */
export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { isWide } = useResponsive();
  const toast = useToast();
  const { data: item, loading, error, reload } = useAsync(() => getItemById(id), [id]);

  if (loading) return <DetailSkeleton />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!item) return <EmptyState icon="help-circle-outline" title="No encontrado" message={`No existe el elemento ${id}.`} />;

  const cta = (
    <Button mode="contained" icon="check" onPress={() => toast('Acción de ejemplo')} contentStyle={styles.cta}>
      Acción principal
    </Button>
  );

  return (
    <Screen width="wide" footer={isWide ? undefined : cta}>
      <Stack.Screen options={{ title: item.title }} />
      <View style={[styles.layout, isWide && styles.layoutWide]}>
        <Image source={item.image} style={[styles.image, isWide && styles.imageWide]} contentFit="cover" transition={200} />
        <View style={[styles.info, isWide && styles.infoWide]}>
          <Chip compact style={styles.chip}>{item.tag}</Chip>
          <Text variant="headlineSmall" style={styles.bold}>{item.title}</Text>
          <Text variant="titleMedium" style={{ color: colors.textSecondary }}>{item.subtitle}</Text>
          <Text variant="bodyLarge">{item.description}</Text>
          {isWide ? <View style={styles.inlineCta}>{cta}</View> : null}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: { gap: Spacing.lg },
  layoutWide: { flexDirection: 'row', gap: Spacing.xxl, alignItems: 'flex-start' },
  image: { width: '100%', aspectRatio: 16 / 10, borderRadius: Radius.lg },
  imageWide: { flex: 1.2 },
  info: { gap: Spacing.sm },
  infoWide: { flex: 1, paddingTop: Spacing.sm },
  chip: { alignSelf: 'flex-start' },
  bold: { fontWeight: '700' },
  inlineCta: { marginTop: Spacing.lg, alignSelf: 'flex-start', minWidth: 280 },
  cta: { paddingVertical: Spacing.xs },
});
