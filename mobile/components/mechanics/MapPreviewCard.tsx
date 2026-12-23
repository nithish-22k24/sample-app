import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { APP_CONFIG } from '@/constants/config';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import { formatCoordinates } from '@/utils/geo';
import type { GeoLocation, MechanicProvider } from '@/types';

interface MapPreviewCardProps {
  location: GeoLocation;
  mechanics: MechanicProvider[];
}

export function MapPreviewCard({ location, mechanics }: MapPreviewCardProps) {
  const { colors } = useTheme();
  const hasGoogleKey = Boolean(APP_CONFIG.googleMapsApiKey);

  const openGoogleMaps = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
    Linking.openURL(url).catch(() => undefined);
  };

  return (
    <AppCard padded={false} style={styles.card}>
      <View style={[styles.mapCanvas, { backgroundColor: colors.secondarySoft }]}>
        <View style={styles.gridOverlay}>
          <View style={[styles.pinUser, { backgroundColor: colors.primary }]}>
            <Ionicons name="navigate" size={16} color="#FFFFFF" />
          </View>
          {mechanics.slice(0, 4).map((m, idx) => (
            <View
              key={m.id}
              style={[
                styles.pinMechanic,
                {
                  backgroundColor: '#0F2942',
                  top: 22 + (idx % 2) * 56,
                  left: 38 + idx * 62
                }
              ]}
            >
              <Ionicons name="construct" size={12} color="#FFFFFF" />
            </View>
          ))}
        </View>
        <View style={styles.badgeWrap}>
          <StatusBadge
            label={hasGoogleKey ? 'Google Maps Ready' : 'Map Preview (No API Key)'}
            tone={hasGoogleKey ? 'success' : 'warning'}
          />
        </View>
      </View>
      <View style={styles.footer}>
        <View style={styles.footerText}>
          <Text style={[typography.bodyStrong, { color: colors.text }]} numberOfLines={1}>
            {mechanics.length} providers near {location.address}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            {formatCoordinates(location.latitude, location.longitude)}
          </Text>
        </View>
        <Pressable onPress={openGoogleMaps} style={[styles.openBtn, { backgroundColor: colors.primarySoft }]}>
          <Ionicons name="open-outline" size={16} color={colors.primary} />
          <Text style={[typography.caption, { color: colors.primary }]}>Maps</Text>
        </Pressable>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden' },
  mapCanvas: { height: 132, justifyContent: 'space-between', padding: spacing.md },
  gridOverlay: { flex: 1, position: 'relative', alignItems: 'center', justifyContent: 'center' },
  pinUser: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF'
  },
  pinMechanic: {
    position: 'absolute',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF'
  },
  badgeWrap: { alignItems: 'flex-start' },
  footer: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm
  },
  footerText: { flex: 1, gap: 2 },
  openBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill
  }
});
