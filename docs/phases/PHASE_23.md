# Phase 23: Final Integration

## 1. Phase Number
**Phase 23 of 25**

## 2. Phase Title
**Final Integration**

## 3. Objective
Finalize end-to-end API integration connecting every mobile service to the Express backend via typed HTTP client with JWT header injection, timeout handling, error normalization, and graceful offline fallback when the backend URL is unavailable.

## 4. Requirements
- Create centralized mobile/services/apiClient.ts reading EXPO_PUBLIC_API_URL.
- Connect authService, mechanicService, bookingService, contactService, and DIY service to real backend endpoints.
- Create mobile/.env.example documenting EXPO_PUBLIC_API_URL and EXPO_PUBLIC_GOOGLE_MAPS_API_KEY.
- Verify API contract alignment between mobile types and backend responses.

## 5. Development Tasks
1. Create mobile/services/apiClient.ts and mobile/.env.example.
2. Verify all mobile services call matching /api/v1 endpoints.
3. Run full mobile and backend validation suites together.

## 6. Files to Create / Modify
- `mobile/services/apiClient.ts`
- `mobile/.env.example`
- `mobile/services/diyService.ts`

## 7. Expected Output
Unified end-to-end mobile-to-backend API layer with safe offline fallback.

## 8. Testing Procedure
Run full contract verification: mobile typecheck/lint/tests + backend lint/tests.

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_23.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-23): wire end-to-end mobile api client and offline sync
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
