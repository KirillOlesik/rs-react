# Decision log — Mini-shop (Task 3)

## 2026-12-27 — Feature 1: Project setup

- **Did:** Confirmed starter stack is in place — Vite + React 19 + TypeScript (strict, no `any`/`ts-ignore`), Oxlint, Oxfmt, Husky; verified harness, lint, format, build. In commit 6e87215, added `deploy`, `playwright-report`, `test-results` to `ignorePatterns` in both `.oxlintrc.json` and `.oxfmtrc.json` so lint/format don't scan built bundles and reports. TS guardrails: `typescript/no-explicit-any: error` in `.oxlintrc.json`; strict mode in `tsconfig.json`.
- **Options considered:** n/a — Feature 1 is starter scaffolding, no design decision; verification commands are `pnpm verify:harness`, `pnpm lint`, `pnpm format`, `pnpm build` (includes `tsc --noEmit`).
- **Decision & justification:** Starter scaffold accepted as-is for Feature 1; ignore-pattern fix committed to keep lint/format green on build artifacts.
- **Concepts explained:** none this step.
- **TODO:** none.
- **Skills used:** /log-decision

## 2026-12-27 — Feature 2: State library set up

- **Did:** Integrated Zustand: installed `zustand`, created base store in `src/store/useAppStore.ts` via `create<AppState>()` with `devtools` middleware (name: `MiniShopStore`). Initial state: `products: []`, `cart: {}` (empty shapes reserved for Feature 3). Added smoke test `src/store/useAppStore.test.ts` checking initial state and `getState()` availability.
- **Options considered:** Zustand vs Redux Toolkit (state library decision point a); Task 4 query-library pairing noted: Zustand → TanStack Query (reference only, does not affect this choice).
- **Decision & justification:** Zustand chosen — minimal boilerplate, built-in middleware (devtools, persist for Feature 7), selective subscriptions. (Recorded here as the first logged entry for this decision point; no prior log entry existed.)
- **Concepts explained:** Zustand `create`, devtools middleware, store initial shape.
- **TODO:** none.
- **Skills used:** /log-decision

## 2026-12-27 — Feature 3: Products + cart in the store (decisions b, c, e)

- **Did:** Logged three previously unrecorded decisions for Feature 3: product source, navigation, store shape/Context-vs-store split. No code or config changes this step.
- **Options considered:** b) FakeStore API vs local `src/data/products.json`. c) react-router-dom vs no router (tabs/sections) vs TanStack Router. e) Context vs store for theme vs cart; cart item shape (id+quantity vs product copy); derived vs stored values; selective subscription via `subscribeWithSelector`.
- **Decision & justification:** b) Local `src/data/products.json` — deterministic unit/E2E tests without network flakiness; Task 3 focus is state management, not networking. c) react-router-dom with `BrowserRouter` `basename={import.meta.env.BASE_URL}`, routes `/` (products) and `/cart` (cart); install/config lands in Feature 4 to keep the "cart persists across navigation" E2E honest. e) Products + cart in Zustand store (frequent changes, selective subscriptions); theme in React Context (ThemeProvider + useTheme) — Context has no selective subscription, so every consumer re-renders on any value change; theme changes rarely → Context fits; cart changes frequently → store with selectors fits. Store shape: `products: Product[]` (sync load from local json, no loading status), `cart: Record<number, CartItem>` where `CartItem = { product: Product; quantity: number }`; actions `addItem(product)`, `removeItem(productId)`, `setQuantity(productId, quantity)`, `clearCart()`; selectors `selectCartCount` (sum of quantity), `selectCartTotal` (sum of price*quantity), `selectCartItems` (CartItem[]). Add `subscribeWithSelector` middleware to demonstrate selective subscription. Same rationale feeds README for Feature 6.
- **Concepts explained:** selective subscription, Context re-render behavior, derived vs stored state.
- **TODO:** implement store slice, products.json, routing setup (Feature 4), theme context (Feature 5), rationale in README (Feature 6).
- **Skills used:** /log-decision

## 2026-12-28 — Feature 4: Cart summary/flyout (navigation correction c')

