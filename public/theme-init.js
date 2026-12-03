(function initTheme() {
  try {
    var stored = localStorage.getItem("vite-ui-theme") || "system";
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var resolved =
      stored === "dark" || (stored === "system" && prefersDark)
        ? "dark"
        : "light";
    var root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolved);
    root.style.colorScheme = resolved;
  } catch (_e) {
    // Ignore storage or matchMedia errors.
  }
})();
