/* Apply the browser preference before styles load, independently of learner progress. */
(function () {
  'use strict';
  const key = 'ged.theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  try { preference = localStorage.getItem(key); } catch { /* Storage may be blocked. */ }

  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('themeBtn');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  applyTheme();
  system.addEventListener('change', applyTheme);
  window.addEventListener('storage', function (event) {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    applyTheme();
  });
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme();
    document.getElementById('themeBtn').addEventListener('click', function () {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try { localStorage.setItem(key, preference); } catch { /* Keep the change for this visit. */ }
    });
  });
})();
