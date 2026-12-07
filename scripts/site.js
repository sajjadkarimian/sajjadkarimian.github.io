(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!header || !toggle || !nav) return;
  const mobile = window.matchMedia('(max-width: 760px)');
  const updateOffset = () => document.documentElement.style.setProperty('--header-height', Math.ceil(header.getBoundingClientRect().height) + 'px');
  const closeMenu = (restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.hidden = mobile.matches;
    if (restoreFocus) toggle.focus();
    updateOffset();
  };
  const updateMode = () => {
    const focusWasInNav = nav.contains(document.activeElement);
    toggle.hidden = !mobile.matches;
    closeMenu(mobile.matches && focusWasInNav);
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.hidden = !open;
    updateOffset();
  });
  nav.addEventListener('click', event => { if (mobile.matches && event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && mobile.matches && !nav.hidden) closeMenu(true); });
  document.addEventListener('click', event => { if (mobile.matches && !nav.hidden && !header.contains(event.target)) closeMenu(); });
  mobile.addEventListener('change', updateMode);
  if ('ResizeObserver' in window) new ResizeObserver(updateOffset).observe(header);
  else window.addEventListener('resize', updateOffset);
  window.addEventListener('load', updateOffset, {once: true});
  document.documentElement.classList.add('nav-enhanced');
  updateMode();
})();
