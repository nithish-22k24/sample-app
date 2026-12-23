# Phase 14: Emergency Contacts

## 1. Phase Number
**Phase 14 of 25**

## 2. Phase Title
**Emergency Contacts**

## 3. Objective
Build full Emergency Contacts management (Add, Edit, Delete, Mark Primary, Toggle Auto-Notify on SOS) plus built-in national emergency roadside/police/ambulance quick-dial numbers.

## 4. Requirements
- CRUD support for personal emergency contacts persisted locally and synced to backend API.
- Support primary SOS contact flagging and one-tap tel: dial/SMS trigger.
- Display built-in helpline cards (112, 108, 1033 highway helpline).

## 5. Development Tasks
1. Create mobile/components/contacts/ContactCard.tsx and ContactFormModal.tsx.
2. Create mobile/services/contactService.ts.
3. Implement mobile/app/(tabs)/contacts.tsx.

## 6. Files to Create / Modify
- `mobile/components/contacts/ContactCard.tsx`
- `mobile/components/contacts/ContactFormModal.tsx`
- `mobile/services/contactService.ts`
- `mobile/app/(tabs)/contacts.tsx`

## 7. Expected Output
Emergency Contacts hub with complete CRUD, SOS notify flags, and quick-dial helplines.

## 8. Testing Procedure
Unit test phone validation and contact serialization; run typecheck and lint.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_14.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-14): implement emergency contacts crud and quick sos
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
