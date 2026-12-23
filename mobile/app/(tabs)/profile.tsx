import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { VehicleEditorModal } from '@/components/profile/VehicleEditorModal';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { APP_CONFIG } from '@/constants/config';
import { useAppData } from '@/context/AppDataContext';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { DEFAULT_VEHICLE } from '@/services/authService';
import { radius, spacing, typography, ThemeMode } from '@/constants/theme';

const THEMES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' }
];

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, mode, setMode } = useTheme();
  const { user, isOfflineDemo, updateVehicle, logout } = useAuth();
  const { bookings } = useAppData();
  const [vehicleModal, setVehicleModal] = useState(false);

  const vehicle = user?.vehicle || DEFAULT_VEHICLE;
  const initials = (user?.name || 'Driver')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Profile & Settings" subtitle="Vehicle profile, appearance, and history" />

        <AppCard style={styles.profileCard}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={[typography.title, { color: '#FFFFFF' }]}>{initials}</Text>
          </View>
          <View style={styles.profileCopy}>
            <Text style={[typography.subtitle, { color: colors.text }]}>{user?.name || 'Driver'}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>{user?.email || 'driver@breakdownbuddy.app'}</Text>
            <Text style={[typography.caption, { color: colors.textMuted }]}>{user?.phone || '+91 98765 43210'}</Text>
          </View>
          {isOfflineDemo ? <StatusBadge label="Demo" tone="warning" /> : <StatusBadge label="Verified" tone="success" />}
        </AppCard>

        <AppCard style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={[typography.subtitle, { color: colors.text }]}>Saved Vehicle</Text>
            <Pressable onPress={() => setVehicleModal(true)}>
              <Text style={[typography.caption, { color: colors.primary }]}>Edit</Text>
            </Pressable>
          </View>
          <Text style={[typography.bodyStrong, { color: colors.text }]}>
            {vehicle.make} {vehicle.model} ({vehicle.year})
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            Plate: {vehicle.plateNumber} • Fuel: {vehicle.fuelType}
          </Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Appearance</Text>
          <View style={styles.chips}>
            {THEMES.map((t) => {
              const active = mode === t.value;
              return (
                <Pressable
                  key={t.value}
                  onPress={() => setMode(t.value)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.background,
                      borderColor: active ? colors.primary : colors.border
                    }
                  ]}
                >
                  <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>{t.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        <Pressable onPress={() => router.push('/history')}>
          <AppCard style={styles.linkRow}>
            <Ionicons name="time-outline" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyStrong, { color: colors.text }]}>Booking History</Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>{bookings.length} total assistance requests</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </AppCard>
        </Pressable>

        <AppButton title="Sign Out" variant="danger" icon="log-out-outline" onPress={handleLogout} fullWidth />
        <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center' }]}>
          {APP_CONFIG.appName} v{APP_CONFIG.version}
        </Text>
      </ScrollView>

      <VehicleEditorModal
        visible={vehicleModal}
        vehicle={vehicle}
        onClose={() => setVehicleModal(false)}
        onSave={updateVehicle}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  profileCopy: { flex: 1, gap: 2 },
  card: { gap: spacing.sm },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chip: { flex: 1, minHeight: 40, borderRadius: radius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }
});
