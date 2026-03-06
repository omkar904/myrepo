// ===================================
// UTILITY FUNCTIONS
// ===================================

// Format currency to Indian Rupees
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Format short date
function formatShortDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date);
}

// Generate order number
function generateOrderNumber() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD${timestamp}${random}`;
}

// Show toast notification
function showToast(message, type = 'info') {
    // Remove existing toasts
    const existingToasts = document.querySelectorAll('.toast');
    existingToasts.forEach(toast => toast.remove());

    // Create new toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
    <div style="font-weight: 600; margin-bottom: 4px;">${getToastTitle(type)}</div>
    <div style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">${message}</div>
  `;

    document.body.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Get toast title based on type
function getToastTitle(type) {
    const titles = {
        success: 'Success!',
        error: 'Error!',
        warning: 'Warning!',
        info: 'Info'
    };
    return titles[type] || 'Notification';
}

// Create order
function createOrder(orderData) {
    const user = getCurrentUser();
    if (!user) return { success: false, message: 'Please login to place order' };

    const cart = getCartWithDetails();
    if (cart.length === 0) {
        return { success: false, message: 'Cart is empty' };
    }

    const totals = calculateCartTotals();

    const order = {
        id: Date.now().toString(),
        orderNumber: generateOrderNumber(),
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        items: cart,
        ...orderData,
        ...totals,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        estimatedDelivery: getEstimatedDelivery()
    };

    // Save order
    const orders = getAllOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    clearCart();

    return { success: true, message: 'Order placed successfully!', order };
}

// Get all orders
function getAllOrders() {
    const orders = localStorage.getItem('orders');
    return orders ? JSON.parse(orders) : [];
}

// Get orders for current user
function getUserOrders() {
    const user = getCurrentUser();
    if (!user) return [];

    const orders = getAllOrders();
    return orders.filter(order => order.userId === user.id).sort((a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );
}

// Get order by ID
function getOrderById(orderId) {
    const orders = getAllOrders();
    return orders.find(order => order.id === orderId);
}

// Update order status (admin only)
function updateOrderStatus(orderId, status) {
    const orders = getAllOrders();
    const order = orders.find(o => o.id === orderId);

    if (order) {
        order.status = status;
        order.updatedAt = new Date().toISOString();
        localStorage.setItem('orders', JSON.stringify(orders));
        return { success: true, message: 'Order status updated' };
    }

    return { success: false, message: 'Order not found' };
}

// Get estimated delivery date (7-10 days from now)
function getEstimatedDelivery() {
    const date = new Date();
    date.setDate(date.getDate() + 7 + Math.floor(Math.random() * 4));
    return date.toISOString();
}

// Get order status badge class
function getStatusBadgeClass(status) {
    const classes = {
        'Pending': 'badge-warning',
        'Processing': 'badge-info',
        'Shipped': 'badge-info',
        'Delivered': 'badge-success',
        'Cancelled': 'badge-error'
    };
    return classes[status] || 'badge-info';
}

// Validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate phone
function validatePhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(phone);
}

// Print invoice
function printInvoice() {
    window.print();
}

// Download PDF (simplified - just print to PDF)
function downloadPDF() {
    showToast('Please use Print and select "Save as PDF"', 'info');
    setTimeout(() => window.print(), 500);
}

// Add fadeOut animation CSS if not exists
if (!document.querySelector('#fadeOutStyle')) {
    const style = document.createElement('style');
    style.id = 'fadeOutStyle';
    style.textContent = `
    @keyframes fadeOut {
      from { opacity: 1; transform: translateX(0); }
      to { opacity: 0; transform: translateX(100%); }
    }
  `;
    document.head.appendChild(style);
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}