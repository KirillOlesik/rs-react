# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice: React Router vs TanStack Router

- **Did:** Decided on the routing library for the Character Catalog SPA.
- **Options considered:** React Router (react-router-dom) vs TanStack Router (@tanstack/router-react). Criteria: SPA mode/history routing, React 19.3 compatibility/StrictMode, nested Outlet/shared layout, URL-driven state (query params vs typed path params), coherence with future state/query stack, testability (Vitest+RTL + Playwright), bundle size/entry barrier. Reading: docs/router.md (React Router Getting Started, API Reference), docs/TASK.md (TanStack Router link), docs/README.md decision map.
- **Decision & justification:** React Router — simpler to learn, no route tree code generation needed, provides useSearchParams for URL sync out of the box, and smaller bundle size for this project scope.
- **Concepts explained:** Declarative vs data mode (React Router), typed search params (TanStack Router), SPA fallback requirements, route tree generation.
- **TODO:** Decide Declarative vs Data mode (DP2), install react-router-dom, set up routes with nested Outlet.
- **Skills used:** /options, /log-decision

## 2026-12-17 — React Router mode: Declarative vs Data

- **Did:** Chose the React Router mode for the project.
- **Options considered:** Declarative mode (BrowserRouter + Routes/Route in JSX, useEffect for fetching) vs Data mode (createBrowserRouter + RouterProvider + loaders/actions). Criteria: nested Outlet for master-detail, URL-driven state (pagination/search/detail), loading indicator for detail + close control, testability (Vitest+RTL + Playwright), React 19.3 compatibility, code complexity for this scope. Reading: docs/router.md (Installation Declarative Mode, Routing, URL values, Hooks, Router Provider, data-router links).
- **Decision & justification:** Declarative mode — want to use familiar hooks and components without learning loaders/actions, and control loading/errors directly in components.
- **Concepts explained:** Loaders/actions vs useEffect fetching, race conditions with AbortController, Suspense for loading UI, MemoryRouter vs createMemoryRouter for tests.
- **TODO:** Decide URL schema for pagination/search/detail (DP3), install react-router-dom.
- **Skills used:** /options, /log-decision

## 2026-12-17 — URL schema: pagination, search, selected detail

- **Did:** Chose the URL structure for pagination, search, and detail view.
- **Options considered:** A) All in query (?page=2&search=rick&detail=1), B) Path params (/page/2/character/1), C) Hybrid — page+search in query, detail in path (/character/:id?page=2&search=rick). Criteria: TASK.md requirements (URL reflects page+selected, search resets page, detail via Outlet), Declarative mode ergonomics (useSearchParams + useParams), direct links/reload/SPA fallback, closing detail (URL cleanup/back navigation), testability (RTL MemoryRouter + Playwright URL checks). Reading: docs/router.md (Basic Routing/URL values, Hooks useSearchParams/useParams), docs/TASK.md (Features 3–5).
- **Decision & justification:** Hybrid — page and search in query as optional filters, character id in path via /character/:id so detail opens as route with a param through Outlet while list preserves page/search in URL.
- **Concepts explained:** Query vs path params tradeoffs, optional vs required params, SPA fallback for nested paths, Outlet pattern with parent preserving query context.
- **TODO:** Decide E2E scope & structure (DP4), install react-router-dom, scaffold routes.
- **Skills used:** /options, /log-decision

## 2026-12-17 — E2E scope & structure (Playwright)

- **Did:** Chose the E2E test scope and spec organization.
- **Options considered:** Scope: A) minimal (4 required journeys), B) extended (required + reload on detail URL, back/forward, empty search, network error via page.route), C) full (B + smoke/a11y). Structure: inline selectors vs page-object helpers vs hybrid (shared helpers for goto/search/paginate/openDetail/closeDetail, assertions inline). Locators: role-based only (getByRole/getByLabel/getByText). Network: page.route fixtures for determinism. Criteria: Feature 9 requirements, SPA fallback verification, URL-driven state checks, maintainability for project size, run against pnpm build && pnpm preview. Reading: docs/TASK.md (Feature 9), docs/README.md (Playwright link), playwright.config.ts.
- **Decision & justification:** Extended E2E scope — reload on nested URL and back/forward directly verify SPA fallback and URL-driven state from requirements; hybrid structure avoids selector duplication without heavy Page Objects for this project size.
- **Concepts explained:** Playwright web-first assertions, role-based locators, page.route for API fixtures, test isolation, webServer config for preview.
- **TODO:** Install react-router-dom, scaffold routes, implement Features 1–9, deploy, final CHANGELOG entry.
- **Skills used:** /options, /test-ideas, /log-decision

## 2026-12-19 — Plan corrections: route nesting, single BrowserRouter, API 404 handling, pagination loading, E2E deployment

- **Did:** Recorded plan corrections for Features 1-9 implementation.
- **Options considered:** Various routing/structure options from DP1-DP4.
- **Decision & justification:** Applied corrections: CharacterDetail as child route of CharactersPage via Outlet; single BrowserRouter in main.tsx/App.tsx with AppRoutes export; Rick & Morty API 404 treated as empty result; pagination renders only after successful load; close detail navigates to '/' preserving page/search; search resets page to 1; husky pre-commit hook; coverage thresholds statements/lines/functions 80, branches 70-80; final steps include deploy with SPA fallback.
- **Concepts explained:** Outlet nesting for master-detail; URL as source of truth; AbortController cleanup in effects; 404 API response as empty result vs network error.
- **TODO:** Install react-router-dom@7, scaffold files, implement Features 1-9, deploy, final CHANGELOG entry.
- **Skills used:** /log-decision

## 2026-12-19 — Stage 0-2 complete: router install + scaffolding

- **Did:** Installed react-router-dom@7; created src structure (api, components, hooks, pages, types); routes.tsx with nested Outlet (CharactersPage → CharacterDetail child route); single BrowserRouter in main.tsx; Layout/AboutPage/NotFoundPage/CharactersPage/CharacterDetail stubs; api client with AbortController + Rick & Morty 404-as-empty-result; useCharacters/useCharacter hooks; coverage thresholds updated; husky pre-commit hook.
- **Options considered:** Single vs multiple BrowserRouter instances; route nesting under Layout vs CharactersPage; API 404 as error vs empty result.
- **Decision & justification:** Single BrowserRouter in main.tsx; CharacterDetail nested under CharactersPage via Outlet per plan; Rick & Morty 404 treated as empty result to satisfy Feature 3/5 empty-state behaviour.
- **Concepts explained:** Outlet nesting for master-detail; URL as source of truth; AbortController cleanup in effects; coverage thresholds statements/lines/functions 80, branches 70.
- **TODO:** Implement Features 3-5 (list, pagination, search, detail), unit tests, E2E specs, deploy with SPA fallback.
- **Skills used:** /log-decision

## 2026-12-19 — Features 3-5: list, pagination, search, detail (implementation)

- **Did:** Implemented CharactersPage (URL source of truth: page/search from useSearchParams), SearchInput (controlled, resets page=1 on change), CharacterList/CharacterCard (links to /character/:id preserving page/search), CharacterDetail (useParams + useCharacter, loading spinner, not-found state, close button navigates to '/' preserving search), AboutPage (author + RS School React link), NotFoundPage (message + link to '/'). API: getCharacters treats Rick & Morty 404 as empty result, getCharacter returns null for 404. Hooks ignore AbortError. Page clamped to valid range.
- **Options considered:** N/A — implementing per DP1-DP4 decisions and plan corrections.
- **Decision & justification:** N/A — implementation phase, decisions already logged in DP1-DP4.
- **Concepts explained:** N/A — implementation.
- **Skills used:** /routing-review, /composition-review, /hooks-review (findings only, applied during implementation)
- **TODO:** Unit tests (Feature 8), E2E specs (Feature 9), deploy with SPA fallback, final CHANGELOG entry.

## 2026-12-20 — Feature 8: Unit tests (Vitest + RTL)

- **Did:** Added Vitest + RTL unit tests covering routing, pagination, search, detail view. Network mocked in `src/**/test/*.{ts,tsx}` (7 test files, 24 tests).
- **Options considered:** N/A — implementing per DP1-DP4 decisions.
- **Decision & justification:** N/A — implementation phase, decisions already logged in DP1-DP4.
- **Concepts explained:** MemoryRouter with initialEntries for route isolation, API mocking in unit tests, coverage thresholds.
- **Skills used:** /test-ideas (findings only)
- **TODO:** E2E specs (Feature 9), deploy with SPA fallback.

## 2026-12-20 — Feature 9: End-to-end tests (Playwright)

- **Did:** Added Playwright E2E specs in `e2e/` (catalog.spec.ts, detail.spec.ts, routing.spec.ts + helpers/catalog.ts). 10 tests covering pagination + URL sync, search + page reset, open/close detail preserving context, direct visit/reload on detail URL (SPA fallback), back/forward, empty search results, API error via `page.route` abort, 404 page, About page via nav link. Role-based locators only. Runs against `pnpm build && pnpm preview` on port 4173.
- **Options considered:** N/A — implementing per DP4 decision (extended scope, hybrid structure).
- **Decision & justification:** N/A — implementation phase, decisions already logged in DP4.
- **Concepts explained:** Playwright webServer + preview, web-first assertions, page.route fixtures for API determinism.
- **Skills used:** /e2e-review (findings only), /test-ideas (findings only)
- **TODO:** Deploy with SPA fallback /* -> /index.html, final CHANGELOG entry, PR to branch routing.

## 2026-12-21 — Final fixes: useEffect early return, ErrorMessage retry, styles, About

- **Did:** Human-applied fixes: removed dead JSX block in CharactersPage, restored early returns at loading/error states, wired onRetry prop to ErrorMessage, refined component styles, verified About page (author info + RS School React course link).
- **Options considered:** N/A — human-applied fixes per plan corrections and DP1-DP4 decisions.
- **Decision & justification:** N/A — final polish phase, decisions already logged in DP1-DP4.
- **Concepts explained:** N/A — final polish.
- **Skills used:** /review (findings only)
- **TODO:** Deploy with SPA fallback /* -> /index.html, live link in PR description, PR to branch routing (not main).
