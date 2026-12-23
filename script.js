const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const revealItems = document.querySelectorAll('.reveal');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navLinks.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));

const filterButton = document.querySelector('.filter-button');
const projects = document.querySelectorAll('.project-card');

filterButton.addEventListener('click', () => {
  const showAll = filterButton.dataset.filter === 'all';
  projects.forEach((project) => {
    project.classList.toggle('hidden', showAll && project.dataset.category === 'web');
  });
  filterButton.dataset.filter = showAll ? 'brand' : 'all';
  filterButton.innerHTML = showAll
    ? '顯示全部 <span>↗</span>'
    : '全部作品 <span>↗</span>';
});

const form = document.querySelector('.contact-form');
const status = document.querySelector('.form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = [...form.querySelectorAll('[required]')];
  const invalidFields = fields.filter((field) => !field.checkValidity());

  fields.forEach((field) => field.classList.toggle('invalid', !field.checkValidity()));

  if (invalidFields.length > 0) {
    status.textContent = '請完成標記欄位後再送出。';
    invalidFields[0].focus();
    return;
  }

  status.textContent = '訊息已送出，我們會盡快聯絡您。';
  form.reset();
});

form.querySelectorAll('input, textarea').forEach((field) => {
  field.addEventListener('input', () => {
    field.classList.remove('invalid');
  });
});
