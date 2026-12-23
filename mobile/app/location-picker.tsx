import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useLocationContext } from '@/context/LocationContext';
import { useTheme } from '@/context/ThemeContext';
import { PRESET_LOCATIONS } from '@/services/locationService';
import { radius, spacing, typography } from '@/constants/theme';
import { formatCoordinates } from '@/utils/geo';

export default function LocationPickerScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { location, loading, error, refreshGps, setManualLocation, selectPresetLocation } = useLocationContext();
  const [address, setAddress] = useState(location.address);
  const [landmark, setLandmark] = useState(location.landmark || '');

  const handleSaveManual = async () => {
    await setManualLocation(address, landmark);
    router.back();
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Pickup Location"
          subtitle="Use live GPS or enter a clear roadside landmark"
          onBack={() => router.back()}
        />

        <AppButton
          title="Use Current GPS Location"
          icon="locate-outline"
          loading={loading}
          onPress={refreshGps}
          fullWidth
        />

        {error ? <Text style={[typography.caption, { color: colors.warning }]}>{error}</Text> : null}

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Manual Address / Landmark</Text>
          <AppInput label="Street / Area" value={address} onChangeText={setAddress} icon="map-outline" />
          <AppInput label="Nearby Landmark" value={landmark} onChangeText={setLandmark} placeholder="e.g. Near toll plaza" icon="flag-outline" />
          <AppButton title="Save Pickup Location" variant="secondary" onPress={handleSaveManual} fullWidth />
        </AppCard>

        <View style={styles.presets}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Quick Demo Coordinates</Text>
          {PRESET_LOCATIONS.map((preset) => (
            <Pressable
              key={preset.address}
              onPress={async () => {
                await selectPresetLocation(preset);
                router.back();
              }}
              style={[styles.presetRow, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <Ionicons name="pin-outline" size={20} color={colors.primary} />
              <View style={styles.presetText}>
                <Text style={[typography.bodyStrong, { color: colors.text }]}>{preset.address}</Text>
                <Text style={[typography.caption, { color: colors.textMuted }]}>
                  {preset.landmark} • {formatCoordinates(preset.latitude, preset.longitude)}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  card: { gap: spacing.md },
  presets: { gap: spacing.sm },
  presetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1
  },
  presetText: { flex: 1, gap: 2 }
});
