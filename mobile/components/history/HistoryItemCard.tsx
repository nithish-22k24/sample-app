import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/pricing';
import type { BookingRecord } from '@/types';

interface HistoryItemCardProps {
  booking: BookingRecord;
  onPress: () => void;
}

export function HistoryItemCard({ booking, onPress }: HistoryItemCardProps) {
  const { colors } = useTheme();
  const tone =
    booking.status === 'cancelled'
      ? 'danger'
      : booking.status === 'completed'
        ? 'success'
        : 'primary';

  const dateLabel = new Date(booking.createdAt).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={[typography.subtitle, { color: colors.text }]}>#{booking.bookingCode}</Text>
          <StatusBadge label={booking.status.replace('_', ' ')} tone={tone} />
        </View>
        <Text style={[typography.bodyStrong, { color: colors.text }]}>
          {booking.problemTitle} — {booking.mechanicName}
        </Text>
        <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={1}>
          {booking.location.address}
        </Text>
        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[typography.caption, { color: colors.textMuted }]}>{dateLabel}</Text>
          <Text style={[typography.subtitle, { color: colors.primary }]}>{formatCurrency(booking.totalPrice)}</Text>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: spacing.sm,
    marginTop: spacing.xs
  }
});
