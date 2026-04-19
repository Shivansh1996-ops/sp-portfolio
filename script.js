document.addEventListener('DOMContentLoaded', () => {

  // Scroll progress line
  const line = document.querySelector('.scroll-line');
  const nav  = document.querySelector('.nav');

  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    if (line) line.style.width = (pct * 100) + '%';
    if (nav)  nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const el = document.querySelector(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Active nav link
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const navObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => navObs.observe(s));

  // Counter animation (both .stat-n and .big-num)
  const counters = document.querySelectorAll('.stat-n, .big-num');
  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.target, 10);
      if (!end) { cntObs.unobserve(el); return; }
      let   n   = 0;
      const step = end / 40;
      const t = setInterval(() => {
        n += step;
        if (n >= end) { el.textContent = end; clearInterval(t); }
        else            el.textContent = Math.floor(n);
      }, 35);
      cntObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => cntObs.observe(c));

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        revObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  reveals.forEach(el => revObs.observe(el));

});
