/* ==========================================
   BathLux Sanitary Store Core App Controller
   ========================================== */

// Global App State
const state = {
  cart: [],
  wishlist: [],
  compareList: [],
  recentlyViewed: [],
  theme: 'light',
  user: {
    name: "S. K. Gupta",
    email: "skgupta0050@gmail.com",
    phone: "+91 9461230050",
    addresses: [
      { id: 1, label: "Home", street: "In Front of new petrol pump, Sikandra road, Bandikui", city: "Dausa", state: "Rajasthan", pincode: "303313", default: true }
    ],
    orders: [
      { id: "ORD-92831", date: "2026-06-10", total: 12240, status: "Delivered", items: [{ productId: 11, qty: 1 }, { productId: 25, qty: 1 }] },
      { id: "ORD-47218", date: "2026-06-15", total: 43650, status: "In Transit", items: [{ productId: 13, qty: 2 }] }
    ]
  }
};

// Load State from LocalStorage
function loadLocalStorage() {
  const localCart = localStorage.getItem('bathlux_cart');
  if (localCart) state.cart = JSON.parse(localCart);

  const localWishlist = localStorage.getItem('bathlux_wishlist');
  if (localWishlist) state.wishlist = JSON.parse(localWishlist);

  const localCompare = localStorage.getItem('bathlux_compare');
  if (localCompare) state.compareList = JSON.parse(localCompare);

  const localRecently = localStorage.getItem('bathlux_recently');
  if (localRecently) state.recentlyViewed = JSON.parse(localRecently);

  const localTheme = localStorage.getItem('bathlux_theme');
  if (localTheme) {
    state.theme = localTheme;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    state.theme = 'dark';
  }
}

// Save State to LocalStorage
function saveCart() {
  localStorage.setItem('bathlux_cart', JSON.stringify(state.cart));
  updateHeaderBadges();
}

function saveWishlist() {
  localStorage.setItem('bathlux_wishlist', JSON.stringify(state.wishlist));
  updateHeaderBadges();
}

function saveCompare() {
  localStorage.setItem('bathlux_compare', JSON.stringify(state.compareList));
  updateHeaderBadges();
  window.ComparisonModule.updateCompareBar();
}

function saveRecentlyViewed() {
  localStorage.setItem('bathlux_recently', JSON.stringify(state.recentlyViewed));
}

// Theme Management
function initTheme() {
  const body = document.body;
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');

  if (state.theme === 'dark') {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    }
  } else {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  }
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('bathlux_theme', state.theme);
  initTheme();
}

// Router & Navigation
function parseHash(hashString) {
  const hash = hashString.startsWith('#') ? hashString.substring(1) : hashString;
  const parts = hash.split('?');
  const path = parts[0] || 'landing';
  const queryStr = parts[1] || '';
  
  const params = {};
  if (queryStr) {
    queryStr.split('&').forEach(pair => {
      const kv = pair.split('=');
      params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
    });
  }
  return { path, params };
}

function navigateTo(hash) {
  window.location.hash = hash;
}

function router() {
  // Clear any active landing page carousel interval
  if (window.LandingPage && window.LandingPage.slideInterval) {
    clearInterval(window.LandingPage.slideInterval);
    window.LandingPage.slideInterval = null;
  }

  // Show loading screen for routes transitions
  const loader = document.getElementById('global-loading');
  const loaderBar = document.querySelector('.loader-progress');
  if (loader) {
    loader.style.opacity = '1';
    loader.style.pointerEvents = 'all';
    if (loaderBar) loaderBar.style.width = '30%';
  }

  const { path, params } = parseHash(window.location.hash);
  const viewport = document.getElementById('app-viewport');
  
  // Highlight active main-menu links
  document.querySelectorAll('.main-menu a, .navigation-bar a').forEach(el => {
    el.classList.remove('active');
    const href = el.getAttribute('href');
    if (href === `#${path}`) {
      el.classList.add('active');
    }
  });

  // Small delay for luxury premium loading transition feel
  setTimeout(() => {
    if (loaderBar) loaderBar.style.width = '80%';
    
    // Page Rendering Switchboard
    try {
      if (path === 'landing') {
        window.LandingPage.render(viewport);
      } else if (path === 'products') {
        window.ProductsPage.render(viewport, params);
      } else if (path === 'product-detail') {
        window.DetailPage.render(viewport, params.id);
      } else if (path === 'cart') {
        window.CartPage.render(viewport);
      } else if (path === 'checkout') {
        window.CheckoutPage.render(viewport);
      } else if (path === 'dashboard') {
        window.DashboardPage.render(viewport, params.tab || 'profile');
      } else if (path === 'info') {
        window.InfoPage.render(viewport, params);
      } else {
        // Fallback to landing page
        window.LandingPage.render(viewport);
      }
    } catch (err) {
      console.error("Routing Render Error:", err);
      viewport.innerHTML = `<div class="container" style="padding:100px 0; text-align:center;">
        <h2>Luxury Collection Loading Error</h2>
        <p style="color:red; margin-top:20px;">${err.message}</p>
        <a href="#landing" class="btn-primary" style="display:inline-block; margin-top:30px;">Return to Showroom</a>
      </div>`;
    }

    // Scroll back to top on page navigation
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Finalize loader
    if (loaderBar) loaderBar.style.width = '100%';
    setTimeout(() => {
      if (loader) {
        loader.style.opacity = '0';
        loader.style.pointerEvents = 'none';
      }
    }, 200);

    lucide.createIcons();
  }, 350);
}

