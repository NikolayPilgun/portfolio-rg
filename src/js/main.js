import '../scss/style.scss';

const burger = document.getElementById('burger');
const menu = document.getElementById('nav');
const overlay = document.querySelector('[data-overlay]');
const main = document.querySelector('main');
const desktopQuery = window.matchMedia('(min-width: 768px)');

if (burger && menu) {
  const focusableSelector =
    'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

  const getFocusable = () => [burger, ...menu.querySelectorAll(focusableSelector)];
  const isOpen = () => document.body.classList.contains('is-menu-open');

  const openMenu = () => {
    document.body.classList.add('is-menu-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    menu.removeAttribute('inert');
    if (main) main.setAttribute('inert', '');

    const first = menu.querySelector(focusableSelector);
    if (first) first.focus();
  };

  const closeMenu = ({ returnFocus = false } = {}) => {
    document.body.classList.remove('is-menu-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    menu.setAttribute('inert', '');
    if (main) main.removeAttribute('inert');

    if (returnFocus) burger.focus();
  };

  const sync = () => {
    if (desktopQuery.matches) {
      closeMenu();
    } else if (!isOpen()) {
      menu.setAttribute('inert', '');
    }
  };
  sync();
  desktopQuery.addEventListener('change', sync);

  burger.addEventListener('click', () => {
    isOpen() ? closeMenu({ returnFocus: true }) : openMenu();
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  if (overlay) {
    overlay.addEventListener('click', () => closeMenu({ returnFocus: true }));
  }

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;

    if (e.key === 'Escape') {
      closeMenu({ returnFocus: true });
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
import { initContactForm } from './contact-form';

initContactForm();
