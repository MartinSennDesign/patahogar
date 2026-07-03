// main.js — Punto de entrada de la app PataHogar

document.addEventListener('DOMContentLoaded', () => {
  cargarPerros();
  inicializarNavMobile();
});

// Menu hamburger para mobile
function inicializarNavMobile() {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Cerrar menu al hacer click en un link
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