- **Did:** Logged Feature 4 work and a correction to decision c): sticky Header with CartSummary (selectCartCount, selectCartTotal) shown on all routes; CartFlyout (via header) with item list (selectCartItems), quantity +/- (setQuantity), remove (removeItem), clear (clearCart), and total; routes `/` (ProductList + header) and `/cart` (cart page reusing item list) via react-router-dom. Correction: chose HashRouter instead of BrowserRouter.
- **Options considered:** HashRouter vs BrowserRouter (supersedes c')). GitHub Pages workflow copies 404.html to the site root only for the routing module; deep links to `/cart` without a server fallback would redirect to routing on state-management, breaking the route. HashRouter (`#/cart`) avoids needing a 404 fallback, works identically in preview and on GH Pages; Vite base is still injected via `--base` in CI for assets.
- **Decision & justification:** HashRouter chosen over BrowserRouter to avoid a GitHub Pages 404-fallback requirement and keep `/cart` working in both preview and Pages.
- **Concepts explained:** HashRouter vs BrowserRouter, GH Pages 404 fallback, basename/base handling.
- **TODO:** implement Header/CartSummary/CartFlyout and `/` + `/cart` routes with HashRouter; no pending decision.
- **Skills used:** /log-decision

## 2026-12-28 — Feature 5: Theme via Context API

- **Did:** Logged Feature 5 design: React Context theme (ThemeProvider + useTheme) with values `'light' | 'dark'`; ThemeToggle in Header at top of app; initial theme from `localStorage` key `'theme'` → `prefers-color-scheme` → `'light'`; `useEffect` in ThemeProvider sets `document.documentElement.dataset.theme = theme` and persists to `localStorage` (the only permitted direct DOM access per TZ); `useTheme` throws when used outside `ThemeProvider`; global CSS variables for `[data-theme='light']` and `[data-theme='dark']`.
- **Options considered:** Context vs store for theme (decision e); ThemeProvider + useTheme vs a custom hook + Zustand for theme.
- **Decision & justification:** Theme in Context via ThemeProvider/useTheme — Context has no selective subscription (every consumer re-renders on any value change), theme changes rarely and affects the whole UI so Context fits; cart changes frequently and needs selective subscription (selectCartCount/selectCartTotal/selectCartItems) so it stays in Zustand with selectors. This rationale feeds Feature 6 README entry.
- **Concepts explained:** Context re-render behavior vs store selective subscriptions; theme persistence chain (localStorage → prefers-color-scheme → light); single allowed DOM access (document.documentElement.dataset.theme in useEffect).
- **TODO:** implement ThemeProvider, useTheme, ThemeToggle, Header integration, CSS theme variables; readme rationale for Feature 6.
- **Skills used:** /log-decision

## 2026-12-28 — Feature 6: Context-vs-store rationale

- **Did:** Logged Feature 6 decision: README.md gains a "Context vs Store" section justifying theme in React Context and products+cart in Zustand. Key argument: Context has no selective subscription — every consumer re-renders on any value change — suitable for rarely-changing global UI state (theme), poor for frequently-changing state (cart). Zustand with selectors (`selectCartCount`, `selectCartTotal`, `selectCartItems`) plus `subscribeWithSelector`/`useShallow` ensures targeted re-renders; adding an item does not re-render the product list. README links to `src/context/ThemeProvider.tsx`, `src/store/useAppStore.ts`, `src/components/CartSummary.tsx`.
- **Options considered:** Context vs store split (decision e); both-in-store vs both-in-Context vs split.
- **Decision & justification:** Split: theme in Context (rare change, whole-UI impact), products + cart in Zustand store (frequent change, selective subscriptions). This satisfies Feature 6 (written rationale in README.md).
- **Concepts explained:** selective subscription, Context consumer re-render behavior, store selectors vs Context value.
- **TODO:** write the README.md "Context vs Store" section and file links.
- **Skills used:** /log-decision

## 2026-12-28 — Feature 7: Cart persistence

- **Did:** Logged Feature 7 design: added `persist` middleware from `zustand/middleware` to `useAppStore` (order: `devtools(persist(subscribeWithSelector(...)))`). localStorage key: `'minishop-cart'`. `partialize`: only `cart` persisted (products are static from json; actions not serialized). `merge`: validation via `isCartItem`/`isValidCart` type guards; on invalid form returns current state (cart stays empty), app doesn't crash. Malformed JSON handled by persist (JSON.parse errors → hydration skipped, default state). Theme stays in its own `'theme'` key (Feature 5), no overlap. Tests: cart written to localStorage on change; hydration from localStorage (rehydrate); malformed JSON → empty cart; invalid form → empty cart; empty storage → empty cart.
- **Options considered:** persist middleware vs custom hook syncing to localStorage.
- **Decision & justification:** Zustand `persist` middleware — sync logic lives in store layer, rehydration on load, testable; chosen over custom hook.
- **Concepts explained:** persist middleware, partialize, merge validation, hydration, localStorage rehydration.
- **TODO:** implement persist middleware, validation guards, tests.
- **Skills used:** /log-decision

## 2026-12-28 — Feature 8: Unit tests

- **Did:** Logged Feature 8 design: Vitest + RTL tests cover the store (actions, selectors, persistence, selective subscription), components (ProductList, ProductCard, CartSummary, CartItemsList, CartFlyout, Header, ThemeToggle), Context (ThemeProvider/useTheme), navigation (App). Coverage (v8): statements 89.14% (≥80), branches 82.53% (≥50), functions 92.3% (≥50), lines 94.33% (≥80). Exclusions: `src/main.tsx`, `src/vite-env.d.ts`, `**/*.config.*`, `**/*.test.{ts,tsx}`. jsdom lacks `HTMLDialogElement.show/close`; initially polyfilled in `vitest.setup.ts`, later removed when CartFlyout switched to controlled `<dialog open={open}>` with conditional content (no show/close methods needed). Coverage final: statements 95.9% / branches 89.09% / functions 98.03% / lines 99.01% (superseded by final entry). Tests isolated: `beforeEach` clears cart, localStorage, data-theme; `matchMedia` stubbed via `vi.stubGlobal`.
- **Options considered:** testing strategy (store actions/selectors vs through components, theme context, product API mock).
- **Decision & justification:** Vitest + RTL unit/component tests for store and components, jsdom environment, polyfill for dialog methods; coverage thresholds met.
- **Concepts explained:** selective subscription testing, isolation (beforeEach cleanup), matchMedia stubbing.
- **TODO:** none.
- **Skills used:** /log-decision

## 2026-12-28 — Feature 9: End-to-end tests (Playwright)

- **Did:** Logged Feature 9 design: Playwright specs in `e2e/` cover 4 key scenarios — add-to-cart, change-quantity, cart persists across navigation + reload, theme-toggle. Specs: `e2e/add-to-cart.spec.ts`, `e2e/change-quantity.spec.ts`, `e2e/cart-persistence.spec.ts`, `e2e/theme-toggle.spec.ts` (`example.spec.ts` replaced). Tests isolated by Playwright's fresh browser context per test (no addInitScript; removing it fixed persistence across reload). change-quantity scopes locators to the Cart page region to avoid strict-mode collision with the flyout's CartItemsList. Runs against built app via webServer in `playwright.config.ts` (`pnpm build && pnpm preview`, port 4173), headless. Selectors are role-based (`getByRole`, `getByTestId`), aria-labels preserved from Feature 5.
- **Options considered:** E2E scope/structure (journeys, isolation, network stubbing); page-object helper vs inline selectors.
- **Decision & justification:** Playwright E2E specs covering add-to-cart, change-quantity, cart-persistence-across-navigation-and-reload, theme-toggle; isolated via addInitScript clearing localStorage; headless against built app.
- **Concepts explained:** E2E isolation, role-based locators, webServer build+preview.
- **TODO:** none.
- **Skills used:** /log-decision

## 2026-12-29 — Implementation complete: Features 1–9 + UI polish

- **Did:** All features implemented per logged decisions. Zustand store with devtools/persist/subscribeWithSelector; HashRouter navigation (/, /cart); ThemeProvider/useTheme/ThemeToggle via Context; CartSummary, CartFlyout, CartItemsList, ProductCard, ProductList, CartPage, Header; local products.json (15 items) with real images in public/products; favicon (public/favicon.svg wired via %BASE_URL%favicon.svg in index.html); Retro Arcade UI in src/index.css. Vitest+RTL: 39 tests, coverage statements 95.9% / branches 89.09% / functions 98.03% / lines 99.01%. Playwright: 4 specs, 10 tests, headless against built app.
- **Deploy note:** pages.yml lives in main and listens to workflow_run CI on state-management_* branches; CI passes and Pages workflow builds with --base=/rs-react/state-management/ and publishes automatically. No workflow file needed in the feature branch. vite.config.ts base remains '/' (CI overrides via --base flag).
- **Decision & justification:** Implementation matches all logged decisions. No deviations.
- **Concepts explained:** none.
- **TODO:** none.
- **Skills used:** /log-decision
