/* ═══════════════════════════════════════════
   A&B PROJECTS — Main JavaScript
═══════════════════════════════════════════ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── NAV SCROLL BEHAVIOUR ── */
  const header = document.getElementById('site-header');
  let lastScroll = 0;

  function handleNavScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    lastScroll = y;
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* ── ACTIVE NAV LINK ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((s) => sectionObserver.observe(s));

  /* ── MOBILE MENU ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-menu-cta .btn, .mobile-menu-cta .mobile-phone-link');

  function openMenu() {
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    mobileMenuClose.focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  hamburger.addEventListener('click', openMenu);
  mobileMenuClose.addEventListener('click', closeMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) closeMenu();
  });

  /* ── SCROLL ANIMATIONS (Intersection Observer) ── */
  if (!prefersReducedMotion) {
    const animateEls = document.querySelectorAll('[data-animate]');
    const animateObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            animateObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animateEls.forEach((el) => animateObserver.observe(el));
  } else {
    document.querySelectorAll('[data-animate]').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  /* ── SERVICES GRID — reveal all cards together when section enters view ── */
  const servicesGrid = document.querySelector('[data-services-grid]');
  if (servicesGrid) {
    const serviceCards = Array.from(servicesGrid.querySelectorAll('.service-card'));
    if (prefersReducedMotion) {
      serviceCards.forEach((c) => c.classList.add('is-visible'));
    } else {
      const gridObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            serviceCards.forEach((card, i) => {
              setTimeout(() => card.classList.add('is-visible'), i * 65);
            });
            gridObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      gridObserver.observe(servicesGrid);
    }
  }

  /* ── COUNTER ANIMATION — easeOutExpo: fast roll-up, smooth landing ── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (prefersReducedMotion) { el.textContent = target; return; }

    const duration = 2400;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }

    requestAnimationFrame(update);
  }

  const statsSection = document.querySelector('.stats-bar');
  if (statsSection) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.counter').forEach(animateCounter);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counterObserver.observe(statsSection);
  }


  /* ── FAB VISIBILITY ── */
  const fabContainer = document.querySelector('.fab-container');
  if (fabContainer) {
    const heroH = document.getElementById('home')?.offsetHeight || window.innerHeight;
    window.addEventListener('scroll', () => {
      fabContainer.classList.toggle('is-visible', window.scrollY > heroH * 0.6);
    }, { passive: true });
  }

  /* ── FAB SPEED-DIAL TOGGLE ── */
  const fabToggle = document.getElementById('fab-call-toggle');
  const fabOptions = document.getElementById('fab-dial-options');
  if (fabToggle && fabOptions) {
    fabToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = fabOptions.classList.toggle('is-open');
      fabToggle.setAttribute('aria-expanded', isOpen);
      fabOptions.setAttribute('aria-hidden', !isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.fab-dial')) {
        fabOptions.classList.remove('is-open');
        fabToggle.setAttribute('aria-expanded', 'false');
        fabOptions.setAttribute('aria-hidden', 'true');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fabOptions.classList.contains('is-open')) {
        fabOptions.classList.remove('is-open');
        fabToggle.setAttribute('aria-expanded', 'false');
        fabOptions.setAttribute('aria-hidden', 'true');
        fabToggle.focus();
      }
    });
  }

/* ── SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  /* ── CONTACT FORM ── */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const fileInput = document.getElementById('files');
  const fileNameDisplay = document.getElementById('file-name-display');

  if (fileInput && fileNameDisplay) {
    fileInput.addEventListener('change', () => {
      const files = Array.from(fileInput.files);
      if (files.length === 0) {
        fileNameDisplay.textContent = 'No files chosen';
      } else if (files.length === 1) {
        fileNameDisplay.textContent = files[0].name;
      } else {
        fileNameDisplay.textContent = `${files.length} files selected`;
      }
    });
  }

  if (form && formSuccess) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      formSuccess.removeAttribute('hidden');
      formSuccess.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    });
  }

  /* ── GALLERY FILTERS (delegated to gallery.js) ── */

})();
