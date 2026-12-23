import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MapPreviewCard } from '@/components/mechanics/MapPreviewCard';
import { MechanicCard } from '@/components/mechanics/MechanicCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAppData } from '@/context/AppDataContext';
import { useLocationContext } from '@/context/LocationContext';
import { useTheme } from '@/context/ThemeContext';
import { enrichMechanics } from '@/services/mechanicService';
import { radius, spacing, typography } from '@/constants/theme';
import type { ServiceType } from '@/types';

const FILTERS: { label: string; value: ServiceType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Mechanic', value: 'mechanic' },
  { label: 'Towing', value: 'towing' },
  { label: 'Fuel', value: 'fuel' },
  { label: 'Lockout', value: 'lockout' }
];

type SortKey = 'eta' | 'price' | 'rating';

export default function MechanicsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { mechanics, selectedProblem } = useAppData();
  const { location } = useLocationContext();
  const [filter, setFilter] = useState<ServiceType | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortKey>('eta');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    const enriched = enrichMechanics(mechanics, location);
    const q = query.trim().toLowerCase();
    const filtered = enriched.filter((m) => {
      const matchesType = filter === 'all' || m.serviceType === filter;
      const matchesQuery =
        !q || m.name.toLowerCase().includes(q) || m.specialties.some((s) => s.toLowerCase().includes(q));
      return matchesType && matchesQuery;
    });
    return filtered.sort((a, b) => {
      if (sortBy === 'price') return (a.fixedTotalPrice ?? 0) - (b.fixedTotalPrice ?? 0);
      if (sortBy === 'rating') return b.rating - a.rating;
      return (a.etaMinutes ?? 99) - (b.etaMinutes ?? 99);
    });
  }, [mechanics, location, filter, query, sortBy]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Nearby Mechanics"
          subtitle={`Selected issue: ${selectedProblem.title}`}
        />

        <MapPreviewCard location={location} mechanics={list} />

        <AppInput
          placeholder="Search mechanics or services..."
          icon="search-outline"
          value={query}
          onChangeText={setQuery}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <Pressable
                key={item.value}
                onPress={() => setFilter(item.value)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderColor: active ? colors.primary : colors.border
                  }
                ]}
              >
                <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>{item.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sortRow}>
          <Text style={[typography.caption, { color: colors.textMuted }]}>{list.length} providers found</Text>
          <View style={styles.sortButtons}>
            {(['eta', 'price', 'rating'] as SortKey[]).map((key) => (
              <Pressable key={key} onPress={() => setSortBy(key)}>
                <Text
                  style={[
                    typography.caption,
                    { color: sortBy === key ? colors.primary : colors.textMuted, fontWeight: sortBy === key ? '700' : '500' }
                  ]}
                >
                  {key.toUpperCase()}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.list}>
          {list.map((mechanic) => (
            <MechanicCard
              key={mechanic.id}
              mechanic={mechanic}
              onBook={() => router.push(`/booking/${mechanic.id}` as any)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  chips: { gap: spacing.sm, paddingVertical: 2 },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1
  },
  sortRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sortButtons: { flexDirection: 'row', gap: spacing.md },
  list: { gap: spacing.md }
});
