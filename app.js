const header = document.querySelector('[data-header]');
const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');
const navLinks = [...document.querySelectorAll('.primary-nav a')];
const tabs = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const productStatus = document.querySelector('[data-product-status]');
const progress = document.querySelector('[data-progress]');
const backToTop = document.querySelector('[data-back-to-top]');

document.body.classList.add('is-enhanced');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 8);
updateHeader();
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? (window.scrollY / max) * 100 : 0;
  progress.style.width = `${value}%`;
  backToTop.classList.toggle('visible', window.scrollY > 600);
};

window.addEventListener('scroll', () => {
  updateHeader();
  updateProgress();
}, { passive: true });
updateProgress();

toggle?.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  menu.classList.toggle('open', !isOpen);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  toggle?.setAttribute('aria-expanded', 'false');
  menu?.classList.remove('open');
}));

const selectTab = (tab) => {
  const target = tab.dataset.tab;
  tabs.forEach((button) => button.setAttribute('aria-selected', String(button === tab)));
  panels.forEach((panel) => {
    const isActive = panel.dataset.panel === target;
    panel.hidden = !isActive;
    panel.classList.toggle('active', isActive);
  });
  const count = document.querySelectorAll(`[data-panel="${target}"] .product-card`).length;
  productStatus.textContent = `${tab.textContent} collection selected: ${count} bottle pack${count === 1 ? '' : 's'}.`;
};

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabs.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    selectTab(tabs[nextIndex]);
  });
});

const sections = navLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter(({ section }) => section);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sections.forEach(({ link, section }) => link.classList.toggle('active', section === entry.target));
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(({ section }) => observer.observe(section));

const reveals = document.querySelectorAll('.section, .delivery-section, .contact-section');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

reveals.forEach((item) => revealObserver.observe(item));

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
