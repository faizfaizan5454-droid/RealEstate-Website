/**
 * PrimeEstate – Core Scripts
 * ============================================================
 * Handles: Navbar, Mobile Nav, Scroll effects, Toast, Counter
 * animations, Tabs, Modals, and global utilities.
 * ============================================================
 */

// ── DOM Ready Helper ──────────────────────────────────────────
function ready(fn) {
  if (document.readyState !== 'loading') fn();
  else document.addEventListener('DOMContentLoaded', fn);
}

// ── Navbar ────────────────────────────────────────────────────
ready(function() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  // On transparent hero pages, switch to scrolled after 80px
  const isTransparent = navbar.classList.contains('transparent');

  function handleScroll() {
    if (!isTransparent) return;
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }

  if (isTransparent) {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // Active nav link highlighting
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && currentPage === href) {
      link.classList.add('active');
    }
  });
});

// ── Mobile Navigation ─────────────────────────────────────────
ready(function() {
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');

  if (!hamburger || !mobileNav) return;

  function openMobileNav() {
    mobileNav.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });

  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  // Close on outside click
  mobileNav.addEventListener('click', e => {
    if (e.target === mobileNav) closeMobileNav();
  });
});

// ── Scroll-to-Top Button ──────────────────────────────────────
ready(function() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});

// ── Animated Number Counters ──────────────────────────────────
/**
 * Animates a number from 0 to its data-target value.
 * Uses IntersectionObserver so it fires only when visible.
 */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const duration = 1800;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}
ready(initCounters);

// ── Toast Notification System ─────────────────────────────────
/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'info'|'default'} type
 * @param {number} duration - ms before auto-dismiss
 */
function showToast(message, type = 'default', duration = 4000) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', default: 'fa-bell' };
  const icon  = icons[type] || icons.default;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${icon} toast-icon"></i>
    <span class="toast-message">${message}</span>
    <i class="fas fa-times toast-close" onclick="dismissToast(this.parentElement)"></i>
  `;
  container.appendChild(toast);

  setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
  if (!toast || !toast.parentElement) return;
  toast.style.animation = 'slideOut 0.3s ease forwards';
  setTimeout(() => toast.remove(), 300);
}

// ── Tabs Component ────────────────────────────────────────────
ready(function() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    const buttons = tabGroup.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');
        const parent   = tabGroup.closest('.tabs-wrap') || document;

        // Deactivate all
        tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        parent.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

        // Activate selected
        btn.classList.add('active');
        const panel = parent.querySelector(`#${targetId}`);
        if (panel) panel.classList.add('active');
      });
    });
  });
});

// ── Modal System ──────────────────────────────────────────────
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

ready(function() {
  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // Close modal on [data-close-modal] click
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // ESC key closes modal
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal-overlay.open').forEach(modal => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
});

// ── Form Validation ───────────────────────────────────────────
/**
 * Validate a form element. Marks invalid fields with 'error' class.
 * @param {HTMLFormElement} form
 * @returns {boolean} true if all required fields pass
 */
function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const val = field.value.trim();
    if (!val) {
      field.classList.add('error');
      valid = false;
    } else {
      field.classList.remove('error');
    }

    // Email validation
    if (field.type === 'email' && val) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(val)) {
        field.classList.add('error');
        valid = false;
      }
    }

    // Phone validation (Pakistani)
    if (field.type === 'tel' && val) {
      const phoneRe = /^(\+92|0)[0-9]{10}$/;
      if (!phoneRe.test(val.replace(/\s/g, ''))) {
        field.classList.add('error');
        valid = false;
      }
    }
  });
  return valid;
}

// Clear error on input
ready(function() {
  document.querySelectorAll('.form-control, .search-field select, .search-field input').forEach(field => {
    field.addEventListener('input', () => field.classList.remove('error'));
  });
});

// ── Search Bar (Homepage) ─────────────────────────────────────
ready(function() {
  const searchForm = document.getElementById('heroSearchForm');
  if (!searchForm) return;

  // Search tab switching (Rent / Buy)
  const searchTabs = searchForm.querySelectorAll('.search-tab');
  searchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      searchTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // Update hidden purpose field if present
      const purposeField = searchForm.querySelector('[name="purpose"]');
      if (purposeField) purposeField.value = tab.getAttribute('data-purpose') || 'all';
    });
  });

  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const params = new URLSearchParams();
    new FormData(searchForm).forEach((val, key) => {
      if (val) params.set(key, val);
    });
    window.location.href = 'properties.html?' + params.toString();
  });
});

// ── Lazy-load Animations (scroll reveal) ─────────────────────
ready(function() {
  if (!('IntersectionObserver' in window)) return;

  const revealItems = document.querySelectorAll('.reveal');
  if (!revealItems.length) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach(el => revealObserver.observe(el));
});

// ── WhatsApp Inquiry ──────────────────────────────────────────
/**
 * Open WhatsApp with a pre-filled message.
 * @param {string} phone   - WhatsApp number without + (e.g. '923005551234')
 * @param {string} message - message to pre-fill
 */
function openWhatsApp(phone, message) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// ── Utility: Get URL param ────────────────────────────────────
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// ── Utility: Truncate text ────────────────────────────────────
function truncate(text, maxLen = 120) {
  if (!text) return '';
  return text.length > maxLen ? text.slice(0, maxLen).trim() + '…' : text;
}

// ── Inject Google Fonts & Font Awesome (if not in HTML) ───────
(function ensureFonts() {
  if (!document.querySelector('link[href*="fonts.googleapis"]')) {
    const link = document.createElement('link');
    link.rel  = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
  }
  if (!document.querySelector('link[href*="font-awesome"], link[href*="fontawesome"]')) {
    const fa = document.createElement('link');
    fa.rel  = 'stylesheet';
    fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css';
    document.head.appendChild(fa);
  }
})();
