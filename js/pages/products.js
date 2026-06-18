/* ==========================================
   BathLux Sanitary Store Products Page Renderer
   ========================================== */

window.ProductsPage = {
  // Current active filters
  currentFilters: {
    category: [],
    brand: [],
    minPrice: 0,
    maxPrice: 200000,
    rating: 0,
    inStock: false,
    discountOnly: false,
    search: '',
    sort: 'popularity'
  },

  layoutMode: 'grid', // 'grid' or 'list'

  render: function(container, routeParams = {}) {
    // Sync filters from URL routing parameters
    this.currentFilters.category = routeParams.category ? [routeParams.category] : [];
    this.currentFilters.brand = routeParams.brand ? [routeParams.brand] : [];
    this.currentFilters.search = routeParams.search || '';
    this.currentFilters.discountOnly = routeParams.discount ? true : false;
    this.currentFilters.sort = routeParams.sort || 'popularity';
    
    // Reset price bounds
    this.currentFilters.minPrice = 0;
    this.currentFilters.maxPrice = 200000;
    this.currentFilters.rating = 0;
    this.currentFilters.inStock = false;

    // Render HTML framework
    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:32px;">
        <!-- BREADCRUMB -->
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <span style="color:var(--text-primary);">Shop Catalog</span>
        </div>

        <div class="catalog-layout">
          <!-- FILTERS SIDEBAR -->
          <aside class="filters-sidebar">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
              <h3 style="font-size:1.1rem;">Filters</h3>
              <button onclick="ProductsPage.resetFilters()" style="font-size:0.75rem; color:var(--primary-blue); font-weight:600;">Clear All</button>
            </div>

            <!-- Category Filter -->
            <div class="filter-widget">
              <h4>Categories</h4>
              <ul class="filter-options-list">
                ${['Toilets & WC', 'Wash Basins', 'Faucets & Taps', 'Showers', 'Bathroom Vanities', 'Kitchen Sinks', 'Mirrors', 'Tiles'].map(cat => `
                  <li>
                    <input type="checkbox" id="filter-cat-${cat.replace(/ & /g, '-').replace(/ /g, '-')}" value="${cat}" 
                      ${this.currentFilters.category.includes(cat) ? 'checked' : ''} onchange="ProductsPage.toggleCategoryFilter('${cat}')">
                    <label for="filter-cat-${cat.replace(/ & /g, '-').replace(/ /g, '-')}">${cat}</label>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Brand Filter -->
            <div class="filter-widget">
              <h4>Brands</h4>
              <ul class="filter-options-list">
                ${['Kohler', 'Jaquar', 'Cera', 'Hindware', 'Parryware', 'Somany'].map(brand => `
                  <li>
                    <input type="checkbox" id="filter-brand-${brand}" value="${brand}" 
                      ${this.currentFilters.brand.includes(brand) ? 'checked' : ''} onchange="ProductsPage.toggleBrandFilter('${brand}')">
                    <label for="filter-brand-${brand}">${brand}</label>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Price Range Filter -->
            <div class="filter-widget">
              <h4>Price Range</h4>
              <div class="price-inputs">
                <input type="number" id="filter-price-min" placeholder="Min" value="${this.currentFilters.minPrice}" onchange="ProductsPage.updatePriceFilter()">
                <span style="color:var(--text-light);">to</span>
                <input type="number" id="filter-price-max" placeholder="Max" value="${this.currentFilters.maxPrice}" onchange="ProductsPage.updatePriceFilter()">
              </div>
            </div>

            <!-- Ratings Filter -->
            <div class="filter-widget">
              <h4>Customer Rating</h4>
              <ul class="filter-options-list">
                <li>
                  <input type="radio" name="rating-filter" id="rate-4-5" value="4.5" onchange="ProductsPage.updateRatingFilter(4.5)">
                  <label for="rate-4-5">★ 4.5 & up</label>
                </li>
                <li>
                  <input type="radio" name="rating-filter" id="rate-4-0" value="4.0" onchange="ProductsPage.updateRatingFilter(4.0)">
                  <label for="rate-4-0">★ 4.0 & up</label>
                </li>
                <li>
                  <input type="radio" name="rating-filter" id="rate-all" value="0" checked onchange="ProductsPage.updateRatingFilter(0)">
                  <label for="rate-all">All Ratings</label>
                </li>
              </ul>
            </div>

            <!-- Availability & Discounts -->
            <div class="filter-widget">
              <h4>Availability</h4>
              <ul class="filter-options-list">
                <li>
                  <input type="checkbox" id="filter-instock" onchange="ProductsPage.toggleStockFilter()">
                  <label for="filter-instock">Exclude Out Of Stock</label>
                </li>
                <li>
                  <input type="checkbox" id="filter-discounts" ${this.currentFilters.discountOnly ? 'checked' : ''} onchange="ProductsPage.toggleDiscountFilter()">
                  <label for="filter-discounts">On Discount Offers</label>
                </li>
              </ul>
            </div>
          </aside>

          <!-- PRODUCTS LIST SECTION -->
          <section>
            <!-- Catalog Header Grid Controls -->
            <div class="catalog-header">
              <div>
                <h2 style="font-size:1.5rem; font-weight:600;" id="catalog-title-text">All Products</h2>
                <p style="font-size:0.8rem; color:var(--text-light); margin-top:4px;" id="catalog-count-text">Showing 0 products</p>
              </div>
              <div class="catalog-actions">
                <!-- Layout Mode -->
                <div style="display:flex; border:1px solid var(--border-color); border-radius:6px; overflow:hidden;">
                  <button style="padding:8px 12px; background:${this.layoutMode==='grid'?'var(--bg-secondary)':'transparent'};" onclick="ProductsPage.setLayoutMode('grid')" title="Grid View"><i data-lucide="grid" style="width:16px; height:16px;"></i></button>
                  <button style="padding:8px 12px; background:${this.layoutMode==='list'?'var(--bg-secondary)':'transparent'};" onclick="ProductsPage.setLayoutMode('list')" title="List View"><i data-lucide="list" style="width:16px; height:16px;"></i></button>
                </div>

                <!-- Sorting -->
                <select class="sort-select" id="catalog-sort" onchange="ProductsPage.updateSort()">
                  <option value="popularity" ${this.currentFilters.sort==='popularity'?'selected':''}>Sort by: Popularity</option>
                  <option value="newest" ${this.currentFilters.sort==='newest'?'selected':''}>Sort by: Newest Arrivals</option>
                  <option value="price-low" ${this.currentFilters.sort==='price-low'?'selected':''}>Price: Low to High</option>
                  <option value="price-high" ${this.currentFilters.sort==='price-high'?'selected':''}>Price: High to Low</option>
                  <option value="rating" ${this.currentFilters.sort==='rating'?'selected':''}>Best Rated</option>
                </select>
              </div>
            </div>

            <!-- Catalog Products Container -->
            <div id="catalog-products-list"></div>
          </section>
        </div>
      </div>
    `;

    this.applyFiltersAndRender();
  },

  setLayoutMode: function(mode) {
    this.layoutMode = mode;
    // Refresh only the list container
    this.applyFiltersAndRender();
  },

  toggleCategoryFilter: function(cat) {
    const idx = this.currentFilters.category.indexOf(cat);
    if (idx > -1) {
      this.currentFilters.category.splice(idx, 1);
    } else {
      this.currentFilters.category.push(cat);
    }
    this.applyFiltersAndRender();
  },

  toggleBrandFilter: function(brand) {
    const idx = this.currentFilters.brand.indexOf(brand);
    if (idx > -1) {
      this.currentFilters.brand.splice(idx, 1);
    } else {
      this.currentFilters.brand.push(brand);
    }
    this.applyFiltersAndRender();
  },

  updatePriceFilter: function() {
    const min = parseFloat(document.getElementById('filter-price-min').value) || 0;
    const max = parseFloat(document.getElementById('filter-price-max').value) || 200000;
    this.currentFilters.minPrice = min;
    this.currentFilters.maxPrice = max;
    this.applyFiltersAndRender();
  },

  updateRatingFilter: function(val) {
    this.currentFilters.rating = val;
    this.applyFiltersAndRender();
  },

  toggleStockFilter: function() {
    this.currentFilters.inStock = document.getElementById('filter-instock').checked;
    this.applyFiltersAndRender();
  },

  toggleDiscountFilter: function() {
    this.currentFilters.discountOnly = document.getElementById('filter-discounts').checked;
    this.applyFiltersAndRender();
  },

  updateSort: function() {
    this.currentFilters.sort = document.getElementById('catalog-sort').value;
    this.applyFiltersAndRender();
  },

  resetFilters: function() {
    this.currentFilters.category = [];
    this.currentFilters.brand = [];
    this.currentFilters.minPrice = 0;
    this.currentFilters.maxPrice = 200000;
    this.currentFilters.rating = 0;
    this.currentFilters.inStock = false;
    this.currentFilters.discountOnly = false;
    this.currentFilters.search = '';
    
    // Reset inputs in DOM
    document.querySelectorAll('.filters-sidebar input[type="checkbox"]').forEach(el => el.checked = false);
    document.getElementById('filter-price-min').value = 0;
    document.getElementById('filter-price-max').value = 200000;
    document.getElementById('rate-all').checked = true;
    
    this.applyFiltersAndRender();
  },

  applyFiltersAndRender: function() {
    let list = filterProducts(this.currentFilters);

    // Apply Sorting
    const sort = this.currentFilters.sort;
    if (sort === 'popularity') {
      list.sort((a,b) => b.reviewsCount - a.reviewsCount);
    } else if (sort === 'newest') {
      list.sort((a,b) => b.id - a.id);
    } else if (sort === 'price-low') {
      list.sort((a,b) => {
        const pa = a.price * (1 - a.discount/100);
        const pb = b.price * (1 - b.discount/100);
        return pa - pb;
      });
    } else if (sort === 'price-high') {
      list.sort((a,b) => {
        const pa = a.price * (1 - a.discount/100);
        const pb = b.price * (1 - b.discount/100);
        return pb - pa;
      });
    } else if (sort === 'rating') {
      list.sort((a,b) => b.rating - a.rating);
    }

    // Update Counter text
    document.getElementById('catalog-count-text').innerText = `Showing ${list.length} of ${PRODUCTS.length} products`;
    
    // Update Title text
    let title = 'All Products';
    if (this.currentFilters.category.length === 1) title = this.currentFilters.category[0];
    else if (this.currentFilters.brand.length === 1) title = `${this.currentFilters.brand[0]} Collection`;
    else if (this.currentFilters.search) title = `Search results for "${this.currentFilters.search}"`;
    document.getElementById('catalog-title-text').innerText = title;

    const listContainer = document.getElementById('catalog-products-list');
    if (!listContainer) return;

    if (list.length === 0) {
      listContainer.innerHTML = `
        <div style="text-align:center; padding: 60px 0; color:var(--text-light);">
          <i data-lucide="package-open" style="width:56px; height:56px; margin-bottom:15px; color:var(--border-color);"></i>
          <h3>No luxury products found</h3>
          <p style="margin-top:10px;">Try adjusting your filters or search terms.</p>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    // Grid vs List Layout construction
    if (this.layoutMode === 'grid') {
      listContainer.className = 'products-grid';
      let html = '';
      list.forEach(p => {
        const isWishlisted = state.wishlist.includes(p.id);
        const isCompared = state.compareList.includes(p.id);
        const finalPrice = p.price * (1 - p.discount/100);

        html += `
          <div class="product-card">
            <div class="product-badge-group">
              ${p.badge ? `<span class="badge-new">${p.badge}</span>` : ''}
              ${p.discount > 0 ? `<span class="badge-discount">-${p.discount}%</span>` : ''}
            </div>
            <div class="product-card-image" onclick="location.hash='#product-detail?id=${p.id}'">
              <img src="${p.images[0]}" alt="${p.name}">
              <div class="product-card-actions">
                <button class="card-action-btn" title="Add to Wishlist" onclick="event.stopPropagation(); toggleWishlist(${p.id})">
                  <i data-lucide="heart" class="wishlist-toggle-icon ${isWishlisted ? 'active' : ''}" style="${isWishlisted ? 'fill:#EF4444; color:#EF4444;' : ''}"></i>
                </button>
                <button class="card-action-btn" title="Quick View" onclick="event.stopPropagation(); openQuickView(${p.id})">
                  <i data-lucide="eye"></i>
                </button>
                <button class="card-action-btn" title="Add to Compare" onclick="event.stopPropagation(); window.ComparisonModule.toggleCompare(${p.id})">
                  <i data-lucide="git-compare" class="compare-toggle-icon ${isCompared ? 'active' : ''}" style="${isCompared ? 'color:var(--primary-blue);' : ''}"></i>
                </button>
              </div>
            </div>
            <div class="product-card-info">
              <span class="product-brand">${p.brand}</span>
              <h4 class="product-name" onclick="location.hash='#product-detail?id=${p.id}'">${p.name}</h4>
              <div class="product-rating">
                <span class="stars">★</span>
                <span><strong>${p.rating}</strong></span>
                <span class="rating-count">(${p.reviewsCount})</span>
                <span style="margin-left:auto; color:${p.inStock ? '#10B981' : '#EF4444'}; font-weight:600; font-size:0.7rem;">
                  ${p.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
              <div class="product-pricing">
                <span class="price-final">₹${Math.round(finalPrice).toLocaleString('en-IN')}</span>
                ${p.discount > 0 ? `<span class="price-original">₹${p.price.toLocaleString('en-IN')}</span>` : ''}
              </div>
            </div>
            <button class="btn-card-add-cart" onclick="addToCart(${p.id}, 1, true)">ADD TO CART</button>
          </div>
        `;
      });
      listContainer.innerHTML = html;
    } else {
      // List Layout Mode
      listContainer.className = 'list-layout';
      listContainer.style.display = 'flex';
      listContainer.style.flexDirection = 'column';
      listContainer.style.gap = '20px';

      let html = '';
      list.forEach(p => {
        const isWishlisted = state.wishlist.includes(p.id);
        const finalPrice = p.price * (1 - p.discount/100);

        html += `
          <div class="product-list-card" style="display:flex; border:1px solid var(--border-color); border-radius:12px; overflow:hidden; background-color:var(--bg-primary);">
            <div style="width:240px; height:200px; position:relative; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">
              <img src="${p.images[0]}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;">
              ${p.discount > 0 ? `<span class="badge-discount" style="position:absolute; top:12px; left:12px;">-${p.discount}%</span>` : ''}
            </div>
            <div style="flex:1; padding:20px; display:flex; flex-direction:column; justify-content:space-between;">
              <div>
                <span class="product-brand" style="font-size:0.75rem; text-transform:uppercase; color:var(--text-light); font-weight:700;">${p.brand}</span>
                <h3 style="font-size:1.15rem; font-weight:600; margin-top:5px; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">${p.name}</h3>
                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:8px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${p.description}</p>
                <div class="product-rating" style="margin-top:10px; display:flex; align-items:center; gap:5px; font-size:0.8rem;">
                  <span class="stars">★</span>
                  <span><strong>${p.rating}</strong> (${p.reviewsCount} reviews)</span>
                  <span style="margin-left:15px; color:${p.inStock ? '#10B981' : '#EF4444'}; font-weight:600;">
                    ${p.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>
              
              <div style="display:flex; justify-content:space-between; align-items:flex-end;">
                <div class="product-pricing" style="display:flex; align-items:baseline; gap:8px;">
                  <span class="price-final" style="font-size:1.35rem; font-weight:800; color:var(--primary-blue);">₹${Math.round(finalPrice).toLocaleString('en-IN')}</span>
                  ${p.discount > 0 ? `<span class="price-original" style="font-size:0.95rem; text-decoration:line-through; color:var(--text-light);">₹${p.price.toLocaleString('en-IN')}</span>` : ''}
                </div>
                <div style="display:flex; gap:10px;">
                  <button class="btn-primary" style="font-size:0.8rem; padding:10px 20px;" onclick="addToCart(${p.id}, 1, true)">Add To Cart</button>
                  <button class="btn-secondary" style="font-size:0.8rem; padding:10px;" onclick="toggleWishlist(${p.id})">
                    <i data-lucide="heart" style="${isWishlisted ? 'fill:#EF4444; color:#EF4444;' : ''}"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        `;
      });
      listContainer.innerHTML = html;
    }

    lucide.createIcons();
  }
};
