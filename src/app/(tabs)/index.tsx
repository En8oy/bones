import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Avatar, Card, Divider, Icon, List, Text, TouchableRipple } from 'react-native-paper';

import { Screen, Section } from '@/components/ui';
import { Radius, Spacing } from '@/constants/theme';
import { useAppStore } from '@/data/store';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';
import { initials } from '@/lib/format';

/**
 * HOME / DASHBOARD: TEMPLATE PAGE.
 * Layout example (greeting, KPI cards, quick actions, recent list) with placeholder content.
 * Replace the placeholder arrays with real data (useAsync + a skeleton for loading).
 */
const STATS = [
  { label: 'Métrica 1', value: '128', icon: 'chart-line' },
  { label: 'Métrica 2', value: '24', icon: 'account-group-outline' },
  { label: 'Métrica 3', value: '96%', icon: 'check-decagram-outline' },
];

const ACTIONS = [
  { label: 'Explorar', icon: 'compass-outline', href: '/explore' as const },
  { label: 'Perfil', icon: 'account-outline', href: '/profile' as const },
  { label: 'Términos', icon: 'file-document-outline', href: '/terms' as const },
];

const RECENT = [
  { title: 'Actividad de ejemplo 1', description: 'Hace 5 minutos', icon: 'bell-outline' },
  { title: 'Actividad de ejemplo 2', description: 'Hace 1 hora', icon: 'check-circle-outline' },
  { title: 'Actividad de ejemplo 3', description: 'Ayer', icon: 'star-outline' },
];

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAppStore();
  const { isWide } = useResponsive();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';

  return (
    <Screen width="wide">
      <View style={styles.hello}>
        <View style={styles.flex}>
          <Text variant="bodyMedium" style={{ color: colors.textSecondary }}>{greeting},</Text>
          <Text variant="headlineSmall" style={styles.bold}>{user?.name.split(' ')[0]} 👋</Text>
        </View>
        <Avatar.Text size={44} label={initials(user?.name)} color={colors.primaryText} />
      </View>

      <View style={styles.row}>
        {STATS.map((s) => (
          <Card key={s.label} mode="elevated" style={styles.flex}>
            <Card.Content style={styles.stat}>
              <Icon source={s.icon} size={20} color={colors.primary} />
              <Text variant="titleLarge" style={styles.bold}>{s.value}</Text>
              <Text variant="labelSmall" style={{ color: colors.textSecondary }} numberOfLines={1}>{s.label}</Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      <View style={[styles.gapLg, isWide && styles.columns]}>
        <View style={[styles.gapLg, isWide && styles.flex]}>
          <Section title="Accesos rápidos">
            <View style={styles.row}>
              {ACTIONS.map((a) => (
                <TouchableRipple key={a.label} onPress={() => router.navigate(a.href)} borderless
                  style={[styles.action, { backgroundColor: colors.primarySoft }]}>
                  <View style={styles.actionInner}>
                    <Icon source={a.icon} size={24} color={colors.primary} />
                    <Text variant="labelMedium">{a.label}</Text>
                  </View>
                </TouchableRipple>
              ))}
            </View>
          </Section>
          <Section title="Sección de ejemplo">
            <Card mode="elevated">
              <Card.Content style={styles.gapSm}>
                <Text variant="titleMedium" style={styles.bold}>Título de tarjeta</Text>
                <Text variant="bodyMedium" style={{ color: colors.textSecondary }}>
                  Espacio para un resumen, una gráfica o una llamada a la acción del proyecto.
                </Text>
              </Card.Content>
            </Card>
          </Section>
        </View>

        <View style={isWide && styles.flex}>
          <Section title="Actividad reciente" action="Ver todo" onAction={() => router.navigate('/explore')}>
            <Card mode="elevated">
              {RECENT.map((r, i) => (
                <View key={r.title}>
                  {i > 0 ? <Divider /> : null}
                  <List.Item title={r.title} description={r.description} left={(p) => <List.Icon {...p} icon={r.icon} />} />
                </View>
              ))}
            </Card>
          </Section>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bold: { fontWeight: '700' },
  gapSm: { gap: Spacing.sm },
  gapLg: { gap: Spacing.lg },
  hello: { flexDirection: 'row', alignItems: 'center' },
  row: { flexDirection: 'row', gap: Spacing.sm },
  columns: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xl },
  stat: { gap: 2, paddingHorizontal: Spacing.md },
  action: { flex: 1, borderRadius: Radius.lg },
  actionInner: { alignItems: 'center', paddingVertical: Spacing.lg, gap: Spacing.xs },
});
