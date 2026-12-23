const crypto = require('crypto');
const { SEED_DIY_GUIDES, SEED_MECHANICS, SEED_PROBLEMS } = require('../data/seedCatalog');

const users = new Map();
const bookings = new Map();
const contacts = new Map();

function makeId(prefix) {
  return `${prefix}-${crypto.randomBytes(6).toString('hex')}`;
}

function resetMemoryStore() {
  users.clear();
  bookings.clear();
  contacts.clear();
}

const memoryStore = {
  reset: resetMemoryStore,
  listProblems: async () => SEED_PROBLEMS,
  listDiyGuides: async () => SEED_DIY_GUIDES,
  listMechanics: async (serviceType) =>
    serviceType ? SEED_MECHANICS.filter((m) => m.serviceType === serviceType) : SEED_MECHANICS,
  findMechanicById: async (id) => SEED_MECHANICS.find((m) => m.id === id) || null,
  findUserByEmail: async (email) => {
    const normalized = String(email).toLowerCase();
    for (const u of users.values()) {
      if (u.email === normalized) return u;
    }
    return null;
  },
  findUserById: async (id) => users.get(String(id)) || null,
  createUser: async (doc) => {
    const id = makeId('usr');
    const record = { ...doc, id, _id: id, email: String(doc.email).toLowerCase(), createdAt: new Date().toISOString() };
    users.set(id, record);
    return record;
  },
  updateUser: async (id, patch) => {
    const existing = users.get(String(id));
    if (!existing) return null;
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    users.set(String(id), updated);
    return updated;
  },
  createBooking: async (doc) => {
    const id = makeId('bk');
    const record = { ...doc, id, _id: id, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    bookings.set(id, record);
    return record;
  },
  listBookingsByUser: async (userId) =>
    Array.from(bookings.values())
      .filter((b) => String(b.userId) === String(userId))
      .sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)),
  findBookingById: async (id) => bookings.get(String(id)) || null,
  updateBooking: async (id, patch) => {
    const existing = bookings.get(String(id));
    if (!existing) return null;
    const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
    bookings.set(String(id), updated);
    return updated;
  },
  listContactsByUser: async (userId) =>
    Array.from(contacts.values()).filter((c) => String(c.userId) === String(userId)),
  createContact: async (doc) => {
    const id = makeId('ct');
    const record = { ...doc, id, _id: id, createdAt: new Date().toISOString() };
    if (record.isPrimary) {
      for (const [key, item] of contacts.entries()) {
        if (String(item.userId) === String(record.userId)) {
          contacts.set(key, { ...item, isPrimary: false });
        }
      }
    }
    contacts.set(id, record);
    return record;
  },
  findContactById: async (id) => contacts.get(String(id)) || null,
  deleteContact: async (id) => {
    return contacts.delete(String(id));
  }
};

module.exports = memoryStore;
