import type { GeoLocation, VehicleProfile } from '@/types';

export interface SharePayloadInput {
  bookingCode: string;
  problemTitle: string;
  mechanicName: string;
  etaMinutes: number;
  totalPrice: number;
  location: GeoLocation;
  vehicle: VehicleProfile;
}

export function buildSosShareMessage(input: SharePayloadInput): string {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${input.location.latitude},${input.location.longitude}`;
  return [
    `BreakdownBuddy SOS Alert (#${input.bookingCode})`,
    `Issue: ${input.problemTitle}`,
    `Vehicle: ${input.vehicle.make} ${input.vehicle.model} (${input.vehicle.plateNumber})`,
    `Location: ${input.location.address}${input.location.landmark ? `, ${input.location.landmark}` : ''}`,
    `Map: ${mapsUrl}`,
    `Provider: ${input.mechanicName} (ETA ~${input.etaMinutes} min, Fixed Total: ₹${input.totalPrice})`
  ].join('\n');
}
