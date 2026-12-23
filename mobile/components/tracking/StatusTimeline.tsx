import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import type { BookingStatus } from '@/types';

const STEPS: { status: BookingStatus; label: string }[] = [
  { status: 'requested', label: 'SOS Requested' },
  { status: 'assigned', label: 'Mechanic Assigned' },
  { status: 'en_route', label: 'En Route' },
  { status: 'arrived', label: 'Arrived on Spot' },
  { status: 'completed', label: 'Service Completed' }
];

interface StatusTimelineProps {
  currentStatus: BookingStatus;
}

export function StatusTimeline({ currentStatus }: StatusTimelineProps) {
  const { colors } = useTheme();
  const currentIndex =
    currentStatus === 'cancelled'
      ? -1
      : STEPS.findIndex((s) => s.status === currentStatus);

  return (
    <View style={styles.wrap}>
      {STEPS.map((step, idx) => {
        const done = idx <= currentIndex;
        const active = idx === currentIndex;
        return (
          <View key={step.status} style={styles.row}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.dot,
                  {
                    backgroundColor: done ? colors.success : colors.border,
                    borderColor: active ? colors.primary : 'transparent'
                  }
                ]}
              >
                {done ? <Ionicons name="checkmark" size={12} color="#FFFFFF" /> : null}
              </View>
              {idx < STEPS.length - 1 ? (
                <View style={[styles.line, { backgroundColor: idx < currentIndex ? colors.success : colors.border }]} />
              ) : null}
            </View>
            <Text
              style={[
                active ? typography.bodyStrong : typography.body,
                { color: done ? colors.text : colors.textMuted, paddingTop: 1 }
              ]}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
      {currentStatus === 'cancelled' ? (
        <Text style={[typography.bodyStrong, { color: colors.danger, marginTop: spacing.xs }]}>
          Booking cancelled by driver.
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 2 },
  row: { flexDirection: 'row', gap: spacing.md, minHeight: 38 },
  rail: { alignItems: 'center', width: 22 },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  line: { width: 2, flex: 1, marginVertical: 2 }
});
