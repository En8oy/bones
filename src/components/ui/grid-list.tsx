import type { ReactElement } from 'react';
import { FlatList, StyleSheet, View, type FlatListProps } from 'react-native';

import { ContentWidth, useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

type Props<T> = Omit<FlatListProps<T>, 'numColumns' | 'renderItem'> & {
  renderItem: (item: T, index: number) => ReactElement;
  /** force a column count; default = responsive (1 mobile → 4 desktop) */
  columns?: number;
};

/**
 * Responsive card grid: 1 column on phones, 2–4 on tablet/desktop, centered with max width.
 * Header / empty components get the same horizontal padding.
 */
export function GridList<T>({ renderItem, columns, ListHeaderComponent, ListEmptyComponent, ...rest }: Props<T>) {
  const { colors } = useTheme();
  const r = useResponsive();
  const cols = columns ?? r.columns;
  const half = r.gutter / 2;

  return (
    <FlatList
      key={`cols-${cols}`} // FlatList can't change numColumns on the fly
      numColumns={cols}
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.container, { padding: half, maxWidth: ContentWidth.wide }]}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={ListHeaderComponent ? <View style={{ padding: half }}>{ListHeaderComponent as ReactElement}</View> : undefined}
      ListEmptyComponent={ListEmptyComponent}
      renderItem={({ item, index }) => (
        <View style={{ width: `${100 / cols}%`, padding: half }}>{renderItem(item, index)}</View>
      )}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, width: '100%', alignSelf: 'center' },
});
