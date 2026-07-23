# Project Documentation — Pokémon Browser

This document explains what was built, how the code is organized, which libraries are used and **why**, and how data flows through the app. Use it as a review guide for the full submission.

---

## 1. Goals

Build a production-ready, responsive Pokémon browser that:

1. Shows Pokémon in a **paginated grid**.
2. Shows Pokémon in a **Load More** (button append) grid.
3. Shows Pokémon with **infinite scroll** (auto-fetch on scroll).
4. Opens a **dedicated detail route** for each Pokémon (not a modal).
5. Handles **loading**, **errors with retry**, and **responsive layouts**.
6. Is structured for **testability** (API / hooks / UI separation).
7. Is deployed publicly with a clean Git history.

Data source: public [PokéAPI](https://pokeapi.co/)  
- List: `GET https://pokeapi.co/api/v2/pokemon?limit=10&offset=0`  
- Detail: `GET https://pokeapi.co/api/v2/pokemon/{id}`

---

## 2. Tech choices and why

| Technology | Why it is used |
|------------|----------------|
| **Vite + React + TypeScript** | Fast local DX, strict typing, standard SPA toolchain for Vercel. |
| **TanStack Query v5** | Server-state caching, request deduplication, pagination (`useSuspenseQuery`) and infinite lists (`useSuspenseInfiniteQuery`) without hand-rolled fetch/cache logic. |
| **React Suspense** | Loading UI is declarative (`<Suspense fallback={<SkeletonGrid />}>`) via `useSuspenseQuery` / `useSuspenseInfiniteQuery`, so page components can assume `data` is defined. |
| **Error Boundaries + `QueryErrorResetBoundary`** | Runtime/fetch failures surface in a stable UI with a **Retry** button that resets both the boundary and the failed query. |
| **React Router** | Separate URLs for Pagination, Load More, Infinite Scroll, and Detail — bookmarks and shareable detail links work; SPA rewrites on Vercel keep deep links alive on refresh. |
| **CSS Modules** | Scoped co-located styles per component (`.module.css`); design tokens live as CSS custom properties in `global.css` — no runtime CSS-in-JS. |

These three patterns together (React Query + Suspense + Error Boundaries) demonstrate a scalable React data-fetching architecture rather than ad-hoc `useEffect` + `useState` loading flags.

---

## 3. Folder structure

```
pokemon-browser/
├── DOCUMENTATION.md          ← this file
├── README.md
├── vercel.json               ← SPA fallback for client routes
├── index.html                ← fonts + document shell
├── vite.config.ts            ← React plugin + `@/` → `src/` alias
└── src/
    ├── main.tsx              ← providers: QueryClient, Router + global.css
    ├── app/
    │   ├── Layout.tsx        ← brand shell + mode switcher
    │   └── routes.tsx        ← createBrowserRouter config
    ├── features/
    │   ├── pagination/       ← page, controls, usePokemonPage
    │   ├── load-more/        ← page, button, useLoadMorePokemon
    │   ├── infinite-scroll/  ← page, spinner, ScrollToTopButton, hook
    │   └── pokemon-detail/   ← page, skeleton, typeColors, detail hook
    └── shared/
        ├── api/pokeapi.ts    ← pure HTTP helpers (easy to unit test)
        ├── types/pokemon.ts  ← shared TypeScript models
        ├── lib/pageSize.ts   ← page-size options + localStorage helpers
        ├── styles/
        │   ├── global.css    ← CSS variables, reset, atmosphere, motion
        │   └── ListPage.module.css
        ├── hooks/            ← pokemonKeys, infinite query, usePageSize, …
        └── ui/               ← PokemonGrid/Card/Image, PageSizeSelect,
                              QueryBoundary, SkeletonGrid, ErrorFallback
```

### Separation of concerns

- **`features/*`** — one folder per browsing mode (and detail); owns the route page and mode-specific UI/hooks.
- **`shared/api`** — no React. Fetch + parse only. Testable with mocked `fetch`.
- **`shared/hooks`** — cross-mode query keys, infinite list hook, page-size persistence (`usePageSize`).
- **`shared/ui`** — presentational list kit used by all three list modes.
- **`app/`** — layout shell and router wiring.

---

## 4. Features in detail

### 4.1 Pagination view (`/pagination`)

- Default page size is **12** (`PAGE_SIZE`); users can pick 8 / 12 / 16 / 24 via `PageSizeSelect`. Choice is persisted with `usePageSize` (URL `?pageSize=` + localStorage) across all list modes.
- Current page is stored in the URL (`?page=2`) via `useSearchParams`, so pages are shareable and survive refresh.
- `usePokemonPage(page, pageSize)` uses `useSuspenseQuery` with key `['pokemon','list', page, pageSize]`.
- Controls: **Prev**, **Next**, and a compact **page number** strip (with ellipsis for large totals).

### 4.2 Load More view (`/load-more`)

- Uses `useLoadMorePokemon` → shared `usePokemonInfinite` with `initialPageParam: 0` and `getNextPageParam` advancing by the selected page size while `next` is present.
- Pages are flattened with **`flattenUniqueCards`** (ID-based Set) so duplicates never appear if batches overlap or remount.
- Query key `['pokemon','infinite','load-more', pageSize]` is **separate** from pagination and infinite-scroll keys.

### 4.3 Infinite Scroll view (`/infinite-scroll`)

- Same infinite-query pattern via `useInfiniteScrollPokemon`, with key `['pokemon','infinite','infinite-scroll', pageSize]`.
- An `IntersectionObserver` sentinel near the bottom of the list triggers `fetchNextPage` — no button click required.
- Includes `PageSizeSelect`, a reserved loader region (`PokeballSpinner`), and `ScrollToTopButton`.
- Footer meta shows loaded count and “End of list” status when exhausted.
### 4.4 Detail page (`/pokemon/:id`)

- Dedicated route (not modal/drawer/inline expand).
- List mode switcher is **hidden** on this route so the detail UI stays focused.
- Layout matches a reference card: type-colored gradient header (name + id), artwork, type badges, height/weight, **base stats** with bars, **abilities** (including hidden), and **base experience**.
- Height/weight converted from PokéAPI units (decimetres / hectograms) to metres / kilograms.
- “Back to list” returns to the view the user came from (`location.state.from`).

### 4.5 List sprites without N+1 requests

The list endpoint returns `{ name, url }` only. The app parses the numeric **id** from `url` and loads sprites from the public sprite CDN:

`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png`

This keeps the grid fast (one list request per page, not one detail request per card).

### 4.6 Loading & errors

- **Loading:** `QueryBoundary` wraps Suspense with `SkeletonGrid`.
- **Errors:** `QueryErrorResetBoundary` + `react-error-boundary` render `ErrorFallback` with a **Retry** action.

### 4.7 Responsiveness

CSS Grid breakpoints:

- Mobile: 1 column  
- Tablet (`≥640px`): 2 columns  
- Desktop (`≥960px`): 4 columns  

Typography uses fluid `clamp()` sizes; navigation tabs wrap on small screens.

---

## 5. Visual design

Custom UI informed by a detail-page reference:

- Brand **Pokédex** is the hero signal on list pages (mode switcher hidden on detail).
- Atmosphere: soft sky/mist gradient + ink navy + electric amber accents.
- Detail header uses a **type-colored** gradient (primary → secondary type).
- Fonts: **Fredoka** (display) + **Nunito Sans** (body).
- Cards are interactive links (hover lift + amber border focus).
- Light entrance motion (`fadeUp`) with `prefers-reduced-motion` respected.

---

## 6. Deployment

- **GitHub:** public repository with meaningful commit history.
- **Vercel:** static Vite build; `vercel.json` rewrites all paths to `index.html` so `/pokemon/:id` works on hard refresh.

### Local production check

```bash
npm run build
npm run preview
```

---

## 7. Review checklist mapping

| Requirement | Where to look |
|-------------|----------------|
| Pagination grid | `src/features/pagination/` |
| Load More grid | `src/features/load-more/`, `shared/hooks/flattenUniqueCards.ts` |
| Infinite Scroll | `src/features/infinite-scroll/` (IntersectionObserver + ScrollToTopButton) |
| Detail route | `src/features/pokemon-detail/`, `src/app/routes.tsx` |
| Loading / error / retry | `shared/ui/QueryBoundary.tsx`, `SkeletonGrid.tsx`, `ErrorFallback.tsx` |
| Modular API | `shared/api/pokeapi.ts`, feature + shared hooks |
| React Query + Suspense + Error Boundaries | hooks + `QueryBoundary` |
| Page size persistence | `shared/hooks/usePageSize.ts`, `shared/lib/pageSize.ts` |
| Responsive | CSS variables + grid CSS Modules |
| Docs | this file + README |

---

## 8. Publishing steps (run locally)

Commits on `main` are ready with a meaningful history. Create the public repo and deploy:

```bash
cd ~/projects/pokemon-browser

# Public GitHub repository
gh repo create pokemon-browser --public --source=. --remote=origin --push

# Or manually:
# 1. Create an empty public repo on github.com named pokemon-browser
# 2. git remote add origin git@github.com:<YOU>/pokemon-browser.git
# 3. git push -u origin main

# Vercel
# Option A: Import the GitHub repo at https://vercel.com/new
# Option B: npx vercel --prod
```

After deploy, paste the URLs below (and into `README.md`).

## 9. URLs (submission)

| Item | URL |
|------|-----|
| Live preview | _(add Vercel URL)_ |
| GitHub repository | _(add GitHub URL)_ |
