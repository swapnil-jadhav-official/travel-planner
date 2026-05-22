# Travel Planner

A scalable frontend travel-planning app built for the Senior Web Engineer assessment. Search any city, see its 7-day weather forecast, and get four activities (Skiing, Surfing, Outdoor / Indoor Sightseeing) ranked by how suitable today's weather is for each.

Live data from the [Open-Meteo](https://open-meteo.com) geocoding and weather APIs — no backend, no API keys, no rate-limit concerns for evaluators.

---

## Quick start

```bash
# Install
npm install

# Dev server (http://localhost:3000)
npm run dev

# Production build
npm run build && npm start

# Test suite
npm test                # one-shot run, all 44 tests
npm test -- --watch     # watch mode

# Static checks
npm run lint            # ESLint
npx tsc --noEmit        # TypeScript strict check
```

Requires Node 20+. No environment variables needed.

---

## Project overview

The app implements the user flow described in the brief:

1. User types a partial city name — debounced suggestions appear as they type.
2. User selects a city via mouse, touch, or keyboard.
3. The 7-day forecast renders alongside four activities ranked by score (0–100).
4. Activity ranking is computed from real forecast numbers (temperature, weather code, wind, precipitation), with a human-readable reason for each score.

Every async operation has a deliberate loading, error and empty state — there is no scenario where the user sees a blank screen.

---

## Architecture decisions

### Layered separation of concerns

```
src/
├── app/                    # Next.js App Router — pages, layout, providers
├── components/             # UI only. No fetch, no business logic
├── hooks/                  # Reusable React logic (debounce, queries)
├── lib/
│   ├── api/                # REST clients for Open-Meteo
│   ├── graphql/            # Client-side GraphQL schema + executor
│   ├── activities/         # Pure scoring functions (no React)
│   ├── constants.ts        # Plain values: URLs, cache TTLs, thresholds
│   ├── messages.ts         # User-facing copy (no JSX, i18n-ready)
│   ├── activityDisplay.tsx # UI metadata: ActivityId -> { name, Icon }
│   └── weatherDisplay.tsx  # UI metadata: WMO code -> { Icon, label, colour }
├── types/                  # Domain types — pure interfaces, no runtime
└── __tests__/              # Jest + React Testing Library suites
```

Each layer depends only on layers below it. A component never calls `fetch`. The ranking logic never imports React. This is enforced by file location rather than tooling, but the import graph is acyclic and easy to follow.

The file extension is part of the contract: `.ts` files are guaranteed safe to import from anywhere (no React, no JSX, no icon-library baggage), while `.tsx` files carry UI dependencies. That is why `constants.ts` holds plain values but `activityDisplay.tsx` — which maps activity IDs to lucide icon components — lives separately. Otherwise the pure API tests would drag the icon library into their runtime.

### Client-side GraphQL abstraction

Open-Meteo is REST, but the brief asks for a GraphQL client. Rather than mock an Apollo backend or call REST directly from hooks, I built a **real schema + resolvers that execute in-memory**:

- [`lib/graphql/schema.ts`](src/lib/graphql/schema.ts) — SDL definitions for `City`, `Forecast`, `DailyForecast`
- [`lib/graphql/resolvers.ts`](src/lib/graphql/resolvers.ts) — delegates to the REST clients in `lib/api`
- [`lib/graphql/client.ts`](src/lib/graphql/client.ts) — thin wrapper around `graphql.execute()` that runs typed `DocumentNode`s against the local schema; queries are validated up front so unknown fields surface as proper errors

The result is an Apollo-shaped interface (`gqlClient.query(document, variables)`) with zero network overhead. Hooks consume this client through TanStack Query, gaining caching, retries and de-duplication for free.

### State management

- **Server state** (cities, forecasts) → TanStack Query with deliberate `staleTime`: 5 min for cities (they rarely change), 30 min for forecasts.
- **UI state** (selected city, dropdown focus index) → local `useState`. Global stores would be over-engineering for a single-screen app.

### Error containment

Two ErrorBoundary wrappers in [`TravelPlanner.tsx`](src/components/TravelPlanner.tsx) ensure a forecast crash never takes the search input down with it (and vice versa). Hook-level errors surface as inline UI; render-time crashes fall through to the boundary.

---

## Technical choices

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router) | Listed as preferred; gives Server/Client boundary, font optimisation, static prerender out of the box |
| Language | TypeScript `strict: true` | Zero `any` types; every API response is typed end-to-end |
| Data fetching | TanStack Query v5 | Caching, retries, request de-duplication, native suspense story |
| GraphQL | `graphql` + `graphql-tag`, custom client | Demonstrates schema-first thinking without dragging in a fake server |
| Styling | Tailwind v4 | Co-located styles, responsive utilities, no runtime cost |
| Icons | `lucide-react` | Tree-shaken per icon (~10 KB gzipped total), consistent stroke weight, cohesive visual language across UI chrome, weather codes, and activities — replaces emojis which render inconsistently across OSes |
| Testing | Jest 30 + React Testing Library | User-centric assertions, fake timers for debounce, manual `fetch` mocking |
| Lint / format | ESLint (Next core-web-vitals + TS) | Single command guards the whole repo |

