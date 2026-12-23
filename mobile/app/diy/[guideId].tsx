import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useAppData } from '@/context/AppDataContext';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';

export default function DiyGuideDetailScreen() {
  const router = useRouter();
  const { guideId } = useLocalSearchParams<{ guideId: string }>();
  const { colors } = useTheme();
  const { diyGuides, diyProgress, toggleDiyStep, resetDiyGuide } = useAppData();

  const guide = diyGuides.find((g) => g.id === guideId) || diyGuides[0];
  const doneSteps = diyProgress[guide.id] || [];
  const pct = guide.steps.length > 0 ? Math.round((doneSteps.length / guide.steps.length) * 100) : 0;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title={guide.title}
          subtitle={`${guide.category} • ~${guide.durationMinutes} min • ${pct}% done`}
          onBack={() => router.back()}
        />

        <AppCard style={[styles.warningCard, { backgroundColor: colors.warningSoft, borderColor: colors.warning }]}>
          <Ionicons name="warning" size={20} color={colors.warning} />
          <Text style={[typography.body, { color: colors.text, flex: 1 }]}>{guide.safetyWarning}</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={[typography.subtitle, { color: colors.text }]}>Tools Required</Text>
          <View style={styles.chips}>
            {guide.toolsRequired.map((tool) => (
              <StatusBadge key={tool} label={tool} tone="neutral" />
            ))}
          </View>
        </AppCard>

        <View style={styles.steps}>
          {guide.steps.map((step) => {
            const checked = doneSteps.includes(step.stepNumber);
            return (
              <Pressable
                key={step.stepNumber}
                onPress={() => toggleDiyStep(guide.id, step.stepNumber)}
                style={[
                  styles.stepRow,
                  {
                    backgroundColor: checked ? colors.successSoft : colors.surface,
                    borderColor: checked ? colors.success : colors.border
                  }
                ]}
              >
                <View style={[styles.check, { backgroundColor: checked ? colors.success : 'transparent', borderColor: checked ? colors.success : colors.border }]}>
                  {checked ? <Ionicons name="checkmark" size={14} color="#FFFFFF" /> : null}
                </View>
                <View style={styles.stepBody}>
                  <Text style={[typography.bodyStrong, { color: colors.text }]}>
                    {step.stepNumber}. {step.title}
                  </Text>
                  <Text style={[typography.body, { color: colors.textMuted }]}>{step.instruction}</Text>
                  {step.warning ? (
                    <Text style={[typography.caption, { color: colors.danger }]}>Caution: {step.warning}</Text>
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <AppButton title="Reset Checklist" variant="outline" icon="refresh-outline" onPress={() => resetDiyGuide(guide.id)} fullWidth />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  warningCard: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  card: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  steps: { gap: spacing.sm },
  stepRow: {
    flexDirection: 'row',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    alignItems: 'flex-start'
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2
  },
  stepBody: { flex: 1, gap: 4 }
});
