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

## 2026-12-21 — Shared layout and navigation milestone

- **Did:** Added a shared `Layout` containing `Header` and `Outlet`; added semantic header navigation with `NavLink`; nested routes with Catalog as the index route; added author information and GitHub/RS School React course links to About; added a return-to-catalog link on the 404 page; updated route tests, including the return link `href` assertion. ChatGPT helped review the implementation and explain accessible roles, duplicate accessible names, relative routes, and the difference between checking that a link exists and checking its destination.
- **Options considered:** Keeping two navigation links inside `Header` or creating a separate navigation component; kept them in `Header` because it currently contains only two links and a separate component would add unnecessary complexity. Used a shared layout to keep navigation visible while the matched child route renders through `Outlet`.
- **Decision & justification:** Kept navigation in `Header` because it currently contains only two links and a separate navigation component would add unnecessary complexity. Used the shared layout so navigation remains visible while the matched child route renders through `Outlet`.
- **Concepts explained:** Accessible roles and duplicate accessible names; relative route matching; link existence versus destination assertions.
- **TODO:** Decide the URL schema, API integration approach, and broader testing strategy when those features are reached.
- **Verification:** `pnpm format:fix` completed; `pnpm lint` passed; `pnpm format` passed (all matched files formatted); `pnpm coverage` passed (4 tests; 100% statement and line coverage across 6 measured statements/lines); `pnpm build` passed (TypeScript check and production build); `pnpm verify:harness` passed (instruction files and rule blocks present).

## 2026-12-21 — API selection and response types

- **Did:** Chose the suggested Rick and Morty REST API after independently inspecting its root and an individual character response. Planned request functions in `src/api/` and TypeScript interfaces/types in `src/types/`. The current `src/types/character.ts` defines `CharacterLocation`, `Character`, `PaginationInfo`, and `CharactersResponse` using type aliases; `CharacterLocation` is reused for both `origin` and `location`. The current file includes `location` and spells the pagination property `next`. ChatGPT helped explain individual versus paginated responses, pagination metadata, reusable nested types, and nullable properties. ChatGPT's type review identified a missing `location` property, a typo in `next`, and a redundant type alias; this entry records the review, without asserting when or how those observations were addressed.
- **Options considered:** The suggested Rick and Morty REST API was selected. The planned code organization separates request functions under `src/api/` from response types under `src/types/`.
- **Decision & justification:** Selected the suggested API after independently inspecting the API root and an individual character response. Planned the `src/api/` and `src/types/` separation. The rationale for choosing type aliases was not provided in this session.
- **Concepts explained:** Individual character response versus paginated collection response; pagination metadata; reusable nested types; nullable properties.
- **TODO:** Keep the application URL schema open for the pagination milestone. API request functions and application integration remain future work.

## 2026-12-21 — Initial network mocking and test organization decision

- **Did:** Decided on an initial approach for testing API requests and organizing tests. No tests were implemented in this step.
- **Options considered:** Mock `fetch` with Vitest's `vi.stubGlobal`, mock the API function directly, or use MSW. Chose to mock `fetch` so the real `getCharacters` function can run through HTTP error handling and JSON parsing without external network requests. Keep routing tests in `App.test.tsx` and catalog component tests in `Catalog.test.tsx`, organized by responsibility. Reading: `docs/README.md` → Vitest / React Testing Library links.
- **Decision & justification:** I will use `vi.stubGlobal` to mock fetch because this allows the actual `getCharacters` function to execute, including HTTP error handling and JSON parsing, without depending on external network requests. I will separate routing tests in `App.test.tsx` from catalog component tests in `Catalog.test.tsx` to keep tests organized by responsibility.
- **Concepts explained:** Mocking `fetch` versus mocking the API function directly versus MSW; the difference between `getByText` and `findByText`.
- **TODO:** Implement the chosen tests when working on API integration and catalog behavior. The application URL schema remains open for the pagination milestone.

## 2026-12-21 — Character catalog integration milestone

- **Did:** Added the typed `getCharacters` request in `src/api/characters.ts` with HTTP error handling and JSON parsing. `Catalog` uses `useEffect` and `useState` for component-driven fetching and loading, success, and error states; it cancels requests with `AbortController` and effect cleanup, and avoids state updates after cancellation. Added `CharacterCard` with typed props and character image, name, species, and status. Added catalog tests for successful requests, unsuccessful HTTP responses, and a pending request. Stubbed `fetch` in the existing root-route test.
- **Options considered:** `AbortController` cancellation to stop unnecessary requests and prevent a cancelled request from updating component state. Kept character presentation in a separate `CharacterCard` component so it stays separate from fetching and list management.
- **Decision & justification:** Used `AbortController` to cancel unnecessary requests and prevent cancelled requests from updating component state. Separated `CharacterCard` from `Catalog` to keep character presentation separate from fetching and list management.
- **Concepts explained:** Asynchronous effects; narrowing caught errors with `instanceof`; effect cleanup; `AbortController`; network mocking; asynchronous assertions; React list keys; debugging. ChatGPT assisted with these topics.
- **TODO:** Pagination, search, character details, and E2E implementation remain future work. The application URL schema remains open for the pagination milestone.
- **Verification:** `pnpm format:fix` completed; `pnpm lint` passed; `pnpm format` passed (all matched files formatted); `pnpm coverage` passed (2 test files, 7 tests; 96.66% statements, 71.42% branches, 100% functions, 100% lines); `pnpm build` passed (TypeScript check and production build); `pnpm verify:harness` passed (instruction files and rule blocks present).

