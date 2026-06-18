/* ==========================================
   BathLux Sanitary Store Detail Page Renderer
   ========================================== */

window.DetailPage = {
  activeTab: 'desc',
  selectedQty: 1,
  activeImageIndex: 0,

  render: function(container, productId) {
    const product = getProductById(productId);
    if (!product) {
      container.innerHTML = `<div class="container" style="text-align:center; padding: 64px 0;">
        <h2>Luxury Product Not Found</h2>
        <p style="margin-top:20px;">The product code you requested does not exist in our catalog.</p>
        <a href="#products" class="btn-primary" style="display:inline-block; margin-top:30px;">Return to Showroom</a>
      </div>`;
      return;
    }

    // Add to Recently Viewed List
    this.addToRecentlyViewed(product.id);

    this.selectedQty = 1;
    this.activeImageIndex = 0;
    this.activeTab = 'desc';

    const finalPrice = product.price * (1 - product.discount / 100);
    const isWishlisted = state.wishlist.includes(product.id);

    // Dynamic Related Products list
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:32px;">
        <!-- BREADCRUMB -->
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <a href="#products">Shop Catalog</a> / <a href="#products?category=${encodeURIComponent(product.category)}">${product.category}</a> / <span style="color:var(--text-primary);">${product.name}</span>
        </div>

        <div class="detail-layout">
          <!-- GALLERY COMPONENT -->
          <div class="detail-gallery">
            <div class="detail-image-main" id="zoom-container" onmousemove="DetailPage.zoomImage(event)" onmouseleave="DetailPage.resetZoom()">
              <img src="${product.images[this.activeImageIndex]}" alt="${product.name}" id="main-detail-img">
              <div class="zoom-lens" id="zoom-lens"></div>
            </div>
            
            <div class="detail-gallery-thumbs">
              ${product.images.map((img, idx) => `
                <div class="thumb-item ${idx === 0 ? 'active' : ''}" onclick="DetailPage.setGalleryImage(${idx}, '${img}')">
                  <img src="${img}" alt="thumbnail">
                </div>
              `).join('')}
            </div>
          </div>

          <!-- INFORMATION VIEW -->
          <div class="detail-info">
            <span class="detail-brand">${product.brand}</span>
            <h1 class="detail-title">${product.name}</h1>
            
            <!-- Ratings and stats -->
            <div style="display:flex; align-items:center; gap:12px; margin-bottom:20px;">
              <div class="product-rating" style="margin-bottom:0;">
                <span class="stars">★★★★★</span>
                <span><strong>${product.rating}</strong> / 5.0</span>
                <span class="rating-count">(${product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            <!-- Pricing -->
            <div class="detail-pricing">
              <span class="detail-price-final">₹${Math.round(finalPrice).toLocaleString('en-IN')}</span>
              ${product.discount > 0 ? `
                <span class="detail-price-original">₹${product.price.toLocaleString('en-IN')}</span>
                <span class="badge-discount" style="font-size:0.8rem;">Save ${product.discount}%</span>
              ` : ''}
            </div>

            <!-- Stock status -->
            <span class="detail-stock-badge ${product.inStock ? 'stock-in' : 'stock-out'}">
              <i data-lucide="${product.inStock ? 'check-circle-2' : 'alert-circle'}"></i> 
              ${product.inStock ? 'Available In Showroom (Express Shipping)' : 'Temporarily Out of Stock'}
            </span>

            <p class="detail-desc">${product.description}</p>

            <!-- Quantity & Actions -->
            <div class="detail-purchase-row">
              <div class="qty-selector">
                <button class="qty-btn" onclick="DetailPage.adjustQty(-1)">-</button>
                <input type="text" class="qty-input" id="detail-qty-input" value="1" readonly>
                <button class="qty-btn" onclick="DetailPage.adjustQty(1)">+</button>
              </div>

              <button class="btn-primary" style="flex:1;" onclick="DetailPage.triggerAddToCart(${product.id})">ADD TO BAG</button>
              <button class="btn-secondary" style="background:var(--text-primary); color:var(--bg-primary); border:none;" onclick="DetailPage.triggerBuyNow(${product.id})">BUY NOW</button>
              
              <button class="btn-secondary" style="padding:10px 14px;" onclick="toggleWishlist(${product.id}); DetailPage.refreshWishHeart(${product.id})">
                <i data-lucide="heart" id="detail-heart" style="${isWishlisted ? 'fill:#EF4444; color:#EF4444;' : ''}"></i>
              </button>
            </div>

            <!-- Trust signals -->
            <div style="border-top:1px solid var(--border-color); padding-top:20px; display:grid; grid-template-columns:1fr 1fr; gap:15px; font-size:0.8rem; color:var(--text-secondary);">
              <div><i data-lucide="shield-check" class="icon-sm" style="color:var(--primary-blue);"></i> 10-Year Brand Warranty</div>
              <div><i data-lucide="truck" class="icon-sm" style="color:var(--primary-blue);"></i> Delivery within 3-5 working days</div>
              <div><i data-lucide="check" class="icon-sm" style="color:var(--primary-blue);"></i> 100% Genuine Certified</div>
              <div><i data-lucide="help-circle" class="icon-sm" style="color:var(--primary-blue);"></i> Expert Installation Support</div>
            </div>
          </div>
        </div>

        <!-- TABS DETAIL SECTION -->
        <div class="tabs-navigation">
          <button class="tab-trigger active" id="tab-btn-desc" onclick="DetailPage.switchTab('desc')">Product Overview</button>
          <button class="tab-trigger" id="tab-btn-specs" onclick="DetailPage.switchTab('specs')">Specifications</button>
          <button class="tab-trigger" id="tab-btn-reviews" onclick="DetailPage.switchTab('reviews')">Customer Reviews (${product.reviews.length})</button>
        </div>

        <!-- Tab Description -->
        <div class="tab-content-pane active" id="tab-pane-desc">
          <h3 style="font-size:1.2rem; margin-bottom:15px;">Product Overview & Features</h3>
          <p style="color:var(--text-secondary); line-height:1.7;">${product.description}</p>
          <div class="spacer-sm"></div>
          <p style="color:var(--text-secondary); line-height:1.7;">Ganpati sale's showcases curated design profiles representing architectural simplicity and sensory engineering. Manufactured using finest clay composites and heavy-gauge brass alloys, each product undergoes rigorous quality testing to ensure longevity and style compliance.</p>
        </div>

        <!-- Tab Specifications -->
        <div class="tab-content-pane" id="tab-pane-specs">
          <h3 style="font-size:1.2rem; margin-bottom:15px;">Technical Specifications</h3>
          <table class="specs-table">
            <tbody>
              ${Object.entries(product.specs).map(([k, v]) => `
                <tr>
                  <td>${k}</td>
                  <td>${v}</td>
                </tr>
              `).join('')}
              <tr>
                <td>Brand Partner</td>
                <td>${product.brand} Showroom</td>
              </tr>
              <tr>
                <td>Product Category</td>
                <td>${product.category}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Tab Reviews -->
        <div class="tab-content-pane" id="tab-pane-reviews">
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:40px;">
            <div>
              <h3 style="font-size:1.2rem; margin-bottom:15px;">Customer Feedback</h3>
              ${product.reviews.length === 0 ? `
                <p style="color:var(--text-light);">No reviews yet. Be the first to review this product!</p>
              ` : product.reviews.map(r => `
                <div style="border-bottom:1px solid var(--border-color); padding-bottom:15px; margin-bottom:15px;">
                  <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                    <strong>${r.name}</strong>
                    <span style="color:var(--accent-gold); font-size:0.8rem;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                  </div>
                  <p style="font-size:0.85rem; color:var(--text-secondary);">${r.comment}</p>
                  <span style="font-size:0.75rem; color:var(--text-light);">${r.date}</span>
                </div>
              `).join('')}
            </div>

            <!-- Write Review Form -->
            <div style="background-color:var(--bg-secondary); padding:24px; border-radius:12px;">
              <h3 style="font-size:1.1rem; margin-bottom:15px;">Write a Review</h3>
              <div style="display:flex; flex-direction:column; gap:12px;">
                <input type="text" id="review-form-name" placeholder="Your Full Name" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-primary);">
                <select id="review-form-rating" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-primary);">
                  <option value="5">★ 5 Stars (Excellent)</option>
                  <option value="4">★ 4 Stars (Good)</option>
                  <option value="3">★ 3 Stars (Average)</option>
                  <option value="2">★ 2 Stars (Poor)</option>
                  <option value="1">★ 1 Star (Very Bad)</option>
                </select>
                <textarea id="review-form-comment" rows="4" placeholder="Your Feedback Comment" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-primary); font-family:inherit;"></textarea>
                <button class="btn-primary" onclick="DetailPage.submitReview(${product.id})" style="font-size:0.85rem; padding:10px;">Submit Review</button>
              </div>
            </div>
          </div>
        </div>

        <!-- RELATED PRODUCTS SECTION -->
        <section style="padding: 64px 0;">
          <div class="section-title">
            <h2 style="font-size:1.75rem;">Related Products</h2>
          </div>
          <div class="products-grid">
            ${related.map(p => {
              const isPCompared = state.compareList.includes(p.id);
              const isPWishlisted = state.wishlist.includes(p.id);
              const pFinal = p.price * (1 - p.discount/100);
              return `
                <div class="product-card">
                  <div class="product-badge-group">
                    ${p.badge ? `<span class="badge-new">${p.badge}</span>` : ''}
                    ${p.discount > 0 ? `<span class="badge-discount">-${p.discount}%</span>` : ''}
                  </div>
                  <div class="product-card-image" onclick="location.hash='#product-detail?id=${p.id}'">
                    <img src="${p.images[0]}" alt="${p.name}">
                    <div class="product-card-actions">
                      <button class="card-action-btn" onclick="event.stopPropagation(); toggleWishlist(${p.id})">
                        <i data-lucide="heart" style="${isPWishlisted ? 'fill:#EF4444; color:#EF4444;' : ''}"></i>
                      </button>
                      <button class="card-action-btn" onclick="event.stopPropagation(); openQuickView(${p.id})">
                        <i data-lucide="eye"></i>
                      </button>
                      <button class="card-action-btn" onclick="event.stopPropagation(); window.ComparisonModule.toggleCompare(${p.id})">
                        <i data-lucide="git-compare" style="${isPCompared ? 'color:var(--primary-blue);' : ''}"></i>
                      </button>
                    </div>
                  </div>
                  <div class="product-card-info">
                    <span class="product-brand">${p.brand}</span>
                    <h4 class="product-name" onclick="location.hash='#product-detail?id=${p.id}'">${p.name}</h4>
                    <div class="product-pricing">
                      <span class="price-final">₹${Math.round(pFinal).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <button class="btn-card-add-cart" onclick="addToCart(${p.id}, 1, true)">ADD TO CART</button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    lucide.createIcons();
  },

  setGalleryImage: function(idx, imgUrl) {
    this.activeImageIndex = idx;
    document.getElementById('main-detail-img').src = imgUrl;
    
    // Update active thumb classes
    document.querySelectorAll('.detail-gallery-thumbs .thumb-item').forEach((thumb, i) => {
      thumb.classList.remove('active');
      if (i === idx) thumb.classList.add('active');
    });
  },

  zoomImage: function(e) {
    const container = document.getElementById('zoom-container');
    const img = document.getElementById('main-detail-img');
    const lens = document.getElementById('zoom-lens');
    if (!container || !img || !lens) return;

    lens.style.display = 'block';

    const rect = container.getBoundingClientRect();
    let x = e.clientX - rect.left - (lens.offsetWidth / 2);
    let y = e.clientY - rect.top - (lens.offsetHeight / 2);

    if (x > container.offsetWidth - lens.offsetWidth) { x = container.offsetWidth - lens.offsetWidth; }
    if (x < 0) { x = 0; }
    if (y > container.offsetHeight - lens.offsetHeight) { y = container.offsetHeight - lens.offsetHeight; }
    if (y < 0) { y = 0; }

    lens.style.left = x + 'px';
    lens.style.top = y + 'px';

    img.style.transformOrigin = `${(x + (lens.offsetWidth/2)) / container.offsetWidth * 100}% ${(y + (lens.offsetHeight/2)) / container.offsetHeight * 100}%`;
    img.style.transform = `scale(2)`;
  },

  resetZoom: function() {
    const img = document.getElementById('main-detail-img');
    const lens = document.getElementById('zoom-lens');
    if (img) img.style.transform = 'scale(1)';
    if (lens) lens.style.display = 'none';
  },

  adjustQty: function(amount) {
    const next = this.selectedQty + amount;
    if (next >= 1 && next <= 10) {
      this.selectedQty = next;
      document.getElementById('detail-qty-input').value = next;
    }
  },

  triggerAddToCart: function(productId) {
    addToCart(productId, this.selectedQty, true);
  },

  triggerBuyNow: function(productId) {
    addToCart(productId, this.selectedQty, false);
    navigateTo('#checkout');
  },

  refreshWishHeart: function(productId) {
    const heart = document.getElementById('detail-heart');
    const isWishlisted = state.wishlist.includes(parseInt(productId));
    if (isWishlisted) {
      heart.style.fill = '#EF4444';
      heart.style.color = '#EF4444';
    } else {
      heart.style.fill = 'none';
      heart.style.color = 'currentColor';
    }
  },

  switchTab: function(tabName) {
    this.activeTab = tabName;
    
    // Update triggers
    document.querySelectorAll('.tabs-navigation .tab-trigger').forEach(trigger => {
      trigger.classList.remove('active');
      if (trigger.id === `tab-btn-${tabName}`) trigger.classList.add('active');
    });

    // Update panes
    document.querySelectorAll('.tab-content-pane').forEach(pane => {
      pane.classList.remove('active');
      if (pane.id === `tab-pane-${tabName}`) pane.classList.add('active');
    });
  },

  submitReview: function(productId) {
    const name = document.getElementById('review-form-name').value.trim();
    const comment = document.getElementById('review-form-comment').value.trim();
    const rating = parseInt(document.getElementById('review-form-rating').value);

    if (!name || !comment) {
      alert("Please enter both your name and feedback comment.");
      return;
    }

    const product = getProductById(productId);
    if (product) {
      product.reviews.unshift({
        name: name,
        rating: rating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
      });
      product.reviewsCount += 1;
      alert("Thank you! Your verified review has been submitted.");
      this.render(document.getElementById('app-viewport'), productId);
    }
  },

  addToRecentlyViewed: function(productId) {
    productId = parseInt(productId);
    const idx = state.recentlyViewed.indexOf(productId);
    if (idx > -1) {
      state.recentlyViewed.splice(idx, 1);
    }
    state.recentlyViewed.unshift(productId);
    if (state.recentlyViewed.length > 6) {
      state.recentlyViewed.pop();
    }
    saveRecentlyViewed();
  }
};
