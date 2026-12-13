# Decision log 窶・Weather Dashboard (Task 1)

## 2026-12-11 窶・Search submission ownership

- **Did:** Planned the first slice: a controlled search form reports the submitted city and units to `App`, which will display them before fetching weather.
- **Options considered:** Let `SearchBar` own the request lifecycle, or pass the submitted values to `App`; considered where loading, error, and result state will be displayed. Read `docs/hooks.md` 竊・Basic Hooks (`useEffect`).
- **Decision & justification:** Pass the submitted city and units to `App`. 窶弋he loading state, error, and weather result will be displayed outside `SearchBar`, so it makes sense for `App` to own the request.窶・- **Concepts explained:** The form can report submitted values to a parent component through a prop callback; the required weather request will later run through `useEffect`.
- **TODO:** Implement the controlled form and connect it to `App`; display submitted values before adding a real fetch.

## 2026-12-11 窶・Controlled search form and parent display

- **Did:** Added controlled city and units fields, submitted non-empty trimmed city values through `onSearch`, and displayed the submitted city and units in `App`.
- **Options considered:** Continued with the previously chosen `SearchBar`-to-`App` callback flow; considered the separation between form input state and submitted search display.
- **Decision & justification:** Followed the previously logged choice to let `App` own submitted search state because it will display the result and later handle loading and errors.
- **Concepts explained:** A form submit handler prevents browser navigation, and a prop callback lets a child report values to its parent.
- **TODO:** Add a visible submit button and labels for the form controls before committing this slice.

## 2026-12-11 窶・Search form controls

- **Did:** Added a visible Search submit button, labels, and the dashboard heading. The student reports `pnpm test`, `pnpm dev`, `pnpm build`, and `pnpm format:fix` completed successfully.
- **Options considered:** Continued with the previously chosen callback flow from `SearchBar` to `App`; checked the form controls against the planned first slice.
- **Decision & justification:** Continued with the logged choice to pass submitted city and units to `App`, where the submitted values are displayed.
- **Concepts explained:** A label's `htmlFor` must match its control's `id` to associate the label with that control.
- **TODO:** Add matching IDs to the city input and units selector, then commit the first slice.

## 2026-12-11 窶・Associate search labels

- **Did:** Corrected the units selector ID to `units`, matching its label and keeping it unique from the city input ID.
- **Options considered:** No new design choice; finished the label association for the existing search form.
- **Decision & justification:** Continued with the existing controlled form and parent callback design.
- **Concepts explained:** Each `htmlFor` label now matches the `id` of its own control.
- **TODO:** Rerun `pnpm format:fix` after the final edit, then commit the first slice.

## 2026-12-11 窶・Search interaction test

- **Did:** Added an RTL test using `userEvent` to enter a city, submit the form, and verify the page displays the city with the default units.
- **Options considered:** Exercise the interaction through `App`, or test `SearchBar`'s callback separately; weighed checking the full user-visible flow against isolating the child component contract. Read `docs/README.md` 竊・Testing strategy (Vitest / React Testing Library).
- **Decision & justification:** Test through `App` because it renders `SearchBar` and owns submitted search state; the test checks that a user can enter a city, submit it, and see the result on the page, rather than only checking that `SearchBar` calls a function.
- **Concepts explained:** `userEvent` drives interactions through the controls as a user would.
- **TODO:** Rerun `pnpm coverage` and use the updated uncovered lines/branches to choose the next behavior to test.

## 2026-12-12 窶・Search request ownership and data source

- **Did:** Chose `App` to own the search fetch and its loading, error, and result state; `SearchResult` will display successful data passed as props. Selected Open-Meteo as the weather data source.
- **Options considered:** `App` owns the request lifecycle and passes display data down, or `SearchResult` receives the query and owns the request lifecycle; Open-Meteo, another key-free public API, or a local mock. Weighed where request state is used, the component's responsibility, city lookup, current weather, units, and test mocking. Read `docs/TASK.md` 竊・Features 3 and 6, and `docs/hooks.md` 竊・Basic Hooks (`useEffect`).
- **Decision & justification:** 窶廬 choose `App` to own the fetch and its loading, error, and result state because it receives searches and will later use the result for saved locations. `SearchResult` will only display successful data passed as props. I窶冦 leaning toward Open-Meteo because it needs no key, though it requires a city lookup before the weather request.窶・- **Concepts explained:** Open-Meteo separates place-name lookup from its coordinate-based forecast request.
- **Skills used:** /composition-review
- **TODO:** Sketch the effect flow before implementation.

