/**
 * Kingsberry Health — Premium Interactive Experience
 */

// ═══════════════════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════════════════

const productImages = {
    'black-soap': 'black_soap_shea.png',
    'blue-butterfly-tea': 'blue_butterfly_agave.png',
    'hibiscus-tea': 'jamaican_hibiscus_agave.png',
    'kidney-detox': 'kingsberry_detox_elixir.png'
};

let cart = JSON.parse(localStorage.getItem('kb_cart') || '[]');

// ═══════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

function $(selector) { return document.querySelector(selector); }
function $$(selector) { return document.querySelectorAll(selector); }

// ═══════════════════════════════════════════════════════════════════════════
// ICONS (Lucide-style SVGs)
// ═══════════════════════════════════════════════════════════════════════════

const icons = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4M19 17v4M3 5h4M17 19h4"/></svg>',
    badgeCheck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>',
    shoppingBag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>'
};

// ═══════════════════════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════════════════════

function initTheme() {
    const htmlEl = document.documentElement;
    const savedTheme = localStorage.getItem('theme');
    const themeBtn = $('#theme-toggle');

    function updateIcon() {
        if (!themeBtn) return;
        themeBtn.innerHTML = htmlEl.classList.contains('dark') ? icons.sun : icons.moon;
    }

    if (savedTheme) {
        htmlEl.classList.remove('light', 'dark');
        htmlEl.classList.add(savedTheme);
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        htmlEl.classList.remove('light');
        htmlEl.classList.add('dark');
    }

    updateIcon();

    themeBtn?.addEventListener('click', () => {
        const next = htmlEl.classList.contains('dark') ? 'light' : 'dark';
        htmlEl.classList.remove('light', 'dark');
        htmlEl.classList.add(next);
        localStorage.setItem('theme', next);
        updateIcon();
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// HEADER SCROLL
// ═══════════════════════════════════════════════════════════════════════════

function initHeaderScroll() {
    const header = $('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
}

// ═══════════════════════════════════════════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════════════════════════════════════════

function initMobileMenu() {
    const btn = $('#mobile-menu-btn');
    const menu = $('.mobile-menu');
    if (!btn || !menu) return;

    btn.innerHTML = icons.menu;

    btn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        btn.innerHTML = isOpen ? icons.x : icons.menu;
    });

    $$('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            btn.innerHTML = icons.menu;
        });
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// CART
// ═══════════════════════════════════════════════════════════════════════════

function saveCart() {
    localStorage.setItem('kb_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = $('#cart-badge');
    if (!badge) return;

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
    badge.classList.toggle('visible', count > 0);
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartBadge();

    // Bounce badge
    const badge = $('#cart-badge');
    badge?.classList.add('bounce');
    setTimeout(() => badge?.classList.remove('bounce'), 500);

    showToast(`${product.name} added to cart`);
}

function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    updateCartBadge();
    renderCartItems();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartBadge();
    renderCartItems();
}

function renderCartItems() {
    const container = $('.cart-items');
    const subtotalEl = $('.cart-subtotal-value');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
      <div class="cart-empty">
        ${icons.shoppingBag}
        <p>Your cart is empty</p>
      </div>
    `;
        if (subtotalEl) subtotalEl.textContent = '$0.00';
        return;
    }

    container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${productImages[item.id] || 'PRODUCT.png'}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-id="${item.id}" data-action="decrease">${icons.minus}</button>
          <span class="cart-item-qty">${item.quantity}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="increase">${icons.plus}</button>
          <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">${icons.trash}</button>
        </div>
      </div>
    </div>
  `).join('');

    // Update subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    // Bind events
    container.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const delta = btn.dataset.action === 'increase' ? 1 : -1;
            updateQuantity(id, delta);
        });
    });

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
    });
}

function initCart() {
    const cartBtn = $('#cart-btn');
    const cartIcon = cartBtn?.querySelector('.icon');
    if (cartIcon) cartIcon.innerHTML = icons.cart;

    const overlay = $('.cart-overlay');
    const drawer = $('.cart-drawer');
    const closeBtn = $('.cart-close');
    const checkoutBtn = $('.cart-checkout');

    function openCart() {
        overlay?.classList.add('open');
        drawer?.classList.add('open');
        document.body.style.overflow = 'hidden';
        renderCartItems();
    }

    function closeCart() {
        overlay?.classList.remove('open');
        drawer?.classList.remove('open');
        document.body.style.overflow = '';
    }

    cartBtn?.addEventListener('click', openCart);
    overlay?.addEventListener('click', closeCart);
    closeBtn?.addEventListener('click', closeCart);

    checkoutBtn?.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('Your cart is empty');
            return;
        }

        const items = cart.map(item => `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`).join('\n');
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
        const body = `Order Summary:\n\n${items}\n\nTotal: $${total}\n\nCustomer Details:\nName:\nPhone:\nAddress:\n\nThank you for your order!`;

        window.location.href = `mailto:kingsberryhealth@gmail.com?subject=New Order - Kingsberry Health&body=${encodeURIComponent(body)}`;
        closeCart();
    });

    updateCartBadge();
}

// ═══════════════════════════════════════════════════════════════════════════
// ADD TO CART BUTTONS
// ═══════════════════════════════════════════════════════════════════════════

function initAddToCartButtons() {
    $$('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.product-card');
            if (!card) return;

            const product = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: parseFloat(card.dataset.price)
            };

            addToCart(product);

            // Visual feedback
            btn.classList.add('added');
            const original = btn.textContent;
            btn.textContent = 'Added!';

            setTimeout(() => {
                btn.classList.remove('added');
                btn.textContent = original;
            }, 1500);
        });
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═══════════════════════════════════════════════════════════════════════════

function showToast(message) {
    const container = $('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
    <span class="toast-icon">${icons.check}</span>
    <span class="toast-message">${message}</span>
  `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('visible');
    });

    setTimeout(() => {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ═══════════════════════════════════════════════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════════════════════════════════════════════

function initSmoothScroll() {
    $$('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (!href || href.length <= 1) return;

            e.preventDefault();
            const target = $(href);
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// SCROLL REVEAL ANIMATIONS
// ═══════════════════════════════════════════════════════════════════════════

function initScrollReveal() {
    const reveals = $$('.reveal, .reveal-stagger');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
}

// ═══════════════════════════════════════════════════════════════════════════
// YEAR IN FOOTER
// ═══════════════════════════════════════════════════════════════════════════

function initYear() {
    const el = $('#year');
    if (el) el.textContent = new Date().getFullYear();
}

// ═══════════════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeaderScroll();
    initMobileMenu();
    initCart();
    initAddToCartButtons();
    initSmoothScroll();
    initScrollReveal();
    initYear();
});