const { isDatabaseConnected } = require('../config/database');
const memoryStore = require('./memoryStore');
const User = require('../models/User');
const Mechanic = require('../models/Mechanic');
const VehicleProblem = require('../models/VehicleProblem');
const DiyGuide = require('../models/DiyGuide');
const Booking = require('../models/Booking');
const EmergencyContact = require('../models/EmergencyContact');

function normalize(doc) {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  obj.id = String(obj.code || obj.slug || obj._id || obj.id);
  return obj;
}

const store = {
  reset: () => memoryStore.reset(),
  listProblems: async () => {
    if (!isDatabaseConnected()) return memoryStore.listProblems();
    const docs = await VehicleProblem.find().lean();
    return docs.length ? docs.map(normalize) : memoryStore.listProblems();
  },
  listDiyGuides: async () => {
    if (!isDatabaseConnected()) return memoryStore.listDiyGuides();
    const docs = await DiyGuide.find().lean();
    return docs.length ? docs.map(normalize) : memoryStore.listDiyGuides();
  },
  listMechanics: async (serviceType) => {
    if (!isDatabaseConnected()) return memoryStore.listMechanics(serviceType);
    const query = serviceType ? { serviceType, available: true } : { available: true };
    const docs = await Mechanic.find(query).lean();
    return docs.length ? docs.map(normalize) : memoryStore.listMechanics(serviceType);
  },
  findMechanicById: async (id) => {
    if (!isDatabaseConnected()) return memoryStore.findMechanicById(id);
    const doc = await Mechanic.findOne({ code: id }).lean();
    return doc ? normalize(doc) : memoryStore.findMechanicById(id);
  },
  findUserByEmail: async (email) => {
    if (!isDatabaseConnected()) return memoryStore.findUserByEmail(email);
    const doc = await User.findOne({ email: String(email).toLowerCase() }).select('+passwordHash').lean();
    return normalize(doc);
  },
  findUserById: async (id) => {
    if (!isDatabaseConnected()) return memoryStore.findUserById(id);
    const doc = await User.findById(id).lean();
    return normalize(doc);
  },
  createUser: async (data) => {
    if (!isDatabaseConnected()) return memoryStore.createUser(data);
    const doc = await User.create(data);
    return normalize(doc);
  },
  updateUser: async (id, patch) => {
    if (!isDatabaseConnected()) return memoryStore.updateUser(id, patch);
    const doc = await User.findByIdAndUpdate(id, patch, { new: true, runValidators: true }).lean();
    return normalize(doc);
  },
  createBooking: async (data) => {
    if (!isDatabaseConnected()) return memoryStore.createBooking(data);
    const doc = await Booking.create(data);
    return normalize(doc);
  },
  listBookingsByUser: async (userId) => {
    if (!isDatabaseConnected()) return memoryStore.listBookingsByUser(userId);
    const docs = await Booking.find({ userId }).sort({ createdAt: -1 }).lean();
    return docs.map(normalize);
  },
  findBookingById: async (id) => {
    if (!isDatabaseConnected()) return memoryStore.findBookingById(id);
    const doc = await Booking.findById(id).lean();
    return normalize(doc);
  },
  updateBooking: async (id, patch) => {
    if (!isDatabaseConnected()) return memoryStore.updateBooking(id, patch);
    const doc = await Booking.findByIdAndUpdate(id, patch, { new: true }).lean();
    return normalize(doc);
  },
  listContactsByUser: async (userId) => {
    if (!isDatabaseConnected()) return memoryStore.listContactsByUser(userId);
    const docs = await EmergencyContact.find({ userId }).lean();
    return docs.map(normalize);
  },
  createContact: async (data) => {
    if (!isDatabaseConnected()) return memoryStore.createContact(data);
    if (data.isPrimary) {
      await EmergencyContact.updateMany({ userId: data.userId }, { isPrimary: false });
    }
    const doc = await EmergencyContact.create(data);
    return normalize(doc);
  },
  findContactById: async (id) => {
    if (!isDatabaseConnected()) return memoryStore.findContactById(id);
    const doc = await EmergencyContact.findById(id).lean();
    return normalize(doc);
  },
  deleteContact: async (id) => {
    if (!isDatabaseConnected()) return memoryStore.deleteContact(id);
    const res = await EmergencyContact.findByIdAndDelete(id);
    return Boolean(res);
  }
};

module.exports = store;
