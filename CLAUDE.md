# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start Vite dev server (HMR)
npm run build      # Type-check the whole project (tsc -b) then bundle with Vite
npm run lint       # ESLint over the repo
npm run preview    # Serve the production build locally
```

There is **no test runner** (no `test` script, no Vitest/Jest). "Verifying" a change means `npm run build` (which runs `tsc -b` across `tsconfig.app.json` + `tsconfig.node.json`) plus `npm run lint` and a manual check in `npm run dev`. To type-check without bundling, run `npx tsc -b`.

## What this project is

**Clarwiz** — a single-page **marketing / landing website** for a multi-agent AI product. It is purely presentational: **no backend, no API calls, no auth, no forms submission, no global state library.** All page content is hardcoded static data. Do not add a state manager, data-fetching layer, or form library unless explicitly asked — none exist and the architecture doesn't assume one.

## Stack

- **React 19** + **TypeScript** (strict-ish; see gotchas below)
- **Vite 8** with `@vitejs/plugin-react`
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin — **there is no `tailwind.config.js`**; theme/base styles and custom utilities live in `src/index.css`
- **React Router v7** (`react-router-dom`)
- **lucide-react** for icons, **clsx** + **tailwind-merge** for class composition

## Architecture

The app is a stack of static, data-driven sections. Understanding three layers explains most of the codebase:

### 1. Routing & layout shell

`src/main.tsx` → `src/App.tsx` (`BrowserRouter`) → `src/routes/AppRoutes.tsx`. `AppRoutes` wraps **every** route in a single `MainLayout` (`Navbar` + `<main>` + `Footer`) and then renders `<Routes>` inside it, so the nav/footer are global. Route paths are centralized in `src/routes/routes.config.ts` as the `ROUTES` const — reference it, don't hardcode path strings. There are 5 pages (`Home`, `Solutions`, `Integrations`, `Pricing`, `Docs`) plus a `*` → `NotFoundPage`.

### 2. Pages compose sections

`src/pages/*.tsx` are thin — each page is an ordered list of **section** components from `src/components/sections/`. `HomePage.tsx` is the canonical example (Hero → ValueProps → FeatureDeepDive → … → CtaBanner). To change page content, edit the section or its backing data; to reorder/add a block, edit the page.

### 3. Content lives in constants, typed by types

Section copy/data is **not** inlined in components — it lives as exported arrays in `src/constants/*.ts` (`features.ts`, `integrations.ts`, `navigation.ts`, `security.ts`, `stats.ts`, `testimonials.ts`, `workflows.ts`), each typed by a matching file in `src/types/*.types.ts`. A section imports its constant and `.map()`s over it. **When editing marketing copy, edit the constant, not JSX.**

- **`iconName` fields in the data are descriptive metadata only** — they are **not** dynamically resolved to components. Sections import the specific `lucide-react` icons they need directly and use them statically. Don't expect a string→icon registry; there isn't one.

### Shared UI primitives

`src/components/common/` holds the reusable building blocks: `Container`, `Button`, `Card`, `Badge`, `Modal`, `DemoModal`, `Tabs`.

- **`Container`** governs page width and the left/right side padding for every section (`size` prop → max-width, plus responsive `px-*`). The `Navbar` and `Footer` duplicate the same `max-w-[…] mx-auto px-…` wrapper inline rather than using `Container`, so if you change the content width, update all three to keep edges flush.
- **`Button`** is a `forwardRef` with `variant` (`primary|secondary|outline|ghost|dark`), `size`, `isLoading`, and `left/rightIcon` props — use it instead of raw `<button>`.
- **`cn()`** (`src/utils/cn.ts`) = `twMerge(clsx(...))`; use it for all conditional/merged class names.

### Interactivity = client-only animation

All "live"/interactive behavior is local animation, no data. It lives in `src/hooks/`:

- `useWorkflowSimulation` — drives the hero's fake auto-playing multi-agent run (steps advance on timers, loops); backed by `WORKFLOW`-style data in `src/constants/workflows.ts`.
- `useCounterAnimation` — requestAnimationFrame count-up for stat numbers (easeOutExpo).
- `useScrollPosition` — powers navbar scroll styling; `useTabs`, `useDisclosure` — UI state helpers.

## Conventions & gotchas

- **No path alias.** All imports are relative (`../../utils/cn`). There is no `@/` mapping — don't introduce one without wiring it in `vite.config.ts` and tsconfig.
- **`verbatimModuleSyntax` is on**, so type-only imports **must** use `import type { … }` or the build fails. `noUnusedLocals`/`noUnusedParameters` are also enforced — remove dead locals/params.
- **Tailwind v4, no config file.** Custom classes referenced in components (e.g. `glow-purple`, `glow-card`, `glass-panel`, `dark-gradient-bg`, `animate-marquee`, `hero-screen-gradient`) are defined in `src/index.css`, not generated by a config. If a custom class produces no style, check `src/index.css`.
- **Formatting helpers** for display values live in `src/utils/formatters.ts` (`formatNumber` → `1.2k`/`3M`, `formatPercentage`, `formatDuration`) and `src/utils/animation.ts` (`getStaggerDelay`, `truncateText`). Reuse these rather than re-implementing.
- The `README.md` is the **default Vite template readme** and contains nothing project-specific — ignore it.
