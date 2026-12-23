import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { SplashScreenView } from '@/components/SplashScreenView';
import { useAuth } from '@/context/AuthContext';

export default function IndexScreen() {
  const router = useRouter();
  const { user, isHydrated } = useAuth();

  useEffect(() => {
    if (!isHydrated) return;
    const timer = setTimeout(() => {
      if (user) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 650);
    return () => clearTimeout(timer);
  }, [isHydrated, router, user]);

  return (
    <SplashScreenView
      statusLabel={isHydrated ? (user ? 'Launching BreakdownBuddy...' : 'Opening sign in...') : 'Hydrating session...'}
    />
  );
}
