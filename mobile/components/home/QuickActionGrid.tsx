import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { VehicleProblem } from '@/types';

interface QuickActionGridProps {
  problems: VehicleProblem[];
  onSelect: (problem: VehicleProblem) => void;
}

export function QuickActionGrid({ problems, onSelect }: QuickActionGridProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.grid}>
      {problems.map((problem) => (
        <Pressable
          key={problem.id}
          onPress={() => onSelect(problem)}
          style={({ pressed }) => [
            styles.tile,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              opacity: pressed ? 0.8 : 1
            }
          ]}
        >
          <View style={[styles.iconWrap, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name={problem.icon as keyof typeof Ionicons.glyphMap} size={22} color={colors.primary} />
          </View>
          <Text style={[typography.bodyStrong, { color: colors.text }]} numberOfLines={1}>
            {problem.title}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={1}>
            ₹{problem.estimateMin}–₹{problem.estimateMax}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  tile: {
    width: '48.5%',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.xs
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4
  }
});