// Global Badge Update
function updateHeaderBadges() {
  document.getElementById('compare-count').innerText = state.compareList.length;
  document.getElementById('wishlist-count').innerText = state.wishlist.length;
  document.getElementById('cart-count').innerText = state.cart.reduce((total, item) => total + item.qty, 0);
  
  // Drawer cart items count
  document.getElementById('drawer-cart-count').innerText = state.cart.reduce((total, item) => total + item.qty, 0);
}

// --- GLOBAL CART DRAWER CONTROLLER ---
function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (open) {
    renderCartDrawer();
    drawer.classList.add('active');
    overlay.classList.add('active');
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }
}

function renderCartDrawer() {
  const container = document.getElementById('drawer-cart-items-container');
  const footer = document.getElementById('drawer-cart-footer');
  
  if (state.cart.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding: 40px 0; color:var(--text-light);">
      <i data-lucide="shopping-bag" style="width:48px; height:48px; margin-bottom:15px; color:var(--border-color);"></i>
      <p>Your shopping bag is empty.</p>
      <a href="#products" class="btn-primary" style="display:inline-block; margin-top:20px; font-size:0.8rem;" onclick="toggleCartDrawer(false)">Browse Showroom</a>
    </div>`;
    footer.style.display = 'none';
    lucide.createIcons();
    return;
  }
  
  footer.style.display = 'block';
  let html = '';
  let subtotal = 0;

  state.cart.forEach(item => {
    const product = getProductById(item.productId);
    if (!product) return;
    const itemPrice = product.price * (1 - product.discount / 100);
    const lineTotal = itemPrice * item.qty;
    subtotal += lineTotal;

    html += `
      <div class="drawer-cart-item">
        <img src="${product.images[0]}" alt="${product.name}">
        <div class="drawer-cart-item-info">
          <h5>${product.name}</h5>
          <p>${product.brand} | ${product.category}</p>
          <div class="drawer-cart-item-qty">
            <button onclick="updateCartQty(${product.id}, ${item.qty - 1})" style="padding:2px 8px; background:var(--bg-secondary); font-weight:700;">-</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${product.id}, ${item.qty + 1})" style="padding:2px 8px; background:var(--bg-secondary); font-weight:700;">+</button>
            <span style="margin-left:auto; font-weight:700;">₹${Math.round(lineTotal).toLocaleString('en-IN')}</span>
          </div>
        </div>
        <button class="btn-remove-item" onclick="removeFromCart(${product.id})"><i data-lucide="trash-2" style="width:16px;"></i></button>
      </div>
    `;
  });

  container.innerHTML = html;
  document.getElementById('drawer-subtotal').innerText = `₹${Math.round(subtotal).toLocaleString('en-IN')}`;
  lucide.createIcons();
}

// Global Cart Modifiers
function addToCart(productId, qty = 1, showDrawer = true) {
  const product = getProductById(productId);
  if (!product) return;
  if (!product.inStock) {
    alert("Sorry! This product is currently out of stock.");
    return;
  }

  const existing = state.cart.find(item => item.productId === parseInt(productId));
  if (existing) {
    existing.qty += parseInt(qty);
  } else {
    state.cart.push({ productId: parseInt(productId), qty: parseInt(qty) });
  }
  saveCart();
  if (showDrawer) {
    toggleCartDrawer(true);
  } else {
    alert(`${product.name} added to cart!`);
  }
}

function updateCartQty(productId, qty) {
  if (qty <= 0) {
    removeFromCart(productId);
    return;
  }
  const item = state.cart.find(i => i.productId === parseInt(productId));
  if (item) {
    item.qty = parseInt(qty);
    saveCart();
    renderCartDrawer();
    // If we are on full cart page, refresh it
    if (window.location.hash.startsWith('#cart')) {
      window.CartPage.render(document.getElementById('app-viewport'));
    }
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.productId !== parseInt(productId));
  saveCart();
  renderCartDrawer();
  if (window.location.hash.startsWith('#cart')) {
    window.CartPage.render(document.getElementById('app-viewport'));
  }
}

// --- GLOBAL WISHLIST CONTROLLER ---
function toggleWishlist(productId) {
  productId = parseInt(productId);
  const index = state.wishlist.indexOf(productId);
  const product = getProductById(productId);
  
  if (index > -1) {
    state.wishlist.splice(index, 1);
    alert(`${product.name} removed from Wishlist.`);
  } else {
    state.wishlist.push(productId);
    alert(`${product.name} added to Wishlist!`);
  }
  saveWishlist();
  
  // Refresh detail or product page heart icons if visible
  document.querySelectorAll(`.wishlist-toggle-icon[data-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active');
  });
}

