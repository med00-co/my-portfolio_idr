(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const label = () => button.setAttribute('aria-checked', root.dataset.theme === 'dark');
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });
  label();

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scene = document.querySelector('.scene') || document.createElement('div');
  scene.querySelectorAll('[data-depth]').forEach((el) => el.style.setProperty('--d', el.dataset.depth + 'px'));
  scene.addEventListener('pointermove', (e) => {
    scene.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
    scene.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // 3D tilt on project cards (delegated, cards are rendered by main.js)
  let current = null;
  const reset = () => { current?.style.removeProperty('--rx'); current?.style.removeProperty('--ry'); };
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.project-card');
    if (card !== current) { reset(); current = card; }
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg');
    card.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 12 + 'deg');
  });
})();
