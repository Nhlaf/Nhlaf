"use strict";

// The published portfolio is intentionally static: no localhost API or visitor data collection.
const navToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