// --- GLOBAL SEARCH AUTOCOMPLETE ---
function initGlobalSearch() {
  const searchInput = document.getElementById('global-search-input');
  const categorySelect = document.getElementById('global-search-category');
  const searchBtn = document.getElementById('global-search-button');
  const suggestions = document.getElementById('search-suggestions-dropdown');

  searchInput.addEventListener('keyup', (e) => {
    const val = searchInput.value.trim();
    if (val.length < 2) {
      suggestions.style.display = 'none';
      return;
    }
    
    const category = categorySelect.value;
    const matched = filterProducts({ search: val, category: category ? [category] : [] }).slice(0, 5);
    
    if (matched.length === 0) {
      suggestions.innerHTML = `<div style="padding:15px; text-align:center; font-size:0.85rem; color:var(--text-light);">No products found matching "${val}"</div>`;
      suggestions.style.display = 'block';
      return;
    }

    let html = '';
    matched.forEach(p => {
      const finalPrice = p.price * (1 - p.discount / 100);
      html += `
        <div class="suggestion-item" onclick="selectSuggestion(${p.id})">
          <img src="${p.images[0]}" alt="${p.name}">
          <div class="suggestion-info">
            <h5>${p.name}</h5>
            <p>${p.brand} | ₹${Math.round(finalPrice).toLocaleString('en-IN')}</p>
          </div>
        </div>
      `;
    });
    suggestions.innerHTML = html;
    suggestions.style.display = 'block';
  });

  // Hide suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-bar-container')) {
      suggestions.style.display = 'none';
    }
  });

  searchBtn.addEventListener('click', () => {
    triggerGlobalSearch();
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      triggerGlobalSearch();
    }
  });
}

function selectSuggestion(id) {
  document.getElementById('search-suggestions-dropdown').style.display = 'none';
  document.getElementById('global-search-input').value = '';
  navigateTo(`#product-detail?id=${id}`);
}

function triggerGlobalSearch() {
  const query = document.getElementById('global-search-input').value.trim();
  const cat = document.getElementById('global-search-category').value;
  let hash = '#products';
  
  const params = [];
  if (query) params.push(`search=${encodeURIComponent(query)}`);
  if (cat) params.push(`category=${encodeURIComponent(cat)}`);
  
  if (params.length > 0) {
    hash += '?' + params.join('&');
  }
  
  document.getElementById('search-suggestions-dropdown').style.display = 'none';
  navigateTo(hash);
}

