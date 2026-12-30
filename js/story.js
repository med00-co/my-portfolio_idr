/* Sticker guide: tells the story of the part you are looking at. */
(() => {
  const guide = document.createElement('aside');
  guide.className = 'guide';
  guide.setAttribute('aria-label', 'Guide');
  guide.innerHTML = '<button type="button" class="guide-me" aria-label="Show or hide the guide message"><img src="images/sticker.png" alt="" /></button><p class="bubble" aria-live="polite"></p>';
  document.body.append(guide);
  document.body.classList.add('has-guide');
  const me = guide.querySelector('.guide-me');
  const bubble = guide.querySelector('.bubble');
  me.addEventListener('click', () => guide.classList.toggle('quiet'));

  const home = [
    ['.hero', 'Hi, I’m Mohamed! Scroll down and I’ll tell you my story.'],
    ['[aria-labelledby="about-teaser-title"]', 'I studied physical sciences, worked at Forasol Maroc, then joined YouCode.'],
    ['#skills', 'These are my tools. PHP, MySQL and Docker are the newest ones.'],
    ['[aria-labelledby="featured-title"]', 'Here is what I built. Open a project to see the details.'],
    ['.motto', 'This question pushes me to do more than copy a tutorial.'],
    ['[aria-labelledby="connect-title"]', 'That’s my story so far. Want to be in the next chapter?'],
  ];
  const pages = {
    about: 'My path, step by step: school, work, then code.',
    projects: 'Every project here taught me something. Pick one!',
    project: 'Look at the features, then check the code on GitHub.',
    contact: 'Tell me your idea. You can attach an image too.',
  };

  let text = '';
  let timer;
  const say = (next) => {
    if (!next || next === text) return;
    text = next;
    bubble.textContent = next;
    me.classList.remove('hop');
    void me.offsetWidth;
    me.classList.add('hop');
    // On small screens the message steps aside so it never hides the content.
    guide.classList.remove('rest');
    clearTimeout(timer);
    timer = setTimeout(() => guide.classList.add('rest'), 4000);
  };
  const update = () => {
    const page = location.hash.slice(1).split('/')[0] || 'home';
    // In the hero the big sticker is already on screen, so the small one waits.
    guide.classList.toggle('away', page === 'home' && scrollY < 200);
    if (page !== 'home') return say(pages[page]);
    let current = home[0][1];
    home.forEach(([selector, line]) => {
      const el = document.querySelector(selector);
      if (el && el.getBoundingClientRect().top < innerHeight * 0.55) current = line;
    });
    say(current);
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('hashchange', () => requestAnimationFrame(update));
  update();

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
