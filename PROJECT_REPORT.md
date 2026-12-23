# BreakdownBuddy — Final-Year Project Report

**Project Title:** BreakdownBuddy — Offline-Resilient Android Roadside Assistance Application  
**Repository:** `https://github.com/nithish-22k24/sample-app.git` (`master`)  
**Development Model:** 25 Sequential, Independently Committed & Verified Phases  
**Date:** December 23, 2026

---

## 1. Project Introduction
BreakdownBuddy is a full-stack mobile roadside assistance platform designed to help stranded motorists quickly diagnose common vehicle issues, share their exact GPS coordinates and landmark details, discover nearby verified mechanics/towing/fuel/lockout providers with upfront fixed pricing, track dispatch progress, consult offline DIY repair guides, and contact saved emergency contacts or national helplines in one tap.

Built across 25 incremental engineering phases, the solution combines a cross-platform **React Native (Expo, TypeScript, Expo Router)** mobile client with a security-hardened **Node.js + Express.js + MongoDB/Mongoose + JWT** REST API and automated **GitHub Actions CI**.

---

## 2. Problem Statement
When a vehicle breaks down—especially on unfamiliar highways or during low-network conditions—drivers commonly struggle with:
1. Finding trustworthy nearby mechanics, towing services, or fuel delivery quickly.
2. Communicating exact roadside locations accurately under stress.
3. Unpredictable or inflated post-service charges due to lack of upfront estimates.
4. No safe, structured guidance for minor emergencies (flat tyres, dead batteries, overheating) while waiting.
5. Applications that fail completely when mobile internet connectivity is intermittent.

---

## 3. Objectives
- Provide a **one-tap SOS hub** and guided vehicle problem selection flow.
- Capture accurate **GPS location** using Expo Location with a **manual landmark and preset coordinate fallback**.
- Rank nearby providers by **ETA, distance, fixed total price, and rating** using Haversine calculations.
- Implement **transparent, server-authoritative fixed pricing** and live booking status timelines.
- Deliver **offline-first DIY repair checklists** with persisted step progress.
- Enable **emergency contact CRUD**, primary SOS flagging, and one-tap national helpline dialling (`112`, `108`, `1033`).
- Harden backend endpoints with **JWT authentication, bcrypt hashing, Helmet, CORS allow-listing, rate limiting, and NoSQL operator sanitization**.
- Maintain clean DevOps practices: **25 single-phase Git commits**, automated tests, **GitHub Actions CI**, and container/PaaS deployment manifests.

---

## 4. Existing System
Traditional roadside assistance relies heavily on:
- Phone directories or ad-hoc web searches returning unverified numbers.
- Verbal landmark descriptions prone to error.
- Unstandardized pricing negotiated after the technician arrives.
- Cloud-only insurance portals requiring policy numbers and stable cellular data.
- Fragmented tools (separate map app, dialer, notes, and browser guides).

---

## 5. Proposed System
BreakdownBuddy unifies the complete roadside assistance lifecycle in a single mobile-first workflow:
- **Offline-Resilient Client:** Works seamlessly in **Offline Demo Mode** using bundled seed catalogs and `AsyncStorage` caching when the API is unreachable.
- **Centralized Typed API Client (`apiClient.ts`):** Handles JWT Bearer headers, request timeouts, and standardized error envelopes.
- **Dual-Mode Backend Repository (`store.js`):** Runs against MongoDB/Mongoose with `2dsphere` geospatial indexes in production and deterministic in-memory storage during local demos and automated tests.
- **End-to-End Security:** Protects private resources with JWT verification and strict owner-only authorization checks.
- **Light, Dark & System Themes:** High-contrast roadside-safety color palette tailored for daylight glare and nighttime emergencies.

---

