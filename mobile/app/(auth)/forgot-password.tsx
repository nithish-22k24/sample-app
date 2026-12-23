import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { AppInput } from '@/components/ui/AppInput';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useTheme } from '@/context/ThemeContext';
import { spacing, typography } from '@/constants/theme';
import { isValidEmail } from '@/utils/validators';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleReset = () => {
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Reset Password"
          subtitle="We will send reset instructions to your registered email"
          onBack={() => router.back()}
        />
        <AppCard style={styles.card}>
          <AppInput
            label="Email address"
            placeholder="driver@example.com"
            icon="mail-outline"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            error={error}
          />
          {sent ? (
            <Text style={[typography.body, { color: colors.success }]}>
              If an account exists for {email}, password reset instructions will be sent when email service is connected.
            </Text>
          ) : null}
          <AppButton title={sent ? 'Send Again' : 'Send Reset Link'} icon="paper-plane-outline" onPress={handleReset} fullWidth />
          <AppButton title="Back to Sign In" variant="ghost" onPress={() => router.replace('/(auth)/login')} fullWidth />
        </AppCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg },
  card: { gap: spacing.md }
});
