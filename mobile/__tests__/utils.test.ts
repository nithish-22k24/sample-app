import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isValidEmail, isValidPhone, validateLoginForm, validateRegisterForm } from '../utils/validators.ts';
import { estimateEtaMinutes, formatCoordinates, haversineDistanceKm } from '../utils/geo.ts';
import { calculatePriceBreakdown, formatCurrency } from '../utils/pricing.ts';
import { buildSosShareMessage } from '../utils/shareMessage.ts';

describe('Mobile Utility Unit Tests', () => {
  it('validates email, phone, login, and registration forms', () => {
    assert.equal(isValidEmail('driver@breakdownbuddy.app'), true);
    assert.equal(isValidEmail('not-an-email'), false);
    assert.equal(isValidPhone('+91 98765 43210'), true);
    assert.equal(isValidPhone('12345'), false);

    assert.equal(Object.keys(validateLoginForm('driver@example.com', 'secret123')).length, 0);
    assert.ok(validateLoginForm('bad', '123').email);
    assert.ok(validateLoginForm('bad', '123').password);

    assert.equal(Object.keys(validateRegisterForm('Nithish', 'a@b.co', '9876543210', 'secret123')).length, 0);
    assert.ok(validateRegisterForm('A', 'a@b.co', '99', '1').name);
  });

  it('computes Haversine distance, ETA, and formatted coordinates', () => {
    const zero = haversineDistanceKm(11.0168, 76.9558, 11.0168, 76.9558);
    assert.equal(zero, 0);

    const dist = haversineDistanceKm(11.0168, 76.9558, 11.0235, 76.9682);
    assert.ok(dist > 1 && dist < 3);

    assert.equal(estimateEtaMinutes(0), 5);
    assert.ok(estimateEtaMinutes(dist) >= 5);
    assert.equal(formatCoordinates(11.016812, 76.955849), '11.01681, 76.95585');
  });

  it('calculates fixed pricing breakdown and currency formatting', () => {
    const pricing = calculatePriceBreakdown(299, 25, 2.0, 29);
    assert.equal(pricing.basePrice, 299);
    assert.equal(pricing.distanceFee, 50);
    assert.equal(pricing.platformFee, 29);
    assert.equal(pricing.totalPrice, 378);
    assert.equal(formatCurrency(1250), '₹1,250');
  });

  it('builds structured SOS share message with Google Maps link', () => {
    const msg = buildSosShareMessage({
      bookingCode: 'BB9001',
      problemTitle: 'Flat Tyre',
      mechanicName: 'Apex Rapid Auto Care',
      etaMinutes: 12,
      totalPrice: 378,
      location: {
        latitude: 11.0168,
        longitude: 76.9558,
        address: 'Avinashi Road',
        landmark: 'Peelamedu Signal',
        source: 'gps',
        updatedAt: new Date().toISOString()
      },
      vehicle: {
        make: 'Hyundai',
        model: 'i20',
        year: '2022',
        plateNumber: 'TN 38 AB 4521',
        fuelType: 'Petrol'
      }
    });
    assert.ok(msg.includes('BB9001'));
    assert.ok(msg.includes('https://www.google.com/maps/search/?api=1&query=11.0168,76.9558'));
    assert.ok(msg.includes('Apex Rapid Auto Care'));
  });
});