---

## Activity ranking

[`lib/activities/ranking.ts`](src/lib/activities/ranking.ts) holds four pure scoring functions plus a `rankActivities()` orchestrator. Each function returns `{ score: 0–100, reason: string }`:

| Activity | High-score signals | Low-score signals |
|---|---|---|
| Skiing | temp ≤ 0 °C, snow weather codes (71–77, 85–86), wind < 20 km/h | warm temp (> 10 °C) |
| Surfing | wind 10–30 km/h, temp ≥ 20 °C, no storm | wind too calm/strong, rain, storm |
| Outdoor sightseeing | clear sky (codes 0–3), temp 15–25 °C, precipitation = 0 | rain, storm, extreme temps |
| Indoor sightseeing | storm, heavy rain, extreme heat/cold, very high wind | always a 30-point fallback so it never returns 0 |

`SCORE_THRESHOLD.recommended = 50` flags an activity as `suitable=true` (drives the "Recommended" badge and yellow score bar). `SCORE_THRESHOLD.excellent = 70` switches the badge / bar to green. Both live in [`lib/constants.ts`](src/lib/constants.ts) so adjusting the bar requires a single edit.

---

## Testing strategy

`npm test` runs **44 tests across 8 suites** in ~5 seconds. The coverage maps directly to the assessment rubric:

| Suite | What it covers |
|---|---|
| [`activityRanking.test.ts`](src/__tests__/activityRanking.test.ts) | Pure scoring: each activity wins under its ideal weather, list is sorted, scores stay in [0, 100] for extreme inputs, `suitable` flag matches threshold |
| [`forecastCard.test.tsx`](src/__tests__/forecastCard.test.tsx) | Temp range, weather label resolution, conditional precipitation, today badge, ARIA labelling |
| [`citySearch.test.tsx`](src/__tests__/citySearch.test.tsx) | Combobox ARIA, click and keyboard selection paths, empty state, error state, short-input suppression |
| [`errorStates.test.tsx`](src/__tests__/errorStates.test.tsx) | ErrorBoundary catches crashes, renders custom fallback, exposes recovery button |
| [`geocodingApi.test.ts`](src/__tests__/geocodingApi.test.ts) | Success, missing `results` field, blank-input short-circuit, non-2xx, network failure, query-param assembly |
| [`weatherApi.test.ts`](src/__tests__/weatherApi.test.ts) | Column-to-row response transformation, error propagation, query params |
| [`graphqlClient.test.ts`](src/__tests__/graphqlClient.test.ts) | In-memory execution, resolver error propagation, schema validation rejection |
| [`useDebounce.test.tsx`](src/__tests__/useDebounce.test.tsx) | Synchronous initial value, single delayed update, timer reset on rapid changes (verified with fake timers) |

Both happy-path and sad-path scenarios are exercised. Hooks are tested in isolation; the component tests mock the hooks rather than the network to keep failures localised.

---

## Accessibility

