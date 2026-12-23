export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  text: string;
  textMuted: string;
  textInverse: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
}

export const lightColors: ThemeColors = {
  primary: '#E05A1E',
  primaryDark: '#B9420E',
  primarySoft: '#FFF1EA',
  secondary: '#0F2942',
  secondarySoft: '#EAF0F6',
  background: '#F4F6F9',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  border: '#DCE3EC',
  text: '#102030',
  textMuted: '#5B6B7C',
  textInverse: '#FFFFFF',
  success: '#15803D',
  successSoft: '#E8F7EE',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  danger: '#DC2626',
  dangerSoft: '#FEECEC',
  info: '#1D4ED8',
  infoSoft: '#EBF2FF'
};

export const darkColors: ThemeColors = {
  primary: '#FF8A50',
  primaryDark: '#E05A1E',
  primarySoft: '#3A2117',
  secondary: '#93C5FD',
  secondarySoft: '#162A3F',
  background: '#0A131F',
  surface: '#111E2E',
  surfaceElevated: '#17283D',
  border: '#253950',
  text: '#F1F5F9',
  textMuted: '#9FB0C3',
  textInverse: '#0A131F',
  success: '#4ADE80',
  successSoft: '#112E1F',
  warning: '#FBBF24',
  warningSoft: '#36290E',
  danger: '#F87171',
  dangerSoft: '#3A1717',
  info: '#60A5FA',
  infoSoft: '#142640'
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999
} as const;

export const typography = {
  hero: { fontSize: 28, fontWeight: '800' as const, lineHeight: 34 },
  title: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  subtitle: { fontSize: 17, fontWeight: '600' as const, lineHeight: 24 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyStrong: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '500' as const, lineHeight: 18 },
  micro: { fontSize: 11, fontWeight: '700' as const, lineHeight: 14, letterSpacing: 0.4 }
};
