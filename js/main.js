// Shared navigation + cart dropdown toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Cart dropdown toggle
  const cartBtn = document.querySelector('.cart-btn');
  const dropdown = document.getElementById('cart-dropdown');
  if (cartBtn && dropdown) {
    cartBtn.addEventListener('click', (e) => {
      // If on cart page, let the link work
      if (window.location.pathname.includes('cart.html')) return;
      e.preventDefault();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.cart-wrap')) dropdown.classList.remove('open');
    });
  }

  // Active nav highlight
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});
