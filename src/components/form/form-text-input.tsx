import { useState, type ComponentProps } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';

type Props<T extends FieldValues> = Omit<ComponentProps<typeof TextInput>, 'value' | 'onChangeText' | 'error'> & {
  control: Control<T>;
  name: Path<T>;
  label: string;
  icon?: string; // MaterialCommunityIcons name, shown on the left
  password?: boolean; // adds show/hide toggle
  hint?: string;
};

/** Paper TextInput wired to react-hook-form + Zod error message. */
export function FormTextInput<T extends FieldValues>({ control, name, label, icon, password, hint, ...rest }: Props<T>) {
  const [hidden, setHidden] = useState(true);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
        <View>
          <TextInput
            mode="outlined"
            label={label}
            value={value ?? ''}
            onChangeText={onChange}
            onBlur={onBlur}
            error={!!error}
            secureTextEntry={password && hidden}
            autoCapitalize={password ? 'none' : rest.autoCapitalize}
            left={icon ? <TextInput.Icon icon={icon} /> : undefined}
            right={
              password ? (
                <TextInput.Icon
                  icon={hidden ? 'eye-outline' : 'eye-off-outline'}
                  onPress={() => setHidden((h) => !h)}
                  accessibilityLabel={hidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
                />
              ) : undefined
            }
            {...rest}
          />
          {error || hint ? (
            <HelperText type={error ? 'error' : 'info'} visible style={styles.helper}>
              {error?.message ?? hint}
            </HelperText>
          ) : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({ helper: { paddingHorizontal: 4 } });