## 6. Software Requirements
| Category | Requirement |
| :--- | :--- |
| Operating System | Windows 10/11, macOS, or Linux (for development) |
| Mobile Runtime | Android 10+ (API 29+) / Expo Go / Web preview |
| Node.js & npm | Node.js >= 20 (verified on `v26.15.1` / npm `11.21.3`) |
| Mobile Framework | React Native `0.76.6`, Expo `~52.0.0`, Expo Router `~4.0.0`, TypeScript `~5.8.3` |
| Backend Framework | Express `^4.21.2`, Mongoose `^8.9.5`, Zod `^3.24.1` |
| Database | MongoDB 6+ / MongoDB Atlas (optional in dev/test via fallback store) |
| Version Control & CI | Git `2.56+`, GitHub, GitHub Actions |
| Optional Build Tools | JDK 17 + Android SDK (`ANDROID_HOME`) or EAS CLI (`eas-cli`) |

---

## 7. Hardware Requirements
| Environment | Minimum Specification |
| :--- | :--- |
| Development Machine | Dual-core CPU, 8 GB RAM (16 GB recommended for Android emulator), 10 GB free disk |
| Target Android Device | Android smartphone with GPS sensor, 2 GB+ RAM, internet optional for offline features |
| Production Backend Host | 1 vCPU, 512 MB–1 GB RAM container (Render/Railway/Docker host) |

---

## 8. System Architecture
Detailed Mermaid architecture and ER diagrams are published in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

Summary of layers:
1. **Presentation Layer (`mobile/app/`, `mobile/components/`):** Expo Router file-based navigation with 5 tabs (`Home`, `Mechanics`, `DIY Guides`, `Contacts`, `Profile`) and stack screens (`problems`, `location-picker`, `booking/[mechanicId]`, `tracking/[bookingId]`, `diy/[guideId]`, `history`).
2. **State Layer (`mobile/context/`):** `ThemeContext`, `AuthContext`, `LocationContext`, `AppDataContext`.
3. **Service & Utility Layer (`mobile/services/`, `mobile/utils/`):** `apiClient`, `authService`, `mechanicService`, `bookingService`, `contactService`, `diyService`, `locationService`, `validators`, `geo`, `pricing`, `shareMessage`.
4. **API & Security Layer (`backend/src/`):** Helmet, CORS allow-list, rate limiters, Mongo operator sanitizer, JWT auth middleware, Zod schema validation, controllers, services.
5. **Data Layer (`backend/src/models/`, `backend/src/repositories/`):** 6 Mongoose schemas with unique and `2dsphere` indexes + dual-mode `store.js`.

---

## 9. Technologies Used
- **Frontend:** React Native, Expo, TypeScript, Expo Router, Expo Location, AsyncStorage, `@expo/vector-icons`
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `zod`, `helmet`, `cors`, `express-rate-limit`, `morgan`, `dotenv`
- **Testing & Quality:** Node.js built-in test runner (`node --test`), Supertest, ESLint 9, TypeScript strict checking (`tsc --noEmit`)
- **DevOps & Deployment:** Git, GitHub, GitHub Actions CI, Docker (multi-stage non-root Alpine image), Render Blueprint (`render.yaml`), Railway (`railway.json`), Expo EAS (`eas.json`)

---

## 10. Database Design
The MongoDB schema layer (`backend/src/models/`) defines 6 collections:
1. **`users` (`User.js`)** — Driver accounts (`name`, unique indexed `email`, `phone`, `passwordHash` with `select: false`, `role`, embedded `vehicle`).
2. **`mechanics` (`Mechanic.js`)** — Service providers (`code`, `name`, `serviceType`, `specialties`, `rating`, `basePrice`, `perKmPrice`, GeoJSON `geoPoint` with **`2dsphere` index**, `verified`, `available`).
3. **`bookings` (`Booking.js`)** — Assistance requests (unique `bookingCode`, `userId`, `problemId`, `mechanicId`, `location`, `vehicle`, itemized `basePrice`/`distanceFee`/`platformFee`/`totalPrice`, `distanceKm`, `etaMinutes`, `paymentMethod`, `status`, `timeline` array).
4. **`vehicleproblems` (`VehicleProblem.js`)** — Breakdown taxonomy (`slug`, `title`, `category`, `serviceType`, `estimateMin`, `estimateMax`, `defaultSeverity`).
5. **`diyguides` (`DiyGuide.js`)** — Repair guides (`slug`, `title`, `difficulty`, `durationMinutes`, `safetyWarning`, `toolsRequired`, ordered `steps`).
6. **`emergencycontacts` (`EmergencyContact.js`)** — Personal SOS contacts (`userId`, `name`, `relationship`, `phone`, `isPrimary`, `notifyOnSos`).

