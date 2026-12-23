export const APP_CONFIG = {
  appName: 'BreakdownBuddy',
  tagline: 'Fast, transparent roadside help when you need it most.',
  version: '1.0.0',
  currencySymbol: '₹',
  apiBaseUrl: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api/v1',
  googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  requestTimeoutMs: 7000,
  defaultCoordinates: {
    latitude: 11.0168,
    longitude: 76.9558,
    address: 'Avinashi Road, Coimbatore, TN',
    landmark: 'Near Peelamedu Signal'
  }
} as const;

export const STORAGE_KEYS = {
  authToken: '@bb_auth_token',
  user: '@bb_user',
  themeMode: '@bb_theme_mode',
  bookings: '@bb_bookings',
  contacts: '@bb_contacts',
  diyProgress: '@bb_diy_progress',
  vehicle: '@bb_vehicle',
  selectedLocation: '@bb_selected_location'
} as const;

export const NATIONAL_HELPLINES = [
  { id: 'h-112', name: 'National Emergency', number: '112', subtitle: 'Police, Fire & Rescue (24×7)' },
  { id: 'h-108', name: 'Medical Ambulance', number: '108', subtitle: 'Emergency medical response' },
  { id: 'h-1033', name: 'Highway Helpline', number: '1033', subtitle: 'National Highways breakdown support' }
] as const;
