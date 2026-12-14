# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — State management for saved locations: useReducer vs useState

- **Did:** Chose `useReducer` for the saved-locations collection with per-item fetch lifecycle (idle → loading → success/error).
- **Options considered:** `useState` with nested map/replace updates vs `useReducer` with action types (ADD, REMOVE, REFETCH_START, REFETCH_SUCCESS, REFETCH_ERROR). Criteria: consistency of add/remove/refetch, explicit per-item lifecycle, unit-testability of update logic in isolation, mapping to useEffect fetches, handling concurrent refetches.
- **Decision & justification:** Chose `useReducer` because each location has its own async lifecycle (idle → loading → success/error). Centralizing all update logic in one pure function avoids complex nested `useState` updates via `map()` and guarantees that concurrent requests for multiple locations won't overwrite each other's statuses. A pure reducer is also easier to unit-test in isolation from React, which helps meet Feature 8 testing requirements.
- **Concepts explained:** useReducer pattern for collections with per-item async state; action design for fetch lifecycles; pure reducer testability.
- **TODO:** Define action types and reducer function; wire up useEffect fetches to dispatch actions; implement SavedLocations component.
- **Skills used:** /options, /log-decision

## 2026-12-10 — FETCH_ERROR behavior: retain stale weather on error

- **Did:** Decided that `FETCH_ERROR` keeps the existing `weather` data (does not clear it) so the user sees the last known conditions when a refetch fails.
- **Options considered:** Clear `weather` on error vs retain `weather` on error. Criteria: UX (show last known data vs show nothing), consistency with `status: 'error'` + `error` message, what the user expects when a refresh fails.
- **Decision & justification:** Retain stale `weather` on `FETCH_ERROR` — user sees last successful data alongside the error message, which is more helpful than an empty card.
- **Concepts explained:** Error state design for cached data; separating status from cached payload.
- **TODO:** Write reducer tests covering FETCH_ERROR with and without existing weather.
- **Skills used:** /review, /log-decision

## 2026-12-10 — Custom hook boundary: when to extract logic into a hook

- **Did:** Decided that logic deserves extraction into a custom hook when it is reusable, encapsulates its own side effects (e.g., syncing with localStorage or external APIs), and hides implementation details.
- **Options considered:** Keep localStorage logic inline in component vs extract to `useLocalStorage` hook. Criteria: reusability across components, testability of persistence logic in isolation, separation of concerns (component stays clean)..
- **Decision & justification:** Extract `useLocalStorage` because it isolates JSON parse/stringify and error handling, keeps the component focused on UI, and allows unit-testing the persistence logic separately.
- **Concepts explained:** Custom hook extraction criteria: reusability, side-effect encapsulation, testability, separation of concerns.
- **TODO:** Implement `useLocalStorage` hook with lazy init, write effect, and functional updater; add tests.
- **Skills used:** /log-decision

## 2026-12-11 — Weather fetching architecture: API layer + search hook

- **Did:** Split network requests into `src/api/weatherApi.ts` (pure fetch functions) and state logic into `src/hooks/useWeatherSearch.ts`. AbortController is stored in `useRef` for cancellation on unmount and repeated clicks.
- **Options considered:** All logic inline in component vs split into API layer + custom hook. Criteria: separation of concerns, testability of fetch functions vs React state, abort handling without re-renders.
- **Decision & justification:** Split into `weatherApi.ts` (pure functions, easily testable/mocked) and `useWeatherSearch` (React state only). `useRef` stores AbortController so cleanup in `useEffect` doesn't trigger re-renders, and repeated clicks cancel the previous request cleanly.
- **Concepts explained:** Separation of Concerns (API layer vs hook layer); AbortController pattern with useRef; `signal.aborted` checks after `await`; swallowing `AbortError` in catch.
- **TODO:** Implement `searchCity` and `fetchWeather` in `weatherApi.ts`; implement `search` in `useWeatherSearch` with AbortController + cleanup.
- **Skills used:** /log-decision

## 2026-12-14 — Saved locations hook: useSavedLocations + reducer/storage sync

