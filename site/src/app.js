// Driftforge site: the theme button, the running hero picture, the belt that moves as the page
// scrolls, the two-looks slider, and the newest build read from the releases repository.
(() => {
  "use strict";

  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const VERSION_URL = "https://raw.githubusercontent.com/awislocki/driftforge-releases/main/version.json";

  // Theme: follows the system until the button is used, then remembers the choice.
  const themeBtn = document.querySelector(".theme");
  const lightSystem = matchMedia("(prefers-color-scheme: light)");
  const theme = () => root.dataset.theme || (lightSystem.matches ? "light" : "dark");
  const paintTheme = () => {
    const next = theme() === "dark" ? "light" : "dark";
    themeBtn.textContent = next === "light" ? "Light" : "Dark";
    themeBtn.setAttribute("aria-label", `Switch to the ${next} theme`);
  };
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = theme() === "dark" ? "light" : "dark";
      try { localStorage.setItem("driftforge-theme", root.dataset.theme); } catch (e) { /* private mode */ }
      paintTheme();
    });
    lightSystem.addEventListener("change", paintTheme);
    paintTheme();
  }

  // Hero: the still first, then the running loop once it has loaded (never with reduced motion
  // or a data saver on). The button under it stops and starts the loop.
  const hero = document.getElementById("hero-img");
  const loopBtn = document.querySelector(".loop-toggle");
  const saver = navigator.connection && navigator.connection.saveData;
  if (hero && hero.dataset.loop && !still.matches && !saver) {
    const stillSrc = hero.src;
    const loop = new Image();
    loop.onload = () => {
      hero.src = loop.src;
      if (!loopBtn) return;
      loopBtn.hidden = false;
      loopBtn.addEventListener("click", () => {
        const running = loopBtn.textContent === "Pause";
        hero.src = running ? stillSrc : loop.src;
        loopBtn.textContent = running ? "Play" : "Pause";
      });
    };
    loop.src = hero.dataset.loop;
  }

  // The belt moves only as the page scrolls: one element's transform, at most once a frame.
  const run = document.querySelector(".belt-run");
  if (run && !still.matches) {
    const TILE = 560;
    let queued = false;
    const place = () => {
      queued = false;
      const y = (window.scrollY * 0.45) % TILE;
      run.style.transform = `translate3d(0, ${(y - TILE).toFixed(1)}px, 0)`;
    };
    addEventListener("scroll", () => {
      if (!queued) { queued = true; requestAnimationFrame(place); }
    }, { passive: true });
    place();
  }

  // Two looks: the range input is the control (mouse, touch and arrow keys); it sets how much
  // of the pixel picture shows.
  for (const frameEl of document.querySelectorAll(".compare-frame")) {
    const range = frameEl.querySelector(".compare-range");
    const set = () => frameEl.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", set);
    set();
  }

  // The newest build's number, size and changes. The page already
  // says what was true when it was made, so a failed request changes nothing.
  const megabytes = (bytes) => Math.round(bytes / 1048576);
  const longDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  function showBuild(v) {
    const first = document.getElementById("build-note");
    const second = document.getElementById("build-note-2");
    if (first) first.textContent = `Build ${v.build}, ${megabytes(v.size)} MB. Windows 10 or later.`;
    if (second) second.textContent = `Build ${v.build}, ${megabytes(v.size)} MB. One file, nothing to install.`;
  }

  function showNotes(notes) {
    const list = document.getElementById("builds");
    if (!list || !Array.isArray(notes) || !notes.length) return;
    const made = notes.slice(0, 1).map((n) => {
      const li = document.createElement("li");
      const h = document.createElement("h3");
      h.textContent = `Build ${n.build} `;
      const time = document.createElement("time");
      time.dateTime = n.date;
      time.textContent = longDate(n.date);
      h.append(time);
      const ul = document.createElement("ul");
      for (const item of n.items || []) {
        const row = document.createElement("li");
        row.textContent = String(item).replace(/^[-\s]+/, "");
        ul.append(row);
      }
      li.append(h, ul);
      return li;
    });
    list.replaceChildren(...made);
  }

  fetch(VERSION_URL)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((v) => {
      if (Number.isFinite(v.build) && Number.isFinite(v.size)) showBuild(v);
      showNotes(v.notes);
    })
    .catch(() => { /* the page keeps what it was made with */ });
})();
