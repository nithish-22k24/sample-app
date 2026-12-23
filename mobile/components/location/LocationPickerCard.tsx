import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import { formatCoordinates } from '@/utils/geo';
import type { GeoLocation } from '@/types';

interface LocationPickerCardProps {
  location: GeoLocation;
  onPress: () => void;
}

export function LocationPickerCard({ location, onPress }: LocationPickerCardProps) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.row}>
        <Ionicons name="location" size={24} color={colors.primary} />
        <View style={styles.body}>
          <View style={styles.top}>
            <Text style={[typography.micro, { color: colors.textMuted }]}>PICKUP LOCATION</Text>
            <StatusBadge
              label={location.source}
              tone={location.source === 'gps' ? 'success' : location.source === 'manual' ? 'info' : 'warning'}
            />
          </View>
          <Text style={[typography.bodyStrong, { color: colors.text }]} numberOfLines={1}>
            {location.address}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]} numberOfLines={1}>
            {location.landmark ? `${location.landmark} • ` : ''}
            {formatCoordinates(location.latitude, location.longitude)}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  body: { flex: 1, gap: 2 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }
});
