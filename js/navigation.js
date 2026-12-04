"use strict";

// TASK M01 — Mobile Navigation
// Navigation structure: .site-nav__toggle, .site-nav__close,
// .site-nav__panel, .site-nav__overlay.

const nav = document.querySelector(".site-nav");
const toggle = nav.querySelector(".site-nav__toggle");
const closeButton = nav.querySelector(".site-nav__close");
const panel = nav.querySelector(".site-nav__panel");
const overlay = nav.querySelector(".site-nav__overlay");

const mobileBreakpoint = window.matchMedia("(max-width: 767px)");

// Background elements for accessibility isolation
const backgroundElements = document.querySelectorAll(
  ".site-nav__logo, .site-nav__toggle, main, .site-cta, .site-footer"
);

// Enable or disable background interaction
function setBackgroundInert(isInert) {
  backgroundElements.forEach((element) => {
    element.inert = isInert;
  });
}

// Open mobile menu
function openMenu() {
  if (!mobileBreakpoint.matches) return;

  nav.classList.add("is-open");
  document.body.style.overflow = "hidden";

  toggle.setAttribute("aria-expanded", "true");
  closeButton.focus();

  setBackgroundInert(true);
}

// Close mobile menu
function closeMenu() {
  setBackgroundInert(false);

  nav.classList.remove("is-open");
  document.body.style.overflow = "";

  toggle.setAttribute("aria-expanded", "false");

  if (mobileBreakpoint.matches) {
    toggle.focus();
  }
}

// Open and close controls
toggle.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

// Handle Escape and keep keyboard focus inside the mobile menu
document.addEventListener("keydown", (event) => {
  if (!mobileBreakpoint.matches || !nav.classList.contains("is-open")) {
    return;
  }

  // Close menu with Escape
  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu();
    return;
  }

  // Focus Trap
  if (event.key === "Tab") {
    const focusableElements = panel.querySelectorAll("button, a[href]");
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!panel.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? lastElement : firstElement).focus();
    } else if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

// Close menu when a navigation link is selected
panel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) {
      closeMenu();
    }
  });
});

// Reset menu when switching to Desktop
mobileBreakpoint.addEventListener("change", (event) => {
  if (!event.matches && nav.classList.contains("is-open")) {
    closeMenu();
  }
});