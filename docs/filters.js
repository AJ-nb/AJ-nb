const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button[data-filter]')];
const cards = [...document.querySelectorAll('.work-card')];
const count = document.querySelector('.work-count');
const filterNames = new Set(buttons.map(button => button.dataset.filter));

function applyFilter(filter) {
  let visible = 0;
  for (const card of cards) {
    card.hidden = filter !== 'all' && filter !== card.dataset.category;
    if (!card.hidden) visible += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  count.textContent = `${visible} 个案例`;
}

const url = new URL(location.href);
const initial = url.searchParams.get('category');
applyFilter(filterNames.has(initial) ? initial : 'all');
filters.hidden = false;

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  if (filter === 'all') url.searchParams.delete('category');
  else url.searchParams.set('category', filter);
  url.hash = location.hash;
  history.replaceState(null, '', url);
  applyFilter(filter);
});
