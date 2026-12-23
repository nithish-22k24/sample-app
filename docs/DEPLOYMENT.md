# BreakdownBuddy — Backend Deployment Guide

This guide covers deploying `backend/` (Node.js + Express + MongoDB/Mongoose) to production using **Docker**, **Render**, or **Railway**.

> **Honest deployment status:** No live cloud deployment or MongoDB Atlas cluster was provisioned from this environment because external cloud credentials and `docker` CLI are not configured here. All manifests are validated and the local server health probe (`/api/v1/health`) was verified directly.

## Required Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | Yes | Set to `production` |
| `PORT` | Yes | HTTP port (default `5000`) |
| `MONGODB_URI` | Yes (prod) | MongoDB Atlas connection string (`mongodb+srv://...`) |
| `JWT_SECRET` | Yes | Strong random secret (minimum 32 characters) |
| `JWT_EXPIRES_IN` | No | Token lifetime (default `7d`) |
| `CORS_ORIGIN` | Yes | Comma-separated allowed origins for Expo Web / clients |
| `GOOGLE_MAPS_API_KEY` | Optional | Server-side geocoding/matrix key (never commit) |
| `RATE_LIMIT_WINDOW_MS` | No | Rate-limit window in ms (default `900000`) |
| `RATE_LIMIT_MAX_REQUESTS` | No | Max requests per IP per window (default `120`) |

## Option 1 — Render (`backend/render.yaml`)
1. Push the repository to GitHub.
2. In Render Dashboard → **New + → Blueprint**, select this repo and point to `backend/render.yaml`.
3. Provide secret values for `MONGODB_URI` and `CORS_ORIGIN` (`JWT_SECRET` is auto-generated).
4. Render validates readiness against `/api/v1/health`.

## Option 2 — Railway (`backend/railway.json`)
1. Create a Railway project from GitHub and set **Root Directory** to `backend`.
2. Railway automatically builds using `backend/Dockerfile` and probes `/api/v1/health`.
3. Configure the environment variables listed above in the Variables tab.

## Option 3 — Docker (Self-Hosted / VPS)
```bash
cd backend
docker build -t breakdownbuddy-api:1.0.0 .
docker run -d --name breakdownbuddy-api \
  -p 5000:5000 \
  --env-file .env \
  breakdownbuddy-api:1.0.0
```
Verify:
```bash
curl http://localhost:5000/api/v1/health
```

## Seeding MongoDB Atlas (Once)
```bash
cd backend
MONGODB_URI="mongodb+srv://..." npm run seed
```
The seed script (`src/seeds/seed.js`) is idempotent and safely upserts problems, mechanics (with `2dsphere` GeoJSON coordinates), and DIY guides.
