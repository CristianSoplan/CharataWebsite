/* =========================================
   PORTFOLIO DE CRISTIAN SOPLAN
   Archivo: js/script.js
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const yearElement = document.getElementById("current-year");

  // Actualizar automáticamente el año del copyright.
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Si no existe el menú, no continuar.
  if (!menuButton || !navLinks) {
    return;
  }

  // Cerrar el menú móvil.
  const closeMenu = () => {
    navLinks.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");

    menuButton.innerHTML =
      '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };

  // Abrir y cerrar el menú.
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  // Cerrar el menú cuando se selecciona una sección.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cerrar el menú si se cambia a una pantalla grande.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });

  // Cerrar el menú con la tecla Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
});