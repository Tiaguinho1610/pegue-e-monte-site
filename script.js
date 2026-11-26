const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const topbar = document.querySelector('.topbar');

function closeMenu() {
  nav.classList.remove('open');
  toggle.classList.remove('active');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
  document.body.classList.remove('menu-open');
}

toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.classList.toggle('active', opened);
  toggle.setAttribute('aria-expanded', String(opened));
  toggle.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
  document.body.classList.toggle('menu-open', opened);
});

document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 800) closeMenu();
});

const updateTopbar = () => topbar.classList.toggle('scrolled', window.scrollY > 12);
updateTopbar();
window.addEventListener('scroll', updateTopbar, { passive: true });

const menuLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const sections = menuLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(entries => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  menuLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${visible.target.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-30% 0px -60%', threshold: [0.01, 0.25] });

sections.forEach(section => sectionObserver.observe(section));
document.getElementById('year').textContent = new Date().getFullYear();
