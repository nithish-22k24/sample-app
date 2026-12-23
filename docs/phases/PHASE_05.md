# Phase 05: Authentication UI

## 1. Phase Number
**Phase 05 of 25**

## 2. Phase Title
**Authentication UI**

## 3. Objective
Implement full mobile authentication UI (Login, Register, Forgot Password) with form validation, password visibility toggle, guest/demo mode, JWT persistence, and AuthContext.

## 4. Requirements
- Build Login, Register, and Forgot Password screens using Expo Router.
- Validate email format, password length, name, and phone number client-side.
- Store auth token and user profile via AsyncStorage / SecureStore abstraction.
- Support offline demo login fallback when backend server is unreachable.

## 5. Development Tasks
1. Create mobile/utils/validators.ts with pure validation functions.
2. Create mobile/services/storage.ts and mobile/services/authService.ts.
3. Create mobile/context/AuthContext.tsx.
4. Build mobile/app/(auth)/_layout.tsx, login.tsx, register.tsx, and forgot-password.tsx.

## 6. Files to Create / Modify
- `mobile/utils/validators.ts`
- `mobile/services/storage.ts`
- `mobile/services/authService.ts`
- `mobile/context/AuthContext.tsx`
- `mobile/app/(auth)/_layout.tsx`
- `mobile/app/(auth)/login.tsx`
- `mobile/app/(auth)/register.tsx`
- `mobile/app/(auth)/forgot-password.tsx`

## 7. Expected Output
Functional authentication screens with client validation, persistent session state, and offline demo support.

## 8. Testing Procedure
Unit test validators; run mobile typecheck and lint.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_05.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-05): build login, register, and auth state flow
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
