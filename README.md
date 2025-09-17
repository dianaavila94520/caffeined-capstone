## smoljames — React + Vite (Example Projects)

A small collection of React example projects and components built with Vite. This repository is intended as a learning playground and reference for modern React development using Vite, ESLint, and fast refresh workflows.

## Repository overview

- **Purpose:** Provide compact, focused React examples and exercises (components, hooks, events, state, effects, and small projects) to learn and practice modern React patterns.
- **Based on:** Vite + React (fast dev server, HMR)
- **Tooling:** ESLint (basic rules), Vite, @vitejs/plugin-react

## Key features

- Minimal, opinionated starter for fast iteration with React and Vite
- ESLint integration for consistent code quality
- Small, self-contained example folders demonstrating:
  - useState, useEffect, and component composition
  - prop drilling and component communication
  - event handling and stateless components
  - simple data fetching examples

## Tech stack

- React 19
- Vite (dev server, bundling)
- ESLint and related plugins

## Prerequisites

- Node.js 18+ (LTS recommended)
- A package manager: pnpm (recommended), npm or yarn will also work

## Getting started

Open a terminal in the `smoljames` folder and install dependencies, then start the dev server.

PowerShell (pnpm):

```powershell
pnpm install
pnpm dev
```

Or use npm:

```powershell
npm install
npm run dev
```

Available scripts (from `package.json`):

- `dev` — Start Vite dev server with HMR
- `build` — Build production assets with Vite
- `preview` — Preview the production build locally
- `lint` — Run ESLint over the project

Example: build and preview

```powershell
pnpm build
pnpm preview
```

## Project structure (high level)

- `src/` — source files and examples
  - `components/` — reusable components and UI pieces
  - `use-state/`, `use-effect/`, `props-drilling/`, `events/`, etc. — categorized examples
- `public/` — static assets
- `package.json` — scripts and dependency declarations

Explore the example folders to find mini-projects and exercises you can open and run individually.

## Development notes

- This repository is intentionally minimal. If you plan to evolve any example into a production app, consider:
  - Adding TypeScript for stronger types and developer ergonomics
  - Expanding ESLint rules and enabling type-aware rules (`typescript-eslint`)
  - Adding testing (Jest, Vitest, or React Testing Library)

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-example`
3. Make your changes and run lint/tests
4. Submit a pull request with a clear description of your changes

Please keep changes small and focused; each example folder should stay self-contained.

## License

This repository does not include a dedicated LICENSE file. If you want to attach a license, add a `LICENSE` file at the repository root (for example, `MIT`). Update `package.json` accordingly.

## Contact

---

_Generated/updated on 2025-09-17_