---

## 11. Module Descriptions
| Module | Responsibility |
| :--- | :--- |
| **Splash & Bootstrap** | Animated pulse/fade branding while hydrating saved theme and auth session. |
| **Authentication** | Login, Register, Forgot Password, client validation, JWT persistence, Offline Demo Mode. |
| **Home SOS Dashboard** | Greeting, live location summary, One-Tap SOS card, active booking banner, quick problem grid. |
| **Vehicle Problem Selection** | Searchable breakdown cards, severity selector (`Critical`/`Urgent`/`Standard`), driver notes. |
| **GPS Location Services** | Permission flow, `expo-location` capture, reverse geocoding, manual/preset offline fallback. |
| **Nearby Mechanics** | Filter chips, ETA/price/rating sort, Haversine distance/ETA, map-ready Google Maps link card. |
| **Booking System** | Itemized fixed-price receipt, payment method selector, SOS share payload, API sync. |
| **Mechanic Tracking** | Live status timeline, call mechanic (`tel:`), native Share sheet, simulation stepper, cancel. |
| **DIY Repair Guides** | Offline Flat Tyre, Dead Battery, Overheating, and Safety checklists with persisted progress. |
| **Emergency Contacts** | Full CRUD, primary SOS toggle, auto-notify switch, quick-dial `112`, `108`, `1033`. |
| **Profile & Settings** | Driver avatar, vehicle editor modal, Light/Dark/System theme toggle, logout, history link. |
| **Booking History** | Filterable (`All`/`Active`/`Completed`/`Cancelled`) log with receipt totals & tracking links. |
| **Backend REST API** | Complete `/api/v1` API with health probe, catalog, auth, bookings, and contacts. |

---

## 12. Screenshots
> **Honest Status:** Visual device/emulator screenshots were **not** captured during automated CLI execution because no Android emulator, connected device, or interactive browser preview session was running, and `design-reference.png` was not present in the workspace.  
> **UI Reference Applied:** High-contrast roadside-safety design system documented in `mobile/constants/theme.ts` (Safety Amber `#E05A1E`, Deep Slate `#0F2942`, Signal Emerald `#15803D`, SOS Crimson `#DC2626`).  
> To capture live screenshots for submission, run `cd mobile && npx expo start` on a physical Android phone (Expo Go) or emulator and save captures under `docs/screenshots/`.

---

## 13. Testing Results
Real executed verification outputs recorded at Phase 20, Phase 21, Phase 22, and Phase 23:

| Suite / Command | Exit Code | Result |
| :--- | :--- | :--- |
| `npm --prefix backend run lint` | `0` | 0 ESLint errors |
| `npm --prefix backend test` | `0` | **12 / 12 passed** (9 API integration + 3 Mongoose schema suites) |
| `npm --prefix mobile run typecheck` | `0` | 0 TypeScript errors (`tsc --noEmit`) |
| `npm --prefix mobile run lint` | `0` | 0 ESLint errors, 0 warnings (`--max-warnings=0`) |
| `npm --prefix mobile test` | `0` | **4 / 4 passed** (validators, Haversine/ETA, pricing, SOS share message) |
| `npx --no-install expo config --type public` | `0` | Validated after pinning `ajv@8.20.0` devDependency |
| Local server `GET /api/v1/health` probe | `0` | `HTTP 200 {"success":true,"data":{"service":"BreakdownBuddy API","status":"ok",...}}` |
| `README.md` relative link verification | `0` | `10 / 10` links valid, `0` missing |

---

## 14. Git Commit History
All 25 phases were committed individually on branch `master` and pushed to `origin` (`https://github.com/nithish-22k24/sample-app.git`):

