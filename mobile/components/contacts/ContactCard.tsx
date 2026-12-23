import React from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '@/components/ui/AppCard';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import type { EmergencyContact } from '@/types';

interface ContactCardProps {
  contact: EmergencyContact;
  onEdit: () => void;
  onDelete: () => void;
}

export function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  const { colors } = useTheme();
  const handleCall = () => {
    Linking.openURL(`tel:${contact.phone.replace(/\s+/g, '')}`).catch(() => undefined);
  };

  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={[typography.subtitle, { color: colors.text }]}>{contact.name}</Text>
            {contact.isPrimary ? <StatusBadge label="Primary SOS" tone="danger" /> : null}
          </View>
          <Text style={[typography.caption, { color: colors.textMuted }]}>
            {contact.relationship} • {contact.phone}
          </Text>
          {contact.notifyOnSos ? (
            <Text style={[typography.caption, { color: colors.success }]}>Auto-notify enabled</Text>
          ) : null}
        </View>
        <View style={styles.actions}>
          <Pressable onPress={handleCall} hitSlop={8} style={[styles.iconBtn, { backgroundColor: colors.successSoft }]}>
            <Ionicons name="call" size={18} color={colors.success} />
          </Pressable>
          <Pressable onPress={onEdit} hitSlop={8} style={[styles.iconBtn, { backgroundColor: colors.secondarySoft }]}>
            <Ionicons name="create-outline" size={18} color={colors.text} />
          </Pressable>
          <Pressable onPress={onDelete} hitSlop={8} style={[styles.iconBtn, { backgroundColor: colors.dangerSoft }]}>
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
          </Pressable>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  info: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  actions: { flexDirection: 'row', gap: spacing.xs },
  iconBtn: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }
});
