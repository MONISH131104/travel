/* =====================================================
   profile.js — Booking card interactions, price
   calculator, people counter, option selector
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  let selectedPrice  = 1200;
  let selectedLabel  = 'Heritage Walk';
  let numPeople      = 2;

  /* ── BOOKING OPTION SELECTOR ────────────────────── */
  document.querySelectorAll('.booking-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.booking-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      selectedPrice = parseInt(opt.dataset.price, 10);
      selectedLabel = opt.querySelector('.booking-option-label')?.textContent || 'Experience';
      updateBreakdown();
    });
  });

  /* ── PEOPLE COUNTER ─────────────────────────────── */
  window.changePeople = function (delta) {
    numPeople = Math.max(1, Math.min(6, numPeople + delta));
    const el = document.getElementById('ppl-count');
    if (el) el.textContent = numPeople;
    document.getElementById('ppl-minus').disabled = numPeople <= 1;
    updateBreakdown();
  };

  /* ── PRICE BREAKDOWN ────────────────────────────── */
  function updateBreakdown() {
    const subtotal = selectedPrice * numPeople;
    const el = id => document.getElementById(id);
    if (el('breakdown-exp'))     el('breakdown-exp').textContent     = `${selectedLabel} × ${numPeople} people`;
    if (el('breakdown-subtotal'))el('breakdown-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (el('breakdown-total'))   el('breakdown-total').textContent   = `₹${subtotal.toLocaleString('en-IN')}`;
  }

  /* ── DATE VALIDATION ────────────────────────────── */
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.value = today.toISOString().split('T')[0];
  }

  /* ── BOOK NOW CTA ───────────────────────────────── */
  document.getElementById('book-now-btn')?.addEventListener('click', (e) => {
    const date = document.getElementById('booking-date')?.value;
    if (!date) {
      e.preventDefault();
      window.showToast('Please select a date', 'error');
      return;
    }
    // Let the link navigate to booking.html
  });

  /* ── REVIEW LOAD MORE ───────────────────────────── */
  document.getElementById('load-reviews')?.addEventListener('click', function () {
    this.textContent = 'Loading reviews…';
    this.disabled = true;
    setTimeout(() => {
      window.showToast('All 127 reviews are shown', 'info');
      this.textContent = 'All reviews loaded';
    }, 1000);
  });

  /* ── HERO BOOK SMOOTH SCROLL ────────────────────── */
  document.getElementById('hero-book-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ── INIT ────────────────────────────────────────── */
  updateBreakdown();
});
