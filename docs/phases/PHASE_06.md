# Phase 06: Navigation Setup

## 1. Phase Number
**Phase 06 of 25**

## 2. Phase Title
**Navigation Setup**

## 3. Objective
Set up complete Expo Router navigation hierarchy with protected auth redirection, bottom tab bar (Home, Mechanics, DIY, Contacts, Profile), and stack routes for problem selection, booking, tracking, and history.

## 4. Requirements
- Configure bottom tab navigator with clear icons, labels, and active amber highlight.
- Register modal/stack routes for problems, booking, tracking, history, and emergency details.
- Protect tab routes cleanly via AuthContext session status.

## 5. Development Tasks
1. Create mobile/app/(tabs)/_layout.tsx with 5 tabs.
2. Create placeholder/connected screens for each tab route.
3. Register stack routes in mobile/app/_layout.tsx.
4. Add typed route helpers in mobile/constants/routes.ts.

## 6. Files to Create / Modify
- `mobile/constants/routes.ts`
- `mobile/app/(tabs)/_layout.tsx`
- `mobile/app/(tabs)/index.tsx`
- `mobile/app/(tabs)/mechanics.tsx`
- `mobile/app/(tabs)/diy.tsx`
- `mobile/app/(tabs)/contacts.tsx`
- `mobile/app/(tabs)/profile.tsx`

## 7. Expected Output
Complete navigable tab and stack architecture across BreakdownBuddy.

## 8. Testing Procedure
Verify typecheck, lint, and Expo route definitions.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_06.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-06): configure expo router tabs and stack navigation
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
