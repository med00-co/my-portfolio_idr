/* =========================================================
   Mohamed Id irrami — Portfolio
   js/main.js · routing, project rendering, filters, details
   ========================================================= */

import { projects } from './data/projects.js';
import { initUI, observeReveals, closeMobileMenu } from './ui.js';

/* ---------- 1. Configuration ---------- */

const SITE_NAME = 'Mohamed Id irrami';
const DEFAULT_VIEW = 'home';
const STATIC_VIEWS = ['home', 'about', 'projects', 'contact'];

const PAGE_TITLES = {
  home: `${SITE_NAME} — Full-Stack Developer`,
  about: `About — ${SITE_NAME}`,
  projects: `Projects — ${SITE_NAME}`,
  contact: `Contact — ${SITE_NAME}`,
  notfound: `Page not found — ${SITE_NAME}`
};

/* ---------- 2. DOM references ---------- */

const viewElements = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('[data-nav-link]');
const mainElement = document.getElementById('main');
const featuredGrid = document.getElementById('featured-grid');
const projectsGrid = document.getElementById('projects-grid');
const projectFilters = document.getElementById('project-filters');
const projectsEmpty = document.getElementById('projects-empty');
const projectDetail = document.getElementById('project-detail');

/* ---------- 3. State ---------- */

let activeFilter = 'All';

/* ---------- 4. Small helpers ---------- */

/** Escape text before injecting it into HTML. */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

/** Return the list of projects, or an empty list if the data is invalid. */
function getProjects() {
  return Array.isArray(projects) ? projects : [];
}

function findProject(id) {
  return getProjects().find((project) => project.id === id) || null;
}

/** key: 'main' | 'secondary' | 'third' | 'fourth' (third and fourth are optional). */
function getImage(project, key) {
  return project?.images?.[key] || null;
}

function getLink(project, key) {
  return project?.links?.[key] || null;
}

/** Placeholder markup shown when a screenshot is missing or fails to load. */
function placeholderHTML(title, label) {
  return `<div class="media-placeholder" role="img" aria-label="${esc(label)}">${esc(title)}</div>`;
}

/** Image markup with a graceful fallback to the placeholder. `className` is optional. */
function mediaHTML(src, title, label, className = '') {
  if (!src) return placeholderHTML(title, label);
  const classAttr = className ? ` class="${esc(className)}"` : '';
  return `<img${classAttr} src="${esc(src)}" alt="${esc(label)}" loading="lazy" decoding="async" data-fallback data-title="${esc(title)}" />`;
}

/** Replace any broken project image with the placeholder (error events do not bubble, so we capture). */
document.addEventListener(
  'error',
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !('fallback' in img.dataset)) return;
    const holder = document.createElement('div');
    holder.innerHTML = placeholderHTML(img.dataset.title, img.alt);
    img.replaceWith(holder.firstElementChild);
  },
  true
);

/* ---------- 5. Routing ---------- */

/**
 * Convert location.hash into a route object.
 *   ""  or "#home"          -> { view: 'home' }
 *   "#about"                -> { view: 'about' }
 *   "#project/floradesk"    -> { view: 'project', id: 'floradesk' }
 *   anything else           -> { view: 'notfound' }
 */
