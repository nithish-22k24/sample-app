import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ProblemCard } from '@/components/problems/ProblemCard';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAppData } from '@/context/AppDataContext';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import type { ProblemSeverity } from '@/types';

const SEVERITIES: { value: ProblemSeverity; label: string }[] = [
  { value: 'critical', label: 'Critical' },
  { value: 'urgent', label: 'Urgent' },
  { value: 'standard', label: 'Standard' }
];

export default function ProblemsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    problems,
    selectedProblem,
    problemSeverity,
    problemNotes,
    setSelectedProblem,
    setProblemSeverity,
    setProblemNotes
  } = useAppData();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return problems;
    return problems.filter(
      (p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [problems, query]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <ScreenHeader
          title="Vehicle Problem"
          subtitle="Select your issue so we match the right roadside specialist"
          onBack={() => router.back()}
        />

        <AppInput
          placeholder="Search issues (tyre, battery, fuel...)"
          icon="search-outline"
          value={query}
          onChangeText={setQuery}
        />

        <View style={styles.list}>
          {filtered.map((problem) => (
            <ProblemCard
              key={problem.id}
              problem={problem}
              selected={problem.id === selectedProblem.id}
              onPress={() => {
                setSelectedProblem(problem);
                setProblemSeverity(problem.defaultSeverity);
              }}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Severity Level</Text>
          <View style={styles.chips}>
            {SEVERITIES.map((s) => {
              const active = problemSeverity === s.value;
              return (
                <Pressable
                  key={s.value}
                  onPress={() => setProblemSeverity(s.value)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.surface,
                      borderColor: active ? colors.primary : colors.border
                    }
                  ]}
                >
                  <Text style={[typography.caption, { color: active ? '#FFFFFF' : colors.text }]}>{s.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <AppInput
          label="Additional notes (optional)"
          placeholder="e.g. Rear left tyre punctured, near highway divider"
          multiline
          numberOfLines={3}
          value={problemNotes}
          onChangeText={setProblemNotes}
        />

        <AppButton
          title={`Find ${selectedProblem.serviceType.toUpperCase()} Providers`}
          icon="navigate-outline"
          onPress={() => router.push('/(tabs)/mechanics')}
          fullWidth
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  list: { gap: spacing.sm },
  section: { gap: spacing.sm },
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
