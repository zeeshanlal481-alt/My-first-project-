// =========================================
//   GWADAR SHINWARI RESTAURANT — SCRIPT.JS
// =========================================

const WHATSAPP_NUMBER = '923001234567'; // Replace with real number

// ── Utility ──────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ── Navbar ───────────────────────────────
function initNavbar() {
  const navbar = $('.navbar');
  const hamburger = $('.hamburger');
  const navMobile = $('.nav-mobile');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMobile.classList.toggle('open');
    });
    // Close on nav link click
    $$('a', navMobile).forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMobile.classList.remove('open');
      });
    });
  }

  // Highlight active page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ── Scroll Fade-In ────────────────────────
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.fade-in').forEach(el => observer.observe(el));
}

// ── Menu Filtering ────────────────────────
function initMenuFilter() {
  const filterBtns = $$('.filter-btn');
  const menuItems = $$('.menu-card[data-category]');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;

      menuItems.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.classList.remove('menu-item-hidden');
        } else {
          item.classList.add('menu-item-hidden');
        }
      });
    });
  });
}

// ── WhatsApp Order ────────────────────────
function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
}

function initWhatsAppButtons() {
  // Menu order buttons
  $$('.wa-order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      const msg = `Assalam o Alaikum! I want to order *${item}* from Gwadar Shinwari Restaurant. Please confirm availability and price. Thank you! 🍖`;
      openWhatsApp(msg);
    });
  });

  // General contact WA buttons
  $$('.wa-general-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      openWhatsApp("Assalam o Alaikum! I would like to inquire about Gwadar Shinwari Restaurant. Please assist me.");
    });
  });
}

// ── Form Validation ───────────────────────
function showError(input, msg) {
  input.classList.add('error');
  const errEl = input.parentElement.querySelector('.error-msg');
  if (errEl) { errEl.textContent = '⚠ ' + msg; errEl.classList.add('show'); }
}

function clearError(input) {
  input.classList.remove('error');
  const errEl = input.parentElement.querySelector('.error-msg');
  if (errEl) errEl.classList.remove('show');
}

function validatePhone(phone) {
  return /^[+]?[\d\s\-()]{10,15}$/.test(phone.trim());
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateField(input) {
  const val = input.value.trim();
  const type = input.dataset.validate;

  clearError(input);

  if (input.required && !val) {
    showError(input, 'This field is required.');
    return false;
  }
  if (type === 'phone' && val && !validatePhone(val)) {
    showError(input, 'Please enter a valid phone number (10-15 digits).');
    return false;
  }
  if (type === 'email' && val && !validateEmail(val)) {
    showError(input, 'Please enter a valid email address.');
    return false;
  }
  if (type === 'date') {
    const selected = new Date(val);
    const today = new Date(); today.setHours(0,0,0,0);
    if (selected < today) {
      showError(input, 'Please select a future date.');
      return false;
    }
  }
  if (type === 'guests') {
    const n = parseInt(val);
    if (n < 1 || n > 50) {
      showError(input, 'Number of guests must be between 1 and 50.');
      return false;
    }
  }
  return true;
}

function initForms() {
  $$('form[data-validate-form]').forEach(form => {
    const inputs = $$('input, select, textarea', form);

    // Live validation on blur
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => clearError(input));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      inputs.forEach(input => {
        if (!validateField(input)) valid = false;
      });

      if (valid) {
        const successEl = form.querySelector('.success-banner');
        if (successEl) {
          successEl.classList.add('show');
          form.reset();
          setTimeout(() => successEl.classList.remove('show'), 6000);
        }
      } else {
        // Scroll to first error
        const firstErr = form.querySelector('input.error, select.error, textarea.error');
        if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

// ── Smooth scroll for anchor links ────────
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ── Star Rating UI ────────────────────────
function initStarRating() {
  $$('.star-rating-input').forEach(container => {
    const stars = $$('i', container);
    stars.forEach((star, idx) => {
      star.addEventListener('mouseover', () => {
        stars.forEach((s, i) => {
          s.className = i <= idx ? 'fas fa-star' : 'far fa-star';
        });
      });
      star.addEventListener('click', () => {
        container.dataset.rating = idx + 1;
      });
      star.addEventListener('mouseout', () => {
        const rating = parseInt(container.dataset.rating || 0);
        stars.forEach((s, i) => {
          s.className = i < rating ? 'fas fa-star' : 'far fa-star';
        });
      });
    });
  });
}

// ── Set min date on booking form ──────────
function initDateConstraints() {
  $$('input[type="date"]').forEach(input => {
    const today = new Date().toISOString().split('T')[0];
    input.min = today;
  });
}

// ── Counter Animation ─────────────────────
function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + (el.dataset.suffix || '');
        if (current >= target) clearInterval(timer);
      }, 20);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ── Page Load ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFadeIn();
  initMenuFilter();
  initWhatsAppButtons();
  initForms();
  initSmoothScroll();
  initStarRating();
  initDateConstraints();
  initCounters();
});