## 2026-12-21 — URL schema decision

- **Did:** Chose query parameters for pagination, search, and selected character details. Example URLs: `/?page=1`, `/?page=2&search=rick`, and `/?page=2&search=rick&details=15`. Planned to use `useSearchParams` to read and update URL state, with the URL as the source of truth for pagination including the default page. No implementation was done in this step.
- **Options considered:** Query parameters, path parameters, or a combination. Chose query parameters because they are more readable and easier for me to interpret. Reading: `docs/router.md` → Basic Routing (URL values) and Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** I prefer query parameters because they are more readable and easier for me to interpret. I intend to use `useSearchParams`; the URL should remain the source of truth for pagination, including the default page.
- **Concepts explained:** Search parameters, `URLSearchParams`, numeric conversion, and the relationship between URL changes and effect dependencies; ChatGPT explained these concepts.
- **TODO:** Revisit the details implementation to ensure it satisfies the parameterized route and `Outlet` requirements. No pagination, search, or details implementation is recorded here.

## 2026-12-21 — URL-driven pagination milestone

- **Did:** Implemented pagination from `useSearchParams`, validates the page as a positive integer, and corrects invalid or missing values to the default page. Added Previous/Next controls with disabled boundary states, extracted fetching into `useCharacters`, and added tests for page navigation, URL synchronization, and displayed characters.
- **Decision & justification:** Kept the URL as the pagination source of truth. Uses `replace` for automatic URL corrections and preserves browser history for intentional navigation. Extracted fetching into a custom hook to separate it from presentation and routing.
- **Concepts explained:** URL synchronization, callback props, and custom hooks. ChatGPT also assisted with the refactor, formatting, pagination tests, and debugging.
- **TODO:** Search, character details, styling, E2E, and deployment remain pending.
- **Verification:** `pnpm format` passed; `pnpm lint` passed; `pnpm coverage` passed (2 files, 8 tests; 98.11% statements, 81.81% branches, 100% functions, 100% lines); `pnpm build` passed; `pnpm verify:harness` passed.

## 2026-12-22 — URL-driven search milestone

- **Did:** Added `SearchBar`, passed the URL search value to `useCharacters`, and added the Rick and Morty API `name` parameter. Submitting a trimmed search updates the URL and resets `page` to 1; clearing search removes the query value. Added tests for search submission, loading a search from the URL, filtering results, and clearing search. ChatGPT assisted with implementation, debugging, and tests.
- **Decision & justification:** Continued with the previously chosen query-parameter URL schema. Search submission preserves other query parameters and resets pagination to page 1; no separate new architecture decision was reported.
- **Review follow-ups:** Pagination copies existing URL params, so active search is preserved by the implementation, but no test currently verifies paging while search is active. Positive/default page correction is implemented but not directly tested. A positive page above the API-reported page count is not clamped and can produce an API error; decide whether to handle that after pagination metadata loads. `Catalog` triggers an Oxlint `max-lines-per-function` warning (59 lines; configured suggestion is 50). `SearchBar` uses `key={search}` to remount its uncontrolled input when URL search changes; consider whether preserving input focus on URL changes matters.
- **TODO:** Add focused checks for active-search pagination and invalid page correction if desired; consider an out-of-range page behavior. Character details, styling, E2E, and deployment remain pending.
- **Verification:** `pnpm format` passed; `pnpm lint` exited successfully with the `Catalog` max-lines warning; `pnpm coverage` passed (2 files, 10 tests; 98.55% statements, 83.33% branches, 100% functions, 100% lines); `pnpm build` passed; `pnpm verify:harness` passed.

## 2026-12-22 — Master-detail URL structure decision

- **Did:** Chose a named child path segment for character details, while keeping pagination and search in query parameters. No implementation was started.
- **Options considered:** A named nested segment such as `/character/:id` or a direct child parameter such as `/:id`; the task requires a parameterized detail route rendered through `Outlet`. Read `docs/TASK.md` → Feature 4 and `docs/router.md` → Basic Routing, Hooks (`useParams`), and Navigation and Outlet.
- **Decision & justification:** Chose the named child segment because it is more descriptive, clearly distinguishes character details from other routes, and avoids accidentally treating arbitrary unknown paths such as `/something` as character routes.
- **Concepts explained:** Path parameters and nested rendering through `Outlet`.
- **TODO:** Implement the nested parameterized detail route, loading indicator, and close control in the Feature 4 milestone.

## 2026-12-22 — Master-detail routing milestone

