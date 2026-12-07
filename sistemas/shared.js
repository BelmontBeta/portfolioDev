// =============================================
// shared.js — menu e navbar das páginas de inspirações
// =============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    ticking = false;
  });
}, { passive: true });

function setMenu(open) {
  hamburger.classList.toggle('active', open);
  navLinks.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => setMenu(false)));
}
