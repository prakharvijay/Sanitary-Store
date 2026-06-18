/* ==========================================
   BathLux Sanitary Store Landing Page Renderer
   ========================================== */

window.LandingPage = {
  currentSlide: 0,
  slides: [],
  slideInterval: null,

  render: function(container) {
    const settings = JSON.parse(localStorage.getItem('bathlux_homepage')) || {
      heroTitle: "Transform Your Bathroom Into Luxury",
      heroDesc: "Discover premium sanitaryware, modern designs and world-class quality for your dream space.",
      heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      promoText: "Luxury Sanitaryware Autumn Collection - Up to 25% Off. Use Code: GANPATI10"
    };

    // Populate active slider suites
    this.slides = [
      {
        title: settings.heroTitle,
        desc: settings.heroDesc,
        image: settings.heroImage
      },
      {
        title: "Artisanal Brass Faucets",
        desc: "Curated premium gold and matte black fittings representing architectural precision.",
        image: "https://images.unsplash.com/photo-1585797149665-17730db00067?auto=format&fit=crop&w=1600&q=80"
      },
      {
        title: "Elite Designer Basins",
        desc: "Ultra-thin ceramic countertop vessels crafted for elegant master suites.",
        image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1600&q=80"
      },
      {
        title: "Luxury Vitrified Tiles",
        desc: "High-gloss polished Carrara and Calacatta gold marble tiles for floors and walls.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80"
      }
    ];

    this.currentSlide = 0;

    container.innerHTML = `
      <!-- HERO SLIDER SECTION -->
      <section class="hero-slider fade-in-section">
        <div class="hero-slide" id="hero-slide-bg" style="background-image: url('${this.slides[0].image}'); transition: opacity 0.35s ease; opacity: 1;">
          <div class="hero-overlay-dark"></div>
          <div class="container">
            <div class="hero-content" id="hero-slide-content">
              <h1>${this.slides[0].title}</h1>
              <p>${this.slides[0].desc}</p>
              <div class="hero-buttons">
                <a href="#products" class="btn-primary">SHOP COLLECTION</a>
                <a href="#products" class="btn-secondary" style="border-color:white; color:white;">EXPLORE CATEGORIES</a>
              </div>
            </div>
          </div>
        </div>
        <!-- Chevron Sliders -->
        <button class="hero-arrow hero-arrow-left" onclick="window.LandingPage.prevSlide()"><i data-lucide="chevron-left"></i></button>
        <button class="hero-arrow hero-arrow-right" onclick="window.LandingPage.nextSlide()"><i data-lucide="chevron-right"></i></button>
        
        <!-- Dot Indicators -->
        <div class="hero-indicators">
          ${this.slides.map((_, idx) => `
            <span class="hero-dot ${idx === 0 ? 'active' : ''}" onclick="window.LandingPage.setSlide(${idx})"></span>
          `).join('')}
        </div>
      </section>

      <!-- PROMO ALERT TICKER -->
      ${settings.promoText ? `
      <div style="background-color: var(--accent-gold); color: var(--charcoal); padding: 12px 20px; font-weight: 700; text-align: center; font-size: 0.85rem; letter-spacing: 0.05em; display: flex; align-items: center; justify-content: center; gap: 8px;">
        <i data-lucide="sparkles" style="width:16px; height:16px;"></i>
        <span>${settings.promoText}</span>
      </div>
      ` : ''}
` + `
      <!-- FEATURED CATEGORIES SECTION -->
      <section class="container" style="margin-top: 60px; padding-bottom: 64px;">
        <div class="section-title">
          <h2>Featured Categories</h2>
          <p style="color:var(--text-light); text-align:center; margin-top:10px;">Select a department to view the finest collections</p>
        </div>
        <div class="categories-grid">
          
          <!-- Card 1: Toilets & WC -->
          <div class="category-card" onclick="location.hash='#products?category=Toilets+%26+WC'">
            <img src="https://images.unsplash.com/photo-1609766918277-e54705068936?auto=format&fit=crop&w=600&q=80" alt="Toilets & WC">
            <div class="category-card-overlay">
              <h3>Toilets & WC</h3>
              <p>120+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 2: Wash Basins -->
          <div class="category-card" onclick="location.hash='#products?category=Wash+Basins'">
            <img src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=600&q=80" alt="Wash Basins">
            <div class="category-card-overlay">
              <h3>Wash Basins</h3>
              <p>150+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 3: Faucets & Taps -->
          <div class="category-card" onclick="location.hash='#products?category=Faucets+%26+Taps'">
            <img src="https://images.unsplash.com/photo-1585797149665-17730db00067?auto=format&fit=crop&w=600&q=80" alt="Faucets & Taps">
            <div class="category-card-overlay">
              <h3>Faucets & Taps</h3>
              <p>180+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 4: Showers -->
          <div class="category-card" onclick="location.hash='#products?category=Showers'">
            <img src="https://images.unsplash.com/photo-1564540583246-a4e17ca37b28?auto=format&fit=crop&w=600&q=80" alt="Showers">
            <div class="category-card-overlay">
              <h3>Showers</h3>
              <p>90+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 5: Bathroom Vanities -->
          <div class="category-card" onclick="location.hash='#products?category=Bathroom+Vanities'">
            <img src="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=600&q=80" alt="Bathroom Vanities">
            <div class="category-card-overlay">
              <h3>Bathroom Vanities</h3>
              <p>60+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 6: Kitchen Sinks -->
          <div class="category-card" onclick="location.hash='#products?category=Kitchen+Sinks'">
            <img src="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=600&q=80" alt="Kitchen Sinks">
            <div class="category-card-overlay">
              <h3>Kitchen Sinks</h3>
              <p>80+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 7: Mirrors -->
          <div class="category-card" onclick="location.hash='#products?category=Mirrors'">
            <img src="https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?auto=format&fit=crop&w=600&q=80" alt="Mirrors">
            <div class="category-card-overlay">
              <h3>Mirrors</h3>
              <p>70+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

          <!-- Card 8: Tiles -->
          <div class="category-card" onclick="location.hash='#products?category=Tiles'">
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80" alt="Tiles">
            <div class="category-card-overlay">
              <h3>Tiles</h3>
              <p>200+ Products</p>
              <span class="category-card-btn">Explore</span>
            </div>
          </div>

        </div>
      </section>

      <!-- WHY CHOOSE US -->
      <section class="why-section" id="why-choose-us">
        <div class="container">
          <div class="why-container">
            
            <div class="why-item">
              <i data-lucide="shield-check" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>100% Genuine Products</h4>
                <p>Premium quality assured</p>
              </div>
            </div>

            <div class="why-item">
              <i data-lucide="truck" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>Fast & Safe Delivery</h4>
                <p>On time, every time</p>
              </div>
            </div>

            <div class="why-item">
              <i data-lucide="credit-card" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>Secure Payments</h4>
                <p>100% secure payment</p>
              </div>
            </div>

            <div class="why-item">
              <i data-lucide="headphones" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>Expert Support</h4>
                <p>24/7 customer support</p>
              </div>
            </div>

            <div class="why-item">
              <i data-lucide="refresh-cw" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>Easy Returns</h4>
                <p>Hassle free returns</p>
              </div>
            </div>

            <div class="why-item">
              <i data-lucide="award" class="why-item-icon"></i>
              <div class="why-item-text">
                <h4>Trusted Since 2009</h4>
                <p>14+ years of trust</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- TRENDING PRODUCTS SECTION -->
      <section class="container" style="padding: 64px 0;">
        <div class="section-title">
          <h2>Trending Products</h2>
        </div>
        
        <!-- Tabs -->
        <div class="trending-tabs">
          <button class="tab-pill active" onclick="LandingPage.filterTrending('best')">Best Sellers</button>
          <button class="tab-pill" onclick="LandingPage.filterTrending('new')">New Arrivals</button>
          <button class="tab-pill" onclick="LandingPage.filterTrending('rated')">Top Rated</button>
          <button class="tab-pill" onclick="LandingPage.filterTrending('offers')">Special Offers</button>
        </div>

        <!-- Dynamic Grid -->
        <div class="products-grid" id="trending-products-grid">
          <!-- Rendered dynamically below -->
        </div>
      </section>

      <!-- BATHROOM INSPIRATION GALLERY -->
      <section class="container" id="inspiration-gallery" style="padding: 64px 0;">
        <div class="section-title">
          <h2>Bathroom Inspiration Gallery</h2>
          <p style="color:var(--text-light); text-align:center; margin-top:10px;">Exquisite designs for ultimate modern living spaces</p>
        </div>
        <div class="gallery-masonry">
          
          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=500&q=80" alt="Modern Bathroom">
            <div class="gallery-info-overlay">
              <h4>Modern Sanctuary</h4>
              <p>Double sink vanity with concrete walls</p>
            </div>
          </div>

          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" alt="Hotel Bathroom">
            <div class="gallery-info-overlay">
              <h4>Boutique Hotel Suite</h4>
              <p>Warm ambient lighting and floating oak cabinet</p>
            </div>
          </div>

          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=500&q=80" alt="Shower Setup">
            <div class="gallery-info-overlay">
              <h4> Rainfall Enclosure</h4>
              <p>Stone tiling with ceiling rainfall setup</p>
            </div>
          </div>

          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=500&q=80" alt="Powder Room">
            <div class="gallery-info-overlay">
              <h4>Minimalist Powder Room</h4>
              <p>Elegant brass fixtures with circular backlit mirror</p>
            </div>
          </div>

          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=500&q=80" alt="Classic Bath">
            <div class="gallery-info-overlay">
              <h4>Classic Restroom</h4>
              <p>Free standing clawfoot tub setup</p>
            </div>
          </div>

          <div class="gallery-item">
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=500&q=80" alt="Outdoor Bath">
            <div class="gallery-info-overlay">
              <h4>Alfresco Spa Bath</h4>
              <p>Open air wooden tub bath design</p>
            </div>
          </div>

        </div>
      </section>

      <!-- TESTIMONIALS SECTION -->
      <section class="testimonials-section">
        <div class="container">
          <div class="section-title">
            <h2 style="color: white;">What Our Clients Say</h2>
          </div>
          <div class="reviews-container">
            
            <div class="review-card active" id="review-0">
              <div class="review-stars">★★★★★</div>
              <p class="review-quote">"The Kohler smart closet is spectacular! The heated seats and touchless flush are perfect. Ganpati delivery was lightning fast."</p>
              <h4 class="review-author">— Priyesh Mehta, Mumbai</h4>
            </div>

            <div class="review-card" id="review-1">
              <div class="review-stars">★★★★★</div>
              <p class="review-quote">"Designed our master bathroom with Somany marble tiles and Artize gold mixers. The premium look is unmatched. Best shopping experience."</p>
              <h4 class="review-author">— Shreya Iyer, Bengaluru</h4>
            </div>

            <div class="review-card" id="review-2">
              <div class="review-stars">★★★★☆</div>
              <p class="review-quote">"Bought a rainfall ceiling shower panel. The water flow is very relaxing. Responsive customer support helped choose the correct plumbing size."</p>
              <h4 class="review-author">— Harish Goel, Delhi</h4>
            </div>

            <!-- Review slider controls -->
            <div style="display:flex; justify-content:center; gap:10px; margin-top:24px;">
              <span class="hero-dot active" id="review-dot-0" onclick="LandingPage.switchReview(0)"></span>
              <span class="hero-dot" id="review-dot-1" onclick="LandingPage.switchReview(1)"></span>
              <span class="hero-dot" id="review-dot-2" onclick="LandingPage.switchReview(2)"></span>
            </div>

          </div>
        </div>
      </section>

      <!-- BRAND SHOWCASE -->
      <section class="container" style="padding: 64px 0;">
        <div class="section-title">
          <h2>Premium Showroom Partners</h2>
        </div>
        <div class="brands-row">
          <span class="brand-logo-item">KOHLER</span>
          <span class="brand-logo-item">JAQUAR</span>
          <span class="brand-logo-item">CERA</span>
          <span class="brand-logo-item">HINDWARE</span>
          <span class="brand-logo-item">PARRYWARE</span>
          <span class="brand-logo-item">SOMANY</span>
        </div>
      </section>
    `;
    
    // Initial load of best sellers
    this.filterTrending('best');
    this.initAutoReviews();
    this.startAutoPlay();
  },

  setSlide: function(index) {
    if (index < 0 || index >= this.slides.length || index === this.currentSlide) return;

    this.currentSlide = index;
    const slideBg = document.getElementById('hero-slide-bg');
    const slideContent = document.getElementById('hero-slide-content');

    if (slideBg && slideContent) {
      // Fade out
      slideBg.style.opacity = '0.3';

      setTimeout(() => {
        const nextSlide = this.slides[index];
        slideBg.style.backgroundImage = `url('${nextSlide.image}')`;
        slideContent.querySelector('h1').innerHTML = nextSlide.title;
        slideContent.querySelector('p').innerText = nextSlide.desc;

        // Update active dots
        document.querySelectorAll('.hero-slider .hero-indicators .hero-dot').forEach((dot, dotIdx) => {
          if (dotIdx === index) dot.classList.add('active');
          else dot.classList.remove('active');
        });

        // Fade back in
        slideBg.style.opacity = '1';
      }, 150);
    }
    this.startAutoPlay();
  },

  nextSlide: function() {
    let nextIdx = (this.currentSlide + 1) % this.slides.length;
    this.setSlide(nextIdx);
  },

  prevSlide: function() {
    let prevIdx = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    this.setSlide(prevIdx);
  },

  startAutoPlay: function() {
    if (this.slideInterval) clearInterval(this.slideInterval);
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  },

  filterTrending: function(type) {
    // Update active tab class
    const tabs = document.querySelectorAll('.trending-tabs .tab-pill');
    tabs.forEach(tab => {
      tab.classList.remove('active');
      if (tab.innerText.toLowerCase().includes(type.substring(0, 3))) {
        tab.classList.add('active');
      }
    });

    let filtered = [];
    if (type === 'best') {
      filtered = PRODUCTS.filter(p => p.rating >= 4.8 && (p.badge.toLowerCase().includes('best') || p.badge === '')).slice(0, 8);
    } else if (type === 'new') {
      filtered = PRODUCTS.filter(p => p.badge.toLowerCase().includes('new') || p.id % 7 === 0).slice(0, 8);
    } else if (type === 'rated') {
      filtered = PRODUCTS.filter(p => p.rating === 4.9).slice(0, 8);
    } else if (type === 'offers') {
      filtered = PRODUCTS.filter(p => p.discount >= 15).slice(0, 8);
    }

    const grid = document.getElementById('trending-products-grid');
    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column: span 4; text-align:center; padding: 40px; color:var(--text-light);">No trending products found.</p>`;
      return;
    }

    let html = '';
    filtered.forEach(p => {
      const isWishlisted = state.wishlist.includes(p.id);
      const isCompared = state.compareList.includes(p.id);
      const finalPrice = p.price * (1 - p.discount / 100);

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

    grid.innerHTML = html;
    lucide.createIcons();
  },

  activeReview: 0,
  reviewInterval: null,

  switchReview: function(index) {
    this.activeReview = index;
    // Update active review cards
    const cards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('[id^="review-dot-"]');
    
    cards.forEach((card, i) => {
      card.classList.remove('active');
      if (i === index) card.classList.add('active');
    });

    dots.forEach((dot, i) => {
      dot.classList.remove('active');
      if (i === index) dot.classList.add('active');
    });
  },

  initAutoReviews: function() {
    if (this.reviewInterval) clearInterval(this.reviewInterval);
    this.reviewInterval = setInterval(() => {
      let next = (this.activeReview + 1) % 3;
      this.switchReview(next);
    }, 5000);
  }
};
