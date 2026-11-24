/**
 * PrimeEstate – Authentication Module
 * ============================================================
 * Demo auth using localStorage.
 *
 * IMPORTANT: This is a frontend-only demonstration.
 * Production should use Node.js + bcrypt + JWT + HTTPS.
 * Never store real passwords in localStorage.
 * ============================================================
 */

// Demo admin credentials (frontend demo only)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'primeestate2024',  // demo only – not real security
  role: 'admin',
  name: 'Admin User',
};

// ── Auth Functions ────────────────────────────────────────────
function getSession() {
  try {
    const s = localStorage.getItem('pe_session');
    return s ? JSON.parse(s) : null;
  } catch(e) { return null; }
}

function isLoggedIn() {
  const session = getSession();
  if (!session) return false;
  // Simple session expiry: 24 hours
  if (Date.now() - session.loginTime > 86400000) {
    logout();
    return false;
  }
  return true;
}

function isAdmin() {
  const session = getSession();
  return session && session.role === 'admin';
}

function login(username, password) {
  if (username === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password) {
    const session = {
      username,
      role: ADMIN_CREDENTIALS.role,
      name: ADMIN_CREDENTIALS.name,
      loginTime: Date.now(),
    };
    localStorage.setItem('pe_session', JSON.stringify(session));
    return { success: true, role: 'admin' };
  }

  // Check registered users
  const users = getRegisteredUsers();
  const user = users.find(u => u.username === username || u.email === username);
  if (user && user.password === password) { // demo: plain compare
    const session = {
      username: user.username,
      role: 'user',
      name: user.name,
      loginTime: Date.now(),
    };
    localStorage.setItem('pe_session', JSON.stringify(session));
    return { success: true, role: 'user' };
  }

  return { success: false, message: 'Invalid username or password.' };
}

function logout() {
  localStorage.removeItem('pe_session');
  window.location.href = '../login.html';
}

function requireAdmin() {
  if (!isAdmin()) {
    window.location.href = '../login.html?redirect=admin';
  }
}

// ── User Registration ─────────────────────────────────────────
function getRegisteredUsers() {
  try {
    return JSON.parse(localStorage.getItem('pe_users') || '[]');
  } catch(e) { return []; }
}

function registerUser(userData) {
  const users = getRegisteredUsers();
  // Check for duplicate email
  if (users.find(u => u.email === userData.email)) {
    return { success: false, message: 'An account with this email already exists.' };
  }
  userData.id = 'user-' + Date.now();
  userData.role = 'user';
  userData.registeredDate = new Date().toISOString();
  users.push(userData);
  localStorage.setItem('pe_users', JSON.stringify(users));
  return { success: true };
}

// ── UI: Login Form Handler ────────────────────────────────────
ready(function() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateForm(loginForm)) return;

    const username = loginForm.querySelector('[name="username"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value;

    const btn = loginForm.querySelector('[type="submit"]');
    btn.innerHTML = '<span class="spinner"></span> Signing in…';
    btn.disabled = true;

    // Simulate network delay
    setTimeout(() => {
      const result = login(username, password);
      if (result.success) {
        showToast('Welcome back! Redirecting…', 'success');
        const redirect = getParam('redirect');
        setTimeout(() => {
          if (result.role === 'admin' || redirect === 'admin') {
            window.location.href = 'admin/dashboard.html';
          } else {
            window.location.href = 'index.html';
          }
        }, 800);
      } else {
        showToast(result.message, 'error');
        btn.innerHTML = 'Sign In';
        btn.disabled = false;
      }
    }, 700);
  });
});

// ── UI: Register Form Handler ─────────────────────────────────
ready(function() {
  const registerForm = document.getElementById('registerForm');
  if (!registerForm) return;

  registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!validateForm(registerForm)) return;

    const password = registerForm.querySelector('[name="password"]').value;
    const confirm  = registerForm.querySelector('[name="confirmPassword"]').value;
    if (password !== confirm) {
      showToast('Passwords do not match.', 'error');
      return;
    }
    if (password.length < 8) {
      showToast('Password must be at least 8 characters.', 'error');
      return;
    }

    const result = registerUser({
      name:     registerForm.querySelector('[name="name"]').value.trim(),
      email:    registerForm.querySelector('[name="email"]').value.trim(),
      username: registerForm.querySelector('[name="email"]').value.trim(),
      phone:    registerForm.querySelector('[name="phone"]')?.value.trim() || '',
      password, // demo only
    });

    if (result.success) {
      showToast('Account created! You can now sign in.', 'success');
      setTimeout(() => window.location.href = 'login.html', 1200);
    } else {
      showToast(result.message, 'error');
    }
  });
});

// ── Navbar Auth State ─────────────────────────────────────────
ready(function() {
  const authNavItem = document.getElementById('authNavItem');
  if (!authNavItem) return;

  if (isLoggedIn()) {
    const session = getSession();
    authNavItem.innerHTML = `
      <div class="nav-dropdown">
        <a class="nav-link dropdown-toggle" href="#">
          <i class="fas fa-user-circle"></i> ${session.name}
        </a>
        <div class="dropdown-menu">
          ${isAdmin() ? `<a href="admin/dashboard.html" class="dropdown-item">
            <i class="fas fa-tachometer-alt"></i> Dashboard
          </a>` : ''}
          <a href="#" class="dropdown-item" onclick="logoutFromNav()">
            <i class="fas fa-sign-out-alt"></i> Sign Out
          </a>
        </div>
      </div>
    `;
  } else {
    authNavItem.innerHTML = `
      <a href="login.html" class="btn btn-sm btn-primary">
        <i class="fas fa-sign-in-alt"></i> Sign In
      </a>
    `;
  }
});

function logoutFromNav() {
  localStorage.removeItem('pe_session');
  showToast('You have been signed out.', 'info');
  setTimeout(() => window.location.reload(), 800);
}
