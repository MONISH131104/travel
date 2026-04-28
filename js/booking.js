/* =====================================================
   booking.js — 4-step booking flow state machine,
   UPI app selector, people counter, order summary sync
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── STATE ───────────────────────────────────────── */
  let currentStep  = 1;
  let numPeople    = 2;
  let selPrice     = 1200;
  let selExp       = 'Heritage Walk';
  let selDur       = '3 hrs';
  let selTime      = '8:00 AM';
  let selUpiApp    = 'GPay';

  const UPI_APP_EMOJIS = { gpay: '💚', phonepe: '💜', paytm: '🔵', bhim: '🇮🇳' };

  /* ── STEP NAVIGATION ─────────────────────────────── */
  window.goBookStep = function (n) {
    if (n < 1 || n > 4) return;
    // Validate step 1
    if (n > 1 && currentStep === 1) {
      const date = document.getElementById('b-date')?.value;
      if (!date) { window.showToast('Please pick a date', 'error'); return; }
    }
    // Validate step 2
    if (n > 2 && currentStep === 2) {
      const phone = document.getElementById('c-phone')?.value.trim();
      const first = document.getElementById('c-first')?.value.trim();
      if (!first || !phone) { window.showToast('Please fill in your name and phone number', 'error'); return; }
    }

    // Hide old, show new
    document.getElementById(`bstep-${currentStep}`)?.classList.remove('active');
    document.getElementById(`bstep-${n}`)?.classList.add('active');

    // Update dot states
    for (let i = 1; i <= 4; i++) {
      const dot   = document.getElementById(`dot-${i}`);
      const title = document.getElementById(`title-${i}`);
      if (!dot) continue;
      dot.className  = 'bstep-dot' + (i < n ? ' done' : i === n ? ' active' : '');
      if (title) title.className = 'bstep-title' + (i <= n ? '' : ' muted');
      if (i < 4) {
        const line = document.getElementById(`line-${i}`);
        if (line) line.className = 'bstep-line' + (i < n ? ' done' : '');
      }
    }

    currentStep = n;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // If step 4 (confirmation), hide order summary
    const summary = document.querySelector('.order-summary');
    if (summary) summary.style.display = n === 4 ? 'none' : '';
    // Hide progress bar on step 4
    const progress = document.getElementById('booking-progress');
    if (progress) progress.style.display = n === 4 ? 'none' : '';
  };

  /* ── EXPERIENCE SELECTOR ─────────────────────────── */
  document.querySelectorAll('input[name="exp"]').forEach(radio => {
    radio.addEventListener('change', () => {
      selPrice = parseInt(radio.dataset.price, 10);
      selExp   = radio.closest('label').querySelector('div div').textContent.split('—')[0].trim();
      selDur   = radio.dataset.dur;
      // Highlight selected label
      document.querySelectorAll('input[name="exp"]').forEach(r => {
        r.closest('label').style.borderColor = r.checked ? 'var(--saffron)' : 'var(--gray-200)';
        r.closest('label').style.background  = r.checked ? 'rgba(232,104,26,0.04)' : '';
      });
      updateSummary();
      // Update summary price
      const sp = document.getElementById('summary-price');
      if (sp) sp.textContent = `₹${selPrice.toLocaleString('en-IN')}`;
    });
  });

  /* ── TIME SLOT ────────────────────────────────────── */
  window.selectSlot = function (el) {
    document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    selTime = el.textContent.replace('⏰ ', '').replace('🌤 ', '').replace('🌆 ', '').trim();
    const ordTime = document.getElementById('ord-time');
    if (ordTime) ordTime.textContent = selTime;
  };

  /* ── PEOPLE COUNTER ─────────────────────────────── */
  window.changePeople = function (delta) {
    numPeople = Math.max(1, Math.min(8, numPeople + delta));
    const disp = document.getElementById('ppl-display');
    if (disp) disp.textContent = numPeople;
    const dec = document.getElementById('ppl-dec');
    if (dec) dec.disabled = numPeople <= 1;
    updateSummary();
  };

  /* ── UPI APP SELECTOR ────────────────────────────── */
  window.selectUpi = function (el, app) {
    document.querySelectorAll('.upi-app').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
    selUpiApp = el.querySelector('.upi-app-name').textContent;
    const btn = document.getElementById('pay-now-btn');
    if (btn) {
      btn.innerHTML = `<span>${UPI_APP_EMOJIS[app]}</span> Pay ₹${(selPrice * numPeople).toLocaleString('en-IN')} with ${selUpiApp}`;
    }
  };

  /* ── PAYMENT PROCESSING (SIMULATED) ──────────────── */
  window.processPayment = function () {
    const btn = document.getElementById('pay-now-btn');
    if (btn) {
      btn.innerHTML  = '⏳ Processing payment…';
      btn.disabled   = true;
      btn.style.background = 'linear-gradient(135deg,#5a5a5a,#888)';
    }
    setTimeout(() => {
      window.showToast('Payment successful! ₹' + (selPrice * numPeople).toLocaleString('en-IN') + ' paid', 'success');
      setTimeout(() => goBookStep(4), 600);
    }, 2000);
  };

  /* ── UPDATE ORDER SUMMARY ────────────────────────── */
  function updateSummary () {
    const total = selPrice * numPeople;
    const id = s => document.getElementById(s);
    if (id('ord-exp'))   id('ord-exp').textContent   = selExp.replace(/^[^\w]*/, '').trim();
    if (id('ord-dur'))   id('ord-dur').textContent   = selDur;
    if (id('ord-ppl'))   id('ord-ppl').textContent   = `${numPeople} adult${numPeople > 1 ? 's' : ''}`;
    if (id('ord-pper'))  id('ord-pper').textContent  = `₹${selPrice.toLocaleString('en-IN')}`;
    if (id('ord-total')) id('ord-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    if (id('pay-amount-display')) id('pay-amount-display').textContent = `₹${total.toLocaleString('en-IN')}`;
    // Update pay button total
    const payBtn = document.getElementById('pay-now-btn');
    if (payBtn && !payBtn.disabled) {
      payBtn.innerHTML = `<span>${UPI_APP_EMOJIS.gpay}</span> Pay ₹${total.toLocaleString('en-IN')} with ${selUpiApp}`;
    }
  }

  /* ── DATE CHANGE ──────────────────────────────────── */
  document.getElementById('b-date')?.addEventListener('change', (e) => {
    const d = new Date(e.target.value);
    const fmt = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const ordDate = document.getElementById('ord-date');
    if (ordDate) ordDate.textContent = fmt;
  });

  /* ── INIT ────────────────────────────────────────── */
  updateSummary();
});
