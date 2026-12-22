# Implementation Plan — BreakdownBuddy

## 1. Goal

**Domain:** Automobile — Roadside Assistance  
**App Name:** BreakdownBuddy  
**Package / Project Name:** `breakdown_buddy` (`com.example.breakdown_buddy`)  
**Working Folder:** `Source-Code/`

**Goal (restated):**  
Build an offline-first Flutter mobile application that helps stranded drivers share their exact location and vehicle problem with the nearest mechanic, towing service, or fuel-delivery provider in one tap. The app displays estimated arrival time (ETA) and transparent fixed pricing, provides step-by-step do-it-yourself (DIY) guides for flat tyres and dead batteries while waiting for help, and stores emergency contacts locally for instant access.

**Outcome / Definition of Done:**  
Opening BreakdownBuddy gives a driver immediate, one-tap access to select a vehicle problem, attach their location (GPS when available, manual/preset fallback offline), pick a nearby service provider with upfront ETA and fixed price, dispatch/share a help request, follow offline DIY repair checklists, and manage/call emergency contacts — all styled in Material 3 (light and dark themes) and verified with `flutter analyze`, `flutter test`, and release Android builds (once Flutter SDK is installed).

---

## 2. Screens & Bottom Navigation

### Bottom Navigation Items (4 tabs)
1. **Home** — One-tap SOS dispatch hub, current location card, vehicle problem picker, quick service type filters (Mechanic / Towing / Fuel), and active request banner.
2. **Providers** — Nearby roadside assistance providers sorted by ETA or fixed price, with category filter chips, ETA badge, fixed-price breakdown, and one-tap **Request & Share** action.
3. **DIY Fixes** — Offline step-by-step guides for **Flat Tyre** and **Dead Battery** (plus safety checklist), with interactive progress checkboxes and estimated completion time.
4. **Contacts** — Saved emergency contacts (add, edit, delete, mark primary, one-tap share/call trigger) and vehicle profile summary.

### Additional Screens / Sheets
- **Active Request Tracker (`RequestDetailScreen`)** — Shows dispatched provider, ETA countdown, fixed price receipt, shared location + problem summary, one-tap share/copy payload, and status transitions (`Dispatched` -> `En Route` -> `Arrived` -> `Completed` / `Cancelled`).
- **Location Picker Sheet (`LocationPickerSheet`)** — Displays current coordinates/address (live GPS adapter with deterministic offline fallback / manual landmark entry).
- **DIY Guide Detail (`DiyGuideScreen`)** — Full interactive checklist, required tools, safety warning callouts, and completion state persisted locally.
- **Settings / Vehicle Profile Sheet (`SettingsScreen`)** — Light/Dark/System theme toggle, saved vehicle details (make/model/plate/fuel type), and request history access.
- **Request History Screen (`HistoryScreen`)** — Read-only log of past completed or cancelled roadside requests stored offline.

---

## 3. Data Model & Offline-First Persistence

### Core Models (`lib/models/`)
- **`VehicleProblem`** (`id`, `label`, `category`, `description`, `defaultServiceType`, `iconKey`)
  - Categories: `flat_tyre`, `dead_battery`, `out_of_fuel`, `engine_trouble`, `locked_out`, `towing_needed`.
- **`ServiceType`** enum: `mechanic`, `towing`, `fuelDelivery`.
- **`ServiceLocation`** (`latitude`, `longitude`, `addressLabel`, `landmark`, `capturedAt`, `isManualFallback`).
- **`ServiceProvider`** (`id`, `name`, `serviceType`, `rating`, `reviewCount`, `distanceKm`, `etaMinutes`, `basePrice`, `perKmPrice`, `fixedTotalPrice`, `phone`, `availability`, `verified`).
- **`AssistanceRequest`** (`id`, `createdAt`, `updatedAt`, `problemId`, `problemLabel`, `serviceType`, `providerId`, `providerName`, `fixedPrice`, `etaMinutes`, `location`, `notes`, `status`, `shareMessage`).
- **`DiyGuide`** (`id`, `title`, `problemType`, `durationMinutes`, `difficulty`, `toolsRequired`, `safetyWarning`, `steps: List<DiyStep>`).
- **`DiyStep`** (`stepNumber`, `title`, `instruction`, `warningNote`).
- **`EmergencyContact`** (`id`, `name`, `relationship`, `phone`, `isPrimary`, `notifyOnSos`).
- **`VehicleProfile`** (`make`, `model`, `year`, `plateNumber`, `fuelType`).

