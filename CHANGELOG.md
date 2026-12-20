# Decision log — Character Catalog (Task 2)

## 2026-12-20 — Router choice

- **Did:** Discussed React Router and TanStack Router options and practiced routing concepts with ChatGPT; no implementation was done.
- **Options considered:** React Router vs TanStack Router, comparing the APIs for nested layouts, params, and search params, data-loading models, learning/bundle cost, and how each could pair with later state/query choices. Read `docs/router.md` → Getting Started / API Reference.
- **Decision & justification:** Chose React Router because I have already been practicing with its API and am becoming familiar with it.
- **Concepts explained:** Routing options and core routing concepts were discussed and practiced with ChatGPT.
- **TODO:** Decide the URL schema, testing strategy, and E2E scope/organization when those features are reached.

## 2026-12-20 — React Router mode

- **Did:** Studied the differences between React Router Declarative and Data modes, and practiced Declarative Mode; no implementation had been done at that point.
- **Options considered:** Declarative mode with component-driven fetching vs Data mode with loaders/actions, considering app size, loading/error handling, and testability. Read `docs/router.md` → Getting Started and data-router links.
- **Decision & justification:** Chose Declarative Mode because I have practiced routing with `BrowserRouter`, `Routes`, `Route`, `Link`, and `Outlet`, and I am familiar with component-driven data fetching from Task 1. I want to build on that experience while learning routing.
- **Concepts explained:** Declarative routing was practiced with ChatGPT; Data Mode differences were studied and discussed, not practiced.
- **TODO:** Decide the URL schema, testing strategy, and E2E scope/organization when those features are reached.

## 2026-12-20 — Later decisions deferred

- **Did:** Left the URL schema, testing strategy, and E2E scope/organization open for their relevant feature work; no implementation was done.
- **Options considered:** URL schema options include query parameters or route segments; testing can divide coverage between unit/RTL and E2E; Playwright specs can use page-object helpers or inline selectors and cover user journeys such as pagination, detail open/close, search, and 404. Reading: `docs/router.md` → Basic Routing / Hooks; `docs/README.md` → Vitest / RTL and Playwright links.
- **Decision & justification:** Deferred by student — revisit the URL schema, testing strategy, and E2E scope/organization when reaching those features.
- **Concepts explained:** These choices depend on the routes and user journeys established during implementation.
- **TODO:** Revisit each decision before implementing its related feature.

## 2026-12-20 — First routing implementation milestone

- **Did:** Integrated `BrowserRouter` in `main.tsx`; added declarative routes for Catalog, About, and NotFound with basic `Link` navigation; added three route-rendering tests using `MemoryRouter`. ChatGPT helped explain why rendering page components directly bypasses `App` routing, the difference between wildcard route definitions and actual URLs, and how to correct a failing test.
- **Options considered:** `BrowserRouter` for the app and `MemoryRouter` for tests; selected `MemoryRouter` in tests because it allows me to simulate different URLs without relying on browser history. Declarative routing was chosen in the earlier entry.
- **Decision & justification:** Chose `MemoryRouter` for the routing tests because it allows me to simulate different URLs without relying on browser history.
- **Concepts explained:** App-level route rendering, wildcard route definitions, and test URLs; Declarative Mode was practiced, while Data Mode was studied but not practiced.
- **TODO:** Add a shared layout with `Outlet`, and ensure 404 navigation requirements are covered. URL schema, testing strategy beyond these initial route tests, and E2E scope/organization remain deferred.
- **Verification:** `pnpm lint` passed; `pnpm format` passed (all matched files formatted); `pnpm test` passed (1 file, 3 tests); `pnpm build` passed (TypeScript check and production build); `pnpm verify:harness` passed (instruction files and rule blocks present).
