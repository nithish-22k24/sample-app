import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { HistoryItemCard } from '@/components/history/HistoryItemCard';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAppData } from '@/context/AppDataContext';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';

type FilterTab = 'all' | 'active' | 'completed' | 'cancelled';

export default function HistoryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { bookings } = useAppData();
  const [filter, setFilter] = useState<FilterTab>('all');

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (filter === 'all') return true;
      if (filter === 'active') return !['completed', 'cancelled'].includes(b.status);
      return b.status === filter;
    });
  }, [bookings, filter]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Booking History"
          subtitle="All active, completed, and cancelled assistance requests"
          onBack={() => router.back()}
        />

        <View style={styles.chips}>
          {(['all', 'active', 'completed', 'cancelled'] as FilterTab[]).map((tab) => {
            const active = filter === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setFilter(tab)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderColor: active ? colors.primary : colors.border
                  }
                ]}
              >
                <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>
                  {tab.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {filtered.length === 0 ? (
          <AppCard style={styles.empty}>
            <Text style={[typography.subtitle, { color: colors.text }]}>No bookings in this category</Text>
            <Text style={[typography.caption, { color: colors.textMuted, textAlign: 'center' }]}>
              Your roadside assistance requests and fixed-price receipts will appear here.
            </Text>
            <AppButton title="Request Assistance" onPress={() => router.push('/(tabs)/mechanics')} />
          </AppCard>
        ) : (
          <View style={styles.list}>
            {filtered.map((booking) => (
              <HistoryItemCard
                key={booking.id}
                booking={booking}
                onPress={() => router.push(`/tracking/${booking.id}` as any)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  chips: { flexDirection: 'row', gap: spacing.xs },
  chip: { flex: 1, minHeight: 38, borderRadius: radius.pill, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl },
  list: { gap: spacing.md }
});
