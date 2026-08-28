/**
 * Application-wide constants: storage keys, limits, default palette, zoom bounds.
 * @module config
 */

/** Stored in pixels[y][x]; `null` means transparent (eraser). */
export const ERASER_COLOR = null;

/** Maximum undo/redo snapshots kept in memory. */
export const MAX_HISTORY = 50;

/** Recent color swatches shown in the sidebar. */
export const MAX_RECENT = 12;

/** My Art gallery item cap (localStorage). */
export const MAX_GALLERY_ITEMS = 40;

/** localStorage key for the active editing session. */
export const STORAGE_KEY = "kixelart-v1";

/** Previous app name; loaded once for migration. */
export const LEGACY_STORAGE_KEY = "pixel-studio-v1";

/** localStorage key for gallery index array. */
export const GALLERY_INDEX_KEY = "kixelart-gallery-index";

/** Prefix for per-item gallery payloads in localStorage. */
export const GALLERY_ITEM_PREFIX = "kixelart-gallery-";

/** localStorage key for light/dark theme preference. */
export const THEME_STORAGE_KEY = "kixelart-theme";

/** Default swatches for new projects. */
export const DEFAULT_PALETTE = [
  "#000000", "#f5f0e1", "#c47058", "#c4a858", "#d4b896", "#8b6914",
  "#4a8f65", "#72c19a", "#2d5a3d", "#5c7a6a", "#5c4a32", "#8b7355",
  "#c0c0c0", "#808080", "#404040", "#a8c4a0", "#6a9e78", "#4d5e52",
  "#e8d4b8", "#b8956a", "#7ec4a0", "#2c3e30", "#1a211c", "#3d6b4f",
  "#deb887", "#d2691e", "#228b22", "#006400", "#4a3728", "#6b5344",
];

/** Minimum zoom (CSS px per canvas pixel). */
export const ZOOM_MIN = 4;

/** Maximum zoom. */
export const ZOOM_MAX = 64;

/** "1:1" zoom button target (CSS px per canvas pixel). */
export const ZOOM_ACTUAL = 16;

/**
 * Match media query shared by CSS (`mobile.css`) and JS layout helpers.
 * Covers portrait phones, landscape phones, and short viewports.
 */
export const MOBILE_MEDIA_QUERY =
  "(max-width: 768px), (max-height: 500px) and (max-width: 960px)";
