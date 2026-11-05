const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });

const filters = [...document.querySelectorAll('[data-filter]')];
const papers = [...document.querySelectorAll('.paper')];
function filterPapers(category) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  papers.forEach(paper => { paper.hidden = category === 'representative' && paper.dataset.representative !== 'true'; });
  const count = papers.filter(paper => !paper.hidden).length;
  document.querySelector('#filter-status').textContent = `Showing ${count} ${category === 'representative' ? 'representative ' : ''}publications.`;
}
filters.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
// Research chips always reveal their target, even after filtering.
document.querySelectorAll('a[href^="#paper-"]').forEach(link => link.addEventListener('click', () => {
  const target = document.getElementById(link.hash.slice(1));
  if (target?.hidden) filterPapers('all');
}));
function revealHash() {
  if (!location.hash.startsWith('#paper-')) return;
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.hidden) { filterPapers('all'); target.scrollIntoView(); }
}
window.addEventListener('hashchange', revealHash);
revealHash();

const dialog = document.querySelector('.image-dialog');
const preview = document.querySelector('#preview-image');
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
  preview.src = button.dataset.preview;
  preview.alt = button.querySelector('img').alt;
  document.querySelector('#preview-caption').textContent = preview.alt;
  dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const sections = [...document.querySelectorAll('main > section')];
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    navLinks.forEach(link => {
      const active = link.hash === `#${entry.target.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, {rootMargin: '-15% 0px -65% 0px', threshold: 0});
sections.forEach(section => observer.observe(section));
