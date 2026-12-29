/**
 * SND IMPRESSIONS — Core Utilities & Shared Interactions
 */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919911207222';

  /**
   * Build a properly URL-encoded WhatsApp click-to-chat URL
   */
  window.buildWhatsAppUrl = function (message) {
    const text = message || 'Hello SND Impressions, I would like to enquire about your corporate printing, gifting, and branding solutions.';
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  /**
   * Update dynamic copyright year
   */
  function initCopyrightYear() {
    const yearEls = document.querySelectorAll('[data-year]');
    const currentYear = new Date().getFullYear();
    yearEls.forEach((el) => {
      el.textContent = currentYear;
    });
  }

  /**
   * Accessible Accordion
   */
  function initAccordions() {
    const triggers = document.querySelectorAll('.accordion-trigger');
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('is-open');

        // Close siblings in same accordion
        const parent = item.closest('.accordion');
        if (parent) {
          parent.querySelectorAll('.accordion-item.is-open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('is-open');
              const btn = openItem.querySelector('.accordion-trigger');
              if (btn) btn.setAttribute('aria-expanded', 'false');
            }
          });
        }

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /**
   * Global Modal Close Handlers
   */
  function initModals() {
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-modal-close]');
      const backdrop = e.target.classList.contains('modal__backdrop') ? e.target : null;
      if (closeBtn || backdrop) {
        const modal = e.target.closest('.modal');
        if (modal) {
          modal.classList.remove('is-open');
          document.body.style.overflow = '';
        }
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal.is-open').forEach((modal) => {
          modal.classList.remove('is-open');
          document.body.style.overflow = '';
        });
      }
    });
  }

  /**
   * Back-to-Top Control
   */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="18 15 12 9 6 15"/></svg>';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCopyrightYear();
    initAccordions();
    initModals();
    initBackToTop();
  });
})();
