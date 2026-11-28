# Kixelart

A free, browser-based pixel art editor. Draw on a grid, pick colors from a wheel, save multiple pieces in **My Art**, and export PNGs — no install required.

**Live app:** [kixelart.vercel.app](https://kixelart.vercel.app)

---

## Table of contents

- [Features](#features)
- [Mobile](#mobile)
- [Quick start](#quick-start)
- [How to use](#how-to-use)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [My Art gallery](#my-art-gallery)
- [Import & export](#import--export)
- [Project structure](#project-structure)
- [For developers](#for-developers)
- [Architecture (docs/ARCHITECTURE.md)](docs/ARCHITECTURE.md)

---

## Features

### Drawing tools

| Tool | What it does |
|------|----------------|
| **Brush** | Paint pixels. Supports brush sizes 1–3. |
| **Eraser** | Remove pixels (makes them transparent). |
| **Line** | Draw a straight line between two clicks. |
| **Rectangle** | Draw an outline. Hold **Shift** for a filled rectangle. |
| **Circle** | Draw an outline. Hold **Shift** for a filled circle. |
| **Fill** | Flood-fill an area with the current color. |
| **Eyedropper** | Pick a color from the canvas. |
| **Replace** | Click a color to replace every matching pixel on the canvas. |
| **Hand** | Pan around the canvas when zoomed in. |

### Color

- Interactive **color wheel** with brightness slider
- **Hex input** for precise colors
- **Primary** and **secondary** colors (right-click draws with secondary)
- **Recent colors** and a customizable **palette**
- Swap primary ↔ secondary with **X**
- **Light / dark theme** toggle in the header

### Canvas

- Sizes: **16×16**, **32×32**, **64×64**, **128×128**
- Toggle **grid overlay**
- **Mirror** drawing horizontally and/or vertically while you paint
- **Flip** and **rotate** the whole canvas
- Checkerboard background shows transparent pixels

### Workflow

- **Undo / redo** (50 steps)
- **Auto-save** — your current session is restored when you come back
- **My Art** — name and save up to 40 pieces in the browser
- **Optional cloud sync** — sign in with GitHub to sync My Art across devices (when Supabase is configured)
- **Import** images (PNG, JPG, GIF, WebP) onto the current canvas size
- **Export** PNG at 1×–16× scale, with optional transparent background

---

## Mobile

Kixelart is built for phones and tablets as well as desktop.

- **Canvas-first layout** — the drawing area fills the screen
- **Bottom toolbar** — quick access to brush, eraser, fill, eyedropper, pan, undo, secondary color (**Alt**), and current color
- **Slide-out panel** — tap the menu icon for all tools, colors, canvas settings, and My Art
- **Pinch to zoom** on the canvas; **Fit** in the zoom bar to reset
- **Export** opens a confirmation dialog with preview — tap **Download PNG** to save (on iPhone, use the share sheet → Save Image or Save to Files)

Use the production URL **[kixelart.vercel.app](https://kixelart.vercel.app)** on mobile so sign-in and saved art persist. Preview deploy links use separate browser storage.

---

## Quick start

### Run locally

Kixelart uses ES modules, so you need a local HTTP server (opening `index.html` directly will not work).

```bash
git clone https://github.com/doyleFAU/kixelart.git
cd kixelart
python3 -m http.server 8765
```

Open **http://localhost:8765** in your browser.

Other static servers work too:

```bash
npx serve .
```

### Deploy on Vercel (production)

The live site is deployed on Vercel. Pushes to `main` deploy automatically.

1. Connect the GitHub repo to Vercel.
2. **Build command:** `node scripts/generate-env.js`
3. **Output directory:** `.` (root)
4. Optional env vars for cloud sync:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`

The build script writes `js/supabase/env.js`. Without those variables, the app runs in **local-only** mode (My Art stays in the browser).

**Legal pages** (for GitHub OAuth and site footer):

| Page | URL |
|------|-----|
| Privacy Policy | `/privacy.html` |
| Terms of Service | `/terms.html` |

Production: [kixelart.vercel.app/privacy.html](https://kixelart.vercel.app/privacy.html) and [terms](https://kixelart.vercel.app/terms.html).

### GitHub Pages (alternative)

No build step required — serve the repo root as static files. Enable **Settings → Pages → Deploy from branch → main / root**.

---

## How to use

### 1. Pick a tool and color

Choose a tool from the left sidebar (or press its letter key — see [shortcuts](#keyboard-shortcuts)).  
Use the color wheel, hex box, palette, or eyedropper to set your color.

On mobile, use the bottom toolbar for common tools or open the slide-out panel for everything else.

### 2. Draw on the canvas

- **Left-click** (or touch) to draw with the primary color.
- **Right-click** (or **Alt** on mobile) to draw with the secondary color.
- **Scroll** or **pinch** on the canvas area to zoom in and out.
- **Space + drag**, **middle-click drag**, or the **Hand** tool to pan when zoomed in.

### 3. Shapes

For **Line**, **Rectangle**, and **Circle**: click once to start, move the pointer, click again to finish.  
Hold **Shift** while drawing rectangles or circles to fill them instead of drawing only the outline.

### 4. Save your work

- **Auto-save:** The editor saves your current session to the browser automatically.
- **My Art:** Type a name and click **Save** to store the piece in your gallery (see below).
- **Cloud sync (optional):** Sign in with GitHub under My Art to upload gallery pieces to Supabase and open them on other devices.

### 5. Export

Click **Download PNG** (or **Export** on mobile). A dialog shows a preview of your art and asks you to confirm.

- Choose export scale (1×–16×) and **Transparent PNG export** in the sidebar before exporting.
- Click **Download PNG** in the dialog to save the file.
- On mobile, you may get the system share sheet — choose **Save Image** or **Save to Files**.

---

## Keyboard shortcuts

| Key | Action |
|-----|--------|
| `B` | Brush |
| `E` | Eraser |
| `L` | Line |
| `R` | Rectangle |
| `O` | Circle |
| `T` | Replace color |
| `F` | Fill bucket |
| `I` | Eyedropper |
| `H` | Hand (pan) |
| `G` | Toggle grid |
| `X` | Swap primary / secondary color |
| `[` / `]` | Decrease / increase brush size |
| `Shift` | Filled rectangle or circle (while drawing) |
| `Space` + drag | Pan canvas |
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+Y` / `Cmd+Y` | Redo |
| `Ctrl+Shift+Z` / `Cmd+Shift+Z` | Redo (alternate) |
| `Escape` | Close export dialog |

---

## My Art gallery

The **My Art** panel lets you keep multiple named pieces in your browser.

1. Enter a name in the text field.
2. Click **Save** to store the current canvas.
3. Click a thumbnail in the list to load that piece.
4. Click **Delete** on a piece to remove it from the gallery.

**Tips:**

- If you load a piece and save again with the same name, it **updates** that entry.
- Use **+ Save as new piece** to clear the name field and save a copy as a new item.
- The gallery holds up to **40** pieces. Older items may be removed when you exceed the limit.
- **Local storage:** Gallery data lives in **localStorage** for this browser and URL.
- **Cloud sync:** When signed in with GitHub, pieces sync to Supabase. Local saves are kept; cloud adds items from other devices without deleting local work.

---

## Import & export

### Export (Download PNG)

- **Scale:** 1× exports at native pixel size; 4× makes each pixel 4 screen pixels wide (good for sharing without blur).
- **Transparent PNG export:** When checked, empty pixels export as transparent. When unchecked, the background is white.
- A **confirmation dialog** shows a preview before download.

Exported filenames look like: `kixelart-32x32-4x-1234567890.png`

### Import

Click **Import** and choose an image. The image is center-cropped and scaled to your **current canvas size** (e.g. 32×32). Low-opacity pixels become transparent; common import artifacts (grid lines, specks) are cleaned up automatically.

**Note:** Changing canvas size clears the grid and asks for confirmation first.

### Erase All

The red **Erase All** button clears every pixel after a confirmation dialog. This can be undone with **Undo** if you change your mind immediately.

---

## Project structure

Plain HTML, CSS, and ES modules — no bundler. CSS and JS are split into small files.

```
kixelart/
├── index.html              # Page layout and UI markup
├── vercel.json             # Vercel deploy config and security headers
├── README.md
├── css/
│   ├── main.css            # Imports all stylesheets
│   ├── variables.css       # Colors, spacing, theme tokens
│   ├── base.css            # Reset and global styles
│   ├── layout.css          # App layout (header, main, sidebar)
│   ├── components.css      # Buttons, inputs, export modal
│   ├── sidebar.css         # Tools, palette, gallery panels
│   ├── canvas.css          # Canvas area, zoom controls
│   └── mobile.css          # Phone/tablet layout and toolbar
├── js/
│   ├── main.js             # App entry point
│   ├── config.js           # Constants, palette, mobile breakpoint
│   ├── state.js            # Shared application state
│   ├── elements.js         # Cached DOM references
│   ├── history.js          # Undo / redo stack
│   ├── renderer.js         # Canvas render, grid, zoom
│   ├── theme-init.js       # Theme before first paint
│   ├── utils/
│   │   ├── color.js        # Color conversion
│   │   ├── pixels.js       # Pixel grid helpers
│   │   └── security.js     # Input validation, sanitization
│   ├── drawing/
│   │   ├── shapes.js       # Lines, rects, circles, fill
│   │   └── canvas.js       # Grid, flip, rotate, erase
│   ├── color/
│   │   └── picker.js       # Color wheel, palette, tools
│   ├── storage/
│   │   ├── project.js      # Auto-save current session
│   │   └── gallery.js      # My Art save / load / delete
│   ├── io/
│   │   └── files.js        # PNG import, export modal, download
│   ├── input/
│   │   ├── pointer.js      # Mouse, touch, pinch, pen
│   │   └── keyboard.js     # Keyboard shortcuts
│   ├── ui/
│   │   ├── bindings.js     # Desktop control handlers
│   │   ├── mobile.js       # Mobile toolbar and slide-out panel
│   │   └── theme.js        # Light / dark theme toggle
│   └── supabase/
│       ├── client.js       # Supabase client (lazy-loaded CDN)
│       ├── auth.js         # GitHub sign-in
│       ├── gallery-sync.js # Cloud gallery sync
│       └── env.js            # Generated keys (local + Vercel build)
├── scripts/
│   ├── generate-env.js     # Writes js/supabase/env.js on deploy
│   └── test-gallery-*.mjs    # Playwright gallery tests (dev only)
└── supabase/
    └── schema.sql            # Database schema for cloud gallery
```

### Where to change common things

| Goal | File(s) to edit |
|------|------------------|
| Add or change a tool | `js/drawing/shapes.js`, `js/input/pointer.js`, `index.html` |
| Mobile layout or toolbar | `css/mobile.css`, `js/ui/mobile.js`, `index.html` |
| Export / download flow | `js/io/files.js`, `css/components.css`, `index.html` |
| New keyboard shortcut | `js/input/keyboard.js` |
| Default palette or limits | `js/config.js` |
| Gallery behavior | `js/storage/gallery.js`, `js/supabase/gallery-sync.js` |
| Visual styling | Matching file under `css/` |
| New sidebar button | `index.html` + `js/ui/bindings.js` |

---

## For developers

### Requirements

- Any modern browser (Chrome, Firefox, Safari, Edge)
- A local HTTP server for development (see [Quick start](#quick-start))
- **No** npm install or build step for local-only development
- **Node.js** only needed for `scripts/generate-env.js` (Vercel deploy) and optional Playwright tests

### Optional: cloud sync (Supabase)

1. Create a Supabase project and run `supabase/schema.sql`.
2. Enable **GitHub** under Authentication → Providers.
3. Set **Site URL** to your production URL (e.g. `https://kixelart.vercel.app`).
4. Add **Redirect URLs** for production, localhost, and preview wildcards if needed.
5. For local testing with sync, create `.env` (not committed):

   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-or-publishable-key
   ```

   Then run `node scripts/generate-env.js` before starting your local server.

On Vercel, set the same variables in the project dashboard; the build command regenerates `env.js` on each deploy.

### Data storage

| Key / table | Purpose |
|-------------|---------|
| `kixelart-v1` | Current session (canvas, colors, settings) |
| `kixelart-gallery-index` | List of saved gallery item IDs |
| `kixelart-gallery-{id}` | Individual gallery piece data (localStorage) |
| `gallery_items` (Supabase) | Cloud copies when signed in |

Older saves under `pixel-studio-v1` are still loaded for backward compatibility.

### Architecture notes

See **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** for module map, data flow, sync policy, and render pipeline.

- **`state.js`** holds the single source of truth (pixels, colors, tool, zoom, etc.).
- **`renderer.js`** turns pixel data into what you see on screen.
- **`history.js`** snapshots pixel grids for undo/redo.
- Drawing uses **pointer capture** and line interpolation so fast strokes don’t leave gaps.
- **`MOBILE_MEDIA_QUERY`** in `config.js` is shared by CSS and JS for consistent mobile behavior.

### Testing

Gallery sync tests live under `scripts/` and use Playwright (`npx playwright` if installed). They are for development — not required to run the app.

### Contributing

1. Fork or clone the repo.
2. Run a local server and test in the browser (including mobile device mode or a phone on the same network).
3. Keep edits focused — match existing file layout and naming.
4. Open a pull request with a short description of what you changed and why.

---

## License

No license file is included yet. If you fork or reuse this project, check with the repository owner about terms of use.

---

Made with **Kixelart** — happy pixel pushing.
