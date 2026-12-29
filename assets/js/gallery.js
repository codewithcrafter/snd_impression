/**
 * SND IMPRESSIONS — Portfolio Gallery Filtering & Accessible Lightbox (Prev/Next/Keyboard/Swipe)
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('[data-gallery-filter]');
    const items = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.getElementById('gallery-lightbox');
    let currentIndex = 0;

    if (filterBtns.length && items.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.dataset.galleryFilter;
          filterBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');

          items.forEach((item) => {
            const match = cat === 'All' || item.dataset.galleryCat === cat;
            item.style.display = match ? '' : 'none';
          });
        });
      });
    }

    if (lightbox && items.length) {
      const lbImg = lightbox.querySelector('[data-lb-img]');
      const lbTitle = lightbox.querySelector('[data-lb-title]');
      const lbCat = lightbox.querySelector('[data-lb-cat]');
      const prevBtn = lightbox.querySelector('[data-lb-prev]');
      const nextBtn = lightbox.querySelector('[data-lb-next]');

      const visibleItems = () => items.filter((el) => el.style.display !== 'none');

      const showSlide = (idx) => {
        const list = visibleItems();
        if (!list.length) return;
        currentIndex = (idx + list.length) % list.length;
        const item = list[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('h3')?.textContent || '';
        const cat = item.querySelector('span')?.textContent || '';

        if (lbImg && img) {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
        }
        if (lbTitle) lbTitle.textContent = title;
        if (lbCat) lbCat.textContent = cat;
      };

      items.forEach((item) => {
        item.addEventListener('click', () => {
          const list = visibleItems();
          const idx = list.indexOf(item);
          showSlide(idx >= 0 ? idx : 0);
          lightbox.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        });
      });

      prevBtn?.addEventListener('click', () => showSlide(currentIndex - 1));
      nextBtn?.addEventListener('click', () => showSlide(currentIndex + 1));

      document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
        if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
      });

      // Touch swipe support
      let touchStartX = 0;
      lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      lightbox.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 50) {
          showSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      }, { passive: true });
    }
  });
})();
