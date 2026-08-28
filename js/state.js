/**
 * Single source of truth for runtime application state.
 * Mutate fields directly; call render/scheduleSave after pixel changes.
 * @module state
 */
import { DEFAULT_PALETTE } from "./config.js";

/** @typedef {{ x: number, y: number }} Point */

/**
 * Global application state. Not reactive — modules re-read after mutations.
 * @type {object}
 */
export const state = {
  // --- canvas ---
  /** @type {16|32|64|128} */
  gridSize: 32,
  /** @type {(string|null)[][]} null = transparent */
  pixels: [],
  currentColor: "#4a8f65",
  secondaryColor: "#8b6914",
  currentTool: "brush",
  brushSize: 1,
  /** CSS pixels per canvas pixel */
  zoom: 16,
  showGrid: true,
  mirrorX: false,
  mirrorY: false,
  exportTransparent: true,
  palette: [...DEFAULT_PALETTE],
  recentColors: [],
  /** Gallery piece id currently loaded on canvas, if any */
  activeGalleryId: null,

  // --- pointer / touch interaction ---
  isDrawing: false,
  spaceHeld: false,
  shiftHeld: false,
  lastPixel: null,
  activePointerId: null,
  /** @type {null|"draw"|"shape"|"pan"|"pinch"} */
  interactionMode: null,
  panStart: { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 },
  shapeStart: null,
  useSecondaryColor: false,
  strokeStarted: false,
  drawRaf: null,
  eraseConfirmOpen: false,
  /** Mobile toolbar: next stroke uses secondary color */
  mobileSecondaryMode: false,
  pinchStartDistance: 0,
  pinchStartZoom: 16,

  // --- Supabase auth ---
  authUser: null,

  // --- color wheel HSV (0–1) ---
  wheelHue: 0,
  wheelSat: 1,
  wheelBright: 1,

  // --- undo stack ---
  history: [],
  historyIndex: -1,
  saveTimeout: null,
};
