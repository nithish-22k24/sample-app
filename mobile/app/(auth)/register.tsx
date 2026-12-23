import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import { validateRegisterForm } from '@/utils/validators';

export default function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const validation = validateRegisterForm(name, email, phone, password);
    setErrors(validation);
    setSubmitError('');
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    try {
      await register(name, email, phone, password);
      router.replace('/(tabs)');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to register.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ScreenHeader
            title="Create Account"
            subtitle="Set up your BreakdownBuddy emergency profile"
            onBack={() => router.back()}
          />

          <AppCard style={styles.card}>
            <AppInput label="Full name" placeholder="Nithish Kumar" icon="person-outline" value={name} onChangeText={setName} error={errors.name} />
            <AppInput
              label="Email address"
              placeholder="driver@example.com"
              icon="mail-outline"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
            />
            <AppInput
              label="Phone number"
              placeholder="+91 98765 43210"
              icon="call-outline"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              error={errors.phone}
            />
            <AppInput
              label="Password"
              placeholder="Minimum 6 characters"
              icon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
              error={errors.password}
            />
            {submitError ? <Text style={[typography.caption, { color: colors.danger }]}>{submitError}</Text> : null}
            <AppButton title="Create Account" icon="person-add-outline" loading={loading} onPress={handleRegister} fullWidth />
          </AppCard>

          <View style={styles.footer}>
            <Text style={[typography.body, { color: colors.textMuted }]}>Already have an account?</Text>
            <Pressable onPress={() => router.replace('/(auth)/login')}>
              <Text style={[typography.bodyStrong, { color: colors.primary }]}>Sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  card: { gap: spacing.md },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xs, marginTop: spacing.sm }
});
