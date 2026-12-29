/**
 * SND IMPRESSIONS — Product Details Page Controller
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('product-detail-root');
    if (!container) return;

    const products = window.SND_PRODUCTS || [];
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const product = products.find((p) => p.slug === slug) || products[0];

    if (!product) return;

    document.title = `${product.name} | SND Impressions`;

    const breadcrumbTitle = document.getElementById('pd-breadcrumb-title');
    if (breadcrumbTitle) breadcrumbTitle.textContent = product.name;

    const mainImg = document.getElementById('pd-main-img');
    const thumbsContainer = document.getElementById('pd-thumbs');
    const images = product.images?.length ? product.images : ['assets/images/products/notebook-bottle-set.png'];

    if (mainImg) {
      mainImg.src = images[0];
      mainImg.alt = product.name;
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = images
        .map(
          (src, idx) => `
          <button type="button" class="product-gallery__thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${src}" aria-label="View image ${idx + 1}">
            <img src="${src}" alt="${product.name} view ${idx + 1}" />
          </button>
        `
        )
        .join('');

      thumbsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-thumb-src]');
        if (!btn) return;
        thumbsContainer.querySelectorAll('.product-gallery__thumb').forEach((t) => t.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (mainImg) mainImg.src = btn.dataset.thumbSrc;
      });
    }

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl('pd-category', `${product.category} — ${product.subcategory}`);
    setEl('pd-title', product.name);
    setEl('pd-description', product.fullDescription);

    const specsBody = document.getElementById('pd-specs');
    if (specsBody && product.specifications) {
      specsBody.innerHTML = Object.entries(product.specifications)
        .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
        .join('');
    }

    const customWrap = document.getElementById('pd-custom-options');
    if (customWrap) {
      customWrap.innerHTML = product.customisationOptions
        .map((opt) => `<span class="filter-btn">${opt}</span>`)
        .join('');
    }

    const qtyInput = document.getElementById('pd-qty');
    const quoteBtn = document.getElementById('pd-quote-btn');
    const waBtn = document.getElementById('pd-wa-btn');

    const updateLinks = () => {
      const qty = qtyInput?.value?.trim() || '';
      if (quoteBtn) {
        quoteBtn.href = `request-quote.html?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}&qty=${encodeURIComponent(qty)}`;
      }
      if (waBtn) {
        const qtyText = qty ? ` (Estimated Quantity: ${qty})` : '';
        waBtn.href = window.buildWhatsAppUrl(`Hello SND Impressions, I would like to enquire about ${product.name}${qtyText}.`);
      }
    };

    qtyInput?.addEventListener('input', updateLinks);
    updateLinks();

    // Related Products
    const relatedGrid = document.getElementById('pd-related-grid');
    if (relatedGrid) {
      const related = products.filter((p) => p.id !== product.id).slice(0, 3);
      relatedGrid.innerHTML = related
        .map((rel) => {
          const img = rel.images?.[0] || 'assets/images/products/notebook-bottle-set.png';
          return `
            <article class="product-card">
              <div class="product-card__media">
                <img src="${img}" alt="${rel.name}" loading="lazy" />
              </div>
              <div class="product-card__body">
                <span class="product-card__category">${rel.category}</span>
                <h3 class="product-card__title">${rel.name}</h3>
                <p>${rel.shortDescription}</p>
                <div class="product-card__actions">
                  <a href="product-details.html?slug=${encodeURIComponent(rel.slug)}" class="btn btn--outline btn--sm">View Details</a>
                  <a href="request-quote.html?product=${encodeURIComponent(rel.name)}&category=${encodeURIComponent(rel.category)}" class="btn btn--primary btn--sm">Request Quote</a>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }
  });
})();
