# Phase 09: GPS Location Services

## 1. Phase Number
**Phase 09 of 25**

## 2. Phase Title
**GPS Location Services**

## 3. Objective
Integrate Expo Location for real-time GPS coordinate capture, foreground permission handling, reverse geocoding, and a manual/preset fallback picker for offline or simulator testing.

## 4. Requirements
- Request foreground location permissions gracefully with clear user messaging.
- Capture latitude, longitude, accuracy, and reverse-geocoded address when available.
- Provide manual landmark/address input and preset coordinates fallback if GPS is unavailable.
- Expose location state globally via LocationContext.

## 5. Development Tasks
1. Create mobile/services/locationService.ts wrapping expo-location and Haversine distance utility.
2. Create mobile/context/LocationContext.tsx.
3. Create mobile/components/location/LocationPickerCard.tsx and mobile/app/location-picker.tsx.
4. Add Android location permissions to mobile/app.json.

## 6. Files to Create / Modify
- `mobile/services/locationService.ts`
- `mobile/utils/geo.ts`
- `mobile/context/LocationContext.tsx`
- `mobile/components/location/LocationPickerCard.tsx`
- `mobile/app/location-picker.tsx`

## 7. Expected Output
Reliable GPS location module with clean permission handling, distance calculations, and manual offline fallback.

## 8. Testing Procedure
Unit test Haversine distance and ETA helpers; run typecheck and lint.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_09.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
feat(phase-09): integrate expo location and fallback picker
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile typecheck=0, mobile lint=0.
