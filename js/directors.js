"use strict";
// TASK D06 — Directors Cards owns this file (about.html only).

document.querySelectorAll(".director-card__toggle").forEach((toggle) => {
  const back = document.getElementById(toggle.getAttribute("aria-controls"));
  const front = back && back.parentElement.querySelector(".director-card__front");
  if (!back || !front) return;
  const name = back.querySelector(".director-card__back-name").textContent;

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", (open ? "Show less about " : "Show more about ") + name);
    back.hidden = !open;
    front.hidden = open;
  });
});
