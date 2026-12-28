# Decision log — Mini-shop (Task 3)

## 2026-12-27 — State library

- **Did:** Studied and compared Redux Toolkit and Zustand; no implementation completed.
- **Options considered:** Redux Toolkit vs Zustand, comparing architecture, boilerplate, state updates, selectors, persistence, and the relevant `docs/state-management.md` reading.
- **Decision & justification:** Chose Zustand because the application is relatively small, needs less architectural structure and boilerplate, and its persistence middleware can simplify cart persistence.
- **Concepts explained:** Architecture, boilerplate, state updates, selectors, persistence, and the Redux/Zustand query-library pairing for Task 4.
- **TODO:** Design the store shape and implement the chosen state-management approach.

## 2026-12-27 — Product data source

- **Did:** Compared FakeStore API with a local `products.json`; no implementation completed.
- **Options considered:** FakeStore API vs local JSON, weighing practical API/asynchronous-fetching experience against implementation simplicity, testing, and external dependencies, as described in `docs/TASK.md`.
- **Decision & justification:** Chose FakeStore API because I want practical experience with APIs and asynchronous data fetching, while understanding that local JSON would simplify implementation and testing.
- **Concepts explained:** Trade-offs between remote API data and local static data.
- **TODO:** Design the product-fetching flow and error handling.

## 2026-12-27 — Application structure and routing

- **Did:** Chose a single-page application with catalogue and product-detail routes plus a shared cart drawer.
- **Options considered:** Catalogue-only interface, separate cart route, React Router, and TanStack Router, considering routing/API practice, concise browsing, cart accessibility, prior experience, type-safe routing, and search-parameter needs.
- **Decision & justification:** Chose React Router because of my previous experience and because the straightforward routes do not require advanced type-safe routing or search-parameter management.
- **Concepts explained:** Client-side routes, shared UI across routes, and keeping cart access available while browsing.
- **TODO:** Store architecture decisions remain open.

## 2026-12-27 — Cart data structure

- **Did:** Compared storing complete product objects with quantities against storing product IDs with quantities.
- **Options considered:** Complete product objects vs product IDs and quantities, considering storage and update simplicity, product availability, fetching time, normalization, stale information, and reuse of fetched product details.
- **Decision & justification:** Chose product IDs and quantities because they simplify storage and updates while allowing product information to be retrieved separately, accepting the dependency on product availability and fetching time.
- **Concepts explained:** Data normalization, stale product information, and retrieving details from already fetched products.
- **TODO:** Store architecture decisions remain open.

## 2026-12-27 — Store organization

- **Did:** Compared a single store, separate stores, and one store divided into slices.
- **Options considered:** Single store, separate stores, and a sliced store, considering separation of responsibilities, independent persistence, and coordination between stores.
- **Decision & justification:** Chose separate Zustand stores for products and cart because they have different responsibilities and only the cart requires persistence.
- **Concepts explained:** Store organization, responsibility boundaries, independent persistence, and cross-store coordination.
- **TODO:** Decide the specific persistence implementation.

## 2026-12-27 — Product store implementation

- **Did:** Implemented `Product` and `CartItem` types, a FakeStore API function, and a Zustand product store with products, loading state, and errors.
- **Options considered:** Applied the previously documented product-source and store-organization decisions; no additional architectural decisions were made.
- **Decision & justification:** Implemented the planned product API and separate product store with ChatGPT guidance, code reviews, and corrections.
- **Concepts explained:** HTTP response validation, error propagation, Zustand `create` syntax, higher-order functions, partial updates with `set`, and TypeScript error narrowing.
- **TODO:** Implement the cart store.

## 2026-12-28 — Cart store implementation and persistence

- **Did:** Implemented cart operations for adding, removing, increasing and decreasing quantities, clearing the cart, and persisting cart items to `localStorage`.
- **Options considered:** Zustand `persist` middleware, a custom React hook, and manual store subscriptions.
- **Decision & justification:** Chose Zustand's `persist` middleware because we are already using Zustand and it handles saving and restoring the cart automatically with less boilerplate. Chose `partialize` to persist only cart items.
- **Concepts explained:** Functional state updates, immutable array operations, `set` and `get`, middleware, hydration, and `partialize`. I initially implemented several cart operations; ChatGPT reviewed my attempts, explained mistakes, and provided the completed store implementation, including persistence.
- **TODO:** Connect the store to the UI and verify persistence and cart behaviour.

## 2026-12-28 — Router and page integration

