import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Searchbar } from 'react-native-paper';

import { MediaCard } from '@/components/media-card';
import { EmptyState, ErrorState, GridList, SkeletonGrid, SkeletonSearchHeader } from '@/components/ui';
import { listItems } from '@/data/sample';
import { useAsync } from '@/hooks/use-async';
import { useDebounce } from '@/hooks/use-debounce';
import { normalize } from '@/lib/format';

/**
 * EXPLORE: TEMPLATE PAGE (list → detail).
 * Shows the full pattern: async load + skeleton, error/retry, pull to refresh,
 * search, empty state, responsive grid, navigation to /details/[id].
 */
export default function ExploreScreen() {
  const { data, loading, error, reload, refresh, refreshing } = useAsync(listItems);
  const [query, setQuery] = useState('');
  const q = useDebounce(query, 200);

  const items = useMemo(
    () => (data ?? []).filter((i) => !q || normalize(`${i.title} ${i.subtitle} ${i.tag}`).includes(normalize(q))),
    [data, q],
  );

  if (loading && !data) return <SkeletonGrid header={<SkeletonSearchHeader chips={false} />} />;
  if (error && !data) return <ErrorState message={error.message} onRetry={reload} />;

  return (
    <GridList
      data={items}
      keyExtractor={(i) => i.id}
      onRefresh={refresh}
      refreshing={refreshing}
      ListHeaderComponent={<Searchbar placeholder="Buscar…" value={query} onChangeText={setQuery} />}
      ListEmptyComponent={
        <EmptyState icon="magnify-close" title="Sin resultados" message="Prueba con otra búsqueda."
          actionLabel="Limpiar búsqueda" onAction={() => setQuery('')} />
      }
      renderItem={(item) => (
        <MediaCard
          title={item.title}
          subtitle={item.subtitle}
          tag={item.tag}
          image={item.image}
          onPress={() => router.push({ pathname: '/details/[id]', params: { id: item.id } })}
        />
      )}
    />
  );
}
