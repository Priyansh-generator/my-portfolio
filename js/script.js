// Everything runs after the HTML is parsed, because index.html loads this file with "defer".

// ---------- Element references ----------
const header = document.querySelector('.site-header');
const toggleButton = document.querySelector('.nav__toggle');
const menu = document.querySelector('#nav-menu');
const menuLinks = document.querySelectorAll('.nav__menu a');
const sections = document.querySelectorAll('main section[id]');

// ---------- Mobile menu ----------
function setMenuOpen(isOpen) {
  menu.classList.toggle('is-open', isOpen);
  // aria-expanded tells screen readers whether the menu is open
  toggleButton.setAttribute('aria-expanded', String(isOpen));
}

toggleButton.addEventListener('click', () => {
  const isOpen = toggleButton.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

// Close the menu after choosing a link, and when Escape is pressed
menuLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

// ---------- Header border appears after scrolling ----------
function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ---------- Highlight the nav link of the section on screen ----------
// IntersectionObserver tells us when a section enters the middle band of the viewport.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      menuLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);
sections.forEach((section) => observer.observe(section));

// ---------- Footer year ----------
document.querySelector('#year').textContent = new Date().getFullYear();