# Bundler Test — Webpack vs Parcel vs Vite

A side-by-side comparison of three popular JavaScript bundlers using the same React + TypeScript application. Each project implements an identical stress-test workload so you can compare dev-server speed, production build time, bundle output, and code-splitting behavior under the same conditions.

## What This Project Tests

All three apps share the same core structure:

- **React 19** with **TypeScript**
- **React Router** with two routes: `/` (home) and `/about` (heavy page)
- **100 generated stress-test components** in `src/components/stress-test/`
- A **`Blog`** component with local state on the About page
- A small **helper/util** module for side-effect and tree-shaking checks

The About page is intentionally heavy — it statically imports and renders all 100 stress-test components plus `Blog`. This makes it a useful benchmark for:

- Cold start and HMR performance in development
- Production build duration
- Output bundle size and chunking strategy
- Lazy-loaded route splitting (where enabled)

## Repository Structure

```
Bundler test/
├── webpack-test/          # Webpack 5 + esbuild-loader
├── parcel-test/           # Parcel 2 (zero-config)
└── vite-test/
    └── vite-test/         # Vite 8 + @vitejs/plugin-react
```

Each directory is a standalone project with its own `package.json` and `node_modules`. There is no root-level workspace — install and run each bundler independently.

## Quick Start

### Webpack

```bash
cd webpack-test
npm install
npm start      # dev server at http://localhost:3000
npm run build  # production build → dist/
```

### Parcel

```bash
cd parcel-test
npm install
npm start      # dev server (Parcel default port)
npm run build  # production build → dist/
```

### Vite

```bash
cd vite-test/vite-test
npm install
npm run dev    # dev server (Vite default port)
npm run build  # TypeScript check + production build → dist/
npm run preview # preview production build locally
```

Open the home page, then navigate to **About** to load the stress-test route.

## Application Overview

### Routes

| Route    | Page     | Description                                      |
| -------- | -------- | ------------------------------------------------ |
| `/`      | HomePage | Simple landing page with a link to About         |
| `/about` | About    | Renders 100 stress-test components + Blog widget |

### Stress-Test Components

Each stress-test component is a minimal React component:

```tsx
export const Component1 = () => (
  <div style={{ border: "1px solid gray", margin: "2px" }}>Comp 1</div>
);
```

`About.tsx` statically imports all 100 of them and renders them in a flex-wrap layout. The page heading reads **"Heavy Build Test: 500 Components"** (the label is aspirational — the current workload uses 100 components).

### Regenerating Components (Webpack)

`webpack-test/generate-comp.js` is a utility script that can regenerate stress-test components and rewrite `About.tsx`:

```bash
cd webpack-test
node generate-comp.js
```

By default it generates **150** components. After running it, copy the updated `About.tsx` and `stress-test/` folder to `parcel-test` and `vite-test/vite-test` if you want all three projects to stay in sync.

## Bundler-Specific Details

### Webpack (`webpack-test/`)

| Aspect         | Configuration                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------- |
| Config         | Explicit `webpack.config.js`                                                                              |
| Transpilation  | `esbuild-loader` (TSX → ES2015)                                                                           |
| CSS            | `style-loader` + `css-loader`                                                                             |
| Dev server     | `webpack-dev-server` on port **3000** with HMR                                                            |
| Analysis       | `webpack-bundle-analyzer` (opens on build)                                                                |
| Code splitting | `React.lazy()` on the About route — produces a separate chunk (e.g. `src_components_About_tsx.[hash].js`) |

Key files:

- `webpack.config.js` — entry, loaders, plugins, dev server
- `public/index.html` — HTML template via `html-webpack-plugin`
- `src/App.tsx` — lazy-loaded About route with `<Suspense>`

### Parcel (`parcel-test/`)

| Aspect         | Configuration                                                              |
| -------------- | -------------------------------------------------------------------------- |
| Config         | **Zero-config** — entry is `src/index.html`                                |
| Transpilation  | Built-in (Parcel handles TS/TSX automatically)                             |
| Dev server     | `parcel src/index.html`                                                    |
| Code splitting | About is **eagerly imported** (lazy loading is commented out in `App.tsx`) |

Parcel requires no bundler config file. Point it at `index.html` and it resolves TypeScript, JSX, and CSS out of the box.

> To enable lazy loading in Parcel (for a fairer split-chunk comparison), uncomment the `React.lazy` import and `<Suspense>` wrapper in `parcel-test/src/App.tsx`.

### Vite (`vite-test/vite-test/`)

| Aspect         | Configuration                                       |
| -------------- | --------------------------------------------------- |
| Config         | `vite.config.ts` with `@vitejs/plugin-react`        |
| Transpilation  | esbuild (dev), Rollup (production build)            |
| Dev server     | Native ESM with instant HMR                         |
| Type checking  | `tsc -b` runs before `vite build`                   |
| Linting        | ESLint 9 with `typescript-eslint`                   |
| Code splitting | `React.lazy()` on the About route (same as Webpack) |

Vite was scaffolded with the official React + TypeScript template. The nested `vite-test/vite-test/` path is an artifact of the Vite project generator — run all commands from inside that directory.

## Comparing Results

When benchmarking, measure the same operations across all three:

### Development

1. **Cold start** — time from `npm start` / `npm run dev` to the app being reachable
2. **HMR** — edit a stress-test component or `Blog.tsx` and note reload speed
3. **Route navigation** — time to load `/about` on first visit (especially with lazy loading)

## Tech Stack Summary

|                 | Webpack | Parcel | Vite    |
| --------------- | ------- | ------ | ------- |
| Bundler version | 5.x     | 2.x    | 8.x     |
| React           | 19.x    | 19.x   | 19.x    |
| TypeScript      | 6.x     | 6.x    | 6.x     |
| React Router    | 7.x     | 6.x    | 7.x     |
| Config required | Yes     | No     | Minimal |

## Notes

- **Dependencies are not hoisted** — each sub-project manages its own `node_modules`.
- **React Router versions differ slightly** between Parcel (v6) and the others (v7). Routing behavior is the same for this simple two-route app, but be aware if you extend the test.
- **`helper.ts` / `utils.ts`** exist to test side-effect imports and tree-shaking. `Blog.tsx` imports them differently across projects.
- Built `dist/` folders may be present from prior builds. Run `npm run build` fresh when taking measurements.
