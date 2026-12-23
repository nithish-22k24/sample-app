# BreakdownBuddy — 25-Phase Development Plan

## Project Summary
Build the complete BreakdownBuddy Android Roadside Assistance application using React Native (Expo + TypeScript + Expo Router) and Node.js (Express.js + MongoDB + Mongoose + JWT) across exactly **25 sequential, individually committed and pushed phases**.

## Tech Stack
- **Mobile:** React Native, Expo, TypeScript, Expo Router, Expo Location, AsyncStorage, Vector Icons
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Helmet, CORS, Zod, Morgan, express-rate-limit
- **DevOps & Quality:** Git, GitHub, GitHub Actions CI, ESLint, TypeScript (`tsc --noEmit`), Node test runner, Supertest

## Phase Roadmap

| Phase | Title | Key Deliverable | Commit Prefix |
| :--- | :--- | :--- | :--- |
| 01 | Project Initialization | Monorepo structure, `.gitignore`, CI baseline, 25 phase docs | `feat(phase-01)` |
| 02 | Install Dependencies | Locked `mobile/` & `backend/` dependencies, ESLint & TS config | `chore(phase-02)` |
| 03 | UI Design System | Light/dark theme tokens, `ThemeContext`, reusable UI primitives | `feat(phase-03)` |
| 04 | Splash Screen | Animated splash screen, session hydration, root layout | `feat(phase-04)` |
| 05 | Authentication UI | Login, Register, Forgot Password, validators, `AuthContext` | `feat(phase-05)` |
| 06 | Navigation Setup | Expo Router 5-tab bar + stack routes & route guards | `feat(phase-06)` |
| 07 | Home Dashboard | SOS hero card, quick actions, active banner, seed data | `feat(phase-07)` |
| 08 | Vehicle Problem Selection | Breakdown categories, severity selector, custom notes | `feat(phase-08)` |
| 09 | GPS Location Services | `expo-location` wrapper, Haversine distance, manual fallback | `feat(phase-09)` |
| 10 | Nearby Mechanics | Filters, sorting, transparent fixed prices, map-ready preview | `feat(phase-10)` |
| 11 | Booking System | Fixed-price receipt, payment mode, SOS share payload | `feat(phase-11)` |
| 12 | Mechanic Tracking | Live ETA countdown, status timeline, call/share/cancel | `feat(phase-12)` |
| 13 | DIY Repair Guide | Offline step-by-step checklists with persisted progress | `feat(phase-13)` |
| 14 | Emergency Contacts | Contact CRUD, primary SOS flag, quick-dial helplines | `feat(phase-14)` |
| 15 | Profile Management | Profile editor, vehicle details, theme switcher, logout | `feat(phase-15)` |
| 16 | Booking History | Filterable past/active bookings and receipt summaries | `feat(phase-16)` |
| 17 | Backend Development | Express REST API (`/api/v1/*`), Zod validation, pricing service | `feat(phase-17)` |
| 18 | MongoDB Integration | Mongoose models, geospatial indexes, DB manager, seed script | `feat(phase-18)` |
| 19 | Security Implementation | Helmet, CORS, rate limits, sanitization, JWT/owner guards | `feat(phase-19)` |
| 20 | Testing and Debugging | Backend & mobile automated suites + CI integration | `test(phase-20)` |
| 21 | Android APK Build | `eas.json`, Android config/permissions, build docs & validation | `build(phase-21)` |
| 22 | Backend Deployment | `Dockerfile`, `render.yaml`, `railway.json`, health probe | `chore(phase-22)` |
| 23 | Final Integration | Centralized `apiClient.ts`, `.env.example`, offline sync | `feat(phase-23)` |
| 24 | Documentation | Final `README.md`, `API_REFERENCE.md`, `ARCHITECTURE.md` | `docs(phase-24)` |
| 25 | Final Project Presentation | Final-year `PROJECT_REPORT.md` & `PRESENTATION_OUTLINE.md` | `docs(phase-25)` |

## Notes & Constraints
- Existing Git remote `origin` (`https://github.com/nithish-22k24/sample-app.git`) on branch `master` is preserved.
- `.env` files, API keys, and credentials are strictly excluded from Git.
- `design-reference.png` was not found in the workspace; a clean, high-contrast roadside-safety design system is applied and documented honestly.
- Cloud deployment, MongoDB Atlas, Google Maps live tiles, and EAS cloud APK builds require external credentials; configs and honest verification statuses are recorded.
