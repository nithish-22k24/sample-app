const { z } = require('zod');
const store = require('../repositories/memoryStore');
const { AppError, asyncHandler } = require('../utils/errors');

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  relationship: z.string().trim().min(1).max(40).default('Family'),
  phone: z.string().trim().min(10).max(16),
  isPrimary: z.boolean().default(false),
  notifyOnSos: z.boolean().default(true)
});

const listContacts = asyncHandler(async (req, res) => {
  const list = await store.listContactsByUser(req.user.sub);
  res.json({ success: true, data: list });
});

const createContact = asyncHandler(async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'Invalid contact payload.', parsed.error.flatten());
  }
  const contact = await store.createContact({ ...parsed.data, userId: req.user.sub });
  res.status(201).json({ success: true, data: contact });
});

const deleteContact = asyncHandler(async (req, res) => {
  const existing = await store.findContactById(req.params.id);
  if (!existing) throw new AppError(404, 'Contact not found.');
  if (String(existing.userId) !== String(req.user.sub) && req.user.role !== 'admin') {
    throw new AppError(403, 'Not authorized to delete this contact.');
  }
  await store.deleteContact(req.params.id);
  res.json({ success: true, data: { deleted: true, id: req.params.id } });
});

module.exports = { listContacts, createContact, deleteContact };
