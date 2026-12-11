# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Search submission ownership

- **Did:** Planned the first slice: a controlled search form reports the submitted city and units to `App`, which will display them before fetching weather.
- **Options considered:** Let `SearchBar` own the request lifecycle, or pass the submitted values to `App`; considered where loading, error, and result state will be displayed. Read `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Pass the submitted city and units to `App`. “The loading state, error, and weather result will be displayed outside `SearchBar`, so it makes sense for `App` to own the request.”
- **Concepts explained:** The form can report submitted values to a parent component through a prop callback; the required weather request will later run through `useEffect`.
- **TODO:** Implement the controlled form and connect it to `App`; display submitted values before adding a real fetch.

## 2026-12-11 — Controlled search form and parent display

- **Did:** Added controlled city and units fields, submitted non-empty trimmed city values through `onSearch`, and displayed the submitted city and units in `App`.
- **Options considered:** Continued with the previously chosen `SearchBar`-to-`App` callback flow; considered the separation between form input state and submitted search display.
- **Decision & justification:** Followed the previously logged choice to let `App` own submitted search state because it will display the result and later handle loading and errors.
- **Concepts explained:** A form submit handler prevents browser navigation, and a prop callback lets a child report values to its parent.
- **TODO:** Add a visible submit button and labels for the form controls before committing this slice.

## 2026-12-11 — Search form controls

- **Did:** Added a visible Search submit button, labels, and the dashboard heading. The student reports `pnpm test`, `pnpm dev`, `pnpm build`, and `pnpm format:fix` completed successfully.
- **Options considered:** Continued with the previously chosen callback flow from `SearchBar` to `App`; checked the form controls against the planned first slice.
- **Decision & justification:** Continued with the logged choice to pass submitted city and units to `App`, where the submitted values are displayed.
- **Concepts explained:** A label's `htmlFor` must match its control's `id` to associate the label with that control.
- **TODO:** Add matching IDs to the city input and units selector, then commit the first slice.

## 2026-12-11 — Associate search labels

- **Did:** Corrected the units selector ID to `units`, matching its label and keeping it unique from the city input ID.
- **Options considered:** No new design choice; finished the label association for the existing search form.
- **Decision & justification:** Continued with the existing controlled form and parent callback design.
- **Concepts explained:** Each `htmlFor` label now matches the `id` of its own control.
- **TODO:** Rerun `pnpm format:fix` after the final edit, then commit the first slice.

## 2026-12-11 — Search interaction test

- **Did:** Added an RTL test using `userEvent` to enter a city, submit the form, and verify the page displays the city with the default units.
- **Options considered:** Exercise the interaction through `App`, or test `SearchBar`'s callback separately; weighed checking the full user-visible flow against isolating the child component contract. Read `docs/README.md` → Testing strategy (Vitest / React Testing Library).
- **Decision & justification:** Test through `App` because it renders `SearchBar` and owns submitted search state; the test checks that a user can enter a city, submit it, and see the result on the page, rather than only checking that `SearchBar` calls a function.
- **Concepts explained:** `userEvent` drives interactions through the controls as a user would.
- **TODO:** Rerun `pnpm coverage` and use the updated uncovered lines/branches to choose the next behavior to test.
