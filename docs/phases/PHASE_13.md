# Phase 13: DIY Repair Guide

## 1. Phase Number
**Phase 13 of 25**

## 2. Phase Title
**DIY Repair Guide**

## 3. Objective
Create offline-first step-by-step DIY Repair Guides covering Flat Tyre change, Dead Battery jump-start, Overheating Engine, Out of Fuel safety, and Roadside Safety Checklist with persistent progress checkboxes.

## 4. Requirements
- Provide searchable/filterable DIY guide cards with difficulty, duration, and completion percentage.
- Render detailed guide view with safety warnings, required tools chips, and interactive step checkboxes.
- Persist completed step state locally via AsyncStorage.

## 5. Development Tasks
1. Create mobile/components/diy/GuideCard.tsx.
2. Implement mobile/app/(tabs)/diy.tsx.
3. Implement mobile/app/diy/[guideId].tsx.
4. Add DIY completion toggle & reset actions to AppDataContext.

## 6. Files to Create / Modify
- `mobile/components/diy/GuideCard.tsx`
- `mobile/app/(tabs)/diy.tsx`
- `mobile/app/diy/[guideId].tsx`

## 7. Expected Output
Offline-ready DIY repair library with persistent interactive checklists and safety alerts.

## 8. Testing Procedure
Unit test progress calculation; verify typecheck and lint.

## 9. Completion Checklist
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_13.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-13): add offline diy repair guides and checklists
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
