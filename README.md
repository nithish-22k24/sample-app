# BreakdownBuddy — Android Roadside Assistance Application

![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)
![Mobile](https://img.shields.io/badge/Mobile-React%20Native%20%7C%20Expo%20%7C%20TS-000020?logo=expo&logoColor=white)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20%7C%20MongoDB-339933?logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-Academic%20Project-orange)

BreakdownBuddy is a full-stack, offline-resilient **Android Roadside Assistance** application built across **25 sequential development phases** with **React Native (Expo, TypeScript, Expo Router)** and **Node.js (Express.js, MongoDB, Mongoose, JWT)**.

> **Workspace note:** The pre-existing `test-application/` directory from earlier template setup is preserved untouched. The complete BreakdownBuddy application lives in [`mobile/`](./mobile) and [`backend/`](./backend).

## Key Features
- **One-Tap SOS Hub & Vehicle Problem Selection** — Guided issue selection (Flat Tyre, Dead Battery, Fuel, Engine, Lockout, Towing) with severity & notes.
- **GPS Location & Offline Fallback** — `expo-location` capture, reverse geocoding, Haversine distance, manual landmark entry, and preset demo coordinates.
- **Nearby Mechanics Discovery** — Filter by service type, sort by ETA/price/rating, transparent fixed pricing, and Google Maps link/key-ready preview.
- **End-to-End Booking & Live Tracking** — Itemized receipt, payment mode (`UPI`/`Cash`/`Card`), SOS share payload, live status timeline, call & cancel controls.
- **Offline DIY Repair Guides** — Interactive step-by-step checklists with safety alerts and persisted completion progress.
- **Emergency Contacts & Vehicle Profile** — Full CRUD, primary SOS flag, quick-dial national helplines (`112`, `108`, `1033`), light/dark/system themes, and booking history.
- **Security-Hardened REST API** — Express + Mongoose (`2dsphere` index) + JWT + bcrypt + Helmet + CORS + rate limiting + NoSQL operator sanitization.

## Repository Structure
```text
.
├── .github/workflows/ci.yml      # GitHub Actions CI (backend & mobile)
├── backend/                      # Express.js + Mongoose + JWT API
│   ├── src/                      # config, models, repositories, controllers, middleware, routes, seeds
│   ├── tests/                    # Supertest integration & Mongoose schema validation tests
│   ├── Dockerfile                # Multi-stage non-root production image
│   ├── render.yaml               # Render Blueprint
│   └── railway.json              # Railway deploy manifest
├── mobile/                       # Expo + React Native + TypeScript + Expo Router
│   ├── app/                      # (auth), (tabs), problems, location-picker, booking, tracking, diy, history
│   ├── components/               # Design system UI + feature components
│   ├── context/                  # ThemeContext, AuthContext, LocationContext, AppDataContext
│   ├── services/                 # Centralized apiClient + offline-resilient services
│   ├── utils/                    # validators, geo, pricing, shareMessage
│   ├── __tests__/                # Mobile unit tests
│   └── eas.json                  # EAS Build profiles (development, preview APK, production AAB)
├── docs/
│   ├── phases/                   # PHASE_01.md .. PHASE_25.md
│   ├── API_REFERENCE.md          # Complete REST API specification
│   ├── ARCHITECTURE.md           # System & ER diagrams (Mermaid)
│   ├── ANDROID_BUILD.md          # EAS & Gradle APK/AAB build guide
│   └── DEPLOYMENT.md             # Docker, Render, Railway deployment guide
├── DEVELOPMENT_PLAN.md
├── PHASE_PROGRESS.md
├── PROJECT_REPORT.md             # Submission-ready final-year report
└── README.md
```

## Documentation Index
- [Development Plan](./DEVELOPMENT_PLAN.md)
- [Phase Progress Tracker](./PHASE_PROGRESS.md)
- [Final Project Report](./PROJECT_REPORT.md)
- [REST API Reference](./docs/API_REFERENCE.md)
- [System Architecture](./docs/ARCHITECTURE.md)
- [Android APK Build Guide](./docs/ANDROID_BUILD.md)
- [Backend Deployment Guide](./docs/DEPLOYMENT.md)
- [All 25 Phase Specifications](./docs/phases)

## Local Setup

### 1. Backend API
```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev          # Starts on http://localhost:5000/api/v1
# Optional seed (requires running MongoDB / MONGODB_URI):
npm run seed
```

### 2. Mobile App (Expo)
```powershell
cd mobile
Copy-Item .env.example .env
npm install --legacy-peer-deps
npx expo start
```
> On Android emulator, set `EXPO_PUBLIC_API_URL=http://10.0.2.2:5000/api/v1`. Without a running backend, the app transparently supports **Offline Demo Mode**.

## Automated Verification
```powershell
# Backend
npm --prefix backend run lint
npm --prefix backend test

# Mobile
npm --prefix mobile run typecheck
npm --prefix mobile run lint
npm --prefix mobile test
```

## Troubleshooting
- **Expo config fails with `Cannot find module 'ajv/dist/compile/codegen'`:** Fixed by keeping `ajv@8.20.0` in `mobile/package.json` `devDependencies` alongside ESLint 9.
- **No `MONGODB_URI` configured:** Backend automatically operates in deterministic in-memory fallback mode so local evaluation and automated tests pass immediately.
- **No Google Maps API key:** Set `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` in `mobile/.env` for live tiles; otherwise BreakdownBuddy renders a coordinate preview card with one-tap external Google Maps launch.
- **Design reference:** `design-reference.png` was not present in the workspace; the UI implements a documented high-contrast roadside-safety design system (Safety Amber `#E05A1E`, Deep Slate `#0F2942`, Signal Emerald `#15803D`, SOS Crimson `#DC2626`).
