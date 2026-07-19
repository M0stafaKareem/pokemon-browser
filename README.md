# Pokémon Browser

A responsive Pokédex built with React and TypeScript. Browse the full [PokéAPI](https://pokeapi.co/) catalog through pagination, load-more, or infinite scroll, then open a dedicated detail page for each Pokémon.

**Repository:** [github.com/M0stafaKareem/pokemon-browser](https://github.com/M0stafaKareem/pokemon-browser)

## Features

- **Three browsing modes** — pagination, load-more, and infinite scroll
- **Detail route** — base stats, abilities, types, height, weight, and experience
- **Suspense-first data layer** — TanStack Query with declarative loading UI
- **Resilient errors** — Error Boundaries with one-click retry
- **Responsive grid** — one, two, or four columns by breakpoint



## Tech stack


| Layer   | Choice                                                             |
| ------- | ------------------------------------------------------------------ |
| UI      | React 19, TypeScript, CSS Modules                                  |
| Data    | TanStack Query v5 (`useSuspenseQuery`, `useSuspenseInfiniteQuery`) |
| Routing | React Router                                                       |
| Errors  | `react-error-boundary` + `QueryErrorResetBoundary`                 |
| Tooling | Vite, oxlint                                                       |
| API     | [PokéAPI](https://pokeapi.co/)                                     |




## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/M0stafaKareem/pokemon-browser.git
cd pokemon-browser
npm install
npm run dev
```


| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the local development server  |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Serve the production build locally  |
| `npm run lint`    | Run oxlint                          |




## Project structure

```
src/
├── api/          # Pure PokéAPI helpers (no React)
├── hooks/        # Query keys and Suspense hooks
├── components/   # Reusable UI + CSS Modules
├── pages/        # Route screens
├── routes/       # Router configuration
├── styles/       # Global tokens and type colors
└── types/        # Shared TypeScript models
```



## Architecture notes

- **API / hooks / UI separation** keeps network logic testable and UI presentational.
- **Suspense + Error Boundaries** handle loading and failure declaratively — no local `isLoading` flags for primary fetches.
- **Separate infinite-query keys** for load-more and infinite scroll so the two modes do not share list state.
- **SPA rewrites** in `vercel.json` keep deep links like `/pokemon/4` working after deploy.

For full design decisions and a review checklist, see [DOCUMENTATION.md](./DOCUMENTATION.md)

