/* Digital book: cover, page turns and page controls, on top of the hash router. */
import { projects } from './data/projects.js';

  const chapters = ['home', 'about', 'projects', 'contact'];
  const titles = ['Introduction', 'My path', 'Projects', 'Contact'];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const main = document.getElementById('main');
  const outside = () => [...document.body.children].filter((el) => el !== cover && el.tagName !== 'SCRIPT');
  const pageOf = () => {
    const hash = location.hash.slice(1) || 'home';
    return hash.startsWith('project/') ? 2 : chapters.indexOf(hash);
  };

  const nav = document.createElement('nav');
  nav.className = 'book-nav';
  nav.setAttribute('aria-label', 'Book pages');
  nav.innerHTML = '<button type="button" data-step="-1">← Previous</button><div class="page-number"><span aria-live="polite"></span><br><button type="button" data-cover>Close book</button></div><button type="button" data-step="1">Next →</button>';
  main.after(nav);

  const cover = document.createElement('div');
  cover.className = 'cover';
  cover.hidden = true;
  cover.setAttribute('role', 'dialog');
  cover.setAttribute('aria-modal', 'true');
  cover.setAttribute('aria-label', 'Book cover');
  const thumbs = projects.map((p) =>
    `<a href="#project/${encodeURIComponent(p.id)}"><img src="${p.images.main}" alt="" />${p.title}</a>`).join('');
  cover.innerHTML = `<div class="cover-board">
    <div class="cover-head"><div><p>A developer’s journal, 2026</p><h2>Mohamed<br>Id irrami</h2><p>Full-stack student at YouCode, Safi</p></div>
    <img class="cover-portrait" src="images/profile.png" alt="Portrait of Mohamed Id irrami" /></div>
    <div><p class="page-number" style="text-align:left;margin-bottom:.75rem">Project index</p><div class="cover-index">${thumbs}</div></div>
    <button type="button" class="seal-btn cover-actions" data-seal="作">Open the book</button></div>`;
  document.body.appendChild(cover);

  const update = () => {
    const i = pageOf();
    nav.querySelector('span').textContent = i < 0 ? '' : `${titles[i]} · ${i + 1} / ${chapters.length}`;
    nav.querySelector('[data-step="-1"]').disabled = i <= 0;
    nav.querySelector('[data-step="1"]').disabled = i < 0 || i === chapters.length - 1;
  };

  const showCover = () => {
    cover.classList.remove('opening');
    cover.hidden = false;
    outside().forEach((el) => { el.inert = true; });
    cover.querySelector('.cover-actions').focus({ preventScroll: true });
  };
  const openBook = () => {
    if (cover.hidden || cover.classList.contains('opening')) return;
    outside().forEach((el) => { el.inert = false; });
    cover.classList.add('opening');
    setTimeout(() => { cover.hidden = true; main.focus({ preventScroll: true }); }, still.matches ? 0 : 800);
  };

  cover.addEventListener('click', (e) => { if (e.target.closest('.cover-actions, a')) openBook(); });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('[data-cover]')) return showCover();
    const step = Number(e.target.closest('[data-step]')?.dataset.step);
    if (step) location.hash = chapters[pageOf() + step];
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') return openBook();
    if (!cover.hidden || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea')) return;
    const next = pageOf() + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0);
    if (next !== pageOf() && chapters[next]) location.hash = chapters[next];
  });

  let previous = pageOf();
  addEventListener('hashchange', () => {
    const now = pageOf();
    update();
    if (cover.hidden && !still.matches) {
      document.querySelector('.turn-sheet')?.remove();
      const sheet = document.createElement('div');
      sheet.className = 'turn-sheet' + (now < previous ? ' back' : '');
      sheet.addEventListener('animationend', () => sheet.remove());
      document.body.appendChild(sheet);
    } else if (!cover.hidden) openBook();
    previous = now;
  });

  update();
  if (pageOf() === 0) showCover();
