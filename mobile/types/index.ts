export type ServiceType = 'mechanic' | 'towing' | 'fuel' | 'lockout';

export type ProblemSeverity = 'critical' | 'urgent' | 'standard';

export type BookingStatus = 'requested' | 'assigned' | 'en_route' | 'arrived' | 'completed' | 'cancelled';

export type PaymentMethod = 'upi' | 'cash' | 'card';

export interface VehicleProfile {
  make: string;
  model: string;
  year: string;
  plateNumber: string;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'CNG' | 'Hybrid';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role?: 'user' | 'mechanic' | 'admin';
  vehicle: VehicleProfile;
  isDemo?: boolean;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  address: string;
  landmark?: string;
  accuracyMeters?: number;
  source: 'gps' | 'manual' | 'preset';
  updatedAt: string;
}

export interface VehicleProblem {
  id: string;
  title: string;
  category: string;
  description: string;
  serviceType: ServiceType;
  icon: string;
  estimateMin: number;
  estimateMax: number;
  defaultSeverity: ProblemSeverity;
}

export interface MechanicProvider {
  id: string;
  name: string;
  serviceType: ServiceType;
  specialties: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  latitude: number;
  longitude: number;
  basePrice: number;
  perKmPrice: number;
  verified: boolean;
  available: boolean;
  responseTimeMin?: number;
  distanceKm?: number;
  etaMinutes?: number;
  fixedTotalPrice?: number;
}

export interface BookingStatusEvent {
  status: BookingStatus;
  label: string;
  timestamp: string;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  userId?: string;
  problemId: string;
  problemTitle: string;
  severity: ProblemSeverity;
  serviceType: ServiceType;
  mechanicId: string;
  mechanicName: string;
  mechanicPhone: string;
  location: GeoLocation;
  vehicle: VehicleProfile;
  basePrice: number;
  distanceFee: number;
  platformFee: number;
  totalPrice: number;
  etaMinutes: number;
  distanceKm: number;
  paymentMethod: PaymentMethod;
  notifyEmergencyContact: boolean;
  notes: string;
  status: BookingStatus;
  timeline: BookingStatusEvent[];
  shareMessage: string;
  createdAt: string;
  updatedAt: string;
}

export interface DiyStep {
  stepNumber: number;
  title: string;
  instruction: string;
  warning?: string;
}

export interface DiyGuide {
  id: string;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Moderate' | 'Caution';
  durationMinutes: number;
  safetyWarning: string;
  toolsRequired: string[];
  steps: DiyStep[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
  notifyOnSos: boolean;
}
