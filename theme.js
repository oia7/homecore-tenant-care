(() => {
  const root = document.documentElement;
  const storageKey = "homecore-theme";
  try {
    if (localStorage.getItem(storageKey) === "dark") root.dataset.theme = "dark";
  } catch {
    // Private browsing can restrict storage.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("[data-theme-toggle]");
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (!toggle) return;

    const update = () => {
      const dark = root.dataset.theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      themeColor?.setAttribute("content", dark ? "#101628" : "#f9faff");
    };

    toggle.hidden = false;
    update();
    toggle.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      update();
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // The current page still updates without storage.
      }
    });
  });
})();
