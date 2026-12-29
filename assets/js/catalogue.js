/**
 * SND IMPRESSIONS — Product Catalogue Rendering, Filtering, Search & Quick View
 */

(function () {
  'use strict';

  function createProductCard(product) {
    const imgSrc = (product.images && product.images[0]) || 'assets/images/products/notebook-bottle-set.png';
    const secondaryImg = product.images && product.images[1]
      ? `<img src="${product.images[1]}" alt="" class="product-card__img-secondary" loading="lazy" aria-hidden="true" />`
      : '';
    const quoteUrl = `request-quote.html?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}`;
    const detailUrl = `product-details.html?slug=${encodeURIComponent(product.slug)}`;

    return `
      <article class="product-card" data-category="${product.category}">
        <div class="product-card__media">
          <img src="${imgSrc}" alt="${product.name} — SND Impressions" class="product-card__img-primary" loading="lazy" />
          ${secondaryImg}
          <span class="product-card__badge">Customisable</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__category">${product.category}</span>
          <h3 class="product-card__title">${product.name}</h3>
          <p>${product.shortDescription}</p>
          <div class="product-card__custom">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            <span>${product.customisationOptions.slice(0, 2).join(' • ')}</span>
          </div>
          <div class="product-card__actions">
            <a href="${detailUrl}" class="btn btn--outline btn--sm">View Details</a>
            <a href="${quoteUrl}" class="btn btn--primary btn--sm">Request Quote</a>
            <button type="button" class="btn btn--outline btn--sm" data-quick-view="${product.id}" aria-label="Quick view ${product.name}">Quick View</button>
          </div>
        </div>
      </article>
    `;
  }

  function openQuickView(product) {
    const modal = document.getElementById('quick-view-modal');
    if (!modal || !product) return;

    const imgSrc = (product.images && product.images[0]) || 'assets/images/products/notebook-bottle-set.png';
    const quoteUrl = `request-quote.html?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}`;
    const waUrl = window.buildWhatsAppUrl(`Hello SND Impressions, I would like to enquire about ${product.name} (${product.category}).`);

    modal.querySelector('[data-qv-img]').src = imgSrc;
    modal.querySelector('[data-qv-img]').alt = product.name;
    modal.querySelector('[data-qv-cat]').textContent = `${product.category} / ${product.subcategory}`;
    modal.querySelector('[data-qv-title]').textContent = product.name;
    modal.querySelector('[data-qv-desc]').textContent = product.fullDescription;
    modal.querySelector('[data-qv-quote]').href = quoteUrl;
    modal.querySelector('[data-qv-wa]').href = waUrl;
    modal.querySelector('[data-qv-details]').href = `product-details.html?slug=${encodeURIComponent(product.slug)}`;

    const customList = modal.querySelector('[data-qv-custom]');
    customList.innerHTML = product.customisationOptions.map((opt) => `<span class="filter-btn">${opt}</span>`).join('');

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const products = window.SND_PRODUCTS || [];

    // Homepage Featured Catalogue
    const homeGrid = document.getElementById('home-products-grid');
    const homeFilters = document.querySelectorAll('[data-home-filter]');
    if (homeGrid && products.length) {
      const renderHome = (category) => {
        const filtered = category === 'All'
          ? products.slice(0, 6)
          : products.filter((p) => p.category === category).slice(0, 6);
        homeGrid.innerHTML = filtered.map(createProductCard).join('');
      };

      renderHome('All');
      homeFilters.forEach((btn) => {
        btn.addEventListener('click', () => {
          homeFilters.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          renderHome(btn.dataset.homeFilter);
        });
      });
    }

    // Full Catalogue Page
    const catGrid = document.getElementById('catalogue-grid');
    if (catGrid && products.length) {
      const searchInput = document.getElementById('catalogue-search');
      const catButtons = document.querySelectorAll('[data-cat-filter]');
      const subSelect = document.getElementById('subcategory-filter');
      const emptyState = document.getElementById('catalogue-empty');
      const clearBtn = document.getElementById('clear-filters-btn');
      const viewBtns = document.querySelectorAll('[data-view-mode]');

      let state = {
        category: 'All',
        subcategory: 'All',
        query: ''
      };

      const renderCatalogue = () => {
        const filtered = products.filter((p) => {
          const matchCat = state.category === 'All' || p.category === state.category;
          const matchSub = state.subcategory === 'All' || p.subcategory === state.subcategory;
          const q = state.query.trim().toLowerCase();
          const matchQuery = !q ||
            p.name.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q);
          return matchCat && matchSub && matchQuery;
        });

        catGrid.innerHTML = filtered.map(createProductCard).join('');
        if (emptyState) {
          emptyState.hidden = filtered.length > 0;
        }
      };

      catButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          catButtons.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          state.category = btn.dataset.catFilter;
          renderCatalogue();
        });
      });

      subSelect?.addEventListener('change', (e) => {
        state.subcategory = e.target.value;
        renderCatalogue();
      });

      searchInput?.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderCatalogue();
      });

      clearBtn?.addEventListener('click', () => {
        state = { category: 'All', subcategory: 'All', query: '' };
        if (searchInput) searchInput.value = '';
        if (subSelect) subSelect.value = 'All';
        catButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.catFilter === 'All'));
        renderCatalogue();
      });

      viewBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          viewBtns.forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          catGrid.classList.toggle('is-list-view', btn.dataset.viewMode === 'list');
        });
      });

      renderCatalogue();
    }

    // Delegated Quick View listener
    document.addEventListener('click', (e) => {
      const qvBtn = e.target.closest('[data-quick-view]');
      if (!qvBtn) return;
      const product = products.find((p) => p.id === qvBtn.dataset.quickView);
      openQuickView(product);
    });
  });
})();