- City search follows the [WAI-ARIA combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/): `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `aria-autocomplete="list"`.
- Dropdown is a `role="listbox"` with `role="option"` children and `aria-selected`.
- Full keyboard support: `ArrowUp`/`ArrowDown` to traverse, `Enter` to select, `Escape` to close.
- Every interactive element has a visible focus ring (Tailwind `focus:ring-*`).
- Forecast and activity sections are wrapped in `<section aria-labelledby>` for landmark navigation.
- All emojis used decoratively carry an `aria-label` describing what they represent.

---

## Assumptions

- The brief says "frontend application" with no backend, so all logic runs in the browser. The GraphQL layer is intentionally in-process.
- Open-Meteo's free tier is sufficient — no API keys, no usage caps to worry about for an evaluator.
- "7-day forecast" was inferred from the API's default; the value lives in `FORECAST_DAYS` so it can be tuned in one place.
- Activity scoring uses heuristics, not meteorological rigour. The numbers are tuned by hand to give sensible rankings for representative weather profiles covered by tests.
- The app targets modern evergreen browsers (the brief makes no IE / legacy mention).
- Single-screen UX — no router routes, deep-linking, or share URLs.

---

## Trade-offs and omissions

| Decision | Trade-off |
|---|---|
| In-memory GraphQL instead of a real endpoint | Loses network-tier features (persisted queries, batching) but avoids inventing a fake server and adds zero runtime cost |
| No global state library | Less ceremony, but if the app grew to multi-route with shared selections, Zustand or React Context would be the next step |
| Mocked hooks in component tests | Faster and more focused than spinning up MSW, but doesn't exercise the full query lifecycle. The API layer has its own dedicated tests to compensate |
| Hand-tuned ranking thresholds | Easy to reason about and test, but not adaptive — a learned model would do better given real user feedback |
| Light theme only | `color-scheme: light` is set on `<html>` so the browser also uses light UA defaults; dark mode would be a Tailwind v4 + CSS-variable swap but was left out to keep visual scope tight |
| No service worker / offline cache | TanStack Query handles in-memory caching; offline-first was not requested |
| English-only copy | The new `messages.ts` makes localisation a swap-the-file change, but no `next-intl` integration was added |

---

## What I would do with more time

1. **MSW for integration tests.** Swap hand-rolled `fetch` mocks for [Mock Service Worker](https://mswjs.io/) so component tests exercise the real TanStack Query / GraphQL execution path.
2. **Visual regression tests.** Add [Playwright](https://playwright.dev/) with screenshot diffing on a few golden states (idle, loading, results, error).
3. **Persist the last-selected city to `localStorage`** so a refresh restores context.
4. **Recent searches list** under the input — pure UX polish.
5. **Move ranking to a Web Worker** if the algorithm grew (currently fast enough on the main thread for 7 days × 4 activities).
6. **i18n with `next-intl`.** The `messages.ts` file is already shaped for this.
7. **Storybook** for each component, given they all accept simple, well-typed props.
8. **Telemetry hooks** (`onCitySelect`, `onForecastError`) so a real product team could plug in analytics without touching the components.
9. **CI pipeline.** Run `lint`, `tsc --noEmit`, `test`, and `build` on every PR.
10. **Bundle analysis.** Verify the GraphQL library tree-shakes well — `graphql` package can be heavy if naively imported.

---

## Project structure (annotated)

```
.
├── jest.config.js                     # next/jest preset + module aliases
├── jest.setup.ts                      # @testing-library/jest-dom matchers
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout, wraps in Providers
│   │   ├── page.tsx                   # Server component, renders TravelPlanner
│   │   ├── providers.tsx              # QueryClientProvider (client component)
│   │   └── globals.css                # Tailwind v4 entry
│   ├── components/
│   │   ├── TravelPlanner.tsx          # Orchestrates the user flow
│   │   ├── CitySearch.tsx             # Combobox + ARIA listbox
│   │   ├── ForecastCard.tsx           # One day's weather
│   │   ├── ActivityList.tsx           # Ranked activities w/ scores
│   │   ├── ErrorBoundary.tsx          # Class component for render crashes
│   │   └── SkeletonLoader.tsx         # Forecast + activity skeletons
│   ├── hooks/
│   │   ├── useDebounce.ts             # Generic value debouncing
│   │   ├── useCitySearch.ts           # TanStack Query + GraphQL + debounce
│   │   └── useForecast.ts             # TanStack Query + GraphQL
│   ├── lib/
│   │   ├── constants.ts               # URLs, defaults, thresholds (plain values)
│   │   ├── messages.ts                # User-facing copy (i18n-ready)
│   │   ├── activityDisplay.tsx        # ActivityId -> { name, Icon }  (UI metadata)
│   │   ├── weatherDisplay.tsx         # WMO code  -> { Icon, label, colour }
│   │   ├── api/{geocoding,weather}.ts # REST clients
│   │   ├── graphql/{schema,resolvers,client}.ts
│   │   └── activities/ranking.ts      # Pure scoring functions
│   ├── types/{city,weather,activity}.ts
│   └── __tests__/                     # 8 test files
└── README.md
```
