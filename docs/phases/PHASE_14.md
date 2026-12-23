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
- [ ] Read phase specification
- [ ] Inspect existing codebase
- [ ] Implement all requirements
- [ ] Integrate with prior phases
- [ ] Run automated tests / lint / validation
- [ ] Update PHASE_14.md status
- [ ] Update PHASE_PROGRESS.md
- [ ] Update PROJECT_REPORT.md
- [ ] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-14): implement emergency contacts crud and quick sos
```

## Execution Status
- **Status:** PENDING
- **Verification Output:** Pending execution
