// Portfolio Maxime Barbier : menu mobile, thème, filtres de projets, lien actif.
// Le site reste entièrement lisible sans JavaScript.

(function () {
  "use strict";

  // ----- Menu mobile -----
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu");
  const label = toggle.querySelector(".visually-hidden");

  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Fermer le menu" : "Ouvrir le menu";
  }
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  // ----- Thème clair / sombre -----
  const root = document.documentElement;
  const themeBtn = document.querySelector(".theme-toggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : prefersDark.matches;
  }
  function syncThemeButton() { themeBtn.setAttribute("aria-pressed", String(isDark())); }
  themeBtn.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    syncThemeButton();
  });
  prefersDark.addEventListener("change", syncThemeButton);
  syncThemeButton();

  // ----- Filtres de projets -----
  const filters = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  const status = document.getElementById("filtre-statut");

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let shown = 0;
      projects.forEach((p) => {
        const visible = f === "all" || p.dataset.bloc === f;
        p.hidden = !visible;
        if (visible) shown += 1;
      });
      status.textContent = shown + " projet" + (shown > 1 ? "s" : "") + " affiché" + (shown > 1 ? "s" : "");
    });
  });

  // ----- Lien actif dans le menu -----
  const links = [...document.querySelectorAll(".nav__list a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => obs.observe(s));
  }
})();
