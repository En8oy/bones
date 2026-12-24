import type { ReactNode } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';
import { Checkbox, HelperText, Text } from 'react-native-paper';

type Props<T extends FieldValues> = { control: Control<T>; name: Path<T>; label: ReactNode };

export function FormCheckbox<T extends FieldValues>({ control, name, label }: Props<T>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View>
          <Pressable
            style={styles.row}
            onPress={() => onChange(!value)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: !!value }}>
            <Checkbox.Android status={value ? 'checked' : 'unchecked'} onPress={() => onChange(!value)} />
            <Text variant="bodyMedium" style={styles.label}>
              {label}
            </Text>
          </Pressable>
          {error ? (
            <HelperText type="error" visible>
              {error.message}
            </HelperText>
          ) : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  label: { flex: 1 },
});
