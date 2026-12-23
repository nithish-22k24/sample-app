# Phase 17: Backend Development

## 1. Phase Number
**Phase 17 of 25**

## 2. Phase Title
**Backend Development**

## 3. Objective
Develop the complete Node.js + Express.js REST API covering health checks, auth, users, vehicle problems, nearby mechanics, bookings, DIY guides, and emergency contacts with clean controller/service/route separation.

## 4. Requirements
- Expose versioned /api/v1 endpoints with consistent JSON response envelopes.
- Implement input validation using Zod.
- Implement distance/ETA/pricing calculation service.
- Export Express app cleanly from src/app.js for integration testing.

## 5. Development Tasks
1. Create backend/src/config/env.js and backend/src/utils/errors.js.
2. Create backend/src/data/seedCatalog.js and backend/src/services/pricingService.js.
3. Implement controllers and routes for health, auth, problems, mechanics, bookings, diy, contacts, and profile.
4. Create backend/src/app.js and backend/src/server.js.

## 6. Files to Create / Modify
- `backend/src/config/env.js`
- `backend/src/utils/errors.js`
- `backend/src/services/pricingService.js`
- `backend/src/services/tokenService.js`
- `backend/src/data/seedCatalog.js`
- `backend/src/controllers/*.js`
- `backend/src/routes/*.js`
- `backend/src/app.js`
- `backend/src/server.js`

## 7. Expected Output
Working Express REST API supporting every BreakdownBuddy screen.

## 8. Testing Procedure
Run backend ESLint and API smoke tests via node --test.

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_17.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-17): build node express rest api server
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
