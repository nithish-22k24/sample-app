import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Switch, Text, View } from 'react-native';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import { isValidPhone } from '@/utils/validators';
import type { EmergencyContact } from '@/types';

interface ContactFormModalProps {
  visible: boolean;
  initial: EmergencyContact | null;
  onClose: () => void;
  onSave: (contact: EmergencyContact) => void;
}

export function ContactFormModal({ visible, initial, onClose, onSave }: ContactFormModalProps) {
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Family');
  const [phone, setPhone] = useState('');
  const [isPrimary, setIsPrimary] = useState(false);
  const [notifyOnSos, setNotifyOnSos] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      setName(initial?.name || '');
      setRelationship(initial?.relationship || 'Family');
      setPhone(initial?.phone || '');
      setIsPrimary(Boolean(initial?.isPrimary));
      setNotifyOnSos(initial ? initial.notifyOnSos : true);
      setError('');
    }
  }, [visible, initial]);

  const handleSubmit = () => {
    if (name.trim().length < 2) {
      setError('Enter a valid contact name.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Enter a valid 10–13 digit phone number.');
      return;
    }
    onSave({
      id: initial?.id || `contact-${Date.now()}`,
      name: name.trim(),
      relationship: relationship.trim() || 'Family',
      phone: phone.trim(),
      isPrimary,
      notifyOnSos
    });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[typography.title, { color: colors.text }]}>
            {initial ? 'Edit Contact' : 'Add SOS Contact'}
          </Text>
          <AppInput label="Full Name" value={name} onChangeText={setName} placeholder="Priya Sharma" icon="person-outline" />
          <AppInput label="Relationship" value={relationship} onChangeText={setRelationship} placeholder="Family / Friend" icon="people-outline" />
          <AppInput label="Phone Number" value={phone} onChangeText={setPhone} placeholder="+91 98401 12345" keyboardType="phone-pad" icon="call-outline" />
          <View style={styles.switchRow}>
            <Text style={[typography.body, { color: colors.text }]}>Set as primary SOS contact</Text>
            <Switch value={isPrimary} onValueChange={setIsPrimary} trackColor={{ true: colors.primary }} />
          </View>
          <View style={styles.switchRow}>
            <Text style={[typography.body, { color: colors.text }]}>Notify on SOS dispatch</Text>
            <Switch value={notifyOnSos} onValueChange={setNotifyOnSos} trackColor={{ true: colors.primary }} />
          </View>
          {error ? <Text style={[typography.caption, { color: colors.danger }]}>{error}</Text> : null}
          <View style={styles.btnRow}>
            <AppButton title="Cancel" variant="ghost" onPress={onClose} style={{ flex: 1 }} />
            <AppButton title="Save" onPress={handleSubmit} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderTopWidth: 1,
    padding: spacing.xl,
    gap: spacing.md
  },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btnRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs }
});
