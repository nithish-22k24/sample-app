process.env.NODE_ENV = 'test';

const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const store = require('../src/repositories/store');
const { cleanObject } = require('../src/middleware/sanitize');

beforeEach(() => {
  store.reset();
});

async function registerUser(email = 'driver@test.com', password = 'password123', name = 'Test Driver') {
  const res = await request(app)
    .post('/api/v1/auth/register')
    .send({ name, email, phone: '+91 98765 43210', password });
  return res;
}

describe('BreakdownBuddy REST API Integration Tests', () => {
  it('GET /api/v1/health returns ok with Helmet security headers', async () => {
    const res = await request(app).get('/api/v1/health').expect(200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.status, 'ok');
    assert.ok(res.headers['x-content-type-options']);
  });

  it('GET /api/v1/problems and /diy-guides return seeded catalog', async () => {
    const p = await request(app).get('/api/v1/problems').expect(200);
    const d = await request(app).get('/api/v1/diy-guides').expect(200);
    assert.ok(p.body.data.length >= 6);
    assert.ok(d.body.data.length >= 2);
  });

  it('GET /api/v1/mechanics enriches distance/ETA and supports serviceType filter', async () => {
    const all = await request(app).get('/api/v1/mechanics?lat=11.0168&lng=76.9558').expect(200);
    assert.ok(all.body.data.length >= 5);
    assert.equal(typeof all.body.data[0].distanceKm, 'number');
    assert.equal(typeof all.body.data[0].etaMinutes, 'number');
    assert.equal(typeof all.body.data[0].fixedTotalPrice, 'number');

    const towing = await request(app).get('/api/v1/mechanics?serviceType=towing').expect(200);
    assert.ok(towing.body.data.every((m) => m.serviceType === 'towing'));
  });

  it('Auth lifecycle: register, duplicate check, login, wrong password, and profile update', async () => {
    const reg = await registerUser();
    assert.equal(reg.status, 201);
    assert.ok(reg.body.data.token);
    const token = reg.body.data.token;

    const dup = await registerUser();
    assert.equal(dup.status, 409);

    const badLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'driver@test.com', password: 'wrongpassword' });
    assert.equal(badLogin.status, 401);

    const okLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'driver@test.com', password: 'password123' });
    assert.equal(okLogin.status, 200);

    const profile = await request(app)
      .patch('/api/v1/users/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Driver' })
      .expect(200);
    assert.equal(profile.body.data.name, 'Updated Driver');
  });

  it('Protected endpoints reject missing or invalid JWT', async () => {
    await request(app).get('/api/v1/bookings').expect(401);
    await request(app)
      .get('/api/v1/bookings')
      .set('Authorization', 'Bearer invalid.jwt.token')
      .expect(401);
  });

  it('Booking lifecycle enforces owner isolation and status updates', async () => {
    const userA = (await registerUser('a@test.com')).body.data.token;
    const userB = (await registerUser('b@test.com')).body.data.token;

    const created = await request(app)
      .post('/api/v1/bookings')
      .set('Authorization', `Bearer ${userA}`)
      .send({
        problemId: 'flat-tyre',
        problemTitle: 'Flat Tyre',
        severity: 'urgent',
        serviceType: 'mechanic',
        mechanicId: 'mech-01',
        location: { latitude: 11.0168, longitude: 76.9558, address: 'Avinashi Road' },
        vehicle: { make: 'Hyundai', model: 'i20', year: '2022', plateNumber: 'TN38AB1234', fuelType: 'Petrol' },
        paymentMethod: 'upi'
      })
      .expect(201);

    const bookingId = created.body.data.id;
    assert.ok(created.body.data.totalPrice > 0);
    assert.equal(created.body.data.status, 'en_route');

    // User B cannot update User A's booking
    await request(app)
      .patch(`/api/v1/bookings/${bookingId}/status`)
      .set('Authorization', `Bearer ${userB}`)
      .send({ status: 'cancelled' })
      .expect(403);

    // User A can advance status
    const updated = await request(app)
      .patch(`/api/v1/bookings/${bookingId}/status`)
      .set('Authorization', `Bearer ${userA}`)
      .send({ status: 'completed' })
      .expect(200);
    assert.equal(updated.body.data.status, 'completed');
  });

  it('Emergency contacts CRUD works cleanly with primary toggle', async () => {
    const token = (await registerUser('contacts@test.com')).body.data.token;
    const c1 = await request(app)
      .post('/api/v1/contacts')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Priya', relationship: 'Family', phone: '+91 98401 12345', isPrimary: true })
      .expect(201);

    const list = await request(app)
      .get('/api/v1/contacts')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    assert.equal(list.body.data.length, 1);

    await request(app)
      .delete(`/api/v1/contacts/${c1.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    const after = await request(app)
      .get('/api/v1/contacts')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    assert.equal(after.body.data.length, 0);
  });

  it('Sanitizer strips MongoDB operator keys and dot-notation keys', () => {
    const cleaned = cleanObject({
      email: 'safe@test.com',
      $gt: 'attack',
      'profile.role': 'admin',
      nested: { $ne: 1, ok: 'yes' }
    });
    assert.equal(cleaned.email, 'safe@test.com');
    assert.equal('$gt' in cleaned, false);
    assert.equal('profile.role' in cleaned, false);
    assert.equal('$ne' in cleaned.nested, false);
    assert.equal(cleaned.nested.ok, 'yes');
  });

  it('Unknown routes return 404 JSON envelope', async () => {
    const res = await request(app).get('/api/v1/does-not-exist').expect(404);
    assert.equal(res.body.success, false);
  });
});
