(() => {
  const btn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (btn && drawer) {
    btn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      drawer.hidden = !isOpen;
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  }
})();
