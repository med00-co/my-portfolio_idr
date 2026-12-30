/* Opening titles, travelling sticker with its trail, hidden cards, request form. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);

  let seen = false;
  try { seen = sessionStorage.getItem('opened'); sessionStorage.setItem('opened', '1'); } catch (e) {}
  if (!seen && !still && !location.hash) {
    const intro = document.createElement('div');
    intro.className = 'opening';
    intro.innerHTML = '<div class="exposure"><img src="images/profile-cutout.png" alt="" /></div><h2><span>Mohamed</span><span>Id irrami</span><span>A DEVELOPER’S STORY</span></h2><button type="button">Skip</button>';
    document.body.append(intro);
    const close = () => { intro.classList.add('done'); setTimeout(() => intro.remove(), 800); };
    intro.querySelector('button').addEventListener('click', close);
    intro.querySelector('button').focus();
    setTimeout(close, 5000);
  }

  const cards = [...document.querySelectorAll('.secret')];
  const flip = (card, open) => card.setAttribute('aria-pressed', open);
  cards.forEach((c) => c.addEventListener('click', () => flip(c, c.getAttribute('aria-pressed') !== 'true')));
  $('#reveal-all').addEventListener('click', () => cards.forEach((c, i) => setTimeout(() => flip(c, true), i * 180)));

  const box = document.createElement('aside');
  box.className = 'traveler';
  box.innerHTML = '<button type="button" aria-label="Show or hide the message"><img src="images/sticker.png" alt="" /></button><p aria-live="polite"></p>';
  const canvas = document.createElement('canvas');
  canvas.id = 'trail';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas, box);
  box.querySelector('button').addEventListener('click', () => box.classList.toggle('quiet'));
  const bubble = box.querySelector('p');
  const ctx = canvas.getContext('2d');
  const size = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  addEventListener('resize', size);
  size();

  const lines = [
    ['#moments', 'Psst… these cards hide real moments. Click to unhide!'],
    ['[aria-labelledby="about-teaser-title"]', 'I studied physical sciences, worked at Forasol Maroc, then joined YouCode.'],
    ['#skills', 'My tools. PHP, MySQL and Docker are the newest.'],
    ['[aria-labelledby="featured-title"]', 'Here is what I built. Open one!'],
    ['[aria-labelledby="connect-title"]', 'Want to be in my next chapter?'],
  ];
  const pages = { about: 'My path, step by step.', projects: 'Every project taught me something.', project: 'Check the code on GitHub.', contact: 'Tell me your idea. You can attach an image.' };
  let text = '';
  let timer;
  let trail = [];
  let x = 16;
  let y = innerHeight - 100;

  let running = false;
  let red = '';
  const readColour = () => { red = getComputedStyle(document.documentElement).getPropertyValue('--c-red').trim().split(' ').join(','); };

  // The loop only runs while something is moving, then it sleeps.
  const frame = (now) => {
    const page = location.hash.slice(1).split('/')[0] || 'home';
    const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const wide = innerWidth > 640;
    const tx = 12 + (still ? 0 : (1 - Math.cos(progress * Math.PI * 8)) * (wide ? 70 : 12));
    const ty = wide ? innerHeight * (still ? 0.82 : 0.2 + progress * 0.62) : innerHeight - 66;
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    box.style.translate = `${x}px ${y}px`;
    const away = page === 'home' && scrollY < innerHeight * 0.6;
    box.classList.toggle('away', away);
    const moving = Math.abs(tx - x) + Math.abs(ty - y) > 1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!still && !away && moving) trail.push({ x: x + (wide ? 38 : 26), y: y + (wide ? 38 : 26) + scrollY, t: now });
    trail = trail.filter((p) => now - p.t < 1500);
    ctx.lineCap = 'round';
    ctx.font = '22px serif';
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1];
      const b = trail[i];
      const life = 1 - (now - b.t) / 1500;
      ctx.strokeStyle = ctx.fillStyle = `rgba(${red},${Math.min(1, life * 1.2)})`;
      ctx.lineWidth = 6 + life * 14;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y - scrollY);
      ctx.lineTo(b.x, b.y - scrollY);
      ctx.stroke();
      if (i % 8 === 0) ctx.fillText('✦', b.x + Math.sin(i) * 26, b.y - scrollY);
    }
    running = moving || trail.length > 1;
    if (running) requestAnimationFrame(frame);
  };
  const wake = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  const tell = () => {
    const page = location.hash.slice(1).split('/')[0] || 'home';
    let next = pages[page];
    if (page === 'home') {
      next = 'Follow me, I’ll tell you my story.';
      lines.forEach(([s, line]) => { if ($(s)?.getBoundingClientRect().top < innerHeight * 0.55) next = line; });
    }
    if (next && next !== text) {
      text = bubble.textContent = next;
      box.classList.remove('rest');
      clearTimeout(timer);
      timer = setTimeout(() => box.classList.add('rest'), 4500);
    }
    wake();
  };
  let waiting = false;
  addEventListener('scroll', () => {
    wake();
    if (waiting) return;
    waiting = true;
    setTimeout(() => { waiting = false; tell(); }, 150);
  }, { passive: true });
  addEventListener('hashchange', () => setTimeout(tell, 50));
  new MutationObserver(readColour).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  readColour();
  tell();

  if (!still) {
    for (let i = 0; i < 10; i++) {
      const petal = document.createElement('i');
      petal.className = 'petal';
      petal.style.cssText = `left:${i * 10}%;animation-duration:${9 + (i % 4) * 2}s;animation-delay:-${i * 1.7}s`;
      document.body.append(petal);
    }
  }
  const cut = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('cut')), { threshold: 0.15 });
  document.querySelectorAll('.slash, .deck').forEach((el) => cut.observe(el));

  const form = document.getElementById('request');
  const subject = document.getElementById('subject');
  const chips = form.querySelectorAll('.chips button');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    subject.value = chip.textContent;
    chips.forEach((c) => c.setAttribute('aria-pressed', c === chip));
  }));
  const file = form.elements.attachment;
  file.addEventListener('change', () => {
    file.setCustomValidity(file.files[0]?.size > 5 * 1024 * 1024 ? 'The image must be under 5 MB.' : '');
    file.reportValidity();
  });
  document.getElementById('next').value = location.origin + location.pathname + '?sent=1#contact';
  if (new URLSearchParams(location.search).has('sent')) document.getElementById('sent').hidden = false;
})();
