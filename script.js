// Mobile menu toggle
const burger = document.querySelector('.hamburger');
const menu = document.querySelector('header nav ul');
if (burger && menu) {
  burger.addEventListener('click', () => menu.classList.toggle('show'));
  // Close on link click (mobile)
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('show')));
}

// Active link highlight (based on filename)
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header nav a').forEach(a => {
  if (a.getAttribute('href') === path) a.classList.add('active');
});
