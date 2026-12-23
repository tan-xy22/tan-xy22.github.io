const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const themeSettings = ["system", "light", "dark"];
let preference = "system";
try {
  const stored = localStorage.getItem("color-theme");
  if (themeSettings.includes(stored)) preference = stored;
} catch {}

function applyTheme() {
  const theme = preference === "system" ? (systemTheme.matches ? "dark" : "light") : preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themeSetting = preference;
  const button = document.getElementById("light-toggle");
  if (button) button.title = "Change color theme (" + preference + ")";
}
applyTheme();
systemTheme.addEventListener("change", applyTheme);

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("light-toggle");
  button.addEventListener("click", () => {
    preference = themeSettings[(themeSettings.indexOf(preference) + 1) % themeSettings.length];
    try { localStorage.setItem("color-theme", preference); } catch {}
    applyTheme();
  });
  applyTheme();
});
