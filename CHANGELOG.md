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
