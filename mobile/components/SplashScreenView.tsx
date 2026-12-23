import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { APP_CONFIG } from '@/constants/config';
import { radius, spacing, typography } from '@/constants/theme';

interface SplashScreenViewProps {
  statusLabel?: string;
}

export function SplashScreenView({ statusLabel = 'Preparing roadside assistance...' }: SplashScreenViewProps) {
  const pulse = useRef(new Animated.Value(0.92)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true
    }).start();

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.06, duration: 750, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.92, duration: 750, useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [fade, pulse]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.brandWrap, { opacity: fade }]}>
        <Animated.View style={[styles.logoRing, { transform: [{ scale: pulse }] }]}>
          <View style={styles.logoCore}>
            <Ionicons name="car-sport" size={44} color="#FFFFFF" />
          </View>
        </Animated.View>
        <Text style={[typography.hero, styles.title]}>{APP_CONFIG.appName}</Text>
        <Text style={[typography.body, styles.tagline]}>{APP_CONFIG.tagline}</Text>
      </Animated.View>
      <View style={styles.footer}>
        <View style={styles.dotRow}>
          <View style={[styles.dot, { backgroundColor: '#E05A1E' }]} />
          <View style={[styles.dot, { backgroundColor: '#FF8A50' }]} />
          <View style={[styles.dot, { backgroundColor: '#FFFFFF' }]} />
        </View>
        <Text style={[typography.caption, styles.status]}>{statusLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F2942',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl * 1.5
  },
  brandWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md
  },
  logoRing: {
    width: 112,
    height: 112,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(224, 90, 30, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm
  },
  logoCore: {
    width: 82,
    height: 82,
    borderRadius: radius.pill,
    backgroundColor: '#E05A1E',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center'
  },
  tagline: {
    color: '#C7D6E6',
    textAlign: 'center',
    maxWidth: 280
  },
  footer: {
    alignItems: 'center',
    gap: spacing.sm
  },
  dotRow: {
    flexDirection: 'row',
    gap: spacing.sm
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4
  },
  status: {
    color: '#A9BDD1'
  }
});
