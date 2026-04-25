# Public Frontend Integration Notes

## Intended Split

- `public_frnt`
  Owns the public marketing site, enterprise landing pages, and auth entry screens.
- `frontend`
  Owns the main authenticated product application.
- remote backend
  Owns auth, public content APIs, marketing capture, and status/health endpoints.

## Integration Strategy

Do not merge `public_frnt` and `frontend` by copying pages between repos repeatedly.
Integrate them by sharing:

- backend API contracts
- auth/session behavior
- route conventions
- design tokens and reusable UI primitives

## Route Contract

`public_frnt` uses locale-prefixed public routes:

- `/${locale}`
- `/${locale}/features`
- `/${locale}/docs`
- `/${locale}/pricing`
- `/${locale}/blog`
- `/${locale}/security`
- `/${locale}/status`
- `/${locale}/about`
- `/${locale}/login`
- `/${locale}/signup`

These are centralized in:

- [src/lib/site-routes.ts](/home/devagent/public_frontend/public_frnt/src/lib/site-routes.ts:1)

If the main `frontend` later consumes the same public shell, use the same route contract there instead of reintroducing hardcoded paths.

## Backend Contract

Current frontend expectations:

- public content:
  - `/api/v1/public/hero`
  - `/api/v1/public/features`
  - `/api/v1/public/pricing`
  - `/api/v1/public/how-it-works`
  - `/api/v1/public/navigation`
  - `/api/v1/public/footer`
  - `/api/v1/public/config`
- auth:
  - `/api/v1/auth/login`
  - `/api/v1/auth/register`
  - `/api/v1/auth/logout`
  - `/api/v1/auth/me`
  - `/api/v1/auth/refresh`
- marketing:
  - `/api/v1/marketing/leads`
  - `/api/v1/marketing/demo-request`
  - `/api/v1/marketing/newsletter`
- monitoring:
  - `/api/v1/services/status`

## Environment Contract

Required public variables:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_API_ORIGIN`
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_API_TIMEOUT`

See:

- [.env.example](/home/devagent/public_frontend/public_frnt/.env.example:1)
- [README.md](/home/devagent/public_frontend/public_frnt/README.md:1)

## Best Future Unification Targets

These are the safest things to share later between `public_frnt` and `frontend`:

- route helpers
- auth types
- API client contract
- button/input/card primitives
- navbar/footer token styling

These should remain separate unless you intentionally consolidate product boundaries:

- public landing/marketing content
- authenticated dashboard/product screens
- product-specific state and workspace logic

## Recommended Next Integration Step

When you are ready to connect this with the main `frontend`:

1. Move shared route helpers into a common package.
2. Move shared auth/API types into a common package.
3. Point both apps at the same remote backend env contract.
4. Unify design tokens before unifying page implementations.
