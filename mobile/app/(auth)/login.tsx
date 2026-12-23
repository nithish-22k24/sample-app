import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { radius, spacing, typography } from '@/constants/theme';
import { validateLoginForm } from '@/utils/validators';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { login, continueAsDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const validation = validateLoginForm(email, password);
    setErrors(validation);
    setSubmitError('');
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setLoading(true);
    await continueAsDemo();
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <View style={[styles.logo, { backgroundColor: colors.primary }]}>
              <Ionicons name="car-sport" size={30} color="#FFFFFF" />
            </View>
            <Text style={[typography.hero, { color: colors.text }]}>Welcome back</Text>
            <Text style={[typography.body, { color: colors.textMuted, textAlign: 'center' }]}>
              Sign in to request mechanics, track live ETA, and access offline DIY repair guides.
            </Text>
          </View>

          <AppCard style={styles.card}>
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
              label="Password"
              placeholder="Enter password"
              icon="lock-closed-outline"
              isPassword
              value={password}
              onChangeText={setPassword}
              error={errors.password}
            />

            <Pressable onPress={() => router.push('/(auth)/forgot-password')} style={styles.forgot}>
              <Text style={[typography.caption, { color: colors.primary }]}>Forgot password?</Text>
            </Pressable>

            {submitError ? (
              <Text style={[typography.caption, { color: colors.danger }]}>{submitError}</Text>
            ) : null}

            <AppButton title="Sign In" icon="log-in-outline" loading={loading} onPress={handleLogin} fullWidth />
            <AppButton
              title="Continue in Offline Demo Mode"
              variant="outline"
              icon="flash-outline"
              onPress={handleDemo}
              fullWidth
            />
          </AppCard>

          <View style={styles.footer}>
            <Text style={[typography.body, { color: colors.textMuted }]}>New to BreakdownBuddy?</Text>
            <Pressable onPress={() => router.push('/(auth)/register')}>
              <Text style={[typography.bodyStrong, { color: colors.primary }]}>Create account</Text>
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
  content: {
    flexGrow: 1,
    padding: spacing.xl,
    justifyContent: 'center',
    gap: spacing.xl
  },
  header: {
    alignItems: 'center',
    gap: spacing.sm
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs
  },
  card: {
    gap: spacing.md
  },
  forgot: {
    alignSelf: 'flex-end'
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs
  }
});