- **Did:** Extracted the `useReducer` + `useLocalStorage` binding, dispatch wrappers, and per-item refetch coordination into a custom `useSavedLocations` hook. Sync pattern: `useLocalStorage` provides initial persisted state to `useReducer`; a `useEffect` writes reducer state back to storage on every change.
- **Options considered:** (A) Keep reducer + storage inline in `App` vs (B) extract `useSavedLocations` hook; sync via direct `localStorage` in components vs two-way sync through `useLocalStorage` + effect. Criteria: `App` responsibility size, isolated testability via `renderHook`, refetch effect ownership, Feature 5 compliance (custom hook required, no direct `localStorage` in components).
- **Decision & justification:** Chose a dedicated `useSavedLocations` hook because the reducer + storage binding is reusable and side-effectful; extracting it unloads `App` and lets state be tested in isolation via `renderHook`. For sync, chose the `useLocalStorage` + `useReducer` two-way pattern with effect-based write-back — no direct `localStorage` calls in components, satisfying Feature 5.
- **Concepts explained:** Reducer initialization from persisted state; effect-driven persistence sync; hook-level encapsulation of dispatch + meta-logic; `crypto.randomUUID()` id generation; per-item refetch effect watching `status === 'loading'` with AbortController cleanup.
- **TODO:** Implement `useSavedLocations`; wire `SavedLocations`/`SavedLocationItem`; per-item refetch effect (FETCH_START → fetch → FETCH_SUCCESS/FETCH_ERROR); component tests; update `App` with Save button.
- **Skills used:** /options, /log-decision

## 2026-12-14 — Extracting per-item refetch into useLocationRefetch hook

- **Did:** Extracted the per-item `useEffect` fetch lifecycle from `SavedLocationItem` into a dedicated custom hook `useLocationRefetch`.
- **Options considered:** Keep fetch `useEffect` inline in `SavedLocationItem` vs extract into a custom hook. Criteria: component size limit (`max-lines-per-function: 50` in Oxlint), separation of rendering vs side effects, testability of the refetch lifecycle.
- **Decision & justification:** Extracted the effect into `useLocationRefetch`. The component was 68 lines (over the 50-line lint limit) because it mixed JSX rendering with async fetch/abort/error handling. The hook keeps `SavedLocationItem` focused on presentation and isolates the `AbortController` + status-driven refetch behavior.
- **Concepts explained:** Custom hook boundary (when side-effect logic deserves extraction), separation between UI and effect logic, AbortController cleanup inside a reusable hook.
- **TODO:** Add unit tests for `useSavedLocations`, `useLocationRefetch`, `SavedLocations`, `SavedLocationItem`, and update `App`/`WeatherCard` tests.
- **Skills used:** /options, /log-decision

## 2026-12-14 — Error Boundary implementation details (Feature 7)

