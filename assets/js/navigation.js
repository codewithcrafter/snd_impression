/**
 * SND IMPRESSIONS — Header, Mega Menu & Mobile Drawer
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const drawerClose = document.querySelector('.mobile-drawer__close');
    const drawerBackdrop = document.querySelector('.mobile-drawer__backdrop');
    const megaItems = document.querySelectorAll('.nav-item--has-mega');

    // Sticky header scroll state
    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 16);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Mega menu keyboard / click support
    megaItems.forEach((item) => {
      const trigger = item.querySelector('.nav-link');
      if (!trigger) return;

      trigger.addEventListener('click', (e) => {
        if (window.innerWidth > 1120) {
          e.preventDefault();
          const isOpen = item.classList.contains('is-open');
          megaItems.forEach((other) => other.classList.remove('is-open'));
          item.classList.toggle('is-open', !isOpen);
          trigger.setAttribute('aria-expanded', String(!isOpen));
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-item--has-mega')) {
        megaItems.forEach((item) => {
          item.classList.remove('is-open');
          const trigger = item.querySelector('.nav-link');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
      }
    });

    // Mobile drawer
    function openDrawer() {
      if (!mobileDrawer) return;
      mobileDrawer.classList.add('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      drawerClose?.focus();
    }

    function closeDrawer() {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove('is-open');
      mobileToggle?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      mobileToggle?.focus();
    }

    mobileToggle?.addEventListener('click', openDrawer);
    drawerClose?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  });
})();
