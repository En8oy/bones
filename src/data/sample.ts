/**
 * SAMPLE DATA for the template pages (Explore list + Details).
 * Replace with the real domain of your project: keep the async signatures so
 * screens, skeletons and error states keep working unchanged.
 */
export type SampleItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  image: string;
};

const ITEMS: SampleItem[] = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  title: `Elemento de ejemplo ${i + 1}`,
  subtitle: 'Texto secundario de ejemplo',
  description:
    'Descripción de ejemplo. Sustituye estos datos en src/data/sample.ts por los de tu proyecto; las pantallas, los skeletons y los estados de error y vacío seguirán funcionando.',
  tag: ['Categoría A', 'Categoría B', 'Categoría C'][i % 3],
  image: `https://picsum.photos/seed/sample-${i + 1}/800/500`,
}));

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function listItems(): Promise<SampleItem[]> {
  await delay(600);
  return ITEMS;
}

export async function getItemById(id: string): Promise<SampleItem | undefined> {
  await delay(400);
  return ITEMS.find((i) => i.id === id);
}
