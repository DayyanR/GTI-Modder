# GTI Modder

> An interactive 3D configurator for Volkswagen Golf GTI owners — visualise body kits, wheels, exhausts, and colour combinations in real time.

![License](https://img.shields.io/github/license/DayyanR/GTI-Modder?color=DC143C&style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js-r165-black?style=flat-square&logo=three.js)
![HTML](https://img.shields.io/badge/Standalone-HTML%2FJS-orange?style=flat-square)
![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)

---

## Overview

GTI Modder lets you pick your generation (MK6 · MK7 · MK8), then configure the car's exterior live in a 3-D viewport. Swap out body kits, exhaust tips, and wheel designs; experiment with any colour combination across the body, roof, rims, calipers, and mirror caps — all without leaving the browser.

The app ships as a single, dependency-free `index.html`. Open it in any modern browser, or drop a real GLTF model into `public/models/` to replace the procedural geometry with a photorealistic asset.

---

## Features

| Category | Options |
|---|---|
| **Generations** | MK6 (2010–2014) · MK7/7.5 (2015–2021) · MK8 (2022–present) |
| **Body Kits** | OEM Stock · Maxton Design · Oettinger · APR Aero (GT wing) |
| **Wheels** | OEM 17" · BBS CH-R 18" · OZ Superturismo 18" · Rotiform LHR 19" |
| **Exhaust** | OEM · Milltek Sport (dual) · Akrapovic (dual) · APR Turbo-Back (quad) |
| **Intake** | OEM Airbox · APR Cold Air · Eventuri Carbon · Forge Motorsport |
| **Colours** | Body · Roof · Wheels · Brake Calipers · Mirror Caps — 40+ presets + custom picker |
| **Controls** | Orbit · Zoom · Auto-rotate |

---

## Quick Start

### Option 1 — Open directly in the browser (no server needed)

```bash
git clone https://github.com/DayyanR/GTI-Modder.git
cd GTI-Modder
open index.html          # macOS
# or double-click index.html in Finder / Explorer
```

> **Note:** If your browser blocks ES module imports from `file://` (Firefox sometimes does), use Option 2.

### Option 2 — Serve locally (recommended)

```bash
# Python (built in to macOS / Linux)
python3 -m http.server 3000
# then visit http://localhost:3000

# Node.js (if installed)
npx serve .

# Or use the included Vite dev server
npm install
npm run dev
```

### Option 3 — React / Vite (dev mode with hot-reload)

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
```

---

## Controls

| Action | Input |
|---|---|
| Orbit / rotate | Click + drag |
| Zoom | Scroll wheel / pinch |
| Pause auto-rotate | Click anywhere on canvas |

---

## Adding a Real 3D Model

Drop your own `.glb` or `.gltf` file into `public/models/` and name it after the generation:

```
public/models/mk6.glb
public/models/mk7.glb
public/models/mk8.glb
```

The `GLTFLoader` import is already wired at the top of the `<script>` block. Swap the procedural `buildCar()` call for a `loader.load(...)` call and apply the shared materials (`bodyMat`, `roofMat`, etc.) to your model's mesh children.

**Free GTI models:**
- [Sketchfab](https://sketchfab.com) — search "VW Golf GTI", filter by Free licence, download as GLB
- [Free3D](https://free3d.com) — several Golf variants available

---

## Project Structure

```
GTI-Modder/
├── index.html              # Standalone app — no build step required
├── package.json            # Optional: Vite + React dev environment
├── vite.config.js
├── src/                    # React source (mirrors index.html logic)
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   ├── components/
│   │   ├── CarScene.jsx    # Three.js canvas + lights
│   │   ├── GTICar.jsx      # Procedural 3D car mesh
│   │   ├── Sidebar.jsx
│   │   ├── GenerationPicker.jsx
│   │   ├── PartsPanel.jsx
│   │   └── ColorsPanel.jsx
│   └── data/
│       ├── generations.js  # MK6 / MK7 / MK8 specs
│       └── parts.js        # Parts catalogue + colour palettes
└── public/
    └── models/             # Drop .glb files here (gitignored)
        └── .gitkeep
```

---

## Tech Stack

- **[Three.js r165](https://threejs.org)** — 3D rendering, `MeshPhysicalMaterial` for car-paint clearcoat + glass transmission
- **[React Three Fiber](https://docs.pmnd.rs/react-three-fiber)** — declarative Three.js for the Vite build
- **[@react-three/drei](https://github.com/pmndrs/drei)** — `OrbitControls`, `Environment`, `ContactShadows`
- **[Vite](https://vitejs.dev)** — bundler for the React dev environment
- **Vanilla HTML/JS/CSS** — zero-dependency standalone mode

---

## Roadmap

- [ ] GLTF model loader with per-mesh material mapping
- [ ] Ride height / stance adjustment (lower the car)
- [ ] Window tint control
- [ ] Interior colour swaps (steering wheel, seats)
- [ ] Screenshot / share button
- [ ] Mobile touch controls
- [ ] Dark/light theme toggle for the UI

---

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push: `git push origin feat/my-feature`
5. Open a pull request

---

## License

Distributed under the [MIT License](LICENSE). © 2026 DayyanR