- **Did:** Implemented `HashRouter` with nested routes, shared `MainLayout`, product catalogue, dynamic product details route, and 404 fallback. Connected the product store with `useEffect` loading and loading/error states, added cart buttons, and derived total quantity with a Zustand selector and `reduce`.
- **Options considered:** Applied the previously logged React Router choice; catalogue, dynamic detail, and fallback routes were organized under the shared layout.
- **Decision & justification:** Followed the previously logged React Router decision and nested the routes under `MainLayout` to share the header and cart summary.
- **Concepts explained:** Selective subscriptions, derived state, `useEffect` dependencies, and nested routing. ChatGPT provided implementation examples, explanations, and code review; I implemented the initial page components.
- **TODO:** Finish product details content and the cart drawer.

## 2026-12-28 — Cart drawer and state integration

- **Did:** Integrated the cart drawer with cart and product stores, including item matching, totals, cart actions, conditional rendering, accessibility, and unavailable-product handling.
- **Options considered:** Local `useState` in `MainLayout` vs Zustand for cart visibility, considering which components need visibility state and whether it needs persistence.
- **Decision & justification:** Chose local `useState` in `MainLayout` because only the header and drawer need visibility state and it does not need to persist.
- **Concepts explained:** Zustand selectors, combining product and cart data with `map` and `find`, calculating totals with `reduce`, conditional rendering, and cart action handlers. After reviewing an initial AI-generated implementation, I rebuilt the drawer incrementally; ChatGPT then refactored it into smaller components, generated CSS, and added accessibility and unavailable-product handling.
- **TODO:** Implement theme context, finish product details, style the application, and add automated tests.

## 2026-12-28 — Context API vs external store

- **Did:** Documented the state-management rationale for theme and cart.
- **Options considered:** React Context for theme and Zustand for cart, considering update frequency, application-wide use, and selective subscriptions.
- **Decision & justification:** Chose React Context for theme because it changes infrequently and affects the whole application's appearance. Cart state changes more often, so Zustand selectors let components subscribe to the state they need and avoid store-driven re-renders from unrelated changes. This rationale explains why theme belongs in Context while cart belongs in the external store.
- **Concepts explained:** Context providers and consumers, prop drilling, Context updates, and Zustand selective subscriptions.
- **TODO:** Implement theme context; the theme implementation is not complete.

## 2026-12-28 — Theme Context implementation

- **Did:** Implemented `ThemeContext`, `ThemeProvider`, and `ThemeToggle`; wrapped the app with the provider, synchronized the theme to the HTML `data-theme` attribute, placed the toggle in the shared header, and updated the App test wrapper.
- **Options considered:** Applied the previously documented Context decision for theme state.
- **Decision & justification:** Implemented the previously chosen React Context approach for theme management.
- **Concepts explained:** Context providers and consumers, `ReactNode`, functional state updates, dataset attributes, and test wrappers. I implemented the functionality and applied corrections with ChatGPT guidance, examples, and code review.
- **TODO:** Add visual theme styling.

## 2026-12-29 — Product details page

- **Did:** Implemented the product details page with route parameters, product and cart store selectors, loading/error/missing-product states, product information and ratings, and an add-to-cart action.
- **Options considered:** Read product details from the existing product store or make another API request, considering the catalogue fetch already performed by the shared layout.
- **Decision & justification:** Chose the existing product store because the shared layout already fetches the catalogue, avoiding an additional API request.
- **Concepts explained:** `useParams`, Zustand selectors, loading state, and variable shadowing. ChatGPT reviewed the code and identified variable shadowing and an initial loading-state issue; I applied the corrections.
- **TODO:** Continue with the remaining application work and verification.

## 2026-12-29 — Responsive styling and theme integration

- **Did:** Added light and dark theme custom properties, global styles, a Flexbox header, responsive CSS Grid catalogue, product card styling, and product details layout.
- **Options considered:** Native CSS with a minimal responsive layout vs adding a styling library, considering consistency and dependency overhead.
- **Decision & justification:** Chose native CSS with a minimal responsive layout to keep the interface consistent without additional libraries.
- **Concepts explained:** CSS custom properties, theme selectors, Flexbox, CSS Grid, and responsive media queries. ChatGPT guided and reviewed the CSS, corrected mistakes, and completed responsive styles, the product details layout, and visual refinements.
- **TODO:** Deployment and final submission.

## 2026-12-29 — Unit and end-to-end testing

- **Did:** Added Vitest and React Testing Library coverage for cart store updates and persistence, component interactions, theme switching, API errors, and missing products; added Playwright journeys for cart operations, navigation and reload persistence, and theme switching.
- **Options considered:** Vitest and React Testing Library for store/component behavior, Playwright for browser journeys, and mocked vs external API responses.
- **Decision & justification:** Used mocked API responses to keep tests predictable and independent of external API availability. ChatGPT generated test implementations from my application; I reviewed the files and understood their structure, assertions, and behavior.
- **Concepts explained:** Store and component assertions, user interactions, API mocking, and end-to-end journeys.
- **TODO:** Deployment and final submission. Test results have not been recorded here.
