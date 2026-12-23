# BreakdownBuddy — Roadside Assistance Mobile Application

BreakdownBuddy is a full-stack, offline-resilient **Android Roadside Assistance** application built with **React Native (Expo, TypeScript, Expo Router)** and **Node.js (Express, MongoDB, Mongoose, JWT)**.

> **Workspace note:** The pre-existing `test-application/` directory from earlier template setup is preserved untouched. The full BreakdownBuddy application lives in [`mobile/`](./mobile) and [`backend/`](./backend).

## Architecture Overview

- **`mobile/`** — React Native + Expo + TypeScript + Expo Router client (Auth, Home SOS Dashboard, Problem Selection, GPS Location Services, Nearby Mechanics, Booking System, Live Tracking, DIY Guides, Emergency Contacts, Profile, Booking History).
- **`backend/`** — Node.js + Express.js + MongoDB + Mongoose + JWT REST API with security hardening, Zod validation, geospatial mechanic lookup, transparent pricing, and automated integration tests.
- **`.github/workflows/ci.yml`** — GitHub Actions CI running dependency installs, TypeScript checking, ESLint, backend tests, and mobile tests on every push and pull request.
- **`docs/phases/`** — All 25 sequential phase specifications (`PHASE_01.md` – `PHASE_25.md`).

## Documentation

- [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md)
- [PHASE_PROGRESS.md](./PHASE_PROGRESS.md)
- [PROJECT_REPORT.md](./PROJECT_REPORT.md)
- [docs/phases/](./docs/phases)

## Quick Start

### Backend
```powershell
cd backend
cp .env.example .env
npm install
npm run dev
```

### Mobile (Expo)
```powershell
cd mobile
cp .env.example .env
npm install
npx expo start
```

### Verification Commands
```powershell
cd backend && npm run lint && npm test
cd mobile && npm run typecheck && npm run lint && npm test
```

## External Configuration Notes
- **Google Maps API Key:** Set `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` in `mobile/.env` for live map tiles. Without a key, BreakdownBuddy shows an interactive coordinate-based preview card.
- **MongoDB URI:** Set `MONGODB_URI` in `backend/.env` for persistent MongoDB / Atlas storage. Automated tests verify real Mongoose schema validation and support in-memory execution when `MONGODB_URI` is not set.
- **Design Reference:** `design-reference.png` was not present in the repository; the UI follows a documented high-contrast roadside-safety design system (Safety Amber, Deep Slate, Signal Emerald, SOS Crimson).
