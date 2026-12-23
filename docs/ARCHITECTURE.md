# BreakdownBuddy — System Architecture

## High-Level Architecture

BreakdownBuddy uses a decoupled, offline-resilient client/server architecture separating the React Native (Expo Router) mobile client from the Express.js + MongoDB REST API.

```mermaid
flowchart LR
    subgraph Mobile["Mobile Client (Expo + React Native + TS)"]
        UI["Screens & UI Design System"]
        CTX["Contexts: Theme, Auth, Location, AppData"]
        SVC["apiClient + Domain Services"]
        CACHE["AsyncStorage Offline Persistence"]
        GPS["Expo Location + Manual Fallback"]
        UI --> CTX
        CTX --> SVC
        CTX --> CACHE
        CTX --> GPS
    end

    subgraph Backend["Backend API (Node.js + Express.js)"]
        SEC["Helmet, CORS, Rate Limiter, Sanitizer"]
        AUTH["JWT Auth & Owner Guards"]
        CTRL["Controllers + Zod Validation"]
        REPO["Repository Abstraction (store.js)"]
        SEC --> AUTH --> CTRL --> REPO
    end

    subgraph Data["Data & External Services"]
        MONGO["MongoDB / Mongoose (2dsphere Index)"]
        MEM["In-Memory Fallback (Dev / CI Tests)"]
        MAPS["Google Maps External Link / Key Ready"]
    end

    SVC -->|"HTTPS / JSON / Bearer JWT"| SEC
    REPO -->|"MONGODB_URI set"| MONGO
    REPO -->|"No URI (test/offline)"| MEM
    UI -.-> MAPS
```

## Database Entity-Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ BOOKING : places
    USER ||--o{ EMERGENCY_CONTACT : saves
    MECHANIC ||--o{ BOOKING : fulfills
    VEHICLE_PROBLEM ||--o{ BOOKING : classifies

    USER {
        ObjectId _id PK
        string name
        string email UK
        string phone
        string passwordHash
        string role
        object vehicle
    }

    MECHANIC {
        ObjectId _id PK
        string code UK
        string name
        string serviceType
        number rating
        GeoJSON geoPoint
        number basePrice
        number perKmPrice
        boolean verified
    }

    BOOKING {
        ObjectId _id PK
        string bookingCode UK
        ObjectId userId FK
        string problemId
        string mechanicId
        number basePrice
        number distanceFee
        number platformFee
        number totalPrice
        number etaMinutes
        string status
        array timeline
    }

    EMERGENCY_CONTACT {
        ObjectId _id PK
        ObjectId userId FK
        string name
        string relationship
        string phone
        boolean isPrimary
        boolean notifyOnSos
    }

    VEHICLE_PROBLEM {
        ObjectId _id PK
        string slug UK
        string title
        string serviceType
        number estimateMin
        number estimateMax
    }

    DIY_GUIDE {
        ObjectId _id PK
        string slug UK
        string title
        string difficulty
        number durationMinutes
        array steps
    }
```

## Key Architectural Decisions

1. **Offline-First Resilience:** Stranded drivers often face poor cellular coverage. `apiClient.ts` applies strict timeouts (`7s`), and every domain service (`authService`, `mechanicService`, `bookingService`, `contactService`, `diyService`) gracefully falls back to bundled seed catalogs and `AsyncStorage`.
2. **Server-Authoritative Pricing:** Although the mobile app computes instant preview estimates, `POST /api/v1/bookings` recomputes Haversine distance, ETA, distance fees, and fixed totals on the server so clients cannot tamper with prices.
3. **Defense-in-Depth Security:** Helmet HTTP headers, strict CORS allow-listing, bcrypt password hashing, JWT Bearer auth, owner-only mutation checks (`403 Forbidden`), MongoDB operator/dot-key request sanitization, payload size limits (`100kb`), and auth/API rate limiters.
4. **Dual-Mode Repository (`store.js`):** Uses real Mongoose models + `2dsphere` geospatial indexes whenever `MONGODB_URI` is connected, and cleanly runs deterministic in-memory storage during local demos and automated CI integration tests.
