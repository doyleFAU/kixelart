# Kixelart — Architecture

This document describes how the codebase is organized, how data flows, and where to make common changes. For user-facing help, see [README.md](../README.md).

## Overview

Kixelart is a **static single-page app**: HTML, CSS, and ES modules with **no bundler**. The pixel grid lives in memory (`state.pixels`); the `<canvas>` is a view of that grid.

```
index.html
    └── js/main.js          ← bootstrap
            ├── state.js    ← single source of truth
            ├── elements.js ← DOM cache
            ├── renderer.js ← canvas / grid / zoom
            ├── input/*     ← pointer, keyboard
            ├── drawing/*   ← pixels, shapes
            ├── color/*     ← wheel, palette, tools
            ├── storage/*   ← localStorage session + gallery
            ├── io/files.js ← import / export
            ├── ui/*        ← buttons, mobile, theme
            └── supabase/*  ← optional cloud sync
```

## Core data model

| Field | Type | Description |
|-------|------|-------------|
| `state.pixels` | `(string \| null)[][]` | 2D grid; `null` = transparent |
| `state.gridSize` | `16 \| 32 \| 64 \| 128` | Canvas dimension |
| `state.currentColor` | `#RRGGBB` | Primary draw color |
| `state.secondaryColor` | `#RRGGBB` | Right-click / Alt color |
| `state.currentTool` | string | Active tool name |
| `state.zoom` | number | CSS pixels per canvas pixel |
| `state.history` | `pixels[]` | Undo stack snapshots |

Colors are hex strings validated by `utils/security.js` before use in CSS or storage.

## Render pipeline

1. **Mutate** `state.pixels` (draw, fill, import, undo).
2. Call `render()` or `schedulePixelRender()` during drags.
3. `renderPixels()` clears the canvas and fills one CSS pixel per grid cell.
4. `drawGridOverlay()` draws lines on a separate overlay canvas.
5. `applyZoom()` sets display size; checkerboard tiles scale with zoom.

Use `schedulePixelRender()` while dragging for performance; call `flushPixelRender()` before history snapshots.

## Input handling

`input/pointer.js` uses **pointer capture** and tracks multiple pointers for pinch-zoom on mobile.

| Mode | Trigger |
|------|---------|
| `draw` | Brush / eraser on canvas |
| `shape` | Line, rect, circle (preview on overlay) |
| `pan` | Hand tool, Space+drag, middle button |
| `pinch` | Two fingers on mobile |

Pixel coordinates come from `renderer.getPixelFromEvent()`.

## Storage

### Current session (`storage/project.js`)

- Key: `kixelart-v1` in `localStorage`
- Debounced save (600 ms) on edits via `scheduleSave()`
- Legacy key `pixel-studio-v1` is still read once

### My Art gallery (`storage/gallery.js`)

- Index: `kixelart-gallery-index` → array of `{ id, name, updatedAt, thumbnail? }`
- Items: `kixelart-gallery-{id}` → full piece payload
- Max **40** items; oldest trimmed when over limit
- Thumbnails are small data URLs for the list UI

### Cloud sync (`supabase/gallery-sync.js`)

Optional. Requires `js/supabase/env.js` (generated on Vercel from env vars).

**Sync policy (signed in):**

1. Upload all local items first.
2. Append cloud-only items — **never** delete or overwrite local pixels from cloud.
3. Local gallery remains source of truth for conflicts.

Auth is GitHub OAuth via `supabase/auth.js`.

## Import & export

**Import** (`io/files.js`): center-crop → downsample to grid → dominant color per cell → cleanup specks/grid artifacts.

**Export**: build scaled offscreen canvas → confirmation modal → Web Share (mobile) or `<a download>` (desktop).

## Security

`utils/security.js` validates:

- JSON from `localStorage` (prototype pollution guard in `parseJsonSafe`)
- Hex colors, gallery IDs/names, grid sizes, tool names
- Import file type and size (10 MB max)

CSP is set in `index.html` and duplicated in `vercel.json` response headers.

## Mobile

- CSS: `css/mobile.css` — slide-out sidebar, bottom toolbar
- JS: `ui/mobile.js` — panel toggle, tool sync, orientation resize
- Shared breakpoint: `MOBILE_MEDIA_QUERY` in `config.js` (used by CSS media query and JS)

## Deployment

| Step | Command / file |
|------|----------------|
| Local | `python3 -m http.server 8765` |
| Env generation | `node scripts/generate-env.js` → `js/supabase/env.js` |
| Host | Vercel, output directory `.` |

## Testing

Playwright scripts under `scripts/test-gallery-*.mjs` exercise gallery load/save/sync scenarios. They are dev-only and not required to run the app.

## File index

| Path | Role |
|------|------|
| `js/main.js` | App entry; wires all modules |
| `js/config.js` | Constants, palette, mobile query |
| `js/state.js` | Global mutable state |
| `js/history.js` | Undo / redo stack |
| `js/renderer.js` | Canvas drawing, zoom, hit testing |
| `js/drawing/canvas.js` | Tools that modify pixels |
| `js/drawing/shapes.js` | Line, rect, ellipse math |
| `js/storage/project.js` | Session autosave |
| `js/storage/gallery.js` | My Art CRUD |
| `js/supabase/gallery-sync.js` | Cloud upload / merge |
| `js/io/files.js` | PNG import/export modal |
| `js/utils/security.js` | Validation & sanitization |
