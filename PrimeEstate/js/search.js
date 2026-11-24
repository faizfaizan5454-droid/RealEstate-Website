/**
 * PrimeEstate – Search & Filter Logic
 * ============================================================
 * Handles the Properties page: filtering, sorting, pagination,
 * and view toggle (grid vs list).
 * ============================================================
 */

// ── Page State ────────────────────────────────────────────────
let currentPage   = 1;
const ITEMS_PER_PAGE = 9;
let filteredProperties = [];
let currentView   = 'grid'; // 'grid' | 'list'
let sortOrder     = 'newest';

// ── Initialize on Properties Page ────────────────────────────
ready(function() {
  if (!document.getElementById('propertiesGrid')) return;

  // Load URL params (from homepage search)
  loadFiltersFromURL();

  // Apply initial filter
  applyFilters();

  // Attach filter form listener
  const filterForm = document.getElementById('filterForm');
  if (filterForm) {
    filterForm.addEventListener('input', debounce(applyFilters, 300));
    filterForm.addEventListener('change', applyFilters);
  }

  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      sortOrder = this.value;
      currentPage = 1;
      renderPage();
    });
  }

  // View toggle
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentView = this.getAttribute('data-view');
      const grid = document.getElementById('propertiesGrid');
      if (grid) {
        grid.className = currentView === 'list' ? 'properties-list' : 'properties-grid';
      }
    });
  });

  // Mobile filter toggle
  const filterToggle = document.getElementById('filterToggle');
  const filterSidebar = document.querySelector('.filter-sidebar');
  if (filterToggle && filterSidebar) {
    filterToggle.addEventListener('click', () => {
      filterSidebar.classList.toggle('mobile-open');
    });
  }
});

// ── Load Filters from URL ─────────────────────────────────────
function loadFiltersFromURL() {
  const params = new URLSearchParams(window.location.search);
  const form   = document.getElementById('filterForm');
  if (!form) return;

  ['location', 'type', 'purpose', 'bedrooms', 'status', 'minPrice', 'maxPrice', 'query'].forEach(key => {
    const val = params.get(key);
    if (!val) return;
    const field = form.querySelector(`[name="${key}"]`);
    if (field) field.value = val;
  });
}

// ── Apply All Filters ─────────────────────────────────────────
function applyFilters() {
  const form = document.getElementById('filterForm');
  const filters = {};

  if (form) {
    const data = new FormData(form);
    ['location', 'type', 'purpose', 'status', 'bedrooms'].forEach(key => {
      const val = data.get(key) || form.querySelector(`[name="${key}"]`)?.value;
      if (val && val !== 'all' && val !== '') filters[key] = val;
    });

    const minPrice = form.querySelector('[name="minPrice"]')?.value;
    const maxPrice = form.querySelector('[name="maxPrice"]')?.value;
    if (minPrice) filters.minPrice = parseInt(minPrice);
    if (maxPrice) filters.maxPrice = parseInt(maxPrice);

    const query = form.querySelector('[name="query"]')?.value;
    if (query) filters.query = query;
  }

  filteredProperties = filterProperties(filters);
  sortProperties();
  currentPage = 1;
  updateResultCount();
  renderPage();
}

// ── Sort ──────────────────────────────────────────────────────
function sortProperties() {
  switch (sortOrder) {
    case 'newest':
      filteredProperties.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
      break;
    case 'oldest':
      filteredProperties.sort((a, b) => new Date(a.addedDate) - new Date(b.addedDate));
      break;
    case 'price-low':
      filteredProperties.sort((a, b) => (a.rentPrice || a.salePrice || 0) - (b.rentPrice || b.salePrice || 0));
      break;
    case 'price-high':
      filteredProperties.sort((a, b) => (b.rentPrice || b.salePrice || 0) - (a.rentPrice || a.salePrice || 0));
      break;
    case 'popular':
      filteredProperties.sort((a, b) => (b.views || 0) - (a.views || 0));
      break;
  }
}

// ── Render Current Page ───────────────────────────────────────
function renderPage() {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end   = start + ITEMS_PER_PAGE;
  const page  = filteredProperties.slice(start, end);

  renderProperties(page, grid);
  renderPagination();
}

// ── Pagination ────────────────────────────────────────────────
function renderPagination() {
  const container = document.getElementById('pagination');
  if (!container) return;

  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '';

  // Prev button
  html += `<button class="page-btn" onclick="goToPage(${currentPage - 1})"
    ${currentPage === 1 ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>
    <i class="fas fa-chevron-left"></i>
  </button>`;

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}"
        onclick="goToPage(${i})">${i}</button>`;
    } else if (Math.abs(i - currentPage) === 2) {
      html += `<span style="display:flex;align-items:center;color:var(--gray-dark)">…</span>`;
    }
  }

  // Next button
  html += `<button class="page-btn" onclick="goToPage(${currentPage + 1})"
    ${currentPage === totalPages ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>
    <i class="fas fa-chevron-right"></i>
  </button>`;

  container.innerHTML = html;
}

function goToPage(page) {
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderPage();
  window.scrollTo({ top: document.getElementById('propertiesGrid').offsetTop - 100, behavior: 'smooth' });
}

// ── Result Count ──────────────────────────────────────────────
function updateResultCount() {
  const countEl = document.getElementById('resultCount');
  if (countEl) {
    countEl.innerHTML = `Showing <span>${filteredProperties.length}</span> properties`;
  }
}

// ── Clear All Filters ─────────────────────────────────────────
function clearAllFilters() {
  const form = document.getElementById('filterForm');
  if (form) {
    form.querySelectorAll('select, input').forEach(field => {
      field.value = field.tagName === 'SELECT' ? 'all' : '';
    });
  }
  applyFilters();
}

// ── Debounce ──────────────────────────────────────────────────
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
