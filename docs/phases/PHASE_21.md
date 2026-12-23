# Phase 21: Android APK Build

## 1. Phase Number
**Phase 21 of 25**

## 2. Phase Title
**Android APK Build**

## 3. Objective
Configure Expo Application Services (EAS) and Android build settings (package name, permissions, adaptive icon config, preview APK & production AAB profiles) and verify Android config/bundle integrity honestly based on installed SDK/EAS credentials.

## 4. Requirements
- Configure mobile/eas.json with development, preview (APK), and production (AAB) profiles.
- Ensure mobile/app.json includes Android package com.breakdownbuddy.app, permissions, and versionCode.
- Validate Expo configuration and check whether local Android SDK or EAS auth is available; report honestly if cloud/SDK build cannot run locally.

## 5. Development Tasks
1. Create mobile/eas.json and docs/ANDROID_BUILD.md.
2. Update mobile/app.json with complete Android metadata and Google Maps env placeholder.
3. Check local Android SDK / Java / EAS availability and run expo config validation.

## 6. Files to Create / Modify
- `mobile/eas.json`
- `mobile/app.json`
- `docs/ANDROID_BUILD.md`

## 7. Expected Output
Validated Android APK/AAB build configuration ready for EAS Build or local Gradle once credentials/Android SDK are supplied.

## 8. Testing Procedure
Validate eas.json and app.json JSON schemas; run npx expo config check.

## 9. Completion Checklist
- [x] Read phase specification
- [x] Inspect existing codebase
- [x] Implement all requirements
- [x] Integrate with prior phases
- [x] Run automated tests / lint / validation
- [x] Update PHASE_21.md status
- [x] Update PHASE_PROGRESS.md
- [x] Update PROJECT_REPORT.md
- [x] Commit single phase change and push to origin

## 10. Git Commit Message
```
build(phase-21): configure eas android apk build and verify config
```

## Execution Status
- **Status:** COMPLETED
- **Verification Output:** mobile/eas.json & mobile/app.json valid; pinned ajv@8.20.0 so npx expo config --type public exited 0 and eslint exited 0. Local APK binary NOT built (no JDK 17/ANDROID_HOME/EAS auth).
