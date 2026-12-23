# BreakdownBuddy — Android APK & AAB Build Guide

## Build Configuration
- **App Name:** BreakdownBuddy
- **Package ID:** `com.breakdownbuddy.app`
- **Version:** `1.0.0` (`versionCode: 1`)
- **Permissions:** `ACCESS_COARSE_LOCATION`, `ACCESS_FINE_LOCATION`, `INTERNET`
- **EAS Profiles (`mobile/eas.json`):**
  - `development` — Debug development client APK (internal distribution)
  - `preview` — Standalone release APK (`:app:assembleRelease`)
  - `production` — Google Play Android App Bundle (`.aab`)

## Environment Audit (Observed on Build Machine)
| Tool / Variable | Status |
| :--- | :--- |
| `node` / `npm` | Installed (`v26.15.1` / `11.21.3`) |
| `adb` | Found (`D:\platform-tools\adb.exe`) |
| `java` | Found (Java 8 path only; `JAVA_HOME` unset) |
| `javac` / `gradle` | **NOT INSTALLED** |
| `ANDROID_HOME` / `ANDROID_SDK_ROOT` | **UNSET** |
| `eas` CLI / Expo account auth | **NOT INSTALLED / NOT AUTHENTICATED** |

> **Honest build status:** A compiled `.apk` / `.aab` binary could **not** be generated locally on this machine because the Android SDK (API 34/35), JDK 17, Gradle, and authenticated EAS CLI are not configured. All configuration manifests are validated (`npx expo config --type public` exits `0` after pinning `ajv@8.20.0` as a devDependency so `expo-router`'s `schema-utils` resolves `ajv/dist/compile/codegen` cleanly alongside ESLint 9) and ready for immediate build once those prerequisites are provided.

## Option A — Cloud Build via EAS (Recommended)
```powershell
cd mobile
npm install -g eas-cli
eas login
eas build:configure
# Standalone APK for testing/college demo:
eas build --platform android --profile preview
# Production AAB for Play Store:
eas build --platform android --profile production
```

## Option B — Local Android Gradle Build
Prerequisites:
1. Install **JDK 17** and set `JAVA_HOME`.
2. Install **Android Studio / Android SDK** (Build-Tools + Platform API 34/35) and set `ANDROID_HOME`.
3. Optionally set `android.config.googleMaps.apiKey` in `mobile/app.json` (from environment/secret injection, never commit real keys).

Commands:
```powershell
cd mobile
npx expo prebuild --platform android
cd android
.\gradlew assembleRelease
```
Output APK: `mobile/android/app/build/outputs/apk/release/app-release.apk`

## Installing the Preview APK on an Android Phone
```powershell
adb install path\to\breakdownbuddy-preview.apk
```
