import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { DiyGuide } from '@/types';

interface GuideCardProps {
  guide: DiyGuide;
  completedCount: number;
  onPress: () => void;
}

export function GuideCard({ guide, completedCount, onPress }: GuideCardProps) {
  const { colors } = useTheme();
  const total = guide.steps.length;
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.header}>
          <StatusBadge
            label={guide.difficulty}
            tone={guide.difficulty === 'Caution' ? 'warning' : guide.difficulty === 'Moderate' ? 'info' : 'success'}
          />
          <Text style={[typography.caption, { color: colors.textMuted }]}>{guide.durationMinutes} min</Text>
        </View>
        <Text style={[typography.subtitle, { color: colors.text }]}>{guide.title}</Text>
        <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={2}>
          {guide.safetyWarning}
        </Text>
        <View style={[styles.track, { backgroundColor: colors.border }]}>
          <View style={[styles.fill, { width: `${pct}%`, backgroundColor: colors.primary }]} />
        </View>
        <View style={styles.footer}>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            {completedCount}/{total} steps completed ({pct}%)
          </Text>
          <Ionicons name="chevron-forward" size={18} color={colors.primary} />
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  track: { height: 6, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});
