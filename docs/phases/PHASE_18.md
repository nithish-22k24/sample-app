# Phase 18: MongoDB Integration

## 1. Phase Number
**Phase 18 of 25**

## 2. Phase Title
**MongoDB Integration**

## 3. Objective
Integrate MongoDB via Mongoose with strongly typed schemas, indexes, connection pooling, graceful shutdown, seed script, and a clean repository abstraction that supports real MongoDB in production and deterministic in-memory storage when MONGODB_URI is absent in automated tests.

## 4. Requirements
- Create Mongoose models: User, VehicleProblem, Mechanic, Booking, DiyGuide, EmergencyContact.
- Add geospatial 2dsphere index on Mechanic coordinates and unique indexes on User.email and Booking.bookingCode.
- Create idempotent backend/src/seeds/seed.js script.
- Connect repositories cleanly so tests verify real Mongoose schema validation.

## 5. Development Tasks
1. Create backend/src/config/database.js with retry and graceful close.
2. Create Mongoose schemas under backend/src/models/.
3. Create backend/src/repositories/store.js supporting MongoDB and test memory fallback.
4. Create backend/src/seeds/seed.js.

## 6. Files to Create / Modify
- `backend/src/config/database.js`
- `backend/src/models/User.js`
- `backend/src/models/Mechanic.js`
- `backend/src/models/Booking.js`
- `backend/src/models/VehicleProblem.js`
- `backend/src/models/DiyGuide.js`
- `backend/src/models/EmergencyContact.js`
- `backend/src/repositories/store.js`
- `backend/src/seeds/seed.js`

## 7. Expected Output
Production-ready Mongoose schema layer, DB lifecycle manager, and idempotent seed script.

## 8. Testing Procedure
Run Mongoose schema validation tests and repository CRUD tests.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_18.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-18): add mongoose schemas, db connector, and seed script
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** backend lint=0; Mongoose schemas validated cleanly with validateSync().
