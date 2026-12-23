# Phase 10: Nearby Mechanics

## 1. Phase Number
**Phase 10 of 25**

## 2. Phase Title
**Nearby Mechanics**

## 3. Objective
Build the Nearby Mechanics discovery screen with Google Maps integration readiness, distance/ETA/price sorting, service-type filter chips (Mechanic, Towing, Fuel, Lockout), verified badges, and direct booking triggers.

## 4. Requirements
- Display nearby providers with rating, distance, ETA, base price, per-km rate, and fixed total estimate.
- Support filter chips and sorting by ETA, Distance, Price, or Rating.
- Provide an env-configured Google Maps preview adapter with a clean interactive coordinate fallback when API key is missing.
- Connect each mechanic card to the Booking screen.

## 5. Development Tasks
1. Create mobile/services/mechanicService.ts with API fetch + offline seed fallback.
2. Create mobile/components/mechanics/MechanicCard.tsx and MapPreviewCard.tsx.
3. Implement mobile/app/(tabs)/mechanics.tsx with search, filters, sorting, and map toggle.

## 6. Files to Create / Modify
- `mobile/services/mechanicService.ts`
- `mobile/components/mechanics/MechanicCard.tsx`
- `mobile/components/mechanics/MapPreviewCard.tsx`
- `mobile/app/(tabs)/mechanics.tsx`

## 7. Expected Output
Rich Nearby Mechanics directory with transparent fixed pricing, sorting, filtering, and map-ready preview.

## 8. Testing Procedure
Unit test pricing and sorting utilities; run typecheck and lint.

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_10.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-10): add nearby mechanics discovery and map view
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
