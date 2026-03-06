// ===================================
// SHOPPING CART MANAGEMENT
// ===================================

// Get cart for current user
function getCart() {
    const user = getCurrentUser();
    if (!user) return [];

    const cartKey = `cart_${user.id}`;
    const cart = localStorage.getItem(cartKey);
    return cart ? JSON.parse(cart) : [];
}

// Save cart for current user
function saveCart(cart) {
    const user = getCurrentUser();
    if (!user) return;

    const cartKey = `cart_${user.id}`;
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) {
        return { success: false, message: 'Product not found' };
    }

    if (!product.inStock) {
        return { success: false, message: 'Product is out of stock' };
    }

    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId,
            quantity,
            addedAt: new Date().toISOString()
        });
    }

    saveCart(cart);
    return { success: true, message: 'Added to cart!' };
}

// Update cart item quantity
function updateCartQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.productId === productId);

    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart(cart);
        }
        return { success: true };
    }

    return { success: false, message: 'Item not found in cart' };
}

// Remove item from cart
function removeFromCart(productId) {
    const cart = getCart();
    const filteredCart = cart.filter(item => item.productId !== productId);
    saveCart(filteredCart);
    return { success: true, message: 'Removed from cart' };
}

// Clear cart
function clearCart() {
    const user = getCurrentUser();
    if (!user) return;

    const cartKey = `cart_${user.id}`;
    localStorage.removeItem(cartKey);
    updateCartCount();
}

// Get cart with product details
function getCartWithDetails() {
    const cart = getCart();
    return cart.map(item => {
        const product = getProductById(item.productId);
        return {
            ...item,
            product
        };
    });
}

// Calculate cart totals
function calculateCartTotals() {
    const cart = getCartWithDetails();

    const subtotal = cart.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
    }, 0);

    const tax = subtotal * 0.18; // 18% GST
    const shipping = subtotal > 50000 ? 0 : 2000; // Free shipping over ₹50,000
    const total = subtotal + tax + shipping;

    return {
        subtotal,
        tax,
        shipping,
        total,
        itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
    };
}

// Get cart item count
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}