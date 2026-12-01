// Shared by every page: phone menu + highlight the section you're reading.
(() => {
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  function setMenu(open, refocus) {
    navLinks.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open && refocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) setMenu(false, true); });
  document.addEventListener('click', e => { if (navLinks.classList.contains('open') && !e.target.closest('nav')) setMenu(false); });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id], .card[id]');   // cards with their own menu link too
  const links = document.querySelectorAll('.nav-links a[href^="#"]');   // in-page links only
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
  sections.forEach(s => observer.observe(s));
  window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      links.forEach(l => l.classList.remove('active'));
      if (links.length) links[links.length - 1].classList.add('active');
    }
  }, { passive: true });
})();
