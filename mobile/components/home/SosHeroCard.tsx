import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing, typography } from '@/constants/theme';

interface SosHeroCardProps {
  onPressSos: () => void;
  onPressProblems: () => void;
  vehicleLabel: string;
}

export function SosHeroCard({ onPressSos, onPressProblems, vehicleLabel }: SosHeroCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.pill}>
          <Ionicons name="shield-checkmark" size={14} color="#FFD7C4" />
          <Text style={[typography.micro, styles.pillText]}>24×7 ROADSIDE SOS</Text>
        </View>
        <Text style={[typography.caption, styles.vehicle]} numberOfLines={1}>
          {vehicleLabel}
        </Text>
      </View>

      <Text style={[typography.hero, styles.title]}>Stranded on the road?</Text>
      <Text style={[typography.body, styles.subtitle]}>
        Share your location and get a verified mechanic, tow truck, or fuel delivery with upfront fixed pricing.
      </Text>

      <View style={styles.actions}>
        <Pressable onPress={onPressSos} style={({ pressed }) => [styles.sosBtn, { opacity: pressed ? 0.88 : 1 }]}>
          <Ionicons name="alert-circle" size={22} color="#FFFFFF" />
          <Text style={[typography.bodyStrong, styles.btnText]}>One-Tap SOS Help</Text>
        </Pressable>
        <Pressable onPress={onPressProblems} style={({ pressed }) => [styles.secondaryBtn, { opacity: pressed ? 0.85 : 1 }]}>
          <Text style={[typography.bodyStrong, styles.secondaryText]}>Select Issue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0F2942',
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(224,90,30,0.28)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill
  },
  pillText: { color: '#FFD7C4' },
  vehicle: { color: '#B7CCE0', flexShrink: 1 },
  title: { color: '#FFFFFF' },
  subtitle: { color: '#CBD9E8' },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs
  },
  sosBtn: {
    flex: 1.4,
    minHeight: 50,
    backgroundColor: '#DC2626',
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm
  },
  btnText: { color: '#FFFFFF' },
  secondaryBtn: {
    flex: 1,
    minHeight: 50,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center'
  },
  secondaryText: { color: '#FFFFFF' }
});
