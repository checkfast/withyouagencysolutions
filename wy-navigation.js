(() => {
  'use strict';
  const header = document.querySelector('header');
  if (!header) return;
  let nav = header.querySelector('nav');
  if (!nav) {
    nav = document.createElement('nav');
    while (header.firstChild) nav.append(header.firstChild);
    header.append(nav);
  }
  header.classList.add('wy-site-header');
  nav.classList.add('wy-navigation');
  nav.setAttribute('aria-label', 'Navigazione principale');
  let links = nav.querySelector('.nav-links, .links');
  if (!links) {
    links = document.createElement('div');
    links.innerHTML = '<a href="/">Home</a><a href="/#servizi">Servizi</a><a href="/soluzioni-in-azione.html">Soluzioni digitali</a><a href="/blog.html">Blog</a><a href="/#contatti">Contatti</a>';
    nav.append(links);
  }
  links.classList.add('wy-menu-links');
  links.id = 'wy-main-menu';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'wy-menu-toggle';
  toggle.setAttribute('aria-controls', links.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Apri menu');
  toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><span>Menu</span>';
  nav.append(toggle);
  const closeMenu = (restoreFocus = false) => {
    links.classList.remove('wy-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Apri menu');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    links.classList.toggle('wy-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
  });
  links.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => { if (!header.contains(event.target)) closeMenu(); });
  window.matchMedia('(max-width:860px)').addEventListener('change', () => closeMenu());
  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'wy-back-top';
  top.setAttribute('aria-label', 'Torna su');
  top.title = 'Torna su';
  top.hidden = true;
  top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 12 6-6 6 6M12 6v13"/></svg>';
  document.body.append(top);
  const updateTop = () => { top.hidden = window.scrollY < 320; };
  window.addEventListener('scroll', updateTop, { passive: true });
  updateTop();
  top.addEventListener('click', () => {
    closeMenu();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
    const target = document.querySelector('h1') || header;
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  });
})();