import React, { useMemo } from 'react';
import { Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusTimeline } from '@/components/tracking/StatusTimeline';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppData } from '@/context/AppDataContext';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import { formatCurrency } from '@/utils/pricing';
import type { BookingStatus } from '@/types';

const NEXT_STATUS: Partial<Record<BookingStatus, { status: BookingStatus; label: string }>> = {
  requested: { status: 'assigned', label: 'Mechanic accepted booking' },
  assigned: { status: 'en_route', label: 'Mechanic is en route' },
  en_route: { status: 'arrived', label: 'Mechanic arrived at pickup location' },
  arrived: { status: 'completed', label: 'Roadside repair completed' }
};

export default function TrackingScreen() {
  const router = useRouter();
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { colors } = useTheme();
  const { bookings, updateBookingStatus } = useAppData();

  const booking = useMemo(
    () => bookings.find((b) => b.id === bookingId) || bookings[0],
    [bookings, bookingId]
  );

  if (!booking) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <ScreenHeader title="Live Tracking" onBack={() => router.replace('/(tabs)')} />
          <AppCard>
            <Text style={[typography.body, { color: colors.textMuted }]}>No active booking found.</Text>
          </AppCard>
        </View>
      </SafeAreaView>
    );
  }

  const next = NEXT_STATUS[booking.status];
  const isFinal = booking.status === 'completed' || booking.status === 'cancelled';

  const handleCall = () => {
    Linking.openURL(`tel:${booking.mechanicPhone.replace(/\s+/g, '')}`).catch(() => undefined);
  };

  const handleShare = () => {
    Share.share({ message: booking.shareMessage }).catch(() => undefined);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title={`Tracking #${booking.bookingCode}`}
          subtitle={booking.mechanicName}
          onBack={() => router.replace('/(tabs)')}
        />

        <AppCard style={styles.card}>
          <View style={styles.rowBetween}>
            <StatusBadge
              label={booking.status.replace('_', ' ')}
              tone={booking.status === 'cancelled' ? 'danger' : booking.status === 'completed' ? 'success' : 'primary'}
            />
            <Text style={[typography.title, { color: colors.success }]}>
              {isFinal ? formatCurrency(booking.totalPrice) : `~${booking.etaMinutes} min`}
            </Text>
          </View>
          <Text style={[typography.bodyStrong, { color: colors.text }]}>{booking.problemTitle}</Text>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            {booking.location.address} • {booking.vehicle.plateNumber}
          </Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Live Status Timeline</Text>
          <StatusTimeline currentStatus={booking.status} />
        </AppCard>

        <View style={styles.actionsRow}>
          <AppButton title="Call Mechanic" icon="call-outline" onPress={handleCall} style={{ flex: 1 }} />
          <AppButton title="Share SOS" variant="secondary" icon="share-social-outline" onPress={handleShare} style={{ flex: 1 }} />
        </View>

        {next ? (
          <AppButton
            title={`Simulate: ${next.status.replace('_', ' ').toUpperCase()}`}
            variant="outline"
            icon="play-forward-outline"
            onPress={() => updateBookingStatus(booking.id, next.status, next.label)}
            fullWidth
          />
        ) : null}

        {!isFinal ? (
          <AppButton
            title="Cancel Booking"
            variant="danger"
            icon="close-circle-outline"
            onPress={() => updateBookingStatus(booking.id, 'cancelled', 'Cancelled by driver')}
            fullWidth
          />
        ) : (
          <AppButton title="Back to Home" onPress={() => router.replace('/(tabs)')} fullWidth />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  card: { gap: spacing.sm },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionsRow: { flexDirection: 'row', gap: spacing.sm }
});
