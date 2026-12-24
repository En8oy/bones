import { EmptyState } from '@/components/ui';
import { fireEvent, renderWithProviders, screen } from '@/test/render';

describe('EmptyState', () => {
  it('renders title, message and fires the action', async () => {
    const onAction = jest.fn();
    // RNTL v14: render and fireEvent are async → always await them
    await renderWithProviders(
      <EmptyState title="Sin resultados" message="Prueba otra búsqueda" actionLabel="Limpiar" onAction={onAction} />,
    );

    expect(await screen.findByText('Sin resultados')).toBeOnTheScreen();
    expect(screen.getByText('Prueba otra búsqueda')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Limpiar'));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
