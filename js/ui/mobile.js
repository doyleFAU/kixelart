/**
 * Mobile layout: bottom toolbar, slide-out sidebar, pinch-zoom hooks.
 * @module ui/mobile
 */
import { MOBILE_MEDIA_QUERY } from "../config.js";
import { state } from "../state.js";
import { selectTool } from "../color/picker.js";
import { undo } from "../history.js";
import { fitZoom, render } from "../renderer.js";
import { scheduleSave } from "../storage/project.js";

export function isMobileLayout() {
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function syncMobileToolButtons() {
  document.querySelectorAll(".mobile-tool-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tool === state.currentTool);
  });
}

export function syncMobileColorSwatch() {
  const swatch = document.getElementById("mobile-color-swatch");
  if (swatch) swatch.style.background = state.currentColor;
}

function setSidebarOpen(open) {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const toggle = document.getElementById("btn-mobile-panel");
  if (!sidebar || !backdrop) return;

  sidebar.classList.toggle("is-open", open);
  backdrop.classList.toggle("is-open", open);
  backdrop.hidden = !open;
  document.body.classList.toggle("sidebar-open", open);
  if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
}

function closeSidebar() {
  setSidebarOpen(false);
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  setSidebarOpen(!sidebar?.classList.contains("is-open"));
}

export function bindMobileUI() {
  const panelBtn = document.getElementById("btn-mobile-panel");
  const backdrop = document.getElementById("sidebar-backdrop");
  const closeBtn = document.getElementById("btn-sidebar-close");
  const colorBtn = document.getElementById("mobile-color-btn");
  const undoBtn = document.getElementById("btn-mobile-undo");
  const secondaryBtn = document.getElementById("btn-mobile-secondary");

  panelBtn?.addEventListener("click", toggleSidebar);
  backdrop?.addEventListener("click", closeSidebar);
  closeBtn?.addEventListener("click", closeSidebar);

  document.querySelectorAll(".mobile-tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectTool(btn.dataset.tool);
      syncMobileToolButtons();
      closeSidebar();
    });
  });

  colorBtn?.addEventListener("click", () => {
    setSidebarOpen(true);
    document.querySelector(".color-wheel-wrap")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  undoBtn?.addEventListener("click", () => {
    if (undo()) {
      render();
      scheduleSave();
    }
  });

  secondaryBtn?.addEventListener("click", () => {
    state.mobileSecondaryMode = !state.mobileSecondaryMode;
    secondaryBtn.setAttribute("aria-pressed", state.mobileSecondaryMode ? "true" : "false");
    secondaryBtn.classList.toggle("active", state.mobileSecondaryMode);
  });

  document.getElementById("sidebar")?.addEventListener("click", (e) => {
    if (
      e.target.closest(
        ".palette-swatch, #btn-save-art, .gallery-item, .tool-btn, .size-btn, #btn-add-color"
      )
    ) {
      closeSidebar();
    }
  });

  window.matchMedia(MOBILE_MEDIA_QUERY).addEventListener("change", () => {
    closeSidebar();
    fitZoom();
  });

  window.addEventListener("orientationchange", () => {
    setTimeout(fitZoom, 150);
  });

  syncMobileToolButtons();
  syncMobileColorSwatch();
  requestAnimationFrame(fitZoom);
}
