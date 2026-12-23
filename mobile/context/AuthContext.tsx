import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants/config';
import { createDemoUser, loginRequest, registerRequest } from '@/services/authService';
import { readJson, removeItem, writeJson } from '@/services/storage';
import type { UserProfile, VehicleProfile } from '@/types';

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  isHydrated: boolean;
  isOfflineDemo: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, phone: string, password: string) => Promise<void>;
  continueAsDemo: () => Promise<void>;
  updateProfile: (patch: Partial<Pick<UserProfile, 'name' | 'phone'>>) => Promise<void>;
  updateVehicle: (vehicle: VehicleProfile) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isOfflineDemo, setIsOfflineDemo] = useState(false);

  useEffect(() => {
    let active = true;
    async function hydrate() {
      const savedToken = await AsyncStorage.getItem(STORAGE_KEYS.authToken).catch(() => null);
      const savedUser = await readJson<UserProfile | null>(STORAGE_KEYS.user, null);
      if (active) {
        setToken(savedToken);
        setUser(savedUser);
        setIsOfflineDemo(Boolean(savedUser?.isDemo));
        setIsHydrated(true);
      }
    }
    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const persistSession = async (nextToken: string, nextUser: UserProfile, offline = false) => {
    setToken(nextToken);
    setUser(nextUser);
    setIsOfflineDemo(offline);
    await AsyncStorage.setItem(STORAGE_KEYS.authToken, nextToken).catch(() => undefined);
    await writeJson(STORAGE_KEYS.user, nextUser);
  };

  const login = async (email: string, password: string) => {
    const res = await loginRequest(email, password);
    await persistSession(res.token, res.user, Boolean(res.offlineDemo));
  };

  const register = async (name: string, email: string, phone: string, password: string) => {
    const res = await registerRequest(name, email, phone, password);
    await persistSession(res.token, res.user, Boolean(res.offlineDemo));
  };

  const continueAsDemo = async () => {
    const demoUser = createDemoUser('driver@breakdownbuddy.app');
    await persistSession('demo-offline-token', demoUser, true);
  };

  const updateProfile = async (patch: Partial<Pick<UserProfile, 'name' | 'phone'>>) => {
    if (!user) return;
    const updated: UserProfile = { ...user, ...patch };
    setUser(updated);
    await writeJson(STORAGE_KEYS.user, updated);
  };

  const updateVehicle = async (vehicle: VehicleProfile) => {
    if (!user) return;
    const updated: UserProfile = { ...user, vehicle };
    setUser(updated);
    await writeJson(STORAGE_KEYS.user, updated);
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    setIsOfflineDemo(false);
    await removeItem(STORAGE_KEYS.authToken);
    await removeItem(STORAGE_KEYS.user);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isHydrated,
      isOfflineDemo,
      login,
      register,
      continueAsDemo,
      updateProfile,
      updateVehicle,
      logout
    }),
    [user, token, isHydrated, isOfflineDemo]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