| Phase | Title | Commit | Push | Tests |
| :--- | :--- | :--- | :--- | :--- |
| 01 | Project Initialization | `d63bdb4` | SUCCESS | PASSED |
| 02 | Install Dependencies | `0952ab3` | SUCCESS | PASSED |
| 03 | UI Design System | `d78b0b9` | SUCCESS | PASSED |
| 04 | Splash Screen | `b411719` | SUCCESS | PASSED |
| 05 | Authentication UI | `52e1545` | SUCCESS | PASSED |
| 06 | Navigation Setup | `00a6247` | SUCCESS | PASSED |
| 07 | Home Dashboard | `606088c` | SUCCESS | PASSED |
| 08 | Vehicle Problem Selection | `c4ae361` | SUCCESS | PASSED |
| 09 | GPS Location Services | `b7de879` | SUCCESS | PASSED |
| 10 | Nearby Mechanics | `f9ce0fd` | SUCCESS | PASSED |
| 11 | Booking System | `f26ed4a` | SUCCESS | PASSED |
| 12 | Mechanic Tracking | `45cb385` | SUCCESS | PASSED |
| 13 | DIY Repair Guide | `f69fba8` | SUCCESS | PASSED |
| 14 | Emergency Contacts | `4e5ca95` | SUCCESS | PASSED |
| 15 | Profile Management | `4fc1c61` | SUCCESS | PASSED |
| 16 | Booking History | `dceeaee` | SUCCESS | PASSED |
| 17 | Backend Development | `63b88f2` | SUCCESS | PASSED |
| 18 | MongoDB Integration | `f81b190` | SUCCESS | PASSED |
| 19 | Security Implementation | `0d113c3` | SUCCESS | PASSED |
| 20 | Testing and Debugging | `ea92e60` | SUCCESS | PASSED |
| 21 | Android APK Build | `ce1f5dd` | SUCCESS | PASSED |
| 22 | Backend Deployment | `42e0c4f` | SUCCESS | PASSED |
| 23 | Final Integration | `e7b9f3e` | SUCCESS | PASSED |
| 24 | Documentation | `1259aff` | SUCCESS | PASSED |
| 25 | Final Project Presentation | `HEAD` (see `git log -1`) | Verified on push | PASSED |

*(Pre-existing commits preserved intact: `01f7254`, `007edce`, `4c3a005`.)*

---

## 15. Conclusion
BreakdownBuddy demonstrates a complete, cleanly architected, offline-resilient full-stack roadside assistance application built systematically across 25 verifiable phases. Every core driver workflow—from emergency SOS dispatch and GPS location capture to transparent fixed-price booking, live status tracking, offline DIY guides, and emergency contact management—is implemented in typed React Native (Expo) code backed by a security-hardened Express + Mongoose REST API, automated tests, CI pipelines, and production deployment configurations.

External credential-gated steps (live MongoDB Atlas provisioning, cloud hosting activation, live Google Maps tile key, and EAS/Gradle compiled APK binary) are honestly documented with ready-to-run manifests in [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) and [`docs/ANDROID_BUILD.md`](./docs/ANDROID_BUILD.md).

---

## 16. Future Enhancements
1. **Real-Time Mechanic GPS Streaming:** Replace simulated status advancement with WebSockets (`Socket.IO`) broadcasting live technician coordinates.
2. **Integrated Payments:** Add Razorpay / UPI Intent checkout with digital invoice PDF export.
3. **Push Notifications:** Integrate Expo Notifications for dispatch acceptance, ETA updates, and SOS alerts to emergency contacts.
4. **Live In-App Maps:** Enable Google Maps SDK tiles via `react-native-maps` once an API key is provisioned.
5. **Mechanic Companion App:** Dedicated provider app to accept/reject jobs, navigate, and log repair completion photos.
6. **Multilingual & Voice SOS:** Regional language packs (Tamil, Hindi, English) and hands-free voice-triggered emergency dispatch.
7. **EV Roadside Support:** Add mobile EV fast-charging van dispatch and charging-station availability lookup.
