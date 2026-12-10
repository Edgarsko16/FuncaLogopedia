const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", (event) => {
  let firstInvalid = null;
  contactForm.querySelectorAll("[required]").forEach((field) => {
    const error = document.querySelector(`#${field.id}-error`);
    let message = "";
    if (!field.checked && field.type === "checkbox") message = "Debes aceptar la información de privacidad para enviar la solicitud.";
    else if (!field.value.trim()) message = "Completa este campo.";
    if (field.id === "contacto-dato" && field.value.trim()) {
      const value = field.value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const validPhone = (value.match(/\d/g) || []).length >= 6;
      if (!validEmail && !validPhone) message = "Escribe un correo válido o un teléfono con al menos seis cifras.";
    }
    if (error) error.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (message && !firstInvalid) firstInvalid = field;
  });
  if (firstInvalid) {
    event.preventDefault();
    firstInvalid.focus();
  }
});

contactForm.addEventListener("input", (event) => {
  const field = event.target;
  const error = field.id && document.querySelector(`#${field.id}-error`);
  if (error) error.textContent = "";
  if (field.id) field.removeAttribute("aria-invalid");
});
contactForm.addEventListener("change", (event) => {
  const field = event.target;
  const error = field.id && document.querySelector(`#${field.id}-error`);
  if (error) error.textContent = "";
  if (field.id) field.removeAttribute("aria-invalid");
});
