/* =========================================================
   Mohamed Id irrami — Portfolio
   js/ui.js · navbar behaviour, mobile menu, scroll reveals
   ========================================================= */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let revealObserver = null;

/* ---------- 1. Scroll reveals ---------- */

function getRevealObserver() {
  if (revealObserver || !('IntersectionObserver' in window)) return revealObserver;

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  return revealObserver;
}

/**
 * Watch every [data-reveal] element inside `root` and add "is-visible" once it enters the viewport.
 * Safe to call many times (after a view change or after re-rendering a grid).
 */
export function observeReveals(root = document) {
  const elements = root.querySelectorAll('[data-reveal]:not(.is-visible)');
  const observer = getRevealObserver();

  elements.forEach((element) => {
    if (prefersReducedMotion.matches || !observer) {
      element.classList.add('is-visible');
    } else {
      observer.observe(element);
    }
  });
}

/* ---------- 2. Header behaviour ---------- */

function initHeader() {
  const header = document.getElementById('site-header');
  const glow = document.querySelector('.hero-glow');
  if (!header) return;

  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;
    header.classList.toggle('is-scrolled', scrollY > 24);

    // Subtle parallax on the hero glow (disabled with reduced motion)
    if (glow && !prefersReducedMotion.matches && scrollY < window.innerHeight * 1.2) {
      glow.style.transform = `translate3d(0, ${scrollY * 0.12}px, 0)`;
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );

  update();
}

/* ---------- 3. Mobile menu ---------- */

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenuState(isOpen) {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  mobileMenu.classList.toggle('is-open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('menu-open', isOpen);
}

export function closeMobileMenu() {
  setMenuState(false);
}

function initMobileMenu() {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener('click', () => {
    setMenuState(!mobileMenu.classList.contains('is-open'));
  });

  // Close when a link inside the menu is clicked
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMobileMenu();
  });

  // Close with the Escape key
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });

  // Close automatically when the screen becomes large
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) closeMobileMenu();
  });
}

/* ---------- 4. Small extras ---------- */

function initFooterYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- 5. Public init ---------- */

export function initUI() {
  // Enables the reveal styles in style.css (content stays visible if JavaScript fails)
  document.documentElement.classList.add('js');

  initHeader();
  initMobileMenu();
  initFooterYear();
}