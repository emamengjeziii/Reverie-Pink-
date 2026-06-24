// Sample product data for all categories
const products = {
    makeup: [
        { id: 1, name: 'Velvet Lipstick', price: 28.99, rating: 4.8, image: 'https://images.ctfassets.net/wlke2cbybljx/6XI9EhsgaQUk7MrRQ36RBq/90ba8abc151694089e48ba85399378b5/Velvet-Underground-2-Lid-Off-Packshot__1_.png?bg=rgb%3Affffff&fm=png', category: 'makeup', featured: true, badge: 'New Addition!' },
        { id: 2, name: 'Eyeshadow Palette', price: 45.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn4CEhGiGNFLRlQGNHE1GsYs_1wI_MLv0vtCbzS0ICdg&s=10', category: 'makeup', featured: true },
        { id: 3, name: 'Mascara Pro', price: 22.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmzjKJlKLOShytFAvbUQFLZQq31ypx_aBhDPFV0v7UtA&s=10', category: 'makeup' },
        { id: 4, name: 'Blush Powder', price: 19.99, rating: 4.6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgmutVnQQztk7YJJ65bggQQszXVHdKlxzC5kSEa6F1Dg&s=10', category: 'makeup', badge: 'New Addition!' },
        { id: 5, name: 'Foundation SPF', price: 38.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRviK2lV6AXJdYKjOdLm_WLNlO7WDkeum3Wmxejdy0vA&s=10', category: 'makeup', featured: true },
        { id: 6, name: 'Eyeliner Liquid', price: 16.99, rating: 4.5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKxhPtwO6HVpocGSjgsKw_CxTEKzotHGCpcK6tmcZnFA&s=10', category: 'makeup', badge: 'Out of Stock!' },
    ],
    skincare: [
        { id: 7, name: 'Moisturizing Cream', price: 52.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-T4ZidDGHVxvbdaAl_Z78DizIXjTiKj0mgcCc9UJ7WQ&s=10', category: 'skincare', featured: true, badge: 'New Addition!' },
        { id: 8, name: 'Vitamin C Serum', price: 39.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUlGoI8Q7o9HWDUf9Kx4gccEgF9IK6hwPLeizLt5UZ6Q&s=10', category: 'skincare', featured: true },
        { id: 9, name: 'Face Cleanser', price: 24.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_52Zta6aKc46NHHTfJjVJq0ZaC_1aq_TaoUcxt_7OrA&s=10', category: 'skincare' },
        { id: 10, name: 'Night Mask', price: 34.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ73NoQxuV-qrFTv_JRUm8C5sFx1MeDrME_CNDCeX5bhA&s=10', category: 'skincare', badge: 'New Addition!' },
        { id: 11, name: 'Sunscreen SPF 50', price: 29.99, rating: 4.6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMWNbxoaw3UKTz0znFqP-XUpXBaQBk5DlGh1h1EFYvKw&s=10', category: 'skincare', featured: true },
        { id: 12, name: 'Eye Cream', price: 45.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLub4441valSEbqUTnbPcbM9WstgDP0ToHU1tKndC3xQ&s=10', category: 'skincare' },
    ],
    clothing: [
        { id: 13, name: 'Silk Blouse Pink', price: 89.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8BPwGKyaxqKXzhDpQCX9qOA_HpyDm7Jde-9d1j1C9vA&s=10', category: 'clothing', featured: true, badge: 'New Addition!' },
        { id: 14, name: 'Casual Tee', price: 39.99, rating: 4.6, image: 'https://fogessentialsshorts.co.uk/wp-content/uploads/2026/04/Essentials-Classic-T-shirt.jpg', category: 'clothing' },
        { id: 15, name: 'Elegant Dress', price: 149.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGDuQU-60hrczNoiGgSoFENd8BS7O_rhg32kivgl0ShQ&s=10', category: 'clothing', featured: true },
        { id: 16, name: 'Denim Jeans', price: 79.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJFsud2pAPIsNR3x4HuUJ2e8DAsYQQQO7vpa3uLxUjag&s=10', category: 'clothing', badge: 'Out of Stock!' },
        { id: 17, name: 'Cardigan Sweater', price: 69.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFn5d5Xpu3YZrBVAUCUG3lzXkb3RYxtVreGuBrohQtfA&s=10', category: 'clothing', featured: true },
        { id: 18, name: 'Leather Jacket', price: 199.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuUZ4ohgb56PnsJJwtlIaRG7yS6ELNhGEJzec2dLC5OQ&s=10', category: 'clothing' },
    ],
    jewelry: [
        { id: 19, name: 'Diamond Ring', price: 299.99, rating: 5.0, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzDeLQz3WKfJKaA-n5QUJkIuS_2uYMMEm-Ng5lnYq8Xw&s=10', category: 'jewelry', featured: true, badge: 'New Addition!' },
        { id: 20, name: 'Pearl Necklace', price: 129.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgYMTDl7MK0HSHDWx2dY6DQ8RfXBuT5h3WDJnEgHPZbw&s=10', category: 'jewelry', featured: true, imageClass: 'product-image--compact' },
        { id: 21, name: 'Gold Bracelet', price: 189.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgUClZZaImfIbppwwCFdbRzpHVznsFZxB52bgrz6zS_w&s=10', category: 'jewelry' },
        { id: 22, name: 'Stud Earrings', price: 69.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Ib4o6LuOlJiGVL1xB6eWiavBB7tOlizTjNceoenL0A&s=10', category: 'jewelry', badge: 'Out of Stock!' },
        { id: 23, name: 'Vintage Brooch', price: 82.99, rating: 4.6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZH4m1C6GH-g0Ud7mm-H2vNhaBFuasE3beyi0npt2Piw&s=10', category: 'jewelry', imageClass: 'product-image--compact' },
        { id: 24, name: 'Ankle Bracelet', price: 45.99, rating: 4.5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYOXKXAPLBw1eIw_G7wYIK2WWnQdMgXBemtMr6Ch3Zew&s=10', category: 'jewelry', featured: true },
    ],
    perfumes: [
        { id: 25, name: 'Rose Garden', price: 79.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbrFOZSA8ldoCjPn-V-nZ8lyffswAViQBpQpmjPgkagQ&s=10', category: 'perfumes', featured: true, badge: 'New Addition!' },
        { id: 26, name: 'Lavender Dreams', price: 64.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4sCXPt5HRtrvy8-dA77peCPrjkI0d3xASYcDDxw06Wg&s=10', category: 'perfumes', featured: true },
        { id: 27, name: 'Vanilla Bliss', price: 59.99, rating: 4.7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3AxaLi6Yy5MzHwW1UNQVCPZqf4n0zqbLBT8d3acC8Rg&s=10', category: 'perfumes', imageClass: 'product-image--compact', badge: 'New Addition!' },
        { id: 28, name: 'Ocean Breeze', price: 69.99, rating: 4.8, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdQovSX4AC5SuDMKC4pe_hFs_eiXVqgmMDxjR997XJLw&s=10', category: 'perfumes', featured: true, imageClass: 'product-image--compact' },
        { id: 29, name: 'Floral Essence', price: 84.99, rating: 4.9, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu3WTFo584lyDB1403QWXmwyBF_qguyF8WKrQ1XF65aQ&s=10', category: 'perfumes' },
        { id: 30, name: 'Exotic Musk', price: 89.99, rating: 4.6, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ0BnucvhvuZEqYZlN8E6_kkV9mhPJmu7blfBbAdEWBg&s=10', category: 'perfumes' },
    ]
};

// State management
let cart = [];
let wishlist = [];
let selectedRatings = [];
let maxPrice = 500;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeFilters();
    renderAllProducts();
    renderBestSellers();
    loadCartFromStorage();
    loadWishlistFromStorage();
    updateCounts();

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
});

// ========== INITIALIZATION ==========
function initializeFilters() {
    const priceFilter = document.getElementById('priceFilter');
    const ratingCheckboxes = document.querySelectorAll('.rating-checkbox');

    priceFilter.addEventListener('input', (e) => {
        maxPrice = parseInt(e.target.value);
        document.getElementById('priceValue').textContent = `$${maxPrice}`;
        filterProducts();
    });

    ratingCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateRatingFilters();
            filterProducts();
        });
    });
}

function updateRatingFilters() {
    selectedRatings = Array.from(document.querySelectorAll('.rating-checkbox:checked')).map(cb => parseInt(cb.value));
}

// ========== PRODUCTS RENDERING ==========
function renderAllProducts() {
    Object.keys(products).forEach(category => {
        const gridId = `${category}Category`;
        const container = document.getElementById(gridId);
        const categoryProducts = products[category];
        container.innerHTML = categoryProducts.map(product => createProductCard(product)).join('');
        attachProductListeners(container);
    });
}

function renderBestSellers() {
    const bestSellersGrid = document.getElementById('bestSellersGrid');
    const allProducts = Object.values(products).flat();
    const bestSellers = allProducts.filter(p => p.featured);
    bestSellersGrid.innerHTML = bestSellers.map(product => createProductCard(product)).join('');
    attachProductListeners(bestSellersGrid);
}

function createProductCard(product) {
    const isInCart = cart.some(item => item.id === product.id);
    const isInWishlist = wishlist.some(item => item.id === product.id);
    const imageClass = product.imageClass ? ` ${product.imageClass}` : '';
    const imageMarkup = isImageUrl(product.image)
        ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
        : `<span>${product.image}</span>`;
    const badgeMarkup = product.badge ? `<div class="product-badge ${product.badge === 'Out of Stock!' ? 'badge-out' : ''}">${product.badge}</div>` : '';
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image${imageClass}">
                ${imageMarkup}
            </div>
            <div class="product-info">
                ${badgeMarkup}
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    <span class="rating-stars">${getStarRating(product.rating)}</span>
                    <span>(${product.rating})</span>
                </div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="wishlist-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlistItem(${product.id}, event)">
                        ❤️
                    </button>
                    <button class="add-to-cart-btn ${isInCart ? 'active' : ''}" onclick="addToCart(${product.id}, event)">
                        🛒
                    </button>
                </div>
            </div>
        </div>
    `;
}

function isImageUrl(value) {
    return typeof value === 'string' && /^(https?:\/\/|data:)/i.test(value);
}

function getStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) stars += '✨';
    return stars;
}

function attachProductListeners(container) {
    const cards = container.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// ========== CART FUNCTIONALITY ==========
function addToCart(productId, event) {
    event.preventDefault();
    event.stopPropagation();
    
    const allProducts = Object.values(products).flat();
    const product = allProducts.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCounts();
    renderCart();
    updateProductUI();
    triggerActionPop(event, '🛒');
    showNotification(`${product.name} added to cart!`);
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-message">Your cart is empty</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="flex: 1; text-align: center; font-weight: 600;">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    updateCartTotal();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCartToStorage();
            renderCart();
            updateCounts();
            updateCartTotal();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCounts();
    renderCart();
    updateProductUI();
    showNotification('Item removed from cart');
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function triggerActionPop(event, icon) {
    const button = event.currentTarget;
    button.classList.add('is-bouncing');
    setTimeout(() => button.classList.remove('is-bouncing'), 550);

    const pop = document.createElement('div');
    pop.className = 'action-pop';
    pop.textContent = icon;
    pop.style.left = `${event.clientX || window.innerWidth / 2}px`;
    pop.style.top = `${event.clientY || 120}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 800);
}

// ========== WISHLIST FUNCTIONALITY ==========
function toggleWishlistItem(productId, event) {
    event.preventDefault();
    event.stopPropagation();
    
    const allProducts = Object.values(products).flat();
    const product = allProducts.find(p => p.id === productId);
    const existingItem = wishlist.find(item => item.id === productId);

    if (existingItem) {
        wishlist = wishlist.filter(item => item.id !== productId);
        showNotification(`${product.name} removed from wishlist`);
    } else {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    }

    saveWishlistToStorage();
    updateCounts();
    renderWishlist();
    updateProductUI();
    triggerActionPop(event, '💖');
}

function renderWishlist() {
    const wishlistItemsContainer = document.getElementById('wishlistItems');
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = '<p class="empty-message">Your wishlist is empty</p>';
        return;
    }

    wishlistItemsContainer.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div class="wishlist-item-name">${item.name}</div>
            <div class="wishlist-item-price">$${item.price.toFixed(2)}</div>
            <div style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
                <button class="remove-btn" onclick="removeFromWishlist(${item.id})" style="flex: 1;">Remove</button>
                <button class="remove-btn" onclick="addToCart(${item.id}, event)" style="flex: 1; background-color: var(--gold); color: var(--text-black);">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlistToStorage();
    updateCounts();
    renderWishlist();
    updateProductUI();
    showNotification('Item removed from wishlist');
}

// ========== FILTERING ==========
function filterProducts() {
    const allProducts = Object.values(products).flat();
    
    // Apply filters
    const filtered = allProducts.filter(product => {
        const priceMatch = product.price <= maxPrice;
        const ratingMatch = selectedRatings.length === 0 || selectedRatings.some(rating => product.rating >= rating);
        return priceMatch && ratingMatch;
    });

    // Update all category grids
    Object.keys(products).forEach(category => {
        const gridId = `${category}Category`;
        const container = document.getElementById(gridId);
        const categoryFiltered = filtered.filter(p => p.category === category);
        
        if (categoryFiltered.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-black); padding: 2rem;">No products match your filters</p>';
        } else {
            container.innerHTML = categoryFiltered.map(product => createProductCard(product)).join('');
            attachProductListeners(container);
        }
    });

    // Update best sellers
    const filteredBestSellers = filtered.filter(p => p.featured);
    const bestSellersGrid = document.getElementById('bestSellersGrid');
    if (filteredBestSellers.length === 0) {
        bestSellersGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-black); padding: 2rem;">No best sellers match your filters</p>';
    } else {
        bestSellersGrid.innerHTML = filteredBestSellers.map(product => createProductCard(product)).join('');
        attachProductListeners(bestSellersGrid);
    }
}

function resetFilters() {
    document.getElementById('priceFilter').value = 500;
    document.getElementById('priceValue').textContent = '$500';
    document.querySelectorAll('.rating-checkbox').forEach(cb => cb.checked = false);
    maxPrice = 500;
    selectedRatings = [];
    renderAllProducts();
    renderBestSellers();
}

// ========== UI MANAGEMENT ==========
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    
    if (cartSidebar.classList.contains('open')) {
        renderCart();
    }
}

function toggleWishlist() {
    const wishlistSidebar = document.getElementById('wishlistSidebar');
    const overlay = document.getElementById('overlay');
    wishlistSidebar.classList.toggle('open');
    overlay.classList.toggle('open');
    
    if (wishlistSidebar.classList.contains('open')) {
        renderWishlist();
    }
}

function closeModals() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('wishlistSidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('open');
}

function updateCounts() {
    document.getElementById('cartCount').textContent = cart.length;
    document.getElementById('wishlistCount').textContent = wishlist.length;
}

function updateProductUI() {
    const cartIds = cart.map(item => item.id);
    const wishlistIds = wishlist.map(item => item.id);
    
    document.querySelectorAll('.product-card').forEach(card => {
        const productId = parseInt(card.dataset.productId);
        const wishlistBtn = card.querySelector('.wishlist-btn');
        const cartBtn = card.querySelector('.add-to-cart-btn');
        
        if (wishlistIds.includes(productId)) {
            wishlistBtn.classList.add('active');
        } else {
            wishlistBtn.classList.remove('active');
        }
        
        if (cartIds.includes(productId)) {
            cartBtn.classList.add('active');
        } else {
            cartBtn.classList.remove('active');
        }
    });
}

// ========== STORAGE MANAGEMENT ==========
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

function saveWishlistToStorage() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadWishlistFromStorage() {
    const saved = localStorage.getItem('wishlist');
    if (saved) {
        wishlist = JSON.parse(saved);
    }
}

// ========== NOTIFICATIONS ==========
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--text-black);
        color: var(--gold);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        border: 2px solid var(--gold);
        font-weight: 600;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function triggerConfetti() {
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';

    for (let i = 0; i < 38; i += 1) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.setProperty('--x', `${(Math.random() - 0.5) * 220}px`);
        piece.style.setProperty('--y', `${Math.random() * 220 + 180}px`);
        piece.style.setProperty('--size', `${Math.random() * 10 + 8}px`);
        piece.style.background = ['#ff7fb8', '#ffd700', '#ffffff', '#ffb6d9', '#ff9fc2'][i % 5];
        piece.style.animationDelay = `${Math.random() * 0.08}s`;
        layer.appendChild(piece);
    }

    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2400);
}

function handleCheckout() {
    triggerConfetti();
    showNotification('Checkout is ready! ✨');
}

// Animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style); 