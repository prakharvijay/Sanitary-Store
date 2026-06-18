/* ==========================================
   BathLux Sanitary Store Cart Page Renderer
   ========================================== */

window.CartPage = {
  couponCode: '',
  couponDiscountPct: 0,

  render: function(container) {
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="container" style="padding: 100px 0; text-align:center;">
          <i data-lucide="shopping-bag" style="width:72px; height:72px; margin-bottom:24px; color:var(--text-light); opacity:0.5;"></i>
          <h2>Your Luxury Shopping Bag is Empty</h2>
          <p style="color:var(--text-secondary); margin-top:10px;">Select from our premium collections to elevate your bathroom styling.</p>
          <a href="#products" class="btn-primary" style="display:inline-block; margin-top:30px;">Shop Catalog</a>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    let subtotal = 0;
    let itemsHtml = '';

    state.cart.forEach(item => {
      const product = getProductById(item.productId);
      if (!product) return;
      const finalPrice = product.price * (1 - product.discount/100);
      const lineTotal = finalPrice * item.qty;
      subtotal += lineTotal;

      itemsHtml += `
        <div class="cart-row">
          <img src="${product.images[0]}" alt="${product.name}" onclick="location.hash='#product-detail?id=${product.id}'" style="cursor:pointer;">
          <div class="cart-item-name">
            <h4 onclick="location.hash='#product-detail?id=${product.id}'" style="cursor:pointer; font-weight:600;">${product.name}</h4>
            <p>${product.brand} | ${product.category}</p>
          </div>
          <div class="cart-row-price">₹${Math.round(finalPrice).toLocaleString('en-IN')}</div>
          
          <div class="qty-selector" style="margin:0;">
            <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.qty - 1})">-</button>
            <span class="qty-input" style="line-height:40px; display:inline-block; width:40px; text-align:center; font-weight:700;">${item.qty}</span>
            <button class="qty-btn" onclick="updateCartQty(${product.id}, ${item.qty + 1})">+</button>
          </div>
          
          <div class="cart-row-price" style="min-width:110px; text-align:right;">₹${Math.round(lineTotal).toLocaleString('en-IN')}</div>
          <button class="btn-remove-item" onclick="removeFromCart(${product.id})" title="Remove Item" style="margin-left:20px;">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      `;
    });

    // Cost calculations
    const couponDiscountVal = subtotal * (this.couponDiscountPct / 100);
    const costAfterCoupon = subtotal - couponDiscountVal;
    
    // 18% GST calculation
    const gstVal = costAfterCoupon * 0.18;
    
    // Shipping: Free on orders above ₹9999
    const shippingCost = (costAfterCoupon >= 9999) ? 0 : 750;
    
    const finalTotal = costAfterCoupon + gstVal + shippingCost;

    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:32px;">
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <span style="color:var(--text-primary);">Shopping Bag</span>
        </div>

        <h1 style="font-size:2rem; font-weight:700; margin-bottom:30px;">Shopping Bag</h1>

        <div class="cart-layout">
          <!-- Item List -->
          <div>
            <div class="cart-items-table">
              <!-- Table Header -->
              <div class="cart-row" style="border-bottom:2px solid var(--border-color); font-weight:700; font-size:0.85rem; color:var(--text-light); text-transform:uppercase; padding-bottom:12px;">
                <div>Item Image</div>
                <div>Product Description</div>
                <div>Unit Price</div>
                <div style="text-align:center;">Quantity</div>
                <div style="text-align:right;">Subtotal</div>
                <div></div>
              </div>
              ${itemsHtml}
            </div>

            <!-- Promotion / coupon codes -->
            <div style="margin-top:30px; display:flex; justify-content:space-between; align-items:center;">
              <a href="#products" class="btn-secondary" style="font-size:0.85rem; display:flex; align-items:center; gap:8px;">
                <i data-lucide="arrow-left" class="icon-sm"></i> Continue Shopping
              </a>
              
              <div style="width:340px;">
                <label style="font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">Have a Promo Coupon Code?</label>
                <div class="coupon-box">
                  <input type="text" id="cart-coupon-input" placeholder="Enter Coupon (e.g. LUXURY10)" value="${this.couponCode}">
                  <button class="btn-apply-coupon" onclick="CartPage.applyCoupon()">APPLY</button>
                </div>
                <p id="coupon-feedback-msg" style="font-size:0.75rem; margin-top:6px; font-weight:600;"></p>
              </div>
            </div>
          </div>

          <!-- Checkout Summary -->
          <div class="cart-summary-panel">
            <h3>Order Summary</h3>
            
            <div class="summary-row">
              <span>Bag Subtotal</span>
              <span>₹${Math.round(subtotal).toLocaleString('en-IN')}</span>
            </div>
            
            ${this.couponDiscountPct > 0 ? `
              <div class="summary-row" style="color:#10B981; font-weight:600;">
                <span>Coupon Discount (${this.couponDiscountPct}%)</span>
                <span>- ₹${Math.round(couponDiscountVal).toLocaleString('en-IN')}</span>
              </div>
            ` : ''}

            <div class="summary-row">
              <span>GST (18% SGST + CGST)</span>
              <span>₹${Math.round(gstVal).toLocaleString('en-IN')}</span>
            </div>

            <div class="summary-row">
              <span>Standard Logistics Shipping</span>
              <span>${shippingCost === 0 ? '<span style="color:#10B981; font-weight:600;">FREE DELIVERY</span>' : `₹${shippingCost}`}</span>
            </div>

            <div class="summary-row total">
              <span>Order Total</span>
              <span style="color:var(--primary-blue);">₹${Math.round(finalTotal).toLocaleString('en-IN')}</span>
            </div>

            <div style="margin-top:30px; display:flex; flex-direction:column; gap:12px;">
              <a href="#checkout" class="btn-primary" style="text-align:center; display:block; font-weight:700;">PROCEED TO CHECKOUT</a>
              <p style="font-size:0.75rem; text-align:center; color:var(--text-light); line-height:1.4;">By proceeding to checkout you agree to our brand terms of shipping and returns policies.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
    this.renderCouponFeedback();
  },

  applyCoupon: function() {
    const input = document.getElementById('cart-coupon-input').value.trim().toUpperCase();
    if (input === 'LUXURY10') {
      this.couponCode = 'LUXURY10';
      this.couponDiscountPct = 10;
      alert("Success! 10% coupon discount applied to your order.");
    } else if (input === 'BATH50') {
      alert("Invalid coupon code or expired.");
    } else if (input === '') {
      this.couponCode = '';
      this.couponDiscountPct = 0;
    } else {
      this.couponCode = '';
      this.couponDiscountPct = 0;
      alert("Coupon code not recognized.");
    }
    this.render(document.getElementById('app-viewport'));
  },

  renderCouponFeedback: function() {
    const el = document.getElementById('coupon-feedback-msg');
    if (!el) return;
    if (this.couponDiscountPct > 0) {
      el.style.color = '#10B981';
      el.innerText = `Coupon code "${this.couponCode}" active!`;
    } else {
      el.style.color = 'var(--text-light)';
      el.innerText = 'Use "LUXURY10" to get 10% off your purchase.';
    }
  }
};