### Local Persistence Approach (Offline-First)
- **Storage layer:** Abstract `LocalStore` interface backed by `shared_preferences` (JSON-serialized collections) so the app works with zero backend, zero login, and fast startup on both Android and Chrome Web.
- **Seed data:** Pre-bundled realistic mock catalog of nearby mechanics, towing services, and fuel-delivery providers plus complete Flat Tyre and Dead Battery DIY guides, so the app is immediately usable offline on first launch.
- **Persisted state:** Emergency contacts, active & historical assistance requests, DIY step completion states, vehicle profile, selected location fallback, and theme preference.
- **Location strategy:** Abstract `LocationService` interface:
  - Uses GPS/platform location when available and permitted.
  - Seamlessly falls back to offline manual address/landmark + coordinates picker (with preset demo coordinates clearly labelled when running on web or without GPS permissions).
- **One-tap sharing:** Builds a formatted plain-text emergency payload (vehicle, problem, exact coordinates/address, landmark, provider, fixed price, ETA) using clipboard/share intent abstraction (no external API keys or secrets).

---

## 4. Theme & Folder Structure (`Source-Code/lib/`)

### Theme (Material 3, Light + Dark)
- **Color Palette (high-contrast roadside safety aesthetic):**
  - Primary: Safety Amber/Orange (`#D95D1E` light / `#FF9457` dark)
  - Secondary: Trust Slate Blue (`#1E4E79` light / `#8CC2F0` dark)
  - Tertiary / Success: Signal Emerald (`#1B7F5C` light / `#6BD6AB` dark)
  - Error / SOS: Emergency Crimson (`#BA1A1A` light / `#FFB4AB` dark)
  - Clean high-contrast surfaces for outdoor daylight readability and night-time low-glare dark mode.
- **Typography:** Clear hierarchy with bold tabular numerals for ETA (`12 min`) and fixed prices (`₹450` / currency constant easily configurable).
- **Navigation:** Material 3 `NavigationBar` with 4 destinations and large tap targets (minimum `48dp`) suitable for stressed/one-handed roadside use.

### Folder-by-Folder Structure
```text
Source-Code/lib/
├── main.dart                          # App entry point, Provider/Controller wiring
├── app.dart                           # MaterialApp, theme mode, routes, root shell
├── core/
│   ├── constants/
│   │   └── app_constants.dart         # Currency symbol, app name, storage keys
│   ├── theme/
│   │   ├── app_colors.dart            # Light/Dark ColorSchemes & semantic tokens
│   │   └── app_theme.dart             # Material 3 ThemeData (light & dark)
│   └── utils/
│       ├── formatters.dart            # Price, ETA, coordinate & timestamp formatters
│       └── share_payload_builder.dart # Builds one-tap SOS location/problem message
├── data/
│   ├── seed_data.dart                 # Offline providers, problem types & DIY guides
│   ├── local_store.dart               # Abstract store + SharedPreferences JSON impl
│   └── location_service.dart          # GPS adapter interface + offline fallback impl
├── models/
│   ├── assistance_request.dart
│   ├── diy_guide.dart
│   ├── emergency_contact.dart
│   ├── service_location.dart
│   ├── service_provider.dart
│   ├── vehicle_problem.dart
│   └── vehicle_profile.dart
├── state/
│   └── breakdown_controller.dart      # ChangeNotifier managing state + persistence
├── screens/
│   ├── home_shell.dart                # Bottom NavigationBar shell (4 tabs)
│   ├── home_screen.dart               # One-tap SOS dispatch & quick problem picker
│   ├── providers_screen.dart          # Nearby mechanic / towing / fuel list & filters
│   ├── request_detail_screen.dart     # Live ETA tracker, fixed price & share summary
│   ├── diy_list_screen.dart           # DIY Fixes index (Flat Tyre, Dead Battery, etc.)
│   ├── diy_guide_screen.dart          # Interactive step-by-step repair checklist
│   ├── contacts_screen.dart           # Emergency contacts CRUD & primary SOS toggle
│   ├── history_screen.dart            # Past roadside requests
│   └── settings_screen.dart           # Theme toggle & vehicle profile editor
└── widgets/
    ├── location_card.dart             # Current location card + edit trigger
    ├── location_picker_sheet.dart     # Manual landmark/coordinate fallback sheet
    ├── problem_chip_grid.dart         # Quick problem selection tiles
    ├── provider_card.dart             # ETA, rating, fixed price & request CTA
    ├── active_request_banner.dart     # Persistent banner on Home when active
    └── contact_editor_sheet.dart      # Modal sheet to add/edit emergency contact
```

---

## 5. Milestones (M1 – M6) & Screenshot Map

