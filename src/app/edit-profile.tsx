import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { Button, TextInput } from 'react-native-paper';

import { FormTextInput } from '@/components/form';
import { useToast } from '@/components/toast';
import { Screen } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useAppStore } from '@/data/store';
import { profileSchema, type ProfileForm } from '@/lib/schemas';

export default function EditProfileScreen() {
  const { user, updateProfile } = useAppStore();
  const toast = useToast();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting, isDirty },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name ?? '', phone: user?.phone ?? '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await updateProfile(values);
      toast('Perfil actualizado');
      router.back();
    } catch (e) {
      toast((e as Error).message);
    }
  });

  return (
    <Screen
      width="narrow"
      footer={
        <Button mode="contained" onPress={() => onSubmit()} loading={isSubmitting} disabled={!isDirty || isSubmitting} contentStyle={styles.cta}>
          Guardar cambios
        </Button>
      }>
      <View style={styles.form}>
        <FormTextInput control={control} name="name" label="Nombre completo" icon="account-outline" />
        <FormTextInput control={control} name="phone" label="Teléfono" icon="phone-outline" keyboardType="phone-pad"
          maxLength={10} hint="10 dígitos, opcional" />
        <TextInput mode="outlined" label="Correo electrónico" value={user?.email} disabled
          left={<TextInput.Icon icon="email-outline" />} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({ form: { gap: Spacing.sm }, cta: { paddingVertical: Spacing.xs } });
