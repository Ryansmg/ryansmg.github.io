(() => {
  const picker = document.getElementById("theme-picker");
  const root = document.documentElement;
  const key = "minguu-theme";

  function apply(value) {
    if (value === "light" || value === "dark") {
      root.dataset.theme = value;
      picker.value = value;
    } else {
      delete root.dataset.theme;
      picker.value = "system";
    }
  }

  // The picker also works when browser storage is unavailable.
  try { apply(localStorage.getItem(key)); } catch { apply("system"); }
  picker.closest("label").hidden = false;

  picker.addEventListener("change", () => {
    apply(picker.value);
    try {
      if (picker.value === "system") localStorage.removeItem(key);
      else localStorage.setItem(key, picker.value);
    } catch {}
  });

  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
})();
