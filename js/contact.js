"use strict";
// TASK D08 — Contact Form owns this file (contact.html only).
// UI validation only: there is no backend, so the form never claims a message was sent.

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  const status = contactForm.querySelector(".contact-form__status");
  const requiredFields = contactForm.querySelectorAll("[required]");

  const getErrorMessage = (field) => {
    if (field.validity.valueMissing) return "This field is required";
    if (field.validity.typeMismatch) return "Please use a valid email address";
    return "";
  };

  const showFieldState = (field) => {
    const wrapper = field.closest(".contact-form__field");
    const error = document.getElementById(`${field.id}-error`);
    const message = getErrorMessage(field);

    wrapper.classList.toggle("is-invalid", message !== "");
    field.setAttribute("aria-invalid", String(message !== ""));
    error.textContent = message;
    error.hidden = message === "";

    return message === "";
  };

  requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") showFieldState(field);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const invalidFields = [...requiredFields].filter((field) => !showFieldState(field));

    if (invalidFields.length > 0) {
      status.textContent = "";
      invalidFields[0].focus();
      return;
    }

    status.textContent = "Thanks! This is a demo form, so your message was not sent.";
    contactForm.reset();
  });
}
