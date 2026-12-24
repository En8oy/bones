import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, HelperText, Text } from 'react-native-paper';

import { AuthHeader } from '@/components/auth-header';
import { FormTextInput } from '@/components/form';
import { AuthShell } from '@/components/auth-shell';
import { brand } from '@/config/brand';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/data/store';
import { useResponsive } from '@/hooks/use-responsive';
import { loginSchema, type LoginForm } from '@/lib/schemas';

export default function LoginScreen() {
  const { signIn } = useAppStore();
  const { isWide } = useResponsive();
  const [serverError, setServerError] = useState<string>();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } });

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setServerError(undefined);
    try {
      await signIn(email, password); // guard flips → router moves to (tabs)
    } catch (e) {
      setServerError((e as Error).message);
    }
  });

  const fillDemo = () => {
    setValue('email', brand.demoUser.email, { shouldValidate: true });
    setValue('password', brand.demoUser.password, { shouldValidate: true });
  };

  return (
    <AuthShell>
      {isWide ? (
        <AuthHeader icon="login" title="Inicia sesión" subtitle="Bienvenido de vuelta" />
      ) : (
        <AuthHeader title={brand.name} subtitle={brand.tagline} />
      )}

      <View style={styles.form}>
        <FormTextInput control={control} name="email" label="Correo electrónico" icon="email-outline"
          keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
        <FormTextInput control={control} name="password" label="Contraseña" icon="lock-outline" password
          autoComplete="current-password" textContentType="password" onSubmitEditing={() => onSubmit()} returnKeyType="go" />

        <Button compact style={styles.forgot} onPress={() => router.push('/forgot-password')}>
          ¿Olvidaste tu contraseña?
        </Button>

        {serverError ? (
          <HelperText type="error" visible style={styles.center}>
            {serverError}
          </HelperText>
        ) : null}

        <Button mode="contained" onPress={() => onSubmit()} loading={isSubmitting} disabled={isSubmitting} contentStyle={styles.cta}>
          Iniciar sesión
        </Button>
        <Button mode="outlined" icon="account-circle-outline" onPress={fillDemo} contentStyle={styles.cta}>
          Usar cuenta demo
        </Button>
      </View>

      <View style={styles.footer}>
        <Text variant="bodyMedium">¿No tienes cuenta?</Text>
        <Link href="/register" asChild>
          <Button compact>Regístrate</Button>
        </Link>
      </View>
      <Link href="/terms" asChild>
        <Button compact textColor="gray" labelStyle={styles.small}>Términos y condiciones · Privacidad</Button>
      </Link>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.sm },
  forgot: { alignSelf: 'flex-end' },
  cta: { paddingVertical: Spacing.xs },
  center: { textAlign: 'center' },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  small: { fontSize: 12 },
});
