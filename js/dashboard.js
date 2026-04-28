/* =====================================================
   dashboard.js — Chart animations, earnings calc,
   booking accept/reject, availability calendar
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── ANIMATE CHART BARS ON LOAD ──────────────────── */
  const bars = document.querySelectorAll('.chart-bar');
  if (bars.length) {
    // Store target heights then set to 0 for animation
    const targets = Array.from(bars).map(b => b.style.height);
    bars.forEach(b => { b.style.height = '0px'; b.style.transition = 'none'; });

    setTimeout(() => {
      bars.forEach((b, i) => {
        b.style.transition = `height 0.7s cubic-bezier(0.34, 1.1, 0.64, 1) ${i * 80}ms`;
        b.style.height = targets[i];
      });
    }, 400);
  }

  /* ── BOOKING ACCEPT/REJECT ───────────────────────── */
  document.querySelectorAll('.bookings-table .btn-primary').forEach(btn => {
    if (btn.textContent.trim() === 'Accept') {
      btn.addEventListener('click', function () {
        this.textContent = '✓ Accepted';
        this.className   = 'btn btn-ghost btn-sm';
        this.disabled    = true;
        const row  = this.closest('tr');
        const pill = row?.querySelector('.status-pill');
        if (pill) { pill.className = 'status-pill status-confirmed'; pill.textContent = '● Confirmed'; }
        window.showToast('Booking confirmed! Ananya will receive a notification.', 'success');
      });
    }
  });

  /* ── PROFILE COMPLETENESS ANIMATED RING ─────────── */
  const ring = document.querySelector('.ring-svg circle:nth-child(2)');
  if (ring) {
    const circumference = 2 * Math.PI * 32; // r = 32
    const score  = 85;
    const offset = circumference * (1 - score / 100);
    ring.style.transition = 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)';
    ring.style.strokeDasharray  = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference}`; // start from 0%
    setTimeout(() => {
      ring.style.strokeDashoffset = offset;
    }, 600);
  }

  /* ── AVAILABILITY CALENDAR TOGGLE ────────────────── */
  // (Calendar cells toggle on click — handled inline in HTML)
  // But we add touch-friendly handling here
  document.querySelectorAll('[onclick*="style.background"]').forEach(cell => {
    cell.addEventListener('touchend', function(e) {
      e.preventDefault();
      const isBlocked = this.style.background.includes('211,47,47');
      this.style.background = isBlocked
        ? 'rgba(45,80,22,0.08)' : 'rgba(211,47,47,0.08)';
      this.style.color = isBlocked ? 'var(--forest)' : '#C62828';
      this.style.borderColor = isBlocked
        ? 'rgba(45,80,22,0.1)' : 'rgba(211,47,47,0.15)';
    });
  });

  /* ── LIVE DATE IN GREETING ───────────────────────── */
  const dateEl = document.getElementById('dash-date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-IN', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
  }

  /* ── GREETING BY TIME-OF-DAY ─────────────────────── */
  const greetEl = document.querySelector('.dash-greeting');
  if (greetEl) {
    const h = new Date().getHours();
    const greeting = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    greetEl.innerHTML = `${greeting}, <span>Priya! 👋</span>`;
  }

  /* ── STAT TILE COUNTER ANIMATION ────────────────── */
  const statCounters = document.querySelectorAll('.stat-tile-value[data-count]');
  statCounters.forEach(el => {
    const end  = parseInt(el.dataset.count, 10);
    const suf  = el.dataset.suffix || '';
    let cur    = 0;
    const step = Math.ceil(end / 40);
    const timer = setInterval(() => {
      cur = Math.min(cur + step, end);
      el.textContent = cur.toLocaleString('en-IN') + suf;
      if (cur >= end) clearInterval(timer);
    }, 25);
  });

  /* ── TRAIL PUBLISH CONFIRMATION ──────────────────── */
  document.querySelectorAll('.trail-builder-actions .btn-primary')?.forEach(btn => {
    if (btn.textContent.trim() === 'Publish') {
      btn.addEventListener('click', function () {
        this.textContent = '✓ Published!';
        this.className   = 'btn btn-ghost btn-sm';
        this.disabled    = true;
        const card = this.closest('.trail-builder-card');
        const badge = card?.querySelector('.badge-sand');
        if (badge) { badge.className = 'badge badge-verified'; badge.textContent = 'Published'; }
        window.showToast('Trail published! It\'s now live on your profile.', 'success');
      });
    }
  });

  /* ── SUBSCRIPTION UPGRADE PROMPT ────────────────── */
  document.querySelector('.sub-banner .btn-white')?.addEventListener('click', () => {
    window.showToast('Managing your subscription…', 'info');
  });

  /* ── NAV LINK SECTION SWITCHING ─────────────────── */
  document.querySelectorAll('.dash-nav-link[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.getAttribute('href').slice(1);
      if (typeof window.showSection === 'function') {
        window.showSection(section, link);
      }
    });
  });

  /* ── MOBILE SIDEBAR OVERLAY CLOSE ───────────────── */
  document.getElementById('dash-main')?.addEventListener('click', () => {
    const sidebar = document.getElementById('dash-sidebar');
    if (sidebar?.classList.contains('open') && window.innerWidth < 900) {
      sidebar.classList.remove('open');
    }
  });

});
