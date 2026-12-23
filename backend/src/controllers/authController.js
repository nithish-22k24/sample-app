const bcrypt = require('bcryptjs');
const { z } = require('zod');
const store = require('../repositories/memoryStore');
const { signAuthToken } = require('../services/tokenService');
const { AppError, asyncHandler } = require('../utils/errors');

const DEFAULT_VEHICLE = {
  make: 'Hyundai',
  model: 'i20 Sportz',
  year: '2022',
  plateNumber: 'TN 38 AB 4521',
  fuelType: 'Petrol'
};

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().min(10).max(16),
  password: z.string().min(6).max(100)
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6).max(100)
});

function publicUser(user) {
  return {
    id: String(user.id || user._id),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role || 'user',
    vehicle: user.vehicle || DEFAULT_VEHICLE
  };
}

const register = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'Invalid registration payload.', parsed.error.flatten());
  }
  const existing = await store.findUserByEmail(parsed.data.email);
  if (existing) {
    throw new AppError(409, 'An account with this email already exists.');
  }
  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  const user = await store.createUser({
    name: parsed.data.name,
    email: parsed.data.email.toLowerCase(),
    phone: parsed.data.phone,
    passwordHash,
    role: 'user',
    vehicle: DEFAULT_VEHICLE
  });
  const token = signAuthToken(user);
  res.status(201).json({ success: true, data: { token, user: publicUser(user) } });
});

const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'Invalid login payload.', parsed.error.flatten());
  }
  const user = await store.findUserByEmail(parsed.data.email);
  if (!user) {
    throw new AppError(401, 'Invalid email or password.');
  }
  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid) {
    throw new AppError(401, 'Invalid email or password.');
  }
  const token = signAuthToken(user);
  res.json({ success: true, data: { token, user: publicUser(user) } });
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await store.findUserById(req.user.sub);
  if (!user) throw new AppError(404, 'User not found.');
  res.json({ success: true, data: publicUser(user) });
});

const updateProfile = asyncHandler(async (req, res) => {
  const schema = z.object({
    name: z.string().trim().min(2).max(80).optional(),
    phone: z.string().trim().min(10).max(16).optional(),
    vehicle: z.object({
      make: z.string().min(1),
      model: z.string().min(1),
      year: z.string().min(4).max(4),
      plateNumber: z.string().min(3),
      fuelType: z.enum(['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'])
    }).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'Invalid profile update payload.', parsed.error.flatten());
  }
  const updated = await store.updateUser(req.user.sub, parsed.data);
  if (!updated) throw new AppError(404, 'User not found.');
  res.json({ success: true, data: publicUser(updated) });
});

module.exports = { register, login, getProfile, updateProfile, publicUser };
