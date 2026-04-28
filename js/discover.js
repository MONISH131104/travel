/* =====================================================
   discover.js — Filter sidebar, sort, mobile drawer,
   guide card interactions
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PRICE RANGE SLIDER ─────────────────────────── */
  const priceRange = document.getElementById('price-range');
  const priceVal   = document.getElementById('price-val');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      const v = parseInt(priceRange.value, 10);
      priceVal.textContent = `Up to ₹${v.toLocaleString('en-IN')}`;
    });
  }

  /* ── RATING FILTER ───────────────────────────────── */
  document.querySelectorAll('.rating-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.rating-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
    });
  });

  /* ── APPLY FILTERS ───────────────────────────────── */
  const applyBtn = document.getElementById('apply-filters');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      window.showToast('Filters applied — showing 6 guides', 'success');
      // Animate cards refresh
      const grid = document.getElementById('guides-grid');
      if (grid) {
        grid.style.opacity = '0';
        grid.style.transform = 'translateY(8px)';
        setTimeout(() => {
          grid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          grid.style.opacity  = '1';
          grid.style.transform = 'translateY(0)';
        }, 200);
      }
    });
  }

  /* ── RESET FILTERS ───────────────────────────────── */
  document.getElementById('reset-filters')?.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.filter-checkbox input').forEach(cb => cb.checked = false);
    if (priceRange) { priceRange.value = 3000; priceVal.textContent = 'Up to ₹3,000'; }
    document.querySelectorAll('.rating-option').forEach(o => o.classList.remove('active'));
    document.querySelector('.rating-option')?.classList.add('active');
    window.showToast('Filters reset', 'info');
  });

  /* ── MOBILE FILTER DRAWER ────────────────────────── */
  const mobileBtn     = document.getElementById('mobile-filter-btn');
  const mobileOverlay = document.getElementById('filter-overlay-mobile');
  const mobileSidebar = document.getElementById('filter-sidebar-mobile');
  const mobileClose   = document.getElementById('filter-mobile-close');
  const mobileApply   = document.getElementById('mobile-apply-filters');

  const openMobileFilter  = () => { mobileSidebar?.classList.add('open'); mobileOverlay?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMobileFilter = () => { mobileSidebar?.classList.remove('open'); mobileOverlay?.classList.remove('open'); document.body.style.overflow = ''; };

  mobileBtn?.addEventListener('click', openMobileFilter);
  mobileOverlay?.addEventListener('click', closeMobileFilter);
  mobileClose?.addEventListener('click', closeMobileFilter);
  mobileApply?.addEventListener('click', () => { closeMobileFilter(); window.showToast('Filters applied', 'success'); });

  /* ── SORT SELECT ─────────────────────────────────── */
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    const labels = {
      'top'        : 'Sorted by top rating',
      'price-low'  : 'Sorted by price: low to high',
      'price-high' : 'Sorted by price: high to low',
      'reviews'    : 'Sorted by most reviews',
      'newest'     : 'Sorted by newest',
    };
    window.showToast(labels[e.target.value] || 'Sorted', 'info');
  });

  /* ── ACTIVE FILTER TAG REMOVAL ───────────────────── */
  document.querySelectorAll('.active-filter-tag button').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.active-filter-tag')?.remove();
      const count = document.querySelectorAll('.active-filter-tag').length;
      const countEl = document.getElementById('filter-count');
      if (countEl) countEl.textContent = count || '';
    });
  });

  /* ── LOAD MORE ───────────────────────────────────── */
  document.getElementById('load-more')?.addEventListener('click', function () {
    this.textContent = 'Loading…';
    this.disabled = true;
    setTimeout(() => {
      window.showToast('All 24 guides loaded', 'success');
      this.textContent = 'No more guides';
    }, 1200);
  });

  /* ── SEARCH SUBMIT ───────────────────────────────── */
  document.getElementById('search-submit')?.addEventListener('click', () => {
    const dest = document.getElementById('search-dest')?.value.trim();
    const countEl = document.getElementById('guide-count');
    if (dest && countEl) {
      countEl.closest('.results-count').innerHTML = `<span>${countEl.textContent}</span> guides in ${dest}`;
      window.showToast(`Showing guides in ${dest}`, 'success');
    }
  });

});
