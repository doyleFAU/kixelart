/**
 * Apply saved theme before first paint to avoid a flash of the wrong theme.
 * Must stay a classic script in index.html (runs before CSS loads).
 */
(function () {
  var theme = localStorage.getItem("kixelart-theme");
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
