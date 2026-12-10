// M-09.1 · Cabecera flotante: menú desplegable en pantallas estrechas,
// sombra al desplazarse y sección activa en la navegación.
// Independiente de script.js: no toca los juegos ni el audio.
(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principal");
  if (!header || !toggle || !menu) return;

  const compact = window.matchMedia("(max-width: 980px)");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

  function openMenu() {
    toggle.setAttribute("aria-expanded", "true");
    menu.classList.add("is-open");
    document.documentElement.classList.add("menu-open");
  }

  function closeMenu({ returnFocus = false } = {}) {
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
    document.documentElement.classList.remove("menu-open");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => (isOpen() ? closeMenu({ returnFocus: true }) : openMenu()));

  // Escape cierra y devuelve el foco al botón
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) closeMenu({ returnFocus: true });
  });

  // Elegir un enlace cierra el menú
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a") && isOpen()) closeMenu();
  });

  // Clic fuera de la cabecera o foco que sale del menú
  document.addEventListener("click", (event) => {
    if (isOpen() && !header.contains(event.target)) closeMenu();
  });
  header.addEventListener("focusout", (event) => {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu();
  });

  // Al pasar a escritorio, el menú deja de ser desplegable
  compact.addEventListener("change", (event) => {
    if (!event.matches && isOpen()) closeMenu();
  });

  // Sombra progresiva: la píldora se eleva al desplazarse
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Sección activa: aria-current en el enlace de la sección visible
  const links = [...menu.querySelectorAll(".nav-list a[href^='#']")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
      const current = sections.find((s) => visible.get(s.id));
      for (const a of links) {
        if (current && a.getAttribute("href") === `#${current.id}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      }
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => observer.observe(s));
  }
})();
