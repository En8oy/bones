import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Dialog, Divider, List, Portal, SegmentedButtons, Text } from 'react-native-paper';

import { Screen, Section } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useAppStore, type ThemeMode } from '@/data/store';
import { useTheme } from '@/hooks/use-theme';
import { formatDate, initials } from '@/lib/format';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, signOut, themeMode, setThemeMode } = useAppStore();
  const [confirmLogout, setConfirmLogout] = useState(false);

  return (
    <Screen width="narrow">
      <Card mode="elevated">
        <Card.Content style={styles.header}>
          <Avatar.Text size={72} label={initials(user?.name)} color={colors.primaryText} />
          <Text variant="titleLarge" style={styles.bold}>{user?.name}</Text>
          <Text variant="bodyMedium" style={{ color: colors.textSecondary }}>{user?.email}</Text>
          {user?.createdAt ? (
            <Text variant="bodySmall" style={{ color: colors.textMuted }}>Miembro desde {formatDate(user.createdAt)}</Text>
          ) : null}
          <Button mode="outlined" icon="pencil-outline" onPress={() => router.push('/edit-profile')} style={styles.edit}>
            Editar perfil
          </Button>
        </Card.Content>
      </Card>

      <Section title="Apariencia">
        <SegmentedButtons
          value={themeMode}
          onValueChange={(v) => setThemeMode(v as ThemeMode)}
          buttons={[
            { value: 'system', label: 'Sistema', icon: 'cellphone' },
            { value: 'light', label: 'Claro', icon: 'white-balance-sunny' },
            { value: 'dark', label: 'Oscuro', icon: 'weather-night' },
          ]}
        />
      </Section>

      <Section title="Cuenta">
        <Card mode="elevated">
          <List.Item title="Teléfono" description={user?.phone || 'Sin registrar'} left={(p) => <List.Icon {...p} icon="phone-outline" />} />
          <Divider />
          <List.Item title="Correo" description={user?.email} left={(p) => <List.Icon {...p} icon="email-outline" />} />
        </Card>
      </Section>

      <Section title="Legal">
        <Card mode="elevated">
          <List.Item title="Términos y condiciones" left={(p) => <List.Icon {...p} icon="file-document-outline" />}
            right={(p) => <List.Icon {...p} icon="chevron-right" />} onPress={() => router.push('/terms')} />
          <Divider />
          <List.Item title="Aviso de privacidad" left={(p) => <List.Icon {...p} icon="shield-lock-outline" />}
            right={(p) => <List.Icon {...p} icon="chevron-right" />} onPress={() => router.push('/privacy')} />
        </Card>
      </Section>

      <Button mode="contained-tonal" icon="logout" textColor={colors.danger} onPress={() => setConfirmLogout(true)}>
        Cerrar sesión
      </Button>
      <View style={styles.version}>
        <Text variant="bodySmall" style={{ color: colors.textMuted }}>Versión {Constants.expoConfig?.version ?? '1.0.0'}</Text>
      </View>

      <Portal>
        <Dialog visible={confirmLogout} onDismiss={() => setConfirmLogout(false)} style={styles.dialog}>
          <Dialog.Title>¿Cerrar sesión?</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">Tendrás que volver a iniciar sesión para acceder a tu cuenta.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setConfirmLogout(false)}>Cancelar</Button>
            <Button textColor={colors.danger} onPress={() => { setConfirmLogout(false); signOut(); }}>Cerrar sesión</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: Spacing.xs, paddingVertical: Spacing.lg },
  bold: { fontWeight: '700' },
  edit: { marginTop: Spacing.sm },
  version: { alignItems: 'center' },
  dialog: { maxWidth: 420, alignSelf: 'center', width: '90%' },
});