- **Did:** Chose Variant A: wrap the whole app (main UI) in `ErrorBoundary` inside `App.tsx`. Fallback: human-readable text without a stack trace + Retry button (reset `hasError: false`). Logging via `console.error` in `componentDidCatch`. Test button `ErrorTrigger` is rendered inside the boundary, throws only on click, and stays visible to the reviewer.
- **Options considered:** Placement of the boundary (whole app in `App.tsx` vs a narrower subtree), what the fallback shows and how the user recovers (Retry), what is logged vs surfaced, and where the test-trigger button sits. Reading: `docs/README.md` → React Error Boundary.
- **Decision & justification:** Chose Variant A — a global boundary protects against any child component crashing, and placing it inside `App` simplifies integration testing through RTL. Retry is safe because `ErrorTrigger` throws only in its click handler, not during render.
- **Concepts explained:** Error Boundary as the one allowed class component (hooks can't catch render errors); fallback UI and recovery via Retry; logging vs surfacing errors.
- **TODO:** Implement `ErrorBoundary` and `ErrorTrigger` skeletons; review, then tests for the fallback and trigger.
- **Skills used:** /log-decision

## 2026-12-14 — Align search fetch with Feature 6 (useEffect-driven)

- **Did:** Refactored `useWeatherSearch` so `search(city, units)` stores a request object in state; the actual `searchCity` + `fetchWeather` calls run inside `useEffect` keyed by that request with `AbortController` cleanup.
- **Decision & justification:** Feature 6 requires both initial/search fetch and per-item refetch to run through `useEffect` with cleanup. Moving search fetch into an effect satisfies this literally and aborts stale responses on new searches/unmount.
- **Concepts explained:** Triggering effects via state; aborting previous request when effect dependencies change; ignoring `AbortError`.
- **TODO:** Run tests/coverage after adding remaining Feature 8 tests.
- **Skills used:** /log-decision

## 2026-12-14 — ErrorTrigger render-time throw mechanism

- **Did:** `ErrorTrigger` uses `useState(false)`; `onClick` sets `shouldThrow=true`, and the component throws during render. `ErrorBoundary` in `App.tsx` wraps `<main>` (single boundary, Variant A).
- **Decision & justification:** Error Boundaries do not catch errors thrown in event handlers; throwing on a state-driven render makes the demo trigger actually caught by the boundary. Single boundary inside `App` keeps RTL tests of `<App />` covered without outer duplication.
- **Concepts explained:** Error Boundary catching render/lifecycle errors only; Retry via resetting `hasError`; `getDerivedStateFromError` vs `componentDidCatch`.
- **TODO:** RTL tests for ErrorBoundary + ErrorTrigger.
- **Skills used:** /review, /log-decision

## 2026-12-14 — Test strategy (Feature 8)

- **Did:** Defined a two-layer test strategy: user-visible behavior through RTL, plus isolated tests for the pure reducer and custom-hook contracts.
- **Options considered:** Behavior tests (RTL by role/label, `userEvent`) vs implementation-detail tests; isolated unit tests for the reducer and hooks. Criteria: Feature 8 requires tests for components, the custom hook, and the reducer; tests should assert what the user sees; no real network in tests. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:** Test user-visible behavior through RTL by roles and accessible labels (`getByRole`, `getByLabelText`, `getByText`) with `userEvent` clicks — loading/error/success states, Save/Refetch/Remove buttons, ErrorBoundary fallback and Retry. Isolatedly test the pure reducer (`locationsReducer.test.ts`) and custom-hook contracts via `renderHook` (`useLocalStorage`, `useWeatherSearch`, `useSavedLocations`, `useLocationRefetch`) because Feature 8 directly requires reducer and custom-hook tests. External calls are always mocked (`vi.stubGlobal('fetch')`, `vi.mock` for `weatherApi` and hooks) — no real network requests in tests.
- **Concepts explained:** Behavior vs implementation detail in tests; `renderHook` for hook contracts; mocking the network boundary.
- **TODO:** Verify coverage against the Feature 8 thresholds.
- **Skills used:** /log-decision

## 2026-12-14 — Coverage verification (Feature 8)

- **Did:** Checked coverage against Feature 8 thresholds: Statements 94.55% (requirement >=80%), Branches 80.24% (>=50%), Functions 100% (>=50%), Lines 97.76% (>=50%).
- **Options considered:** Coverage thresholds from `docs/TASK.md` Feature 8 (statements >=80%; branch/function/line >=50%) against the measured results.
- **Decision & justification:** All Feature 8 thresholds are met with margin; the remaining uncovered branches (error fallbacks in `weatherApi`/`useWeatherSearch`, the reducer default case, early returns in `SearchBar`/`App`) do not affect passing the thresholds.
- **Concepts explained:** Coverage thresholds as a submission gate; triaging uncovered branches by risk.
- **TODO:** Deploy, push the branch, open PR into `functional-components` with the live link.
- **Skills used:** /log-decision

## 2026-12-14 — Visual design: Glassmorphic Atmospheric Sky

- **Did:** Added `src/index.css` with a layered sky gradient background, glass cards (`backdrop-filter` with solid fallback), responsive layout, visible `focus-visible` states, and `prefers-reduced-motion` support. Applied only `className` changes in components; roles, `aria-label`, button texts, `<output>` and `role="alert"` unchanged to keep RTL tests intact.
- **Decision & justification:** Chose the Glassmorphic Atmospheric concept because it fits the weather theme, requires no UI libraries, and is implemented with plain CSS. Decorative weather icons were considered and intentionally skipped to avoid scope creep before deployment.
- **Concepts explained:** `backdrop-filter` with `@supports` fallback; accessibility focus states; reduced-motion media query; safe styling without breaking semantic queries.
- **TODO:** Deploy and open PR into `functional-components`.
- **Skills used:** /log-decision, /a11y-review, /composition-review