| Milestone | Delivers | Screenshot |
| :--- | :--- | :--- |
| **M1 — Foundation, Theme & Navigation Shell** | Flutter project scaffold in `Source-Code/`, Material 3 light & dark themes, models, seed data, `LocalStore`, `LocationService` fallback, `BreakdownController`, and 4-tab `NavigationBar` shell with Home skeleton. | `assets/screenshots/01-home-shell.png` |
| **M2 — One-Tap SOS Home & Location Picker** | Complete Home screen with vehicle problem grid, quick service type selector, current location card, `LocationPickerSheet` (manual/preset offline fallback), and one-tap dispatch trigger to recommended nearest provider. | `assets/screenshots/02-sos-home.png` |
| **M3 — Providers Directory, ETA & Fixed Pricing** | Providers tab with service filters (All / Mechanic / Towing / Fuel), sort by ETA or price, detailed fixed-price breakdown card, and one-tap **Request & Share** flow. | `assets/screenshots/03-providers-list.png` |
| **M4 — Active Request Tracker & Share Payload** | `RequestDetailScreen` with simulated live ETA status progression (`Dispatched` -> `En Route` -> `Arrived` -> `Completed`), fixed-price receipt, one-tap copy/share SOS summary, cancel flow, Home active banner, and `HistoryScreen`. | `assets/screenshots/04-request-tracker.png` |
| **M5 — Offline DIY Fix Guides** | `DiyListScreen` and `DiyGuideScreen` with complete Flat Tyre and Dead Battery guides, safety warnings, required tools chips, interactive step checkboxes, progress bar, and local persistence. | `assets/screenshots/05-diy-guides.png` |
| **M6 — Emergency Contacts, Vehicle Profile & Dark Mode** | `ContactsScreen` with full CRUD + primary SOS contact toggle, `ContactEditorSheet`, `SettingsScreen` (vehicle profile + Light/Dark/System theme toggle), polish, and comprehensive widget/unit tests. | `assets/screenshots/06-contacts-dark.png` |

---

## 6. Verification Strategy (Per Milestone)

At every milestone M1 – M6:
1. Run `flutter analyze` inside `Source-Code/` -> must report **0 errors** (paste real output).
2. Run `flutter test` inside `Source-Code/` -> all unit and widget tests pass (paste real output):
   - Unit tests: fixed-price formatting, ETA sorting, SOS share payload builder, JSON serialization/persistence round-trips, DIY progress calculation.
   - Widget tests: tab navigation, problem selection, provider filtering, request creation & status transitions, DIY step toggling, contact add/edit/delete, dark mode toggle.
3. Run app on Chrome (`flutter run -d chrome --web-port=8080`) and capture the milestone screenshot into `assets/screenshots/NN-short-name.png`. If capture fails, record `"screenshot not captured"` honestly.
4. Commit checkpoint through `commit-progression-changelog-builder` (primary commit + separate `docs(changelog): record progression for <hash>` commit, then push to `origin`).

---

## 7. Risks & Open Questions

1. **Missing local tools (observed during Step 1 audit):**
   - `flutter` SDK is **MISSING** — required before Step 3 (`flutter create`), `flutter analyze`, `flutter test`, Chrome screenshots, and Step 5 release APK/AAB builds.
   - `python` is **MISSING** (only Microsoft Store alias present) — the changelog helper script `update_changelog.py` cannot run via `python`, so `CHANGELOG.md` updates must be written directly following `SKILL.md` unless Python is installed.
   - `adb` is **MISSING** — needed only for running on a connected Android device/emulator.
   - OpenCode CLI is **MISSING** — Antigravity now has `commit-progression-changelog-builder` registered via `.agents/skills.json`.
   - Windows keylogger binary (`klog.exe`) has not been checked/built yet (will be checked in Step 5 via `setup\keylogger\Windows\check.ps1`).
2. **Nested `.git` repository notice:**
   - The parent directory `mobile-application/` has an initialized `.git` repo (with `test-application` staged, no commits, no remote). All template commits and pushes should target **`test-application/`** (`origin` = `https://github.com/SOCS-Elite-WR-2027/Common-Template.git`) — confirm if you want to keep pushing there or set a new BreakdownBuddy remote URL before Step 3.
3. **Real GPS / Telephony / Live Dispatch:**
   - As an offline-first app with no backend or paid map API keys, live provider GPS tracking, SMS/call dispatch, and real-time map tiles are mocked cleanly behind service interfaces (`LocationService`, `LocalStore`) so real plugins (`geolocator`, `url_launcher`) can be swapped in later without rewriting UI.
4. **Currency & Region:**
   - Default currency is set to `INR (₹)` (matching the Indian IST template context) inside `app_constants.dart`. Let me know if you prefer another currency (`USD`, `EUR`, etc.).
5. **External Packages:**
   - Minimal dependencies recommended: `shared_preferences` (local persistence). Can optionally add `share_plus` / `url_launcher` / `geolocator` if desired, or keep dependencies ultra-lean for guaranteed web + Android builds.

---

## 8. Approval

No application code has been written yet. Review the milestones, currency, packages, and remote repo note above, then approve to proceed to **Step 3** (and confirm whether to commit `IMPLEMENTATION_PLAN.md`).
