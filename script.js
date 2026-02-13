/**
 * Kingsberry Health & Wellness
 * Premium Interactive Experience v2.0
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

// ═══════════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initTheme();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initHeader();
    initCart();
    initQuickView();
    initWishlist();
    initNewsletter();
    initProductCards();
    setYear();
});

// Initialize Lucide icons
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Set footer year
function setYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ═══════════════════════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════════════════════

function initTheme() {
    const html = document.documentElement;
    const toggle = document.getElementById('theme-toggle');

    // Load saved theme or detect system preference
    const saved = localStorage.getItem('theme');
    if (saved) {
        html.classList.remove('light', 'dark');
        html.classList.add(saved);
    } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        html.classList.remove('light');
        html.classList.add('dark');
    }

    toggle?.addEventListener('click', () => {
        const isDark = html.classList.contains('dark');
        const next = isDark ? 'light' : 'dark';

        html.classList.remove('light', 'dark');
        html.classList.add(next);
        localStorage.setItem('theme', next);

        // Re-render icons after theme change
        setTimeout(initIcons, 50);
    });
}

// ═══════════════════════════════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════════════════════════════

function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-button');
    const menu = document.getElementById('mobile-menu');

    btn?.addEventListener('click', () => {
        menu?.classList.toggle('hidden');

        // Animate icon
        const icon = btn.querySelector('i');
        if (icon) {
            const isOpen = !menu?.classList.contains('hidden');
            icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
            initIcons();
        }
    });

    // Close on link click
    menu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
            const icon = btn?.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', 'menu');
                initIcons();
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════════════════════════════════

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// SCROLL REVEAL ANIMATIONS
// ═══════════════════════════════════════════════════════════════

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .stagger-children');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Don't unobserve so animation stays
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

// ═══════════════════════════════════════════════════════════════
// HEADER SCROLL EFFECT
// ═══════════════════════════════════════════════════════════════

function initHeader() {
    const header = document.getElementById('main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        // Add scrolled class for shadow
        if (currentScroll > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    }, { passive: true });
}

// ═══════════════════════════════════════════════════════════════
// CART FUNCTIONALITY
// ═══════════════════════════════════════════════════════════════

const cart = {
    items: [],

    products: {
        'black-soap': {
            id: 'black-soap',
            name: 'Black Soap w/ Shea Butter & Vitamin E',
            price: 5.00,
            image: 'black_soap_shea.png',
            description: 'Premium Ghanaian formula. Helps with pimples, psoriasis, eczema, and scars.'
        },
        'blue-butterfly': {
            id: 'blue-butterfly',
            name: 'Blue Butterfly Tea Bags w/ Agave',
            price: 20.00,
            image: 'blue_butterfly_agave.png',
            description: 'A vibrant, color-changing brew with antioxidant properties and natural sweetness.'
        },
        'hibiscus-tea': {
            id: 'hibiscus-tea',
            name: 'Jamaican Hibiscus Tea Bags w/ Agave',
            price: 20.00,
            image: 'jamaican_hibiscus_agave.png',
            description: 'Naturally lowers blood pressure, regulates cholesterol, and stimulates hair growth.'
        },
        'detox-elixir': {
            id: 'detox-elixir',
            name: 'Kingsberry Detox Elixir',
            price: 30.00,
            image: 'kingsberry_detox_elixir.png',
            description: 'Powerful blend with Hibiscus, Dandelion, and Senna to cleanse the intestine, liver, and colon.'
        }
    },

    add(productId, qty = 1) {
        const product = this.products[productId];
        if (!product) return;

        const existing = this.items.find(item => item.id === productId);
        if (existing) {
            existing.qty += qty;
        } else {
            this.items.push({ ...product, qty });
        }

        this.save();
        this.render();
        this.showFeedback(productId);
    },

    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.render();
    },

    updateQty(productId, qty) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.qty = Math.max(1, qty);
            this.save();
            this.render();
        }
    },

    getTotal() {
        return this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    },

    getCount() {
        return this.items.reduce((sum, item) => sum + item.qty, 0);
    },

    save() {
        localStorage.setItem('kingsberry-cart', JSON.stringify(this.items));
    },

    load() {
        const saved = localStorage.getItem('kingsberry-cart');
        if (saved) {
            try {
                this.items = JSON.parse(saved);
            } catch (e) {
                this.items = [];
            }
        }
    },

    showFeedback(productId) {
        const btn = document.querySelector(`.btn-cart[data-product="${productId}"]`);
        if (btn) {
            btn.classList.add('added');
            btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i><span>Added!</span>';
            initIcons();

            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = '<i data-lucide="shopping-cart" class="w-4 h-4"></i><span>Add</span>';
                initIcons();
            }, 1500);
        }
    },

    render() {
        const container = document.getElementById('cart-items');
        const countEl = document.getElementById('cart-count');
        const totalEl = document.getElementById('cart-total');

        // Update count badge
        const count = this.getCount();
        if (countEl) {
            countEl.textContent = count;
            countEl.classList.toggle('hidden', count === 0);
        }

        // Update total
        if (totalEl) {
            totalEl.textContent = `$${this.getTotal().toFixed(2)}`;
        }

        // Render items
        if (!container) return;

        if (this.items.length === 0) {
            container.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-bag"></i>
          <p class="font-semibold mt-2">Your cart is empty</p>
          <p class="text-sm">Add some products to get started!</p>
        </div>
      `;
            initIcons();
            return;
        }

        container.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="cart.updateQty('${item.id}', ${item.qty - 1})">
              <i data-lucide="minus" class="w-3 h-3"></i>
            </button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="cart.updateQty('${item.id}', ${item.qty + 1})">
              <i data-lucide="plus" class="w-3 h-3"></i>
            </button>
            <button class="qty-btn ml-auto" onclick="cart.remove('${item.id}')" style="color: #e53e3e;">
              <i data-lucide="trash-2" class="w-3 h-3"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

        initIcons();
    }
};

function initCart() {
    const overlay = document.getElementById('cart-overlay');
    const drawer = document.getElementById('cart-drawer');
    const toggle = document.getElementById('cart-toggle');
    const close = document.getElementById('cart-close');

    // Load saved cart
    cart.load();
    cart.render();

    // Open cart
    toggle?.addEventListener('click', () => {
        overlay?.classList.add('active');
        drawer?.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close cart
    const closeCart = () => {
        overlay?.classList.remove('active');
        drawer?.classList.remove('active');
        document.body.style.overflow = '';
    };

    close?.addEventListener('click', closeCart);
    overlay?.addEventListener('click', closeCart);

    // Add to cart buttons
    document.querySelectorAll('.btn-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.product;
            if (productId) cart.add(productId);
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// QUICK VIEW MODAL
// ═══════════════════════════════════════════════════════════════

let currentProduct = null;
let modalQty = 1;

function initQuickView() {
    const overlay = document.getElementById('modal-overlay');
    const close = document.getElementById('modal-close');
    const minusBtn = document.getElementById('modal-qty-minus');
    const plusBtn = document.getElementById('modal-qty-plus');
    const addBtn = document.getElementById('modal-add-to-cart');

    // Open modal
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.product;
            openQuickView(productId);
        });
    });

    // Also open on card click
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't open if clicking buttons
            if (e.target.closest('button')) return;
            const productId = card.dataset.product;
            openQuickView(productId);
        });
    });

    // Close modal
    const closeModal = () => {
        overlay?.classList.remove('active');
        document.body.style.overflow = '';
        modalQty = 1;
    };

    close?.addEventListener('click', closeModal);
    overlay?.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Quantity controls
    minusBtn?.addEventListener('click', () => {
        modalQty = Math.max(1, modalQty - 1);
        updateModalQty();
    });

    plusBtn?.addEventListener('click', () => {
        modalQty++;
        updateModalQty();
    });

    // Add to cart from modal
    addBtn?.addEventListener('click', () => {
        if (currentProduct) {
            cart.add(currentProduct, modalQty);
            closeModal();

            // Open cart drawer
            document.getElementById('cart-overlay')?.classList.add('active');
            document.getElementById('cart-drawer')?.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
}

function openQuickView(productId) {
    const product = cart.products[productId];
    if (!product) return;

    currentProduct = productId;
    modalQty = 1;

    document.getElementById('modal-product-image').src = product.image;
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modal-product-description').textContent = product.description;
    updateModalQty();

    document.getElementById('modal-overlay')?.classList.add('active');
    document.body.style.overflow = 'hidden';

    initIcons();
}

function updateModalQty() {
    const qtyEl = document.getElementById('modal-qty');
    if (qtyEl) qtyEl.textContent = modalQty;
}

// ═══════════════════════════════════════════════════════════════
// WISHLIST
// ═══════════════════════════════════════════════════════════════

const wishlist = {
    items: new Set(),

    toggle(productId) {
        if (this.items.has(productId)) {
            this.items.delete(productId);
        } else {
            this.items.add(productId);
        }
        this.save();
        this.render();
    },

    save() {
        localStorage.setItem('kingsberry-wishlist', JSON.stringify([...this.items]));
    },

    load() {
        const saved = localStorage.getItem('kingsberry-wishlist');
        if (saved) {
            try {
                this.items = new Set(JSON.parse(saved));
            } catch (e) {
                this.items = new Set();
            }
        }
    },

    render() {
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            const card = btn.closest('.product-card');
            const productId = card?.dataset.product;
            if (productId) {
                btn.classList.toggle('active', this.items.has(productId));
            }
        });
    }
};

function initWishlist() {
    wishlist.load();
    wishlist.render();

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.product-card');
            const productId = card?.dataset.product;
            if (productId) {
                wishlist.toggle(productId);

                // Heart animation
                btn.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 200);
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// NEWSLETTER
// ═══════════════════════════════════════════════════════════════

function initNewsletter() {
    const form = document.getElementById('newsletter-form');

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const btn = form.querySelector('button');

        if (input && btn) {
            // Show success
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i><span>Subscribed!</span>';
            btn.disabled = true;
            btn.style.background = 'var(--sage)';
            initIcons();

            // Reset after delay
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                btn.style.background = '';
                input.value = '';
                initIcons();
            }, 3000);
        }
    });
}

// ═══════════════════════════════════════════════════════════════
// PRODUCT CARD ENHANCEMENTS
// ═══════════════════════════════════════════════════════════════

function initProductCards() {
    // Add cursor pointer to cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.cursor = 'pointer';
    });

    // Parallax effect on hero
    const hero = document.querySelector('.hero-bg img');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
            }
        }, { passive: true });
    }
}

// Make cart globally accessible for inline handlers
window.cart = cart;