// --- QUICK VIEW MODAL CONTROLLER ---
function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const modal = document.getElementById('quickview-modal');
  const overlay = document.getElementById('quickview-modal-overlay');
  const content = document.getElementById('quickview-modal-content');

  const finalPrice = product.price * (1 - product.discount / 100);

  content.innerHTML = `
    <div style="border-right: 1px solid var(--border-color); padding-right:20px;">
      <img src="${product.images[0]}" alt="${product.name}" style="width:100%; height:320px; object-fit:cover; border-radius:8px;">
    </div>
    <div style="display:flex; flex-direction:column; justify-content:space-between;">
      <div>
        <span style="font-size:0.75rem; text-transform:uppercase; font-weight:700; color:var(--accent-gold);">${product.brand}</span>
        <h3 style="font-size:1.5rem; margin-top:5px; margin-bottom:10px;">${product.name}</h3>
        
        <div style="display:flex; align-items:center; gap:5px; font-size:0.8rem; margin-bottom:15px;">
          <span style="color:var(--accent-gold);">★</span>
          <span><strong>${product.rating}</strong> (${product.reviewsCount} reviews)</span>
        </div>

        <div style="display:flex; align-items:baseline; gap:12px; margin-bottom:15px;">
          <span style="font-size:1.5rem; font-weight:800; color:var(--primary-blue);">₹${Math.round(finalPrice).toLocaleString('en-IN')}</span>
          ${product.discount > 0 ? `<span style="font-size:0.95rem; text-decoration:line-through; color:var(--text-light);">₹${product.price.toLocaleString('en-IN')}</span>` : ''}
        </div>

        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5; margin-bottom:20px;">${product.description}</p>
      </div>

      <div style="display:flex; gap:10px;">
        <button class="btn-primary" style="flex:1; font-size:0.85rem; padding:10px 15px;" onclick="closeQuickView(); addToCart(${product.id}, 1, true);">Add To Cart</button>
        <button class="btn-secondary" style="font-size:0.85rem; padding:10px 15px;" onclick="closeQuickView(); navigateTo('#product-detail?id=${product.id}')">View Details</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  overlay.classList.add('active');
  lucide.createIcons();
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.remove('active');
  document.getElementById('quickview-modal-overlay').classList.remove('active');
}

// --- INITIALIZE EVENT LISTENERS & LIFECYCLE ---
document.addEventListener('DOMContentLoaded', () => {
  loadLocalStorage();
  initTheme();
  updateHeaderBadges();
  initGlobalSearch();
  
  // Theme Toggle Button
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

  // Cart Drawer Buttons
  document.getElementById('nav-cart-btn').addEventListener('click', () => toggleCartDrawer(true));
  document.getElementById('close-cart-drawer').addEventListener('click', () => toggleCartDrawer(false));
  document.getElementById('cart-drawer-overlay').addEventListener('click', () => toggleCartDrawer(false));

  // Wishlist Button Navigation
  document.getElementById('nav-wishlist-btn').addEventListener('click', () => {
    navigateTo('#dashboard?tab=wishlist');
  });

  // Account Button Navigation
  document.getElementById('nav-account-btn').addEventListener('click', () => {
    navigateTo('#dashboard');
  });

  // Compare Navigation
  document.getElementById('nav-compare-btn').addEventListener('click', () => {
    if (state.compareList.length === 0) {
      alert("No products selected for comparison. Add products to compare first.");
      return;
    }
    window.ComparisonModule.openCompareModal();
  });

  // Back to Top Button scroll handler
  const backToTopBtn = document.getElementById('back-to-top-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mega menu promotional click handler
  document.getElementById('mega-menu-toggle').addEventListener('click', (e) => {
    e.stopPropagation();
    const mm = document.getElementById('header-mega-menu');
    mm.style.display = mm.style.display === 'block' ? 'none' : 'block';
  });
  document.addEventListener('click', () => {
    document.getElementById('header-mega-menu').style.display = 'none';
  });

  // Mobile menu Sidebar Toggles
  const mobileTrigger = document.getElementById('mobile-menu-trigger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-nav-overlay');
  const closeMobileNav = document.getElementById('close-mobile-nav-btn');

  function toggleMobileMenu(open) {
    if (open) {
      mobileNav.classList.add('active');
      mobileOverlay.classList.add('active');
      mobileTrigger.querySelector('.open-icon').style.display = 'none';
      mobileTrigger.querySelector('.close-icon').style.display = 'block';
    } else {
      mobileNav.classList.remove('active');
      mobileOverlay.classList.remove('active');
      mobileTrigger.querySelector('.open-icon').style.display = 'block';
      mobileTrigger.querySelector('.close-icon').style.display = 'none';
    }
  }

  mobileTrigger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('active');
    toggleMobileMenu(!isOpen);
  });
  closeMobileNav.addEventListener('click', () => toggleMobileMenu(false));
  mobileOverlay.addEventListener('click', () => toggleMobileMenu(false));

  // Mobile navigation dropdowns
  document.querySelectorAll('.mobile-dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const submenu = btn.nextElementSibling;
      submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
      btn.querySelector('i').style.transform = submenu.style.display === 'block' ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  });

  // Close mobile nav on route selection
  document.querySelectorAll('.mobile-nav-sidebar a').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // Newsletter form subscription simulation
  const newsletterBtn = document.getElementById('newsletter-btn');
  const newsletterInput = document.getElementById('newsletter-email');
  const newsletterMsg = document.getElementById('newsletter-msg');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
      const email = newsletterInput.value.trim();
      if (!email || !email.includes('@')) {
        alert("Please enter a valid email address.");
        return;
      }
      newsletterInput.style.display = 'none';
      newsletterBtn.style.display = 'none';
      newsletterMsg.style.display = 'block';
    });
  }

  // Quickview modal dismissals
  const closeQv = document.getElementById('close-quickview-modal');
  const qvOverlay = document.getElementById('quickview-modal-overlay');
  if (closeQv) closeQv.addEventListener('click', closeQuickView);
  if (qvOverlay) qvOverlay.addEventListener('click', closeQuickView);

  // Router listeners
  window.addEventListener('hashchange', router);
  window.addEventListener('load', router);
});
