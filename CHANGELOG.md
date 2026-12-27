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
