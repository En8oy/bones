import '@/global.css';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppError } from '@/components/app-error';
import { ToastProvider } from '@/components/toast';
import { LoadingState } from '@/components/ui';
import { NavThemeDark, NavThemeLight, PaperDark, PaperLight } from '@/constants/paper-theme';
import { AppStoreProvider, useAppStore } from '@/data/store';
import { useTheme } from '@/hooks/use-theme';

// Any render error below this layout shows the global error screen (with retry).
export { AppError as ErrorBoundary };

// SDK 58: `anchor` (not initialRouteName) gives deep links a back destination.
export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppStoreProvider>
        <Shell />
      </AppStoreProvider>
    </SafeAreaProvider>
  );
}

function Shell() {
  const { isDark } = useTheme();
  const { user, hydrated } = useAppStore();
  const isAuthed = !!user;

  return (
    <PaperProvider
      theme={isDark ? PaperDark : PaperLight}
      settings={{ icon: (props) => <MaterialCommunityIcons {...(props as any)} /> }}>
      <ThemeProvider value={isDark ? NavThemeDark : NavThemeLight}>
        <ToastProvider>
              {!hydrated ? (
                <LoadingState label="" />
              ) : (
                <Stack screenOptions={{ headerBackButtonDisplayMode: 'minimal', headerShadowVisible: false }}>
                  {/* Only for signed-in users */}
                  <Stack.Protected guard={isAuthed} redirectTo="login">
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    <Stack.Screen name="details/[id]" options={{ title: 'Detalle' }} />
                    <Stack.Screen name="edit-profile" options={{ title: 'Editar perfil' }} />
                  </Stack.Protected>

                  {/* Only for guests */}
                  <Stack.Protected guard={!isAuthed} redirectTo="(tabs)">
                    <Stack.Screen name="login" options={{ headerShown: false }} />
                    <Stack.Screen name="register" options={{ title: 'Crear cuenta' }} />
                    <Stack.Screen name="forgot-password" options={{ title: 'Recuperar contraseña' }} />
                  </Stack.Protected>

                  {/* Public */}
                  <Stack.Screen name="terms" options={{ title: 'Términos y condiciones' }} />
                  <Stack.Screen name="privacy" options={{ title: 'Aviso de privacidad' }} />
                  <Stack.Screen name="+not-found" options={{ title: 'No encontrado' }} />
                </Stack>
              )}
          <StatusBar style={isDark ? 'light' : 'dark'} />
        </ToastProvider>
      </ThemeProvider>
    </PaperProvider>
  );
}