- **Did:** Added nested `character/:id` routing, clickable character cards, `getCharacter` and the `useCharacter` hook, detail loading/error states, and a close link that returns to the catalog while retaining query parameters. Added a unit test for opening and closing details. Added responsive CSS for the catalog/detail layout. ChatGPT assisted with implementation, styling, explanations, and testing.
- **Decision & justification:** Implemented the previously chosen named child segment. Character details render through the Catalog `Outlet`; page and search remain query parameters.
- **Review follow-up:** The detail test verifies opening content and closing the panel, but does not assert the selected-character URL or verify page/search preservation on close with non-default query values. The implementation copies the current query string on open and close.
- **TODO:** Add URL/query preservation assertions if desired. No blocker found in the requested checks.
- **Verification:** `pnpm format` passed; `pnpm lint` exited successfully with the existing `Catalog` max-lines-per-function warning (69 lines; suggestion is 50); `pnpm coverage` passed (2 files, 11 tests; 94.89% statements, 70.83% branches, 100% functions, 96.8% lines); `pnpm build` passed; `pnpm verify:harness` passed.

## 2026-12-22 — E2E scope and structure decision

- **Did:** Decided the Playwright E2E scope, selector structure, and network approach. No E2E tests were implemented in this step.
- **Options considered:** Cover the required journeys (pagination, open/close character details, search, and 404); organize selectors inline or with page-object helpers; use the real API or mocked responses. Reading: `docs/TASK.md` → Feature 9 and `docs/README.md` → Playwright.
- **Decision & justification:** I will cover all four required journeys. I will use inline role-based selectors because there are only a few short tests and I do not need additional abstraction. I will use the real API to exercise complete application flows and avoid maintaining additional mock data; I understand external API availability can affect test reliability.
- **Concepts explained:** User-visible E2E coverage, inline role-based selectors, page-object helpers, and the reliability trade-off of using a real API.
- **TODO:** Implement the decided E2E journeys against the built app.

## 2026-12-22 — E2E network strategy revision

- **Did:** Revised the earlier E2E network decision to use Playwright `page.route()` and `route.fulfill()` mocks. The four journeys and inline role-based selectors remain planned. No tests were implemented in this step.
- **Options considered:** Real API requests (the earlier decision) or deterministic mocked responses. Changed to mocked responses after inconsistent failures with the real API, including runs configured with one worker; the goal is to avoid external service availability affecting tests, especially in GitHub Actions.
- **Decision & justification:** Use `page.route()` and `route.fulfill()` because real API requests produced inconsistent failures even with one worker, and deterministic responses avoid dependence on external service availability. Retain inline selectors and all four journeys: pagination, open/close details, search, and 404 navigation.
- **Concepts explained:** Playwright request interception and fulfilled mock responses.
- **TODO:** Student will implement the revised E2E tests.

## 2026-12-22 — Playwright E2E milestone

- **Did:** Replaced the starter smoke spec with four Playwright journeys using inline role-based selectors and `page.route()` / `route.fulfill()` API responses: pagination, search, opening and closing character details while preserving search, and 404 navigation back to the catalog. ChatGPT assisted with implementation, debugging, network mocking, and test improvements.
- **Decision & justification:** Implemented the previously recorded scope and revised mocked-network strategy. The tests exercise user-visible behavior against the built app.
- **TODO:** No Feature 9 E2E journeys remain open. Deployment remains a separate task requirement.
- **Verification:** `pnpm format` passed; `pnpm lint` exited successfully with the `Catalog` max-lines-per-function warning (69 lines; suggestion is 50); `pnpm test` passed (2 files, 11 tests); `pnpm coverage` passed (94.89% statements, 70.83% branches, 100% functions, 96.8% lines); `pnpm build` passed; `pnpm e2e` passed (4 Playwright tests); `pnpm verify:harness` passed.

## 2026-12-22 — Deployment basename and course link update

- **Did:** Set `BrowserRouter`'s basename to `import.meta.env.BASE_URL` and changed the About course link to the RS School React 2026 Q4 WeAreCommunity event. ChatGPT assisted with deployment workflow investigation and explaining the basename fix.
- **Decision & justification:** Use Vite's `BASE_URL` for the router basename so routing can follow the configured Vite base in local and deployed builds. Link directly to the specific 2026 Q4 React course event.
- **Review finding:** The changed link resolves to the RS School React Course 2026 Q4 event. This checkout has no Vite `base` setting and its visible workflow is CI-only; the verified local build therefore uses root-relative `/assets/...`. A deployment build must provide the Pages subpath as Vite's base for the basename change to take effect there. The remote deployment path and fallback were not verified in this checkout.
- **TODO:** Confirm the Pages build supplies the correct Vite base path and verify the deployed nested routes.
- **Verification:** `pnpm format` passed; `pnpm lint` exited successfully with the `Catalog` max-lines-per-function warning (69 lines; suggestion is 50); `pnpm test` passed (2 files, 11 tests); `pnpm coverage` passed (94.89% statements, 70.83% branches, 100% functions, 96.8% lines); `pnpm build` passed; `pnpm e2e` passed (4 Playwright tests); `pnpm verify:harness` passed.
