import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppData } from '@/context/AppDataContext';
import { useAuth } from '@/context/AuthContext';
import { useLocationContext } from '@/context/LocationContext';
import { useTheme } from '@/context/ThemeContext';
import { DEFAULT_VEHICLE } from '@/services/authService';
import { createLocalBooking, syncBookingToApi } from '@/services/bookingService';
import { enrichMechanics } from '@/services/mechanicService';
import { radius, spacing, typography } from '@/constants/theme';
import { calculatePriceBreakdown, formatCurrency } from '@/utils/pricing';
import type { PaymentMethod } from '@/types';

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'upi', label: 'UPI' },
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' }
];

export default function BookingScreen() {
  const router = useRouter();
  const { mechanicId } = useLocalSearchParams<{ mechanicId: string }>();
  const { colors } = useTheme();
  const { user, token } = useAuth();
  const { location } = useLocationContext();
  const { mechanics, selectedProblem, problemSeverity, problemNotes, addBooking } = useAppData();

  const mechanic = useMemo(() => {
    const enriched = enrichMechanics(mechanics, location);
    return enriched.find((m) => m.id === mechanicId) || enriched[0];
  }, [mechanics, location, mechanicId]);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [notifyContact, setNotifyContact] = useState(true);
  const [notes, setNotes] = useState(problemNotes);
  const [submitting, setSubmitting] = useState(false);

  const pricing = calculatePriceBreakdown(
    mechanic.basePrice,
    mechanic.perKmPrice,
    mechanic.distanceKm ?? 2.5
  );

  const handleConfirm = async () => {
    setSubmitting(true);
    const local = createLocalBooking({
      problem: selectedProblem,
      severity: problemSeverity,
      mechanic,
      location,
      vehicle: user?.vehicle || DEFAULT_VEHICLE,
      paymentMethod,
      notifyEmergencyContact: notifyContact,
      notes,
      userId: user?.id
    });
    const saved = await syncBookingToApi(local, token);
    await addBooking(saved);
    setSubmitting(false);
    router.replace(`/tracking/${saved.id}` as any);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Confirm Booking"
          subtitle="Transparent fixed pricing with zero hidden charges"
          onBack={() => router.back()}
        />

        <AppCard style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={[typography.subtitle, { color: colors.text }]}>{mechanic.name}</Text>
            <StatusBadge label={`ETA ${mechanic.etaMinutes ?? 14} min`} tone="success" />
          </View>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            {selectedProblem.title} ({problemSeverity}) • {mechanic.distanceKm ?? 2.5} km away
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            Pickup: {location.address}
          </Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Price Breakdown</Text>
          <View style={styles.rowBetween}>
            <Text style={[typography.body, { color: colors.textMuted }]}>Service base charge</Text>
            <Text style={[typography.bodyStrong, { color: colors.text }]}>{formatCurrency(pricing.basePrice)}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={[typography.body, { color: colors.textMuted }]}>Distance fee ({mechanic.distanceKm ?? 2.5} km)</Text>
            <Text style={[typography.bodyStrong, { color: colors.text }]}>{formatCurrency(pricing.distanceFee)}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={[typography.body, { color: colors.textMuted }]}>Safety & dispatch fee</Text>
            <Text style={[typography.bodyStrong, { color: colors.text }]}>{formatCurrency(pricing.platformFee)}</Text>
          </View>
          <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
            <Text style={[typography.subtitle, { color: colors.text }]}>Fixed Total</Text>
            <Text style={[typography.title, { color: colors.primary }]}>{formatCurrency(pricing.totalPrice)}</Text>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Payment Method</Text>
          <View style={styles.chips}>
            {PAYMENT_OPTIONS.map((opt) => {
              const active = paymentMethod === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => setPaymentMethod(opt.value)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.background,
                      borderColor: active ? colors.primary : colors.border
                    }
                  ]}
                >
                  <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>{opt.label}</Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyStrong, { color: colors.text }]}>Notify SOS contact</Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>Prepare shareable location summary</Text>
            </View>
            <Switch value={notifyContact} onValueChange={setNotifyContact} trackColor={{ true: colors.primary }} />
          </View>

          <AppInput label="Driver notes" value={notes} onChangeText={setNotes} placeholder="Car color, landmark..." multiline />
        </AppCard>

        <AppButton
          title={`Confirm & Dispatch (${formatCurrency(pricing.totalPrice)})`}
          icon="checkmark-circle-outline"
          loading={submitting}
          onPress={handleConfirm}
          fullWidth
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  card: { gap: spacing.sm },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: spacing.md,
    marginTop: spacing.xs
  },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
