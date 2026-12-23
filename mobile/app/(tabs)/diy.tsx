import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GuideCard } from '@/components/diy/GuideCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAppData } from '@/context/AppDataContext';
import { useTheme } from '@/context/ThemeContext';
import { spacing } from '@/constants/theme';

export default function DiyListScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { diyGuides, diyProgress } = useAppData();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return diyGuides;
    return diyGuides.filter(
      (g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
    );
  }, [diyGuides, query]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="DIY Repair Guides"
          subtitle="Offline step-by-step checklists while help is on the way"
        />
        <AppInput
          placeholder="Search guides (tyre, battery, heat...)"
          icon="search-outline"
          value={query}
          onChangeText={setQuery}
        />
        <View style={styles.list}>
          {filtered.map((guide) => (
            <GuideCard
              key={guide.id}
              guide={guide}
              completedCount={(diyProgress[guide.id] || []).length}
              onPress={() => router.push(`/diy/${guide.id}` as any)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  list: { gap: spacing.md }
});
