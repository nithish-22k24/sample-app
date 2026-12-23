import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { BookingRecord } from '@/types';

interface ActiveBookingBannerProps {
  booking: BookingRecord;
  onPress: () => void;
}

export function ActiveBookingBanner({ booking, onPress }: ActiveBookingBannerProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.banner,
        {
          backgroundColor: colors.successSoft,
          borderColor: colors.success,
          opacity: pressed ? 0.88 : 1
        }
      ]}
    >
      <View style={styles.left}>
        <StatusBadge label={booking.status.replace('_', ' ')} tone="success" />
        <Text style={[typography.subtitle, { color: colors.text }]}>{booking.mechanicName}</Text>
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          {booking.problemTitle} • ETA ~{booking.etaMinutes} min • #{booking.bookingCode}
        </Text>
      </View>
      <Ionicons name="chevron-forward-circle" size={28} color={colors.success} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.lg,
    borderWidth: 1.5,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md
  },
  left: {
    flex: 1,
    gap: 4
  }
});
