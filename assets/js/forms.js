/**
 * SND IMPRESSIONS — Quote & Contact Form Validation + WhatsApp Handoff
 * NOTE: Frontend phase only. No personal data is stored in localStorage.
 * Prepared for future PHP backend integration via standard form attributes.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // Prefill quote form from URL query parameters
    const params = new URLSearchParams(window.location.search);
    const productParam = params.get('product');
    const categoryParam = params.get('category');
    const qtyParam = params.get('qty');

    const productInput = document.getElementById('quote-product');
    const categorySelect = document.getElementById('quote-category');
    const qtyInput = document.getElementById('quote-qty');

    if (productParam && productInput) productInput.value = productParam;
    if (categoryParam && categorySelect) {
      const option = Array.from(categorySelect.options).find(
        (opt) => opt.value.toLowerCase() === categoryParam.toLowerCase()
      );
      if (option) categorySelect.value = option.value;
    }
    if (qtyParam && qtyInput) qtyInput.value = qtyParam;

    // Generic Form Validation Helper
    function validateForm(form) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach((field) => {
        const errorEl = form.querySelector(`[data-error-for="${field.id}"]`);
        let message = '';

        if (field.type === 'checkbox' && !field.checked) {
          message = 'Please confirm your consent to proceed.';
        } else if (!field.value.trim()) {
          message = 'This field is required.';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
          message = 'Please enter a valid email address.';
        } else if (field.type === 'tel' && field.value.trim().length < 8) {
          message = 'Please enter a valid phone number.';
        }

        field.classList.toggle('is-invalid', Boolean(message));
        if (errorEl) errorEl.textContent = message;
        if (message) isValid = false;
      });

      return isValid;
    }

    // Quote Form
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm) {
      const statusBox = document.getElementById('quote-status');
      const waSendBtn = document.getElementById('quote-whatsapp-btn');

      quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm(quoteForm)) return;

        if (statusBox) {
          statusBox.hidden = false;
          statusBox.innerHTML = `
            <strong>Frontend Validation Passed:</strong> Server-side email/database submission will be enabled in the upcoming PHP &amp; MySQL integration phase.
            Please use the <strong>Send via WhatsApp</strong> button below to share your enquiry directly with our team right now.
          `;
        }
      });

      waSendBtn?.addEventListener('click', () => {
        if (!validateForm(quoteForm)) return;
        const name = document.getElementById('quote-name')?.value.trim() || '';
        const company = document.getElementById('quote-company')?.value.trim() || '';
        const category = document.getElementById('quote-category')?.value || '';
        const product = document.getElementById('quote-product')?.value.trim() || '';
        const qty = document.getElementById('quote-qty')?.value.trim() || '';
        const notes = document.getElementById('quote-notes')?.value.trim() || '';

        const msg = [
          'Hello SND Impressions, I would like to request a quotation:',
          `Name: ${name}`,
          company ? `Company: ${company}` : '',
          category ? `Category: ${category}` : '',
          product ? `Product: ${product}` : '',
          qty ? `Quantity: ${qty}` : '',
          notes ? `Requirements: ${notes}` : ''
        ]
          .filter(Boolean)
          .join('\n');

        window.open(window.buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
      });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      const contactStatus = document.getElementById('contact-status');
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm(contactForm)) return;

        if (contactStatus) {
          contactStatus.hidden = false;
          contactStatus.innerHTML = `
            <strong>Frontend Validation Passed:</strong> Server-side form submission will be connected in the PHP &amp; MySQL phase.
            For immediate assistance, please call <a href="tel:+919911207222">+91 9911207222</a> or message us on WhatsApp.
          `;
        }
      });
    }
  });
})();
