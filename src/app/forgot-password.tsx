import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';

import { AuthHeader } from '@/components/auth-header';
import { FormTextInput } from '@/components/form';
import { AuthShell } from '@/components/auth-shell';
import { Spacing } from '@/constants/theme';
import { requestPasswordReset } from '@/data/auth';
import { forgotPasswordSchema, type ForgotPasswordForm } from '@/lib/schemas';

export default function ForgotPasswordScreen() {
  const [sentTo, setSentTo] = useState<string>();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ForgotPasswordForm>({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: '' } });

  const onSubmit = handleSubmit(async ({ email }) => {
    await requestPasswordReset(email);
    setSentTo(email);
  });

  if (sentTo) {
    return (
      <AuthShell>
        <AuthHeader icon="email-check-outline" title="Revisa tu correo"
          subtitle={`Si existe una cuenta con ${sentTo}, te enviamos un enlace para restablecer tu contraseña.`} />
        <Button mode="contained" onPress={() => router.replace('/login')} contentStyle={styles.cta}>Volver a iniciar sesión</Button>
        <Button onPress={() => setSentTo(undefined)}>Usar otro correo</Button>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <AuthHeader icon="lock-reset" title="¿Olvidaste tu contraseña?"
        subtitle="Ingresa tu correo y te enviaremos instrucciones para restablecerla." />
      <View style={styles.form}>
        <FormTextInput control={control} name="email" label="Correo electrónico" icon="email-outline"
          keyboardType="email-address" autoCapitalize="none" onSubmitEditing={() => onSubmit()} />
        <Button mode="contained" onPress={() => onSubmit()} loading={isSubmitting} disabled={isSubmitting} contentStyle={styles.cta}>
          Enviar enlace
        </Button>
      </View>
    </AuthShell>
  );
}

const styles = StyleSheet.create({ form: { gap: Spacing.sm }, cta: { paddingVertical: Spacing.xs } });
