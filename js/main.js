/**
 * Kixelart application entry point.
 *
 * Boot order: DOM cache → restore session → bind input/UI → auth → first paint.
 * @module main
 */
import { initElements } from "./elements.js";
import { loadProject } from "./storage/project.js";
import { renderGallery, initGalleryUI } from "./storage/gallery.js";
import { createGrid } from "./drawing/canvas.js";
import {
  drawColorWheel,
  setColor,
  renderPalette,
  renderRecentColors,
  bindColorWheel,
} from "./color/picker.js";
import { fitZoom, updateCursorMode } from "./renderer.js";
import { bindPointerInput } from "./input/pointer.js";
import { bindKeyboard } from "./input/keyboard.js";
import { bindFileIO } from "./io/files.js";
import { bindUI, restoreGallerySelection } from "./ui/bindings.js";
import { bindTheme } from "./ui/theme.js";
import { bindMobileUI } from "./ui/mobile.js";
import { initAuth } from "./supabase/auth.js";
import { state } from "./state.js";
import { el } from "./elements.js";

/** Initialize the editor: load saved work or create a default 32×32 canvas. */
async function init() {
  initElements();
  drawColorWheel();

  const restored = loadProject();
  if (!restored) {
    createGrid(32);
    setColor("#4a8f65");
    el.secondaryColor.style.background = state.secondaryColor;
    renderPalette();
    renderRecentColors();
  } else {
    restoreGallerySelection();
  }

  bindColorWheel();
  bindPointerInput();
  bindKeyboard();
  bindFileIO();
  bindUI();
  bindTheme();
  bindMobileUI();
  initGalleryUI();
  await initAuth();

  updateCursorMode();
  renderGallery();
  fitZoom();
}

init();
