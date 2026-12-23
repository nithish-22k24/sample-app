const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const User = require('../src/models/User');
const Mechanic = require('../src/models/Mechanic');
const VehicleProblem = require('../src/models/VehicleProblem');
const Booking = require('../src/models/Booking');
const DiyGuide = require('../src/models/DiyGuide');
const EmergencyContact = require('../src/models/EmergencyContact');

describe('Mongoose Schema Validation', () => {
  it('validates User schema and rejects missing email', () => {
    const ok = new User({ name: 'Nithish', email: 'n@example.com', phone: '9876543210', passwordHash: 'hashed' });
    assert.equal(ok.validateSync(), undefined);

    const bad = new User({ name: 'N', phone: '9876543210', passwordHash: 'hashed' });
    assert.ok(bad.validateSync());
  });

  it('validates Mechanic schema with GeoJSON Point', () => {
    const doc = new Mechanic({
      code: 'mech-01',
      name: 'Apex Auto',
      serviceType: 'mechanic',
      phone: '+91 98422 11001',
      latitude: 11.02,
      longitude: 76.96,
      geoPoint: { type: 'Point', coordinates: [76.96, 11.02] },
      basePrice: 299,
      perKmPrice: 25
    });
    assert.equal(doc.validateSync(), undefined);
  });

  it('validates VehicleProblem, DiyGuide, Booking, and EmergencyContact schemas', () => {
    const problem = new VehicleProblem({
      slug: 'flat-tyre',
      title: 'Flat Tyre',
      category: 'Tyre',
      description: 'Punctured wheel',
      serviceType: 'mechanic',
      estimateMin: 300,
      estimateMax: 700
    });
    assert.equal(problem.validateSync(), undefined);

    const guide = new DiyGuide({
      slug: 'diy-tyre',
      title: 'Change a tyre',
      category: 'Tyre',
      difficulty: 'Moderate',
      durationMinutes: 20,
      safetyWarning: 'Use hazards',
      steps: [{ stepNumber: 1, title: 'Stop', instruction: 'Pull over' }]
    });
    assert.equal(guide.validateSync(), undefined);

    const booking = new Booking({
      bookingCode: 'BB1024',
      userId: 'usr-1',
      problemId: 'flat-tyre',
      problemTitle: 'Flat Tyre',
      serviceType: 'mechanic',
      mechanicId: 'mech-01',
      mechanicName: 'Apex Auto',
      mechanicPhone: '9842211001',
      location: { latitude: 11.01, longitude: 76.95, address: 'Avinashi Rd' },
      vehicle: { make: 'Hyundai', model: 'i20', year: '2022', plateNumber: 'TN38AB1234', fuelType: 'Petrol' },
      basePrice: 299,
      distanceFee: 50,
      platformFee: 29,
      totalPrice: 378,
      distanceKm: 2,
      etaMinutes: 10
    });
    assert.equal(booking.validateSync(), undefined);

    const contact = new EmergencyContact({
      userId: 'usr-1',
      name: 'Priya',
      phone: '9840112345',
      isPrimary: true
    });
    assert.equal(contact.validateSync(), undefined);
  });
});
