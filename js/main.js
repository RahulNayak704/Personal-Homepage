import { renderFootball } from "./football.js";
import { initLeagueTable } from "./league-table.js";

function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    const now = new Date();
    const currentYear = now.getFullYear();
    yearEl.textContent = String(currentYear);
  }
}

function initFootball() {
  const container = document.getElementById("football");
  if (container) {
    renderFootball(container);
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      });
    }
  });
}

(function init() {
  initFooterYear();
  initFootball();
  initSmoothScroll();
  initLeagueTable();
})();
