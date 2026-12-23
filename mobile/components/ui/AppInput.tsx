import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
}

export function AppInput({ label, error, icon, isPassword = false, style, ...rest }: AppInputProps) {
  const { colors } = useTheme();
  const [secureVisible, setSecureVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={[typography.caption, { color: colors.text }]}>{label}</Text> : null}
      <View
        style={[
          styles.inputRow,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border
          }
        ]}
      >
        {icon ? <Ionicons name={icon} size={18} color={colors.textMuted} /> : null}
        <TextInput
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword && !secureVisible}
          style={[typography.body, styles.input, { color: colors.text }, style]}
          {...rest}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setSecureVisible((prev) => !prev)}
            hitSlop={8}
            accessibilityLabel={secureVisible ? 'Hide password' : 'Show password'}
          >
            <Ionicons name={secureVisible ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={[typography.caption, { color: colors.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs
  },
  inputRow: {
    minHeight: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm
  },
  input: {
    flex: 1,
    paddingVertical: spacing.sm
  }
});
