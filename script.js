const menuIcon = document.querySelector('#menu-icons');
const navLinks = document.querySelector('.nav-links');

function toggleMenu() {
  const isOpen = navLinks.classList.toggle('active');
  menuIcon.setAttribute('aria-expanded', String(isOpen));
}

menuIcon.addEventListener('click', toggleMenu);
menuIcon.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleMenu();
  }
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

document.querySelector('.visit-btn').addEventListener('click', () => {
  window.open('https://github.com/SanketGondge', '_blank', 'noopener,noreferrer');
});

const searchInput = document.querySelector('#project-search');
const projectCards = [...document.querySelectorAll('.project-card')];
const filterButtons = [...document.querySelectorAll('.filter-chip')];
let activeFilter = 'all';

function filterProjects() {
  const query = searchInput.value.trim().toLowerCase();
  projectCards.forEach((card) => {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    card.hidden = !(matchesText && matchesCategory);
  });
}

searchInput.addEventListener('input', filterProjects);
filterButtons.forEach((button) => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle('active', item === button));
  filterProjects();
}));

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#contact-email').value.trim();
  window.location.href = `mailto:?subject=Portfolio%20enquiry&body=${encodeURIComponent(`Hi Sanket,\n\nYou can reach me at ${email}.`)}`;
});
