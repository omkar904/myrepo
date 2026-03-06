// ===================================
// AUTHENTICATION UTILITIES
// ===================================

// Check if user is logged in
function isLoggedIn() {
  return localStorage.getItem('currentUser') !== null;
}

// Check if current user is admin
function isAdmin() {
  const user = getCurrentUser();
  return user && user.role === 'admin';
}

// Get current logged-in user
function getCurrentUser() {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
}

// Initialize default users
function initializeUsers() {
  if (!localStorage.getItem('users')) {
    const defaultUsers = [
      {
        id: '1',
        username: 'demo',
        password: 'demo123',
        email: 'demo@luxuryfurniture.com',
        name: 'Demo User',
        role: 'user',
        created: new Date().toISOString()
      },
      {
        id: '2',
        username: 'admin',
        password: 'admin123',
        email: 'admin@luxuryfurniture.com',
        name: 'Admin User',
        role: 'admin',
        created: new Date().toISOString()
      }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }
}

// Register new user
function registerUser(userData) {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem('users'));
  
  // Check if username already exists
  if (users.find(u => u.username === userData.username)) {
    return { success: false, message: 'Username already exists' };
  }
  
  // Check if email already exists
  if (users.find(u => u.email === userData.email)) {
    return { success: false, message: 'Email already exists' };
  }
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    username: userData.username,
    password: userData.password,
    email: userData.email,
    name: userData.name,
    role: 'user',
    created: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  return { success: true, message: 'Registration successful!', user: newUser };
}

// Login user
function loginUser(username, password) {
  initializeUsers();
  const users = JSON.parse(localStorage.getItem('users'));
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    // Store current user (without password)
    const { password: _, ...userWithoutPassword } = user;
    localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
    return { success: true, message: 'Login successful!', user: userWithoutPassword };
  }
  
  return { success: false, message: 'Invalid username or password' };
}

// Logout user
function logoutUser() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// Protect page - redirect to login if not authenticated
function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

// Protect admin page - redirect if not admin
function protectAdminPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  
  if (!isAdmin()) {
    showToast('Access denied. Admin only.', 'error');
    window.location.href = 'products.html';
    return false;
  }
  
  return true;
}

// Alias helpers used by HTML pages
function checkAuthOrRedirect(redirectTo) {
  if (!isLoggedIn()) {
    window.location.href = redirectTo || 'login.html';
    return false;
  }
  return true;
}

function checkAdminOrRedirect(redirectTo) {
  if (!isLoggedIn()) {
    window.location.href = redirectTo || 'login.html';
    return false;
  }
  if (!isAdmin()) {
    alert('Access denied. Admin only.');
    window.location.href = 'products.html';
    return false;
  }
  return true;
}

// Update navbar based on login status
function updateNavbar() {
  const user = getCurrentUser();
  const navbar = document.querySelector('.navbar-menu');
  
  if (!navbar) return;
  
  if (user) {
    // User is logged in
    if (user.role === 'admin') {
      // Admin navigation
      navbar.innerHTML = `
        <li><a href="admin-dashboard.html" class="navbar-link">Dashboard</a></li>
        <li><a href="admin-products.html" class="navbar-link">Products</a></li>
        <li><a href="admin-orders.html" class="navbar-link">Orders</a></li>
        <li><button onclick="logoutUser()" class="btn btn-primary btn-sm">Logout</button></li>
      `;
    } else {
      // Regular user navigation
      navbar.innerHTML = `
        <li><a href="products.html" class="navbar-link">Products</a></li>
        <li><a href="cart.html" class="navbar-link">Cart <span id="cart-count" class="badge badge-primary">0</span></a></li>
        <li><a href="my-orders.html" class="navbar-link">My Orders</a></li>
        <li><button onclick="logoutUser()" class="btn btn-primary btn-sm">Logout</button></li>
      `;
      updateCartCount();
    }
  } else {
    // Not logged in - public navigation
    navbar.innerHTML = `
      <li><a href="login.html" class="btn btn-primary btn-sm">Login</a></li>
    `;
  }
}

// Update cart count in navbar (supports both id='cart-count' and id='cartCount')
function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  ['cart-count', 'cartCount'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = totalItems;
      el.style.display = totalItems > 0 ? 'inline' : 'none';
    }
  });
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
  initializeUsers();
  updateNavbar();
});