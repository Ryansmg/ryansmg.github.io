(() => {
  const key = "minguu-theme";
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = null;
  let button;

  function storedTheme() {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function render() {
    const manual = preference === "light" || preference === "dark";
    const theme = manual ? preference : (system.matches ? "dark" : "light");
    root.dataset.theme = theme;
    if (button) {
      const label = theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환";
      button.setAttribute("aria-label", label);
      button.title = label;
    }
  }

  preference = storedTheme();
  render();
  system.addEventListener("change", render);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      preference = storedTheme();
      render();
    }
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) {
      preference = storedTheme();
      render();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    button = document.getElementById("theme-toggle");
    render();
    button.hidden = false;
    button.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      render();
      try { localStorage.setItem(key, preference); } catch {}
    });
  });
})();
