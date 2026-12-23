import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SplashScreenView } from '@/components/SplashScreenView';
import { STORAGE_KEYS } from '@/constants/config';

export default function IndexScreen() {
  const [status, setStatus] = useState('Checking your saved session...');

  useEffect(() => {
    let active = true;
    async function bootstrap() {
      try {
        const token = await AsyncStorage.getItem(STORAGE_KEYS.authToken);
        if (active) {
          setStatus(token ? 'Session ready. Launching dashboard...' : 'Ready to sign in...');
        }
      } catch {
        if (active) {
          setStatus('Offline mode ready.');
        }
      }
    }
    bootstrap();
    return () => {
      active = false;
    };
  }, []);

  return <SplashScreenView statusLabel={status} />;
}
