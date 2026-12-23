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
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_20.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
test(phase-20): add comprehensive mobile and backend test suites
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
