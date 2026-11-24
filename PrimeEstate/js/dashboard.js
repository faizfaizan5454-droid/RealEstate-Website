/**
 * PrimeEstate – Admin Dashboard Scripts
 * ============================================================
 * Handles: Dashboard stats, property management, inquiries,
 * add/edit/delete property, status updates, and agent management.
 * ============================================================
 */

// ── Dashboard Init ────────────────────────────────────────────
ready(function() {
  if (!document.getElementById('adminDashboard')) return;
  requireAdmin();
  loadDashboardStats();
  loadRecentActivity();
  loadBarChart();
});

// ── Load Stats ────────────────────────────────────────────────
function loadDashboardStats() {
  const stats = getStats();

  const statMap = {
    'statTotal':     stats.total,
    'statAvailable': stats.available,
    'statRented':    stats.rented,
    'statSold':      stats.sold,
    'statForRent':   stats.forRent,
    'statForSale':   stats.forSale,
    'statTotalInq':  stats.totalInquiries,
    'statRentInq':   stats.rentalInquiries,
    'statBuyInq':    stats.purchaseInquiries,
    'statPendingInq':stats.pendingInquiries,
  };

  Object.entries(statMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('data-counter', val);
  });

  // Reinitialize counters after updating values
  initCounters();
}

// ── Recent Activity Feed ──────────────────────────────────────
function loadRecentActivity() {
  const container = document.getElementById('recentActivity');
  if (!container) return;

  const inquiries  = getInquiries().slice(0, 5);
  const properties = getProperties().slice(-3).reverse();

  let items = [];

  inquiries.forEach(inq => {
    items.push({
      icon: inq.type === 'rent' ? 'fa-home' : 'fa-handshake',
      color: inq.type === 'rent' ? 'blue' : 'gold',
      text: `<strong>${inq.name}</strong> submitted a ${inq.type} inquiry for <strong>${inq.propertyTitle || 'a property'}</strong>`,
      time: formatRelativeTime(inq.date),
    });
  });

  properties.forEach(prop => {
    items.push({
      icon: 'fa-plus-circle',
      color: 'green',
      text: `Property <strong>${prop.title}</strong> was added`,
      time: formatRelativeTime(prop.addedDate),
    });
  });

  if (items.length === 0) {
    container.innerHTML = '<p style="color:var(--gray-dark);font-size:0.88rem;text-align:center;padding:20px 0">No recent activity.</p>';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="activity-item">
      <div class="activity-dot ${item.color}">
        <i class="fas ${item.icon}"></i>
      </div>
      <div class="activity-text">
        <div class="activity-action">${item.text}</div>
        <div class="activity-time">${item.time}</div>
      </div>
    </div>
  `).join('');
}

// ── Bar Chart ─────────────────────────────────────────────────
function loadBarChart() {
  const chart = document.getElementById('statusChart');
  if (!chart) return;

  const stats = getStats();
  const maxVal = Math.max(stats.available, stats.rented, stats.sold, 1);

  const bars = [
    { label: 'Available', value: stats.available, cls: 'bar-gold' },
    { label: 'Rented',    value: stats.rented,    cls: 'bar-navy' },
    { label: 'Sold',      value: stats.sold,       cls: 'bar-gold' },
  ];

  chart.innerHTML = bars.map(bar => {
    const pct = Math.max((bar.value / maxVal) * 100, 2);
    return `
      <div class="bar-group">
        <div class="bar ${bar.cls}" style="height:${pct}%" title="${bar.value} ${bar.label}"></div>
        <div class="bar-label">${bar.label} (${bar.value})</div>
      </div>
    `;
  }).join('');
}

// ── Manage Properties Page ────────────────────────────────────
ready(function() {
  if (!document.getElementById('propertiesTableBody')) return;
  requireAdmin();
  loadPropertiesTable();

  const tableSearch = document.getElementById('tableSearch');
  if (tableSearch) {
    tableSearch.addEventListener('input', debounce(function() {
      loadPropertiesTable(this.value);
    }, 300));
  }
});

function loadPropertiesTable(searchQuery = '') {
  const tbody = document.getElementById('propertiesTableBody');
  if (!tbody) return;

  let properties = getProperties();
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    properties = properties.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q)
    );
  }

  if (properties.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--gray-dark)">No properties found.</td></tr>`;
    return;
  }

  tbody.innerHTML = properties.map(p => {
    const statusClass = { Available: 'pill-available', Rented: 'pill-rented', Sold: 'pill-sold' }[p.status] || '';
    return `
      <tr>
        <td><img src="${p.images[0]}" class="table-img" alt="${p.title}"
              onerror="this.src='https://images.unsplash.com/photo-1486325212027-8081e485255e?w=200&q=60'"></td>
        <td>
          <div style="font-weight:600;color:var(--navy);font-size:0.9rem">${p.title}</div>
          <div style="font-size:0.78rem;color:var(--gray-dark)">${p.location}</div>
        </td>
        <td>${p.type}</td>
        <td>${p.rentPrice ? formatRent(p.rentPrice) : '—'}</td>
        <td>${p.salePrice ? formatPKR(p.salePrice) : '—'}</td>
        <td><span class="status-pill ${statusClass}">${p.status}</span></td>
        <td>
          <select class="form-control" style="padding:6px;font-size:0.8rem;width:130px"
            onchange="quickStatusChange('${p.id}', this.value)">
            <option ${p.status==='Available'?'selected':''}>Available</option>
            <option ${p.status==='Rented'   ?'selected':''}>Rented</option>
            <option ${p.status==='Sold'     ?'selected':''}>Sold</option>
          </select>
        </td>
        <td>
          <div class="table-actions">
            <button class="table-btn table-btn-view"   onclick="window.open('../property-details.html?id=${p.id}','_blank')"><i class="fas fa-eye"></i></button>
            <button class="table-btn table-btn-edit"   onclick="editProperty('${p.id}')">  <i class="fas fa-edit"></i></button>
            <button class="table-btn table-btn-delete" onclick="confirmDelete('${p.id}')"><i class="fas fa-trash"></i></button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function quickStatusChange(id, newStatus) {
  updatePropertyStatus(id, newStatus);
  showToast(`Property status updated to "${newStatus}".`, 'success');
  loadPropertiesTable();
  loadDashboardStats();
}

function confirmDelete(id) {
  const prop = getPropertyById(id);
  if (!prop) return;
  if (confirm(`Delete "${prop.title}"? This cannot be undone.`)) {
    deleteProperty(id);
    showToast('Property deleted.', 'success');
    loadPropertiesTable();
    loadDashboardStats();
  }
}

function editProperty(id) {
  window.location.href = `add-property.html?edit=${id}`;
}

// ── Add / Edit Property Page ──────────────────────────────────
ready(function() {
  if (!document.getElementById('addPropertyForm')) return;
  requireAdmin();

  const editId = getParam('edit');
  if (editId) {
    const prop = getPropertyById(editId);
    if (prop) populateEditForm(prop);
  }

  document.getElementById('addPropertyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateForm(this)) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    savePropertyForm(editId);
  });

  // Image preview
  const imgInput = document.getElementById('imageInput');
  if (imgInput) {
    imgInput.addEventListener('change', function() {
      const preview = document.getElementById('imagePreview');
      if (!preview) return;
      preview.innerHTML = '';
      Array.from(this.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          preview.insertAdjacentHTML('beforeend', `
            <div class="preview-item">
              <img src="${e.target.result}" alt="preview">
              <div class="preview-remove" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
              </div>
            </div>
          `);
        };
        reader.readAsDataURL(file);
      });
    });
  }
});

function populateEditForm(prop) {
  const form = document.getElementById('addPropertyForm');
  if (!form) return;

  document.querySelector('.admin-form-title').textContent = 'Edit Property';
  document.getElementById('formSubmitBtn').textContent = 'Update Property';

  const fields = ['title','type','purpose','status','location','address',
                  'bedrooms','bathrooms','size','floor','rentPrice','salePrice','description'];
  fields.forEach(key => {
    const el = form.querySelector(`[name="${key}"]`);
    if (el && prop[key] !== undefined && prop[key] !== null) el.value = prop[key];
  });

  // Show current images
  const preview = document.getElementById('imagePreview');
  if (preview && prop.images) {
    preview.innerHTML = prop.images.map(src => `
      <div class="preview-item">
        <img src="${src}" alt="current">
        <div class="preview-remove" onclick="this.parentElement.remove()">
          <i class="fas fa-times"></i>
        </div>
      </div>
    `).join('');
  }

  // Add amenities checkboxes
  if (prop.amenities) {
    prop.amenities.forEach(am => {
      const cb = document.querySelector(`input[value="${am}"]`);
      if (cb) cb.checked = true;
    });
  }
}

function savePropertyForm(editId) {
  const form = document.getElementById('addPropertyForm');
  const data  = {};
  const fields = ['title','type','purpose','status','location','address',
                  'bedrooms','bathrooms','size','floor','rentPrice','salePrice','description'];
  fields.forEach(key => {
    const el = form.querySelector(`[name="${key}"]`);
    if (el) {
      data[key] = el.value;
      if (['bedrooms','bathrooms','rentPrice','salePrice'].includes(key)) {
        data[key] = el.value ? parseFloat(el.value) : null;
      }
    }
  });

  // Amenities
  data.amenities = Array.from(form.querySelectorAll('[name="amenities"]:checked')).map(cb => cb.value);

  // Images: use existing previews or add placeholder
  const imgs = Array.from(document.querySelectorAll('#imagePreview .preview-item img')).map(i => i.src);
  if (imgs.length > 0) data.images = imgs;

  if (editId) {
    updateProperty(editId, data);
    showToast('Property updated successfully!', 'success');
  } else {
    addProperty(data);
    showToast('Property added successfully!', 'success');
  }

  setTimeout(() => window.location.href = 'manage-properties.html', 1000);
}

// ── Inquiries Page ────────────────────────────────────────────
ready(function() {
  if (!document.getElementById('inquiriesTableBody')) return;
  requireAdmin();
  loadInquiriesTable();
});

function loadInquiriesTable(filterType = 'all') {
  const tbody = document.getElementById('inquiriesTableBody');
  if (!tbody) return;

  let inquiries = getInquiries();
  if (filterType !== 'all') {
    inquiries = inquiries.filter(i => i.type === filterType);
  }

  if (inquiries.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--gray-dark)">No inquiries yet.</td></tr>`;
    return;
  }

  tbody.innerHTML = inquiries.map(inq => {
    const statusClass = { Pending: 'pill-pending', Active: 'pill-active', Closed: 'pill-closed' }[inq.status] || '';
    const price = inq.type === 'rent' ? formatRent(inq.rentPrice) : formatPKR(inq.salePrice);
    return `
      <tr>
        <td style="font-weight:600">${inq.name}</td>
        <td>${inq.phone}</td>
        <td>${inq.propertyTitle || '—'}</td>
        <td><span class="tag ${inq.type === 'rent' ? 'tag-gold' : 'tag-navy'}">${inq.type === 'rent' ? 'Rent' : 'Purchase'}</span></td>
        <td>${price}</td>
        <td><span class="status-pill ${statusClass}">${inq.status}</span></td>
        <td>${formatDate(inq.date)}</td>
      </tr>
    `;
  }).join('');
}

// ── Utilities ─────────────────────────────────────────────────
function formatRelativeTime(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins < 60)   return `${mins}m ago`;
  if (hours < 24)  return `${hours}h ago`;
  if (days < 30)   return `${days}d ago`;
  return formatDate(dateStr);
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-PK', { year:'numeric', month:'short', day:'numeric' });
}

function debounce(fn, delay) {
  let t;
  return function(...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), delay); };
}
