import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';

export default function ContactsTabScreen() {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <Text style={[typography.title, { color: colors.text }]}>Emergency Contacts</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1, padding: spacing.lg } });
