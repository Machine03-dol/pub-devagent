# `public_frnt` Deployment Guide

## Purpose

`public_frnt` is the public-facing Next.js frontend for DevAgent.
It is intended for marketing pages, public product pages, auth entry points, and enterprise-facing landing flows.

## Production Requirements

Create a `.env.production` file from `.env.example` and set:

```bash
NEXT_PUBLIC_APP_URL=https://your-public-domain.example
NEXT_PUBLIC_API_ORIGIN=https://your-api-domain.example
NEXT_PUBLIC_API_URL=/api/v1
NEXT_PUBLIC_API_TIMEOUT=30000
```

### Variable Notes

- `NEXT_PUBLIC_APP_URL`
  Used for metadata, canonical base URL, and social metadata.
- `NEXT_PUBLIC_API_ORIGIN`
  Used by Next rewrites in `next.config.mjs` to proxy `/api/*`, `/health`, and `/services/status`.
- `NEXT_PUBLIC_API_URL`
  Frontend API base path. In production this should normally stay `/api/v1` so the browser uses the Next rewrite layer.
- `NEXT_PUBLIC_API_TIMEOUT`
  Request timeout in milliseconds.

## Install

```bash
npm install
```

## Verify Before Deploy

```bash
npm run lint
npm run typecheck
npm run build
```

## Local Production Run

```bash
npm run build
npm run start
```

Or on a custom port:

```bash
npx next start -p 3100
```

## Deployment Expectations

- Public pages should render without backend content dependencies for the main landing and public information routes.
- Auth and newsletter actions require the backend API to be reachable through `NEXT_PUBLIC_API_ORIGIN`.
- If the backend is unavailable, interactive API-backed actions will fail even though the static public routes still build.

## Minimum Enterprise Checklist

- Set `NEXT_PUBLIC_APP_URL` to the real production domain.
- Set `NEXT_PUBLIC_API_ORIGIN` to the real production backend origin.
- Confirm `/api/v1/auth/*` backend endpoints are live.
- Confirm `/api/v1/marketing/newsletter` is live if newsletter capture is enabled.
- Run `npm run build`.
- Run `next start` against the production env file.
- Smoke test:
  - `/en`
  - `/en/features`
  - `/en/pricing`
  - `/en/blog`
  - `/en/docs`
  - `/en/security`
  - `/en/status`
  - `/en/about`
  - `/en/login`

## Current Status

This app has been validated with:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- route smoke checks on a fresh local server

For final enterprise deployment approval, verify the production backend environment and run a final smoke test against the actual deployed domain.
