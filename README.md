# 2D Leaflet Portfolio Map Template

Minimal Vite + React + TypeScript + Leaflet + OpenStreetMap starter template for lightweight 2D portfolio maps (< 5 MB GeoJSON or TopoJSON).

## Quick Start

```bash
npm install
npm run dev
```

## Configuration

Edit [`src/config.ts`](./src/config.ts) to set:

- `title` and `description`
- `center`, `zoom`, `minZoom`, and `maxZoom`
- `basemap` tile URL and attribution (defaults to OpenStreetMap)
- `dataPath`: relative path to a local GeoJSON or TopoJSON file in `public/data/` (e.g. `./data/layer.geojson`)
- `dataAttribution` and `legendItems`

Keep raw GIS source files (`.shp`, `.gpkg`, `.gdb`, `.tif`) in `raw-data/` — they are blocked by `.gitignore`.

## Build & Deploy

```bash
npm run build
```

Pushing to `main` triggers `.github/workflows/deploy-gh-pages.yml` to build and deploy `dist/` to GitHub Pages. Enable **GitHub Actions** as the Pages source in your repository settings.
