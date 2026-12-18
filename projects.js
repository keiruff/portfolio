(() => {
  const bar = document.querySelector('.filter-bar');
  if (!bar) return;
  const cards = [...document.querySelectorAll('.project-list [data-category]')];
  const buttons = [...bar.querySelectorAll('[data-filter]')];
  const count = bar.querySelector('.filter-count');
  function filter(category) {
    let visible = 0;
    for (const card of cards) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) visible++;
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    count.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
  bar.hidden = false;
  filter('all');
})();
