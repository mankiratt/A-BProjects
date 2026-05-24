/* ═══════════════════════════════════════════
   A&B PROJECTS — Gallery & Lightbox
═══════════════════════════════════════════ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── GALLERY SHOW-MORE — 6 items desktop, 3 mobile ── */
  const showMoreBtn = document.getElementById('gallery-show-more');
  const showMoreWrap = showMoreBtn ? showMoreBtn.closest('.gallery-mobile-more') : null;
  const DESKTOP_LIMIT = 6;
  const MOBILE_LIMIT = 3;

  function applyGalleryLimit() {
    const limit = window.innerWidth < 768 ? MOBILE_LIMIT : DESKTOP_LIMIT;
    const items = Array.from(document.querySelectorAll('.gallery-item'));

    items.forEach((item, i) => {
      item.classList.toggle('mobile-hidden', i >= limit);
    });

    const hasMore = items.length > limit;
    if (showMoreWrap) showMoreWrap.style.display = hasMore ? 'flex' : 'none';
    if (showMoreBtn) {
      if (hasMore) showMoreBtn.removeAttribute('hidden');
      else showMoreBtn.setAttribute('hidden', '');
    }
  }

  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-item.mobile-hidden').forEach((item) => {
        item.classList.remove('mobile-hidden');
      });
      if (showMoreWrap) showMoreWrap.style.display = 'none';
    });
  }

  applyGalleryLimit();

  /* ── FILTER ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.getElementById('gallery-grid');
  const allItems = () => Array.from(document.querySelectorAll('.gallery-item'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      allItems().forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  function visibleItems() {
    return allItems().filter((item) => !item.classList.contains('is-hidden'));
  }

  /* ── LIGHTBOX ── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');

  let currentIndex = 0;
  let focusTrigger = null;

  function openLightbox(item) {
    const items = visibleItems();
    currentIndex = items.indexOf(item);
    updateLightboxContent(items);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (focusTrigger) { focusTrigger.focus(); focusTrigger = null; }
  }

  function updateLightboxContent(items) {
    if (!items || items.length === 0) return;
    const item = items[currentIndex];
    const img = item.querySelector('img');
    lightboxImg.src = img ? img.src : '';
    lightboxImg.alt = img ? img.alt : '';
    lightboxTitle.textContent = item.dataset.title || '';
    lightboxCounter.textContent = `${currentIndex + 1} / ${items.length}`;
  }

  function prevImage() {
    const items = visibleItems();
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    updateLightboxContent(items);
  }

  function nextImage() {
    const items = visibleItems();
    currentIndex = (currentIndex + 1) % items.length;
    updateLightboxContent(items);
  }

  /* Attach click to gallery items */
  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item || item.classList.contains('is-hidden')) return;
      focusTrigger = item;
      openLightbox(item);
    });

    /* Keyboard access on gallery items */
    galleryGrid.addEventListener('keydown', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        focusTrigger = item;
        openLightbox(item);
      }
    });

    /* Make gallery items focusable */
    allItems().forEach((item) => {
      if (!item.getAttribute('tabindex')) item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', `View: ${item.dataset.title || 'project photo'}`);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    switch (e.key) {
      case 'Escape':    closeLightbox(); break;
      case 'ArrowLeft': prevImage(); break;
      case 'ArrowRight':nextImage(); break;
    }
  });

  /* ── TOUCH SWIPE for lightbox ── */
  let touchStartX = 0;
  let touchEndX = 0;
  const SWIPE_THRESHOLD = 50;

  if (lightbox) {
    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) > SWIPE_THRESHOLD) {
        if (delta < 0) nextImage();
        else prevImage();
      }
    }, { passive: true });
  }

})();
