import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ContactCard } from '@/components/contacts/ContactCard';
import { ContactFormModal } from '@/components/contacts/ContactFormModal';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { NATIONAL_HELPLINES } from '@/constants/config';
import { useAppData } from '@/context/AppDataContext';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { syncContactCreate, syncContactDelete } from '@/services/contactService';
import { spacing, typography } from '@/constants/theme';
import type { EmergencyContact } from '@/types';

export default function ContactsScreen() {
  const { colors } = useTheme();
  const { token } = useAuth();
  const { contacts, saveContact, deleteContact } = useAppData();
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<EmergencyContact | null>(null);

  const handleSave = async (contact: EmergencyContact) => {
    const synced = await syncContactCreate(contact, token);
    await saveContact(synced);
  };

  const handleDelete = async (id: string) => {
    await syncContactDelete(id, token);
    await deleteContact(id);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Emergency Contacts"
          subtitle="Quick-dial saved contacts and 24×7 helplines"
          rightAction={
            <AppButton
              title="Add"
              icon="add"
              onPress={() => {
                setEditing(null);
                setModalVisible(true);
              }}
            />
          }
        />

        <View style={styles.list}>
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onEdit={() => {
                setEditing(contact);
                setModalVisible(true);
              }}
              onDelete={() => handleDelete(contact.id)}
            />
          ))}
        </View>

        <Text style={[typography.subtitle, { color: colors.text }]}>National Emergency Helplines</Text>
        <View style={styles.list}>
          {NATIONAL_HELPLINES.map((line) => (
            <Pressable
              key={line.id}
              onPress={() => Linking.openURL(`tel:${line.number}`).catch(() => undefined)}
            >
              <AppCard style={styles.helplineRow}>
                <View style={styles.helplineBody}>
                  <Text style={[typography.bodyStrong, { color: colors.text }]}>{line.name}</Text>
                  <Text style={[typography.caption, { color: colors.textMuted }]}>{line.subtitle}</Text>
                </View>
                <View style={styles.helplineNumber}>
                  <Ionicons name="call" size={16} color={colors.danger} />
                  <Text style={[typography.subtitle, { color: colors.danger }]}>{line.number}</Text>
                </View>
              </AppCard>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <ContactFormModal
        visible={modalVisible}
        initial={editing}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  list: { gap: spacing.sm },
  helplineRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md },
  helplineBody: { flex: 1, gap: 2 },
  helplineNumber: { flexDirection: 'row', alignItems: 'center', gap: 6 }
});
