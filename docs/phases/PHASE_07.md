# Phase 07: Home Dashboard

## 1. Phase Number
**Phase 07 of 25**

## 2. Phase Title
**Home Dashboard**

## 3. Objective
Build the main Home Dashboard featuring personalized greeting, live location banner, one-tap SOS emergency button, active booking status banner, quick vehicle issue shortcuts, and emergency service summary cards.

## 4. Requirements
- Show greeting, current vehicle summary, and location status card.
- Provide prominent high-contrast One-Tap SOS card with confirmation trigger.
- Display quick access tiles for Flat Tyre, Dead Battery, Fuel Delivery, Engine Trouble, Lockout, and Towing.
- Show active booking card whenever a request is in progress.

## 5. Development Tasks
1. Create mobile/data/seedData.ts with vehicle problems, mechanics, and DIY guides.
2. Create mobile/context/AppDataContext.tsx managing selected problem, bookings, contacts, and profile.
3. Build dashboard components: SosHeroCard, QuickActionGrid, ActiveBookingBanner.
4. Implement mobile/app/(tabs)/index.tsx.

## 6. Files to Create / Modify
- `mobile/data/seedData.ts`
- `mobile/context/AppDataContext.tsx`
- `mobile/components/home/SosHeroCard.tsx`
- `mobile/components/home/QuickActionGrid.tsx`
- `mobile/components/home/ActiveBookingBanner.tsx`
- `mobile/app/(tabs)/index.tsx`

## 7. Expected Output
Interactive Home Dashboard giving stranded drivers immediate access to SOS, location, and problem workflows.

## 8. Testing Procedure
Run mobile typecheck, lint, and unit tests.

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_07.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-07): implement home dashboard and sos dispatch hub
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
