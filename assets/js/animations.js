/**
 * SND IMPRESSIONS — GSAP & ScrollTrigger Animations
 * Respects prefers-reduced-motion and degrades gracefully.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof gsap === 'undefined') {
      document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero staggered entrance
    const heroElements = document.querySelectorAll('.hero .reveal-up');
    if (heroElements.length) {
      gsap.to(heroElements, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform'
      });
    }

    // Scroll-triggered reveals
    const scrollReveals = document.querySelectorAll('.section .reveal-up, .section .reveal-scale, .section .reveal-fade');
    scrollReveals.forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Desktop-only subtle mouse parallax on Hero visual & Magnetic CTA
    if (window.innerWidth > 1024 && window.matchMedia('(pointer: fine)').matches) {
      const heroFrame = document.querySelector('.hero-visual__frame');
      const heroSection = document.querySelector('.hero');
      if (heroFrame && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
          const rect = heroSection.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
          const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
          gsap.to(heroFrame, { x, y, duration: 0.6, ease: 'power2.out' });
        });
        heroSection.addEventListener('mouseleave', () => {
          gsap.to(heroFrame, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' });
        });
      }

      document.querySelectorAll('.btn--primary').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
          gsap.to(btn, { x, y, duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.35, ease: 'power2.out' });
        });
      });
    }
  });
})();
