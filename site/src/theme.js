// Runs before the page is drawn: a theme chosen with the button wins over the system's.
try {
  var t = localStorage.getItem("driftforge-theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
} catch (e) { /* private mode: follow the system */ }
