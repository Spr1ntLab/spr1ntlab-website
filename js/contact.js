"use strict";

// D08 – Reusable contact form validation.
// Demo only: no backend or email submission.

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.noValidate = true;

  const fields = [...contactForm.querySelectorAll("input, textarea")];

  const feedback = document.createElement("p");
  feedback.className = "contact-form__feedback";
  feedback.setAttribute("role", "status");
  contactForm.append(feedback);

  function validateField(field, showRequired = false) {
    const value = field.value.trim();
    const isRequired = field.required;
    const isEmpty = value === "";

    const hasError =
      (!isEmpty && !field.validity.valid) ||
      (isRequired && isEmpty && showRequired);

    let error = document.getElementById(`${field.id}-error`);

    // Reuse the existing email error element.
    if (field.id === "contact-email") {
      error = document.getElementById("contact-email-error");
    }

    if (!error) {
      error = document.createElement("p");
      error.id = `${field.id}-error`;
      error.className = "contact-form__email-error";
      error.hidden = true;
      field.after(error);
    }

    if (!field.hasAttribute("aria-describedby")) {
      field.setAttribute("aria-describedby", error.id);
    }

    error.textContent = isEmpty
      ? "This field is required"
      : "Please enter a valid value.";

    if (field.type === "email" && !isEmpty) {
      error.textContent = "Please enter a valid email address.";
    }

    error.hidden = !hasError;
    field.setAttribute("aria-invalid", String(hasError));

    return !hasError;
  }

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      validateField(field, field.dataset.touched === "true");
      feedback.textContent = "";
    });

    field.addEventListener("blur", () => {
      field.dataset.touched = "true";
      validateField(field, true);
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach((field) => {
      field.dataset.touched = "true";

      if (!validateField(field, true) && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      feedback.textContent = "";
      firstInvalid.focus();
      return;
    }

    feedback.style.color = "#ffffff";
    feedback.textContent =
      "Demo only: your message has not been sent.";
  });
}