## 2026-12-12 窶・Effect cleanup decision deferred

- **Did:** Deferred choosing how to handle stale or in-flight search requests during cleanup.
- **Options considered:** Abort the request or ignore its result during cleanup; weigh handling of new searches, unmounting, and duplicate requests. Read `docs/hooks.md` 竊・Basic Hooks (`useEffect`).
- **Decision & justification:** Deferred by student 窶・read the `useEffect` section and sketch the search flow first; choose the cleanup approach before coding the effect.
- **Concepts explained:** An effect can run in response to submitted-search state and update loading, result, or error state.
- **TODO:** Revisit before implementing the search effect.

## 2026-12-12 窶・Abort stale search requests

- **Did:** Chose `AbortController` cleanup for search requests. The effect aborts its request on cleanup, and its aborted checks prevent old request handlers from replacing the current result or loading state. The student reports local checks pass.
- **Options considered:** Abort the earlier request or allow it to finish and ignore its result; considered whether a newer search makes the older request useful and how to prevent stale results.
- **Decision & justification:** Choose aborting the old request because a new search makes the earlier request unnecessary; aborted checks prevent an old response replacing the new result.
- **Concepts explained:** Effect cleanup can abort an in-flight request, while checking the aborted signal avoids applying that request's completion handlers.
- **TODO:** None for search-request cleanup.

## 2026-12-12 窶・Search error messages

- **Did:** Chose a specific 窶廚ity not found窶・message when lookup returns no matches and one readable general message for network or service failures.
- **Options considered:** Use separate messages for lookup and weather failures, or a shared readable message for service/network failures; considered whether the user can take a distinct action based on the error.
- **Decision & justification:** Show 窶廚ity not found窶・for an empty lookup result and one readable general message for network or service failures.
- **Concepts explained:** A failed lookup with no matches is different from a failed request; both should be communicated as user-facing state.
- **TODO:** None for search error messaging.

## 2026-12-12 窶・Localized fetch timestamp

- **Did:** Formatted the fetch timestamp in `SearchResult` as a localized date and time.
- **Options considered:** Localized date and time, a fixed date-time format, or relative time; considered readability, exactness, and whether the display would need periodic updates. Read `docs/TASK.md` 竊・Feature 4 for the timestamp field.
- **Decision & justification:** Chose localized date and time 窶徭o it returns something readable.窶・- **Concepts explained:** `Date` converts the millisecond timestamp to a date value, and `toLocaleString()` formats it for the viewer's locale.
- **TODO:** None.

## 2026-12-13 窶・Saved locations reducer and list

- **Did:** Added the `SavedLocation` type and reducer, wired `App` to save the current result in the saved shape (converting Fahrenheit to Celsius for `weather.tempC`), and added a saved-list component with remove callbacks.
- **Options considered:** Manage the collection with `useState` and direct immutable updates, or `useReducer` with actions and a pure transition function. Weighed keeping add/remove/refetch updates consistent, representing each item's fetch lifecycle, and testing update logic in isolation. Read `docs/hooks.md` 竊・Basic Hooks (`useState`) and Advanced Hooks (`useReducer`).
- **Decision & justification:** Choose a reducer to keep list update rules together as per-item refresh actions are added later.
- **Concepts explained:** `useReducer` routes changes through action objects; saved weather stores temperature in Celsius while retaining each location's selected units.
- **TODO:** Add Save/Remove tests, run local checks, and add per-item refresh actions in a later slice.

## 2026-12-13 窶・Saved location tests

- **Did:** Added an App-level test for saving and removing a location, extended the imperial search test to cover saving, and added a reducer test for add/remove behavior. The student reports all tests pass.
- **Options considered:** Exercise Save/Remove through the App's user-visible flow and test reducer transitions directly; followed the existing testing strategy and Feature 8's component/reducer coverage requirements.
- **Decision & justification:** Continued with the previously recorded strategy: verify user-visible behavior through `App` and test pure reducer updates separately.
- **Concepts explained:** The integration test checks the saved-list behavior from the user's perspective; the reducer test checks immutable add/remove transitions.
- **TODO:** Run coverage, lint, format, and build checks; add tests for per-item refresh when that behavior is implemented.

## 2026-12-13 窶・Persist saved locations with `useLocalStorage`

- **Did:** Added `useLocalStorage` to initialize the saved-location reducer from browser storage and persist state changes. Invalid JSON falls back to the supplied empty-list initial value. The student reports `pnpm coverage`, `pnpm build`, lint, and format pass locally.
- **Options considered:** Hydrate and persist the reducer's state through the custom hook, or keep a second hook-owned list synchronized with the reducer. Weighed having one source of truth, invalid-data handling, reusability, and direct testability. Read `docs/hooks.md` 竊・Custom Hooks and `docs/TASK.md` 竊・Feature 5.
- **Decision & justification:** Keep the reducer as the single source of truth instead of keeping a second changing copy of the list.
- **Concepts explained:** A lazy reducer initializer reads the saved state once; an effect writes updates to local storage.
- **TODO:** Add a direct `useLocalStorage` test and a Save 竊・remount 竊・restored-list test. Do not treat either as complete yet.

## 2026-12-13 窶・Persistence tests

- **Did:** Added direct hook tests for persisting/restoring state and falling back on invalid JSON, plus an App test for restoring a saved location after remount. The student reports all tests pass.
- **Options considered:** Test persistence through the hook in isolation and through the App's save/remount user flow, matching the already recorded testing approach.
- **Decision & justification:** Completed the two Feature 5 tests previously left pending.
- **Concepts explained:** The hook test checks storage behavior directly; the App test checks that a saved location survives an app remount.
- **TODO:** Rerun coverage with the new tests; keep per-item refresh and Error Boundary work open.

## 2026-12-13 窶・Coverage thresholds met

- **Did:** Recorded the latest coverage report: 95.12% statements, 87.5% branches, 100% functions, and 96.05% lines. The student reports `pnpm coverage` passes.
- **Options considered:** Compared the report with Feature 8's required thresholds: statements 竕･80%, and branch/function/line 竕･50%.
- **Decision & justification:** The current coverage thresholds are met; this confirms the required coverage bar for the current code.
- **Concepts explained:** The report still identifies unexecuted paths: HTTP failure and incomplete weather payload handling in `App`, the saved-item-without-weather fallback, and the selector's metric branch.
- **TODO:** Add per-item refresh and the Error Boundary; consider tests for the uncovered paths if behavior coverage needs to expand.

## 2026-12-13 窶・Per-location refresh lifecycle

- **Did:** Added a refresh effect to each saved-location item, using its coordinates and Celsius data, dispatching per-item loading/success/error actions, and aborting on cleanup. Added startup recovery for persisted items left in `loading`. Tests now cover refresh success, failure, removal during refresh, and interrupted loading recovery; results for this slice were not reported yet.
- **Options considered:** No new state-tool or cleanup choice; followed the previously logged reducer lifecycle and `AbortController` cleanup decisions.
- **Decision & justification:** Continued with the existing reducer for item lifecycle transitions and request abortion during cleanup.
- **Concepts explained:** The effect dependencies include the refresh trigger and request inputs; cleanup aborts the item request if its component unmounts or inputs change.
- **Skills used:** /hooks-review
- **TODO:** Run the new tests and local checks; Error Boundary work remains.

## 2026-12-13 窶・Error Boundary implementation reviewed

- **Did:** Added a class Error Boundary around `App` in `main.tsx`; its fallback offers retry and `componentDidCatch` logs errors. Added a test trigger and a test for fallback, logging, and retry.
- **Options considered:** Unresolved (not student's call) 窶・alternatives for boundary placement, fallback, and recovery were not discussed before implementation.
- **Decision & justification:** Unresolved (not student's call) 窶・the code shows a root-level boundary and retry fallback, but their rationale was not asked before implementation.
- **Concepts explained:** The trigger changes child state so the next render throws; the boundary catches that render error.
- **Skills used:** /review
- **TODO:** Run the new Error Boundary test and local checks; record your rationale for boundary placement and retry behavior if you want it in the log.
