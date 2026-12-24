import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, HelperText, Text } from 'react-native-paper';

import { AuthHeader } from '@/components/auth-header';
import { FormCheckbox, FormTextInput } from '@/components/form';
import { useToast } from '@/components/toast';
import { AuthShell } from '@/components/auth-shell';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/data/store';
import { useTheme } from '@/hooks/use-theme';
import { registerSchema, type RegisterForm } from '@/lib/schemas';

export default function RegisterScreen() {
  const { signUp } = useAppStore();
  const toast = useToast();
  const { colors } = useTheme();
  const [serverError, setServerError] = useState<string>();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', acceptTerms: false },
  });

  const onSubmit = handleSubmit(async ({ name, email, password }) => {
    setServerError(undefined);
    try {
      await signUp({ name, email, password });
      toast(`¡Bienvenido, ${name.split(' ')[0]}!`);
    } catch (e) {
      setServerError((e as Error).message);
    }
  });

  return (
    <AuthShell>
      <AuthHeader icon="account-plus-outline" title="Crea tu cuenta" subtitle="Solo te toma un minuto" />
      <View style={styles.form}>
        <FormTextInput control={control} name="name" label="Nombre completo" icon="account-outline" autoComplete="name" />
        <FormTextInput control={control} name="email" label="Correo electrónico" icon="email-outline"
          keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        <FormTextInput control={control} name="password" label="Contraseña" icon="lock-outline" password
          autoComplete="new-password" hint="Mínimo 8 caracteres, una mayúscula y un número" />
        <FormTextInput control={control} name="confirmPassword" label="Confirmar contraseña" icon="lock-check-outline" password />
        <FormCheckbox
          control={control}
          name="acceptTerms"
          label={
            <Text>
              Acepto los{' '}
              <Text style={{ color: colors.primary }} onPress={() => router.push('/terms')}>términos y condiciones</Text>
              {' '}y el{' '}
              <Text style={{ color: colors.primary }} onPress={() => router.push('/privacy')}>aviso de privacidad</Text>
            </Text>
          }
        />
        {serverError ? <HelperText type="error" visible>{serverError}</HelperText> : null}
        <Button mode="contained" onPress={() => onSubmit()} loading={isSubmitting} disabled={isSubmitting} contentStyle={styles.cta}>
          Crear cuenta
        </Button>
        <Button onPress={() => router.replace('/login')}>Ya tengo cuenta</Button>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  form: { gap: Spacing.sm },
  cta: { paddingVertical: Spacing.xs },
});
