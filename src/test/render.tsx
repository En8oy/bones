/**
 * Test helper: render a component with the same providers the app uses.
 *   import { renderWithProviders, screen } from '@/test/render';
 *   await renderWithProviders(<MyComponent />);   // RNTL v14: render is async
 */
import { render, type RenderOptions } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastProvider } from '@/components/toast';
import { PaperLight } from '@/constants/paper-theme';
import { AppStoreProvider } from '@/data/store';

function Providers({ children }: { children: ReactNode }) {
  return (
    <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } }}>
      <AppStoreProvider>
        <PaperProvider theme={PaperLight}>
          <ToastProvider>{children}</ToastProvider>
        </PaperProvider>
      </AppStoreProvider>
    </SafeAreaProvider>
  );
}

export const renderWithProviders = (ui: ReactElement, options?: RenderOptions) =>
  render(ui, { wrapper: Providers, ...options });

export * from '@testing-library/react-native';
