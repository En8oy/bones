import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';

import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

function icon(name: IconName, active: IconName) {
  function TabIcon({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) {
    return <MaterialCommunityIcons name={focused ? active : name} color={color as string} size={size} />;
  }
  return TabIcon;
}

export default function TabsLayout() {
  const { colors } = useTheme();
  const { isWide, isDesktop } = useResponsive();
  return (
    <Tabs
      screenOptions={{
        // Phones: bottom tab bar. Tablet/desktop: left sidebar (labels beside icons on desktop).
        tabBarPosition: isWide ? 'left' : 'bottom',
        tabBarVariant: isWide ? 'material' : 'uikit',
        tabBarLabelPosition: isDesktop ? 'beside-icon' : 'below-icon',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: isWide
          ? { backgroundColor: colors.surface, borderRightColor: colors.border, minWidth: isDesktop ? 220 : undefined, paddingTop: 8 }
          : { backgroundColor: colors.surface, borderTopColor: colors.border },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '700' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: icon('home-outline', 'home') }} />
      <Tabs.Screen name="explore" options={{ title: 'Explorar', tabBarIcon: icon('compass-outline', 'compass') }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: icon('account-outline', 'account') }} />
    </Tabs>
  );
}
