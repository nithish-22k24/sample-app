# BreakdownBuddy — REST API Reference

Base URL: `/api/v1` (local default: `http://localhost:5000/api/v1`)

All responses use a consistent JSON envelope:
```json
{
  "success": true,
  "data": {}
}
```
Errors return `success: false` with a safe `message` (stack traces are never leaked in production).

---

## Authentication
Protected routes require an HTTP `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

## Public Endpoints

### `GET /api/v1/health`
Returns service readiness status.
- **Auth:** Public
- **Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "service": "BreakdownBuddy API",
    "status": "ok",
    "timestamp": "2026-12-23T13:19:14.052Z"
  }
}
```

### `POST /api/v1/auth/register`
Registers a new driver account. Rate-limited via `authLimiter`.
- **Auth:** Public
- **Body:** `{ name, email, phone, password }` (Zod-validated)
- **Responses:** `201 Created` (`{ token, user }`), `400 Bad Request`, `409 Conflict`

### `POST /api/v1/auth/login`
Authenticates an existing user with bcrypt password verification. Rate-limited via `authLimiter`.
- **Auth:** Public
- **Body:** `{ email, password }`
- **Responses:** `200 OK` (`{ token, user }`), `400 Bad Request`, `401 Unauthorized`

### `GET /api/v1/problems`
Returns seeded/stored vehicle breakdown problem categories.
- **Auth:** Public
- **Response (`200 OK`):** Array of `VehicleProblem` objects

### `GET /api/v1/diy-guides`
Returns offline-compatible DIY repair guides and safety steps.
- **Auth:** Public
- **Response (`200 OK`):** Array of `DiyGuide` objects

### `GET /api/v1/mechanics`
Lists available roadside service providers enriched with Haversine distance, ETA, and fixed total price.
- **Auth:** Public
- **Query Params:** `lat`, `lng`, `serviceType` (`mechanic` | `towing` | `fuel` | `lockout`)
- **Response (`200 OK`):** Sorted array of `MechanicProvider` objects (fastest ETA first)

### `GET /api/v1/mechanics/:id`
Returns a single provider record.
- **Auth:** Public
- **Responses:** `200 OK`, `404 Not Found`

---

## Protected Endpoints

### `GET /api/v1/users/me`
Returns the authenticated driver's profile and saved vehicle.
- **Auth:** Bearer JWT
- **Responses:** `200 OK`, `401 Unauthorized`, `404 Not Found`

### `PATCH /api/v1/users/me`
Updates `name`, `phone`, and/or `vehicle` (`make`, `model`, `year`, `plateNumber`, `fuelType`).
- **Auth:** Bearer JWT
- **Responses:** `200 OK`, `400 Bad Request`, `401 Unauthorized`

### `GET /api/v1/bookings`
Lists all bookings owned by the authenticated user (newest first).
- **Auth:** Bearer JWT
- **Response (`200 OK`):** Array of `BookingRecord` objects

### `POST /api/v1/bookings`
Creates a new roadside assistance booking and computes authoritative server-side distance, ETA, and fixed pricing (`basePrice + distanceFee + platformFee`).
- **Auth:** Bearer JWT
- **Body:** `{ problemId, problemTitle, severity, serviceType, mechanicId, location, vehicle, paymentMethod, notifyEmergencyContact, notes }`
- **Responses:** `201 Created`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`

### `PATCH /api/v1/bookings/:id/status`
Transitions a booking status (`requested` | `assigned` | `en_route` | `arrived` | `completed` | `cancelled`). Enforces owner-or-admin authorization.
- **Auth:** Bearer JWT
- **Body:** `{ status, label? }`
- **Responses:** `200 OK`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`

### `GET /api/v1/contacts`
Lists saved emergency contacts for the authenticated user.
- **Auth:** Bearer JWT

### `POST /api/v1/contacts`
Adds a new emergency contact; automatically unsets previous primary contact when `isPrimary: true`.
- **Auth:** Bearer JWT
- **Body:** `{ name, relationship, phone, isPrimary, notifyOnSos }`
- **Responses:** `201 Created`, `400 Bad Request`, `401 Unauthorized`

### `DELETE /api/v1/contacts/:id`
Deletes an owned emergency contact.
- **Auth:** Bearer JWT
- **Responses:** `200 OK`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`
