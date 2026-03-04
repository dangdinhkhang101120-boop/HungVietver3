(function () {
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuLinks = document.querySelectorAll('.menu a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  menuLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();
