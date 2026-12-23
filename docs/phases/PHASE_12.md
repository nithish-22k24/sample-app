# Phase 12: Mechanic Tracking

## 1. Phase Number
**Phase 12 of 25**

## 2. Phase Title
**Mechanic Tracking**

## 3. Objective
Build the live Mechanic Tracking screen displaying animated ETA countdown, step-by-step status timeline (Requested -> Assigned -> En Route -> Arrived -> Completed), route progress visualization, mechanic contact buttons, and share/cancel controls.

## 4. Requirements
- Display real-time status progression timeline with timestamps.
- Show route progress bar, live ETA countdown, and mechanic details.
- Allow advancing simulation status for demo/testing, cancelling booking, or copying SOS details.
- Support calling mechanic via Linking.openURL(tel:...).

## 5. Development Tasks
1. Create mobile/components/tracking/StatusTimeline.tsx.
2. Create mobile/app/tracking/[bookingId].tsx.
3. Integrate live tracking banner on Home Dashboard and Booking History.

## 6. Files to Create / Modify
- `mobile/components/tracking/StatusTimeline.tsx`
- `mobile/app/tracking/[bookingId].tsx`

## 7. Expected Output
Interactive live mechanic tracking screen with ETA timeline, share actions, and status updates.

## 8. Testing Procedure
Verify typecheck, lint, and booking status transition tests.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_12.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-12): add live mechanic tracking and status timeline
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
