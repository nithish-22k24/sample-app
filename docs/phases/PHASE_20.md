# Phase 20: Testing and Debugging

## 1. Phase Number
**Phase 20 of 25**

## 2. Phase Title
**Testing and Debugging**

## 3. Objective
Create and run thorough automated test suites across backend (auth, CRUD, Mongoose schemas, security, error handling) and mobile (validators, geo distance, pricing, share message, DIY progress, formatters), fixing every detected defect.

## 4. Requirements
- Backend integration tests cover health, register/login, JWT guard, mechanics filtering, bookings lifecycle, contacts CRUD, DIY guides, and sanitization.
- Mobile unit tests cover validators, Haversine distance, ETA, pricing, share payload, and formatters.
- ESLint and TypeScript strict checking pass with zero errors.

## 5. Development Tasks
1. Create backend/tests/api.test.js and backend/tests/models.test.js.
2. Create mobile/__tests__/utils.test.ts (executed cleanly via Node/tsx test runner).
3. Update .github/workflows/ci.yml to run every lint, typecheck, and test job.
4. Fix any warnings or failures discovered.

## 6. Files to Create / Modify
- `backend/tests/api.test.js`
- `backend/tests/models.test.js`
- `mobile/__tests__/utils.test.ts`
- `.github/workflows/ci.yml`

## 7. Expected Output
All mobile and backend automated tests, linters, and TypeScript checks passing with real recorded output.

## 8. Testing Procedure
Run npm run lint, npm run typecheck, and npm test in both mobile/ and backend/.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_20.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
test(phase-20): add comprehensive mobile and backend test suites
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** backend lint=0, backend tests=12/12 passed; mobile typecheck=0, mobile lint=0, mobile tests=4/4 passed.