function parseRoute() {
  const hash = decodeURIComponentSafe(window.location.hash.replace(/^#\/?/, '')).trim();

  if (hash === '') return { view: DEFAULT_VIEW };
  if (STATIC_VIEWS.includes(hash)) return { view: hash };

  if (hash.startsWith('project/')) {
    const id = hash.slice('project/'.length).replace(/\/+$/, '');
    return id ? { view: 'project', id } : { view: 'notfound' };
  }

  return { view: 'notfound' };
}

function decodeURIComponentSafe(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** Show exactly one view and hide the others. */
function activateView(name) {
  let activeElement = null;

  viewElements.forEach((element) => {
    const isTarget = element.dataset.view === name;
    element.classList.toggle('is-active', isTarget);
    if (isTarget) activeElement = element;
  });

  return activeElement;
}

/** Highlight the navigation links that match the current view. */
function updateNav(name) {
  navLinks.forEach((link) => {
    const isCurrent = link.dataset.navLink === name;
    link.classList.toggle('is-active', isCurrent);
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/** Main router: runs on page load and on every hashchange (including back / forward). */
function handleRoute() {
  const route = parseRoute();
  let viewName = route.view;
  let title = PAGE_TITLES[viewName];

  if (viewName === 'project') {
    const project = findProject(route.id);
    if (project) {
      renderProjectDetail(project);
      title = `${project.title} — ${SITE_NAME}`;
    } else {
      viewName = 'notfound';
      title = PAGE_TITLES.notfound;
    }
  }

  const activeElement = activateView(viewName);
  updateNav(viewName === 'project' ? 'projects' : viewName);
  document.title = title;

  closeMobileMenu();
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  mainElement?.focus({ preventScroll: true });

  if (activeElement) observeReveals(activeElement);
}

/** Clicking a link that points to the current page should simply scroll to the top. */
function handleSameHashClick(event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;

  if (link.getAttribute('href') === window.location.hash) {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    closeMobileMenu();
  }
}

/* ---------- 6. Project cards (home + projects page) ---------- */

function projectCardHTML(project, index) {
  const title = project.title || 'Untitled project';
  const description = project.shortDescription || project.description || '';
  const tags = (project.technologies || []).slice(0, 4);
  const image = mediaHTML(getImage(project, 'main'), title, `${title} — main screenshot`);

  return `
    <a class="project-card" href="#project/${encodeURIComponent(project.id)}" data-reveal style="--i:${index % 4}" aria-label="View project: ${esc(title)}">
      <div class="project-card-media">${image}</div>
      <div class="project-card-body">
        <div class="project-card-head">
          <h3 class="project-card-title">${esc(title)}</h3>
          ${project.category ? `<span class="project-card-category">${esc(project.category)}</span>` : ''}
        </div>
        ${description ? `<p class="project-card-desc">${esc(description)}</p>` : ''}
        ${
          tags.length
            ? `<ul class="tag-list">${tags.map((tag) => `<li class="tag">${esc(tag)}</li>`).join('')}</ul>`
            : ''
        }
      </div>
    </a>
  `;
}

function renderFeatured() {
  if (!featuredGrid) return;
  const featured = getProjects().filter((project) => project.featured);
  featuredGrid.innerHTML = featured.map(projectCardHTML).join('');
}

/* ---------- 7. Filters + projects page ---------- */

function getCategories() {
  const categories = getProjects().map((project) => project.category).filter(Boolean);
  return ['All', ...new Set(categories)];
}

function renderFilters() {
  if (!projectFilters) return;

  projectFilters.innerHTML = getCategories()
    .map(
      (category) => `
        <button type="button" class="filter-btn${category === activeFilter ? ' is-active' : ''}"
                data-filter="${esc(category)}" aria-pressed="${category === activeFilter}">
          ${esc(category)}
        </button>`
    )
    .join('');
}

function renderProjectsGrid() {
  if (!projectsGrid) return;

  const list = getProjects().filter(
    (project) => activeFilter === 'All' || project.category === activeFilter
  );

  projectsGrid.innerHTML = list.map(projectCardHTML).join('');
  projectsEmpty?.classList.toggle('hidden', list.length > 0);
  observeReveals(projectsGrid);
}

function handleFilterClick(event) {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  activeFilter = button.dataset.filter;
  renderFilters();
  renderProjectsGrid();
}

/* ---------- 8. Project details ---------- */

function metaItemHTML(label, value) {
  if (!value) return '';
  return `
    <div>
      <span class="detail-meta-label">${esc(label)}</span>
      <span class="detail-meta-value block">${esc(value)}</span>
    </div>`;
}

/**
 * Optional screenshots (third / fourth). They are rendered only when present in projects.js.
 *   - both present  -> side by side on large screens (5 + 7 columns)
 *   - only one      -> centered, 8 columns wide
 * Styled with Tailwind utility classes (no extra CSS needed).
 */
function extraShotsHTML(project, title) {
  const extras = [
    { src: getImage(project, 'third'), label: `${title} — third screenshot` },
    { src: getImage(project, 'fourth'), label: `${title} — fourth screenshot` }
  ].filter((shot) => shot.src);

  if (extras.length === 0) return '';

  const layouts =
    extras.length === 2
      ? ['lg:col-span-5', 'lg:col-span-7']
      : ['lg:col-span-8 lg:col-start-3'];

  return extras
    .map(
      (shot, index) => `
        <div class="group col-span-12 aspect-[16/10] overflow-hidden rounded-2xl border border-silver/15 bg-pine ${layouts[index]}"
             data-reveal style="--i:${index + 2}">
          ${mediaHTML(shot.src, title, shot.label, 'h-full w-full object-cover object-top transition duration-1000 group-hover:scale-105')}
        </div>`
    )
    .join('');
}

function renderProjectDetail(project) {
  if (!projectDetail) return;

  const title = project.title || 'Untitled project';
  const github = getLink(project, 'github');
  const liveDemo = getLink(project, 'liveDemo');
  const technologies = project.technologies || [];
  const features = project.features || [];

  // Next project (wraps around) for easy browsing
  const all = getProjects();
  const currentIndex = all.findIndex((item) => item.id === project.id);
  const next = all.length > 1 ? all[(currentIndex + 1) % all.length] : null;

  projectDetail.innerHTML = `
    <article>
      ${project.category ? `<p class="eyebrow">${esc(project.category)}</p>` : ''}
      <h1 class="detail-title mt-6">${esc(title)}</h1>
      <div class="gold-line mt-8" aria-hidden="true"></div>
      ${project.shortDescription ? `<p class="detail-lead">${esc(project.shortDescription)}</p>` : ''}

      <div class="detail-meta">
        ${metaItemHTML('Role', project.role)}
        ${metaItemHTML('Year', project.year)}
        ${metaItemHTML('Status', project.status)}
      </div>

      <div class="detail-actions">
        ${
          github
            ? `<a class="btn-gold" href="${esc(github)}" target="_blank" rel="noopener noreferrer">View on GitHub</a>`
            : ''
        }
        ${
          liveDemo
            ? `<a class="btn-ghost" href="${esc(liveDemo)}" target="_blank" rel="noopener noreferrer">Live demo</a>`
            : ''
        }
      </div>

      <div class="detail-gallery">
        <div class="detail-shot" data-reveal>
          ${mediaHTML(getImage(project, 'main'), title, `${title} — main screenshot`)}
        </div>
        <div class="detail-shot" data-reveal style="--i:1">
          ${mediaHTML(getImage(project, 'secondary'), title, `${title} — secondary screenshot`)}
        </div>
        ${extraShotsHTML(project, title)}
      </div>

      <div class="detail-body">
        <div data-reveal>
          ${
            project.description
              ? `<h2 class="skill-group-title">About the project</h2>
                 <p class="text-lg font-light leading-relaxed">${esc(project.description)}</p>`
              : ''
          }
          ${
            technologies.length
              ? `<h2 class="skill-group-title mt-12">Technologies</h2>
                 <ul class="tag-list" style="margin-top:0">
                   ${technologies.map((tech) => `<li class="tag">${esc(tech)}</li>`).join('')}
                 </ul>`
              : ''
          }
        </div>
        ${
          features.length
            ? `<div data-reveal style="--i:1">
                 <h2 class="skill-group-title">Key features</h2>
                 <ul class="feature-list">
                   ${features.map((feature) => `<li>${esc(feature)}</li>`).join('')}
                 </ul>
               </div>`
            : ''
        }
      </div>

      ${
        next
          ? `<div class="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
               <a href="#projects" class="link-arrow"><span aria-hidden="true">←</span> All projects</a>
               <a href="#project/${encodeURIComponent(next.id)}" class="link-arrow">Next: ${esc(next.title)} <span aria-hidden="true">→</span></a>
             </div>`
          : ''
      }
    </article>
  `;
}

/* ---------- 9. Initialisation ---------- */

function init() {
  initUI();

  renderFeatured();
  renderFilters();
  renderProjectsGrid();

  projectFilters?.addEventListener('click', handleFilterClick);
  document.addEventListener('click', handleSameHashClick);
  window.addEventListener('hashchange', handleRoute);

  // Make sure the URL always contains a hash on first load.
  if (!window.location.hash) {
    history.replaceState(null, '', `#${DEFAULT_VIEW}`);
  }

  handleRoute();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}