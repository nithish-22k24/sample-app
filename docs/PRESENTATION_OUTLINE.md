# BreakdownBuddy — Final-Year Project Presentation Outline

## Slide 1 — Title Slide
- **Project Title:** BreakdownBuddy — Offline-Resilient Android Roadside Assistance Application
- **Stack:** React Native (Expo, TypeScript, Expo Router) • Node.js • Express.js • MongoDB (Mongoose) • JWT • GitHub Actions CI
- **Repository:** `https://github.com/nithish-22k24/sample-app.git` (`master`)

## Slide 2 — Problem Statement
- Drivers stranded with flat tyres, dead batteries, fuel shortages, or engine failures face unreliable phone searches, opaque pricing, and slow location sharing.
- Poor highway connectivity breaks cloud-only apps right when emergency information is needed most.

## Slide 3 — Objectives
- One-tap SOS dispatch with live GPS and manual landmark fallback.
- Upfront, transparent, server-verified fixed pricing and ETA estimates.
- Offline-first DIY repair checklists and instant emergency contact quick-dial.
- Secure REST API with JWT authentication, geospatial MongoDB schemas, and automated CI.

## Slide 4 — Existing vs Proposed System
| Aspect | Existing Approach | BreakdownBuddy |
| :--- | :--- | :--- |
| Location Sharing | Verbal landmarks over phone | Live GPS + coordinates + Google Maps link |
| Pricing | Unclear / post-repair negotiation | Upfront itemized fixed price (server-verified) |
| Offline Access | Fails without cellular data | Demo mode, AsyncStorage cache, offline DIY guides |
| Emergency Safety | Manual dialling | Primary SOS flag + 112 / 108 / 1033 quick-dial |

## Slide 5 — System Architecture
- Present the Mermaid architecture diagram from [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md).
- Highlight offline fallback in `mobile/services/apiClient.ts` and dual-mode `store.js` in the backend.

## Slide 6 — Database Design
- Present the 6 Mongoose collections: `User`, `Mechanic` (`2dsphere` index), `Booking`, `VehicleProblem`, `DiyGuide`, `EmergencyContact`.

## Slide 7 — Mobile Application Walkthrough (Live Demo Flow)
1. Animated Splash Screen → Login / Offline Demo Mode
2. Home SOS Dashboard → Vehicle Problem Selection
3. GPS Location Picker (or Preset Coordinates)
4. Nearby Mechanics Directory (filter + sort by ETA/Price/Rating)
5. Fixed-Price Booking Confirmation → Live Status Timeline Tracking
6. Offline DIY Repair Checklists (Flat Tyre, Dead Battery, Overheating, Safety)
7. Emergency Contacts CRUD & National Helplines
8. Vehicle Profile, Theme Switcher (Light/Dark/System), and Booking History

## Slide 8 — Backend Security & DevOps
- Helmet headers, CORS allow-listing, bcrypt password hashing, JWT auth & owner isolation (`403`).
- MongoDB operator (`$` / `.`) request sanitization, payload limit (`100kb`), API & auth rate limiters.
- GitHub Actions CI (`.github/workflows/ci.yml`), Docker multi-stage build, Render & Railway manifests.

## Slide 9 — Testing & Verification Results
- Backend lint (`eslint`): **0 errors**
- Backend automated tests (`node --test`): **12 / 12 passed** (API integration + Mongoose schema validation)
- Mobile TypeScript (`tsc --noEmit`): **0 errors**
- Mobile lint (`eslint --max-warnings=0`): **0 errors, 0 warnings**
- Mobile unit tests (`node --test`): **4 / 4 passed**
- Expo config validation (`npx expo config --type public`): **exit code 0**
- Local backend health probe (`GET /api/v1/health`): **HTTP 200 OK**

## Slide 10 — Honest Limitations & Prerequisites
- Live MongoDB Atlas cluster, cloud hosting (Render/Railway), Google Maps live tiles, and EAS cloud APK binary require external credentials / Android SDK (JDK 17 + `ANDROID_HOME`).
- All configuration files (`eas.json`, `Dockerfile`, `render.yaml`, `railway.json`, `.env.example`) are validated and ready.

## Slide 11 — Conclusion & Future Enhancements
- **Conclusion:** BreakdownBuddy delivers a modular, tested, security-hardened, 25-phase full-stack roadside assistance solution suitable for real-world extension.
- **Future Work:** Live WebSocket mechanic GPS streaming, Razorpay/UPI payment gateway, push notifications (Expo Notifications), multilingual voice SOS, and EV charging-van dispatch.

## Slide 12 — Q&A / Viva Readiness
- Prepared talking points: Haversine vs Google Distance Matrix, server-authoritative pricing, JWT owner guards, `ajv@8` Expo/ESLint dependency fix, offline-first persistence.
