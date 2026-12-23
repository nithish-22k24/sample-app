import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import type { MechanicProvider } from '@/types';

interface MechanicCardProps {
  mechanic: MechanicProvider;
  onBook: () => void;
}

export function MechanicCard({ mechanic, onBook }: MechanicCardProps) {
  const { colors } = useTheme();
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <View style={styles.nameRow}>
            <Text style={[typography.subtitle, { color: colors.text }]} numberOfLines={1}>
              {mechanic.name}
            </Text>
            {mechanic.verified ? <Ionicons name="checkmark-circle" size={18} color={colors.success} /> : null}
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={[typography.caption, { color: colors.text }]}>
              {mechanic.rating.toFixed(1)} ({mechanic.reviewCount})
            </Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>•</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>
              {mechanic.distanceKm ?? 2.4} km away
            </Text>
          </View>
        </View>
        <StatusBadge label={mechanic.serviceType} tone="info" />
      </View>

      <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={2}>
        {mechanic.specialties.join(' • ')}
      </Text>

      <View style={[styles.priceRow, { borderTopColor: colors.border }]}>
        <View>
          <Text style={[typography.micro, { color: colors.textMuted }]}>EST. ETA</Text>
          <Text style={[typography.subtitle, { color: colors.success }]}>{mechanic.etaMinutes ?? 12} min</Text>
        </View>
        <View>
          <Text style={[typography.micro, { color: colors.textMuted }]}>FIXED PRICE</Text>
          <Text style={[typography.subtitle, { color: colors.primary }]}>
            ₹{mechanic.fixedTotalPrice ?? mechanic.basePrice}
          </Text>
        </View>
        <AppButton title="Book Now" icon="flash-outline" onPress={onBook} />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.sm },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.sm },
  titleWrap: { flex: 1, gap: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingTop: spacing.md,
    marginTop: spacing.xs
  }
});
