# AGENTS.md

## Commands

- `npm run dev` - Start Vite dev server
- `npm run build` - Build to `dist/`
- `npm run preview` - Preview production build

No test or lint commands configured.

## Architecture

Vite + React 18 app with 3D car physics on a map.

- **Entry**: `index.html` loads OSMBuildings globally from CDN, then `src/main.jsx`
- **Map**: MapLibre GL via `react-map-gl`, styled with Carto Positron
- **3D**: Three.js via `@react-three/fiber` + `react-three-map` (canvas anchored to map)
- **Physics**: `@react-three/cannon` (box-shaped car with WASD/Arrow controls)
- **Map center**: Berlin (52.52, 13.405)

## Quirks

- **OSMBuildings** is loaded globally from CDN in `index.html` (not imported from npm package)
- No `vite.config.js` - uses Vite defaults with `@vitejs/plugin-react` (configured via package.json devDependencies)
- No TypeScript, no linting, no tests
- `osmbuildings` npm package in dependencies may be unused (CDN version used at runtime)
