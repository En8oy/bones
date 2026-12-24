import { router } from 'expo-router';

import { EmptyState } from '@/components/ui';

export default function NotFound() {
  return (
    <EmptyState icon="compass-off-outline" title="Esta pantalla no existe" actionLabel="Ir al inicio" onAction={() => router.replace('/')} />
  );
}
