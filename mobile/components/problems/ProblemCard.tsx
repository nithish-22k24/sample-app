import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { VehicleProblem } from '@/types';

interface ProblemCardProps {
  problem: VehicleProblem;
  selected: boolean;
  onPress: () => void;
}

export function ProblemCard({ problem, selected, onPress }: ProblemCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: selected ? colors.primarySoft : colors.surface,
          borderColor: selected ? colors.primary : colors.border
        }
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: selected ? colors.primary : colors.secondarySoft }]}>
        <Ionicons
          name={problem.icon as keyof typeof Ionicons.glyphMap}
          size={24}
          color={selected ? '#FFFFFF' : colors.secondary}
        />
      </View>
      <View style={styles.body}>
        <View style={styles.headerRow}>
          <Text style={[typography.subtitle, { color: colors.text }]}>{problem.title}</Text>
          <StatusBadge label={problem.serviceType} tone={selected ? 'primary' : 'neutral'} />
        </View>
        <Text style={[typography.caption, { color: colors.textMuted }]}>{problem.description}</Text>
        <Text style={[typography.caption, { color: colors.primary }]}>
          Est. ₹{problem.estimateMin} – ₹{problem.estimateMax}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.lg,
    borderWidth: 1.5,
    padding: spacing.md,
    gap: spacing.md,
    alignItems: 'flex-start'
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center'
  },
  body: {
    flex: 1,
    gap: 4
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm
  }
});
