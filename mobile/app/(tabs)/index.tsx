import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ActiveBookingBanner } from '@/components/home/ActiveBookingBanner';
import { QuickActionGrid } from '@/components/home/QuickActionGrid';
import { SosHeroCard } from '@/components/home/SosHeroCard';
import { LocationPickerCard } from '@/components/location/LocationPickerCard';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppData } from '@/context/AppDataContext';
import { useAuth } from '@/context/AuthContext';
import { useLocationContext } from '@/context/LocationContext';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import type { VehicleProblem } from '@/types';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { user, isOfflineDemo } = useAuth();
  const { problems, activeBooking, setSelectedProblem, contacts } = useAppData();
  const { location } = useLocationContext();

  const vehicleLabel = user ? `${user.vehicle.make} ${user.vehicle.model} • ${user.vehicle.plateNumber}` : 'Add vehicle';

  const handleSelectProblem = (problem: VehicleProblem) => {
    setSelectedProblem(problem);
    router.push('/(tabs)/mechanics');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.greetingRow}>
          <View style={styles.greetingText}>
            <Text style={[typography.caption, { color: colors.textMuted }]}>Good day,</Text>
            <Text style={[typography.title, { color: colors.text }]}>{user?.name || 'Driver'}</Text>
          </View>
          {isOfflineDemo ? <StatusBadge label="Offline Demo" tone="warning" /> : <StatusBadge label="Live Ready" tone="success" />}
        </View>

        <LocationPickerCard location={location} onPress={() => router.push('/location-picker')} />

        <SosHeroCard
          vehicleLabel={vehicleLabel}
          onPressSos={() => router.push('/problems')}
          onPressProblems={() => router.push('/problems')}
        />

        {activeBooking ? (
          <ActiveBookingBanner
            booking={activeBooking}
            onPress={() => router.push(`/tracking/${activeBooking.id}` as any)}
          />
        ) : null}

        <View style={styles.sectionHeader}>
          <Text style={[typography.subtitle, { color: colors.text }]}>What happened to your vehicle?</Text>
          <Pressable onPress={() => router.push('/(tabs)/mechanics')}>
            <Text style={[typography.caption, { color: colors.primary }]}>View all</Text>
          </Pressable>
        </View>

        <QuickActionGrid problems={problems} onSelect={handleSelectProblem} />

        <AppCard style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: colors.primary }]}>24/7</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>Roadside Support</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: colors.success }]}>~14m</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>Avg ETA</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[typography.title, { color: colors.info }]}>{contacts.length}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>SOS Contacts</Text>
          </View>
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  greetingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  greetingText: { gap: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statsCard: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center', gap: 2 }
});
