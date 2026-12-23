# Phase 08: Vehicle Problem Selection

## 1. Phase Number
**Phase 08 of 25**

## 2. Phase Title
**Vehicle Problem Selection**

## 3. Objective
Create the detailed Vehicle Problem Selection screen allowing drivers to select a breakdown issue, choose severity, add custom notes/photos metadata, and jump directly to matching nearby mechanics.

## 4. Requirements
- List all common breakdown categories with icons, descriptions, default service types, and estimated cost ranges.
- Allow severity selection (Critical, Urgent, Standard) and custom notes input.
- Filter recommended mechanics automatically by the selected problem.

## 5. Development Tasks
1. Create mobile/components/problems/ProblemCard.tsx.
2. Implement mobile/app/problems.tsx with search, category cards, severity selector, and notes field.
3. Wire navigation from Home Dashboard to Problem Selection and onward to Nearby Mechanics.

## 6. Files to Create / Modify
- `mobile/components/problems/ProblemCard.tsx`
- `mobile/app/problems.tsx`

## 7. Expected Output
Guided vehicle issue selector that captures breakdown details and recommends service providers.

## 8. Testing Procedure
Verify typecheck, lint, and problem-to-service mapping tests.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_08.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-08): add vehicle problem selection flow
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
