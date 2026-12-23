import { APP_CONFIG } from '@/constants/config';
import { calculatePriceBreakdown } from '@/utils/pricing';
import { buildSosShareMessage } from '@/utils/shareMessage';
import type {
  BookingRecord,
  GeoLocation,
  MechanicProvider,
  PaymentMethod,
  ProblemSeverity,
  VehicleProblem,
  VehicleProfile
} from '@/types';

export function generateBookingCode(): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BB${rand}`;
}

export function createLocalBooking(params: {
  problem: VehicleProblem;
  severity: ProblemSeverity;
  mechanic: MechanicProvider;
  location: GeoLocation;
  vehicle: VehicleProfile;
  paymentMethod: PaymentMethod;
  notifyEmergencyContact: boolean;
  notes: string;
  userId?: string;
}): BookingRecord {
  const now = new Date().toISOString();
  const distanceKm = params.mechanic.distanceKm ?? 2.5;
  const etaMinutes = params.mechanic.etaMinutes ?? 14;
  const pricing = calculatePriceBreakdown(
    params.mechanic.basePrice,
    params.mechanic.perKmPrice,
    distanceKm
  );
  const bookingCode = generateBookingCode();
  const shareMessage = buildSosShareMessage({
    bookingCode,
    problemTitle: params.problem.title,
    mechanicName: params.mechanic.name,
    etaMinutes,
    totalPrice: pricing.totalPrice,
    location: params.location,
    vehicle: params.vehicle
  });

  return {
    id: `bk-${Date.now()}`,
    bookingCode,
    userId: params.userId,
    problemId: params.problem.id,
    problemTitle: params.problem.title,
    severity: params.severity,
    serviceType: params.mechanic.serviceType,
    mechanicId: params.mechanic.id,
    mechanicName: params.mechanic.name,
    mechanicPhone: params.mechanic.phone,
    location: params.location,
    vehicle: params.vehicle,
    ...pricing,
    etaMinutes,
    distanceKm,
    paymentMethod: params.paymentMethod,
    notifyEmergencyContact: params.notifyEmergencyContact,
    notes: params.notes,
    status: 'en_route',
    timeline: [
      { status: 'requested', label: 'SOS request submitted', timestamp: now },
      { status: 'assigned', label: `${params.mechanic.name} accepted`, timestamp: now },
      { status: 'en_route', label: 'Mechanic dispatched and heading to your location', timestamp: now }
    ],
    shareMessage,
    createdAt: now,
    updatedAt: now
  };
}

export async function syncBookingToApi(booking: BookingRecord, token: string | null): Promise<BookingRecord> {
  if (!token || token === 'demo-offline-token') return booking;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
  try {
    const res = await fetch(`${APP_CONFIG.apiBaseUrl}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        problemId: booking.problemId,
        problemTitle: booking.problemTitle,
        severity: booking.severity,
        serviceType: booking.serviceType,
        mechanicId: booking.mechanicId,
        mechanicName: booking.mechanicName,
        mechanicPhone: booking.mechanicPhone,
        location: booking.location,
        vehicle: booking.vehicle,
        paymentMethod: booking.paymentMethod,
        notifyEmergencyContact: booking.notifyEmergencyContact,
        notes: booking.notes
      }),
      signal: controller.signal
    });
    if (!res.ok) return booking;
    const json = (await res.json()) as { data?: Partial<BookingRecord> };
    return json.data ? { ...booking, ...json.data } : booking;
  } catch {
    return booking;
  } finally {
    clearTimeout(timeout);
  }
}
