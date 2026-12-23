import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '@/constants/config';
import { SEED_CONTACTS, SEED_DIY_GUIDES, SEED_MECHANICS, SEED_PROBLEMS } from '@/data/seedData';
import { readJson, writeJson } from '@/services/storage';
import type {
  BookingRecord,
  BookingStatus,
  DiyGuide,
  EmergencyContact,
  MechanicProvider,
  ProblemSeverity,
  VehicleProblem
} from '@/types';

interface AppDataContextValue {
  problems: VehicleProblem[];
  mechanics: MechanicProvider[];
  diyGuides: DiyGuide[];
  selectedProblem: VehicleProblem;
  problemSeverity: ProblemSeverity;
  problemNotes: string;
  bookings: BookingRecord[];
  activeBooking: BookingRecord | null;
  contacts: EmergencyContact[];
  diyProgress: Record<string, number[]>;
  setSelectedProblem: (problem: VehicleProblem) => void;
  setProblemSeverity: (severity: ProblemSeverity) => void;
  setProblemNotes: (notes: string) => void;
  addBooking: (booking: BookingRecord) => Promise<void>;
  updateBookingStatus: (bookingId: string, status: BookingStatus, label: string) => Promise<void>;
  saveContact: (contact: EmergencyContact) => Promise<void>;
  deleteContact: (contactId: string) => Promise<void>;
  toggleDiyStep: (guideId: string, stepNumber: number) => Promise<void>;
  resetDiyGuide: (guideId: string) => Promise<void>;
  setMechanicsFromApi: (list: MechanicProvider[]) => void;
  setBookingsFromApi: (list: BookingRecord[]) => void;
  setContactsFromApi: (list: EmergencyContact[]) => void;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [mechanics, setMechanics] = useState<MechanicProvider[]>(SEED_MECHANICS);
  const [selectedProblem, setSelectedProblem] = useState<VehicleProblem>(SEED_PROBLEMS[0]);
  const [problemSeverity, setProblemSeverity] = useState<ProblemSeverity>('urgent');
  const [problemNotes, setProblemNotes] = useState('');
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [contacts, setContacts] = useState<EmergencyContact[]>(SEED_CONTACTS);
  const [diyProgress, setDiyProgress] = useState<Record<string, number[]>>({});

  useEffect(() => {
    let active = true;
    async function load() {
      const [savedBookings, savedContacts, savedDiy] = await Promise.all([
        readJson<BookingRecord[]>(STORAGE_KEYS.bookings, []),
        readJson<EmergencyContact[]>(STORAGE_KEYS.contacts, SEED_CONTACTS),
        readJson<Record<string, number[]>>(STORAGE_KEYS.diyProgress, {})
      ]);
      if (active) {
        setBookings(savedBookings);
        setContacts(savedContacts.length > 0 ? savedContacts : SEED_CONTACTS);
        setDiyProgress(savedDiy);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const addBooking = async (booking: BookingRecord) => {
    const next = [booking, ...bookings];
    setBookings(next);
    await writeJson(STORAGE_KEYS.bookings, next);
  };

  const updateBookingStatus = async (bookingId: string, status: BookingStatus, label: string) => {
    const now = new Date().toISOString();
    const next = bookings.map((item) =>
      item.id === bookingId
        ? {
            ...item,
            status,
            updatedAt: now,
            timeline: [...item.timeline, { status, label, timestamp: now }]
          }
        : item
    );
    setBookings(next);
    await writeJson(STORAGE_KEYS.bookings, next);
  };

  const saveContact = async (contact: EmergencyContact) => {
    let next = contacts.some((c) => c.id === contact.id)
      ? contacts.map((c) => (c.id === contact.id ? contact : c))
      : [contact, ...contacts];
    if (contact.isPrimary) {
      next = next.map((c) => ({ ...c, isPrimary: c.id === contact.id }));
    }
    setContacts(next);
    await writeJson(STORAGE_KEYS.contacts, next);
  };

  const deleteContact = async (contactId: string) => {
    const next = contacts.filter((c) => c.id !== contactId);
    setContacts(next);
    await writeJson(STORAGE_KEYS.contacts, next);
  };

  const toggleDiyStep = async (guideId: string, stepNumber: number) => {
    const current = diyProgress[guideId] || [];
    const updatedSteps = current.includes(stepNumber)
      ? current.filter((n) => n !== stepNumber)
      : [...current, stepNumber].sort((a, b) => a - b);
    const next = { ...diyProgress, [guideId]: updatedSteps };
    setDiyProgress(next);
    await writeJson(STORAGE_KEYS.diyProgress, next);
  };

  const resetDiyGuide = async (guideId: string) => {
    const next = { ...diyProgress, [guideId]: [] };
    setDiyProgress(next);
    await writeJson(STORAGE_KEYS.diyProgress, next);
  };

  const activeBooking = useMemo(
    () => bookings.find((b) => !['completed', 'cancelled'].includes(b.status)) || null,
    [bookings]
  );

  const value = useMemo<AppDataContextValue>(
    () => ({
      problems: SEED_PROBLEMS,
      mechanics,
      diyGuides: SEED_DIY_GUIDES,
      selectedProblem,
      problemSeverity,
      problemNotes,
      bookings,
      activeBooking,
      contacts,
      diyProgress,
      setSelectedProblem,
      setProblemSeverity,
      setProblemNotes,
      addBooking,
      updateBookingStatus,
      saveContact,
      deleteContact,
      toggleDiyStep,
      resetDiyGuide,
      setMechanicsFromApi: setMechanics,
      setBookingsFromApi: setBookings,
      setContactsFromApi: setContacts
    }),
    [mechanics, selectedProblem, problemSeverity, problemNotes, bookings, activeBooking, contacts, diyProgress]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider');
  return ctx;
}
