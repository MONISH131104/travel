/* =====================================================
   main.js — Global interactions: Nav, scroll, 
   IntersectionObserver, mobile drawer, loader
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── PAGE LOADER ─────────────────────────────── */
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('done'), 300);
    });
  }

  /* ─── STICKY NAV ──────────────────────────────── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── MOBILE DRAWER ───────────────────────────── */
  const hamburger = document.getElementById('nav-hamburger');
  const drawer    = document.getElementById('nav-drawer');
  const overlay   = document.getElementById('nav-overlay');
  const closeBtn  = document.getElementById('drawer-close');

  const openDrawer = () => {
    drawer?.classList.add('open');
    overlay?.classList.add('show');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    drawer?.classList.remove('open');
    overlay?.classList.remove('show');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', openDrawer);
  overlay?.addEventListener('click', closeDrawer);
  closeBtn?.addEventListener('click', closeDrawer);

  /* ─── INTERSECTION OBSERVER (Scroll animations) ─ */
  const animateEls = document.querySelectorAll('.animate-on-scroll, .stagger');
  if (animateEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animateEls.forEach(el => observer.observe(el));
  }

  /* ─── SMOOTH ACTIVE NAV LINK ─────────────────── */
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.style.color = 'var(--saffron)';
    }
  });

  /* ─── TOAST SYSTEM ────────────────────────────── */
  window.showToast = (msg, type = 'info', duration = 3500) => {
    const container = document.querySelector('.toast-container') || (() => {
      const c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    })();

    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span> ${msg}`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  /* ─── MODAL SYSTEM ────────────────────────────── */
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const modals        = document.querySelectorAll('.modal-overlay');

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.modal);
      target?.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  modals.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
    overlay.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  });

  /* ─── PARALLAX HERO ───────────────────────────── */
  const heroImg = document.querySelector('.hero-parallax');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroImg.style.transform = `translateY(${y * 0.4}px)`;
    }, { passive: true });
  }

  /* ─── NUMBER COUNTER ANIMATION ─────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el  = entry.target;
          const end = parseInt(el.dataset.count, 10);
          const suf = el.dataset.suffix || '';
          let current = 0;
          const step  = Math.ceil(end / 50);
          const timer = setInterval(() => {
            current = Math.min(current + step, end);
            el.textContent = current.toLocaleString('en-IN') + suf;
            if (current >= end) clearInterval(timer);
          }, 30);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => countObserver.observe(el));
  }

  /* ─── CHIP TOGGLE (filter chips) ─────────────── */
  document.querySelectorAll('.chip-group').forEach(group => {
    const multi = group.dataset.multi === 'true';
    group.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (!multi) group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.toggle('active');
      });
    });
  });

});
