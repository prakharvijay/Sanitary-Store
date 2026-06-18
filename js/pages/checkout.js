/* ==========================================
   BathLux Sanitary Store Checkout Page Renderer
   ========================================== */

window.CheckoutPage = {
  activePaymentMethod: 'credit-card',

  render: function(container) {
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="container" style="padding: 100px 0; text-align:center;">
          <i data-lucide="alert-circle" style="width:72px; height:72px; margin-bottom:24px; color:#EF4444;"></i>
          <h2>No items in checkout bag</h2>
          <p style="color:var(--text-secondary); margin-top:10px;">Your shopping bag must have items to proceed with billing.</p>
          <a href="#products" class="btn-primary" style="display:inline-block; margin-top:30px;">Shop Catalog</a>
        </div>
      `;
      lucide.createIcons();
      return;
    }

    // Cost calculations
    let subtotal = 0;
    let itemsListHtml = '';
    state.cart.forEach(item => {
      const product = getProductById(item.productId);
      if (!product) return;
      const finalPrice = product.price * (1 - product.discount/100);
      subtotal += finalPrice * item.qty;
      itemsListHtml += `
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:10px; margin-bottom:10px; font-size:0.85rem;">
          <span style="display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; max-width:240px;">
            ${product.name} <strong>x ${item.qty}</strong>
          </span>
          <span style="font-weight:700;">₹${Math.round(finalPrice * item.qty).toLocaleString('en-IN')}</span>
        </div>
      `;
    });

    const discountVal = subtotal * (window.CartPage.couponDiscountPct / 100);
    const costAfterDiscount = subtotal - discountVal;
    const gstVal = costAfterDiscount * 0.18;
    const shippingCost = (costAfterDiscount >= 9999) ? 0 : 750;
    const finalTotal = costAfterDiscount + gstVal + shippingCost;

    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:32px;">
        <!-- BREADCRUMB -->
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <a href="#cart">Shopping Bag</a> / <span style="color:var(--text-primary);">Secure Checkout</span>
        </div>

        <h1 style="font-size:2rem; font-weight:700; margin-bottom:30px;">Secure Checkout</h1>

        <div class="checkout-layout">
          <!-- Billing & Shipping details -->
          <div>
            <div class="checkout-form-panel">
              <!-- Customer details -->
              <h3 class="form-section-title">Customer details</h3>
              <div class="form-grid">
                <div class="form-group">
                  <label for="checkout-name">Full Name *</label>
                  <input type="text" id="checkout-name" value="${state.user.name}">
                </div>
                <div class="form-group">
                  <label for="checkout-email">Email Address *</label>
                  <input type="email" id="checkout-email" value="${state.user.email}">
                </div>
                <div class="form-group-full form-group">
                  <label for="checkout-phone">Contact Number *</label>
                  <input type="text" id="checkout-phone" value="${state.user.phone}">
                </div>
              </div>

              <!-- Shipping address -->
              <h3 class="form-section-title">Shipping Address</h3>
              <div class="form-grid">
                <div class="form-group-full form-group">
                  <label for="checkout-street">Street Address & Apartment *</label>
                  <input type="text" id="checkout-street" value="${state.user.addresses[0].street}">
                </div>
                <div class="form-group">
                  <label for="checkout-city">City *</label>
                  <input type="text" id="checkout-city" value="${state.user.addresses[0].city}">
                </div>
                <div class="form-group">
                  <label for="checkout-state">State *</label>
                  <input type="text" id="checkout-state" value="${state.user.addresses[0].state}">
                </div>
                <div class="form-group">
                  <label for="checkout-pincode">Pin Code *</label>
                  <input type="text" id="checkout-pincode" value="${state.user.addresses[0].pincode}">
                </div>
                <div class="form-group">
                  <label for="checkout-country">Country</label>
                  <input type="text" id="checkout-country" value="India" disabled>
                </div>
              </div>

              <!-- Payment selection -->
              <h3 class="form-section-title">Select Payment Method</h3>
              <div class="payment-options-list">
                
                <!-- Credit Card -->
                <div class="payment-option-card ${this.activePaymentMethod==='credit-card'?'active':''}" onclick="CheckoutPage.setPaymentMethod('credit-card')">
                  <input type="radio" name="payment-method" id="pay-cc" ${this.activePaymentMethod==='credit-card'?'checked':''}>
                  <label for="pay-cc" style="font-weight:700; cursor:pointer;">Credit / Debit Card</label>
                </div>
                ${this.activePaymentMethod === 'credit-card' ? `
                  <div style="background-color:var(--bg-secondary); padding:16px; border-radius:8px; margin-top:-8px; border:1px solid var(--border-color); display:grid; grid-template-columns:repeat(3, 1fr); gap:12px;">
                    <div style="grid-column: span 3;" class="form-group">
                      <label style="font-size:0.75rem;">Cardholder Name</label>
                      <input type="text" placeholder="Prakhar Gupta" style="background-color:var(--bg-primary); padding:8px 12px; font-size:0.8rem;">
                    </div>
                    <div style="grid-column: span 3;" class="form-group">
                      <label style="font-size:0.75rem;">Card Number</label>
                      <input type="text" placeholder="4532 9901 2341 5567" style="background-color:var(--bg-primary); padding:8px 12px; font-size:0.8rem;">
                    </div>
                    <div class="form-group">
                      <label style="font-size:0.75rem;">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" style="background-color:var(--bg-primary); padding:8px 12px; font-size:0.8rem;">
                    </div>
                    <div class="form-group">
                      <label style="font-size:0.75rem;">CVV Code</label>
                      <input type="password" placeholder="***" style="background-color:var(--bg-primary); padding:8px 12px; font-size:0.8rem;">
                    </div>
                  </div>
                ` : ''}

                <!-- UPI -->
                <div class="payment-option-card ${this.activePaymentMethod==='upi'?'active':''}" onclick="CheckoutPage.setPaymentMethod('upi')">
                  <input type="radio" name="payment-method" id="pay-upi" ${this.activePaymentMethod==='upi'?'checked':''}>
                  <label for="pay-upi" style="font-weight:700; cursor:pointer;">UPI / Net Banking</label>
                </div>
                ${this.activePaymentMethod === 'upi' ? `
                  <div style="background-color:var(--bg-secondary); padding:20px; border-radius:8px; margin-top:-8px; border:1px solid var(--border-color); text-align:center;">
                    <p style="font-size:0.8rem; margin-bottom:12px;">Enter your UPI ID or Scan the QR code during payment simulation</p>
                    <input type="text" placeholder="prakhar@okaxis" style="background-color:var(--bg-primary); padding:8px 12px; font-size:0.8rem; width:220px; text-align:center; border-radius:4px; border:1px solid var(--border-color);">
                    <div style="margin: 15px auto 0; width:120px; height:120px; background-color:white; border:1px solid var(--border-color); padding:10px; display:flex; justify-content:center; align-items:center;">
                      <!-- Simulated QR code -->
                      <div style="width:100%; height:100%; border:4px dashed #888888; display:flex; align-items:center; justify-content:center; font-size:0.6rem; font-weight:700; color:#555;">SCAN QR CODE</div>
                    </div>
                  </div>
                ` : ''}

                <!-- Cash On Delivery -->
                <div class="payment-option-card ${this.activePaymentMethod==='cod'?'active':''}" onclick="CheckoutPage.setPaymentMethod('cod')">
                  <input type="radio" name="payment-method" id="pay-cod" ${this.activePaymentMethod==='cod'?'checked':''}>
                  <label for="pay-cod" style="font-weight:700; cursor:pointer;">Cash on Delivery (COD)</label>
                </div>
                ${this.activePaymentMethod === 'cod' ? `
                  <div style="background-color:var(--bg-secondary); padding:16px; border-radius:8px; margin-top:-8px; border:1px solid var(--border-color); font-size:0.8rem; color:var(--text-secondary);">
                    An additional convenience handling fee of ₹150 applies to Cash on Delivery orders. Please pay our shipping dispatcher upon home package delivery.
                  </div>
                ` : ''}

              </div>
            </div>
          </div>

          <!-- Checkout sidebar summary -->
          <div class="cart-summary-panel">
            <h3 style="border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:20px;">Order Summary</h3>
            
            <div style="margin-bottom:20px;">
              ${itemsListHtml}
            </div>

            <div class="summary-row">
              <span>Items Subtotal</span>
              <span>₹${Math.round(subtotal).toLocaleString('en-IN')}</span>
            </div>

            ${discountVal > 0 ? `
              <div class="summary-row" style="color:#10B981; font-weight:600;">
                <span>Coupon Discount</span>
                <span>- ₹${Math.round(discountVal).toLocaleString('en-IN')}</span>
              </div>
            ` : ''}

            <div class="summary-row">
              <span>GST Tax (18%)</span>
              <span>₹${Math.round(gstVal).toLocaleString('en-IN')}</span>
            </div>

            <div class="summary-row">
              <span>Standard Logistics Shipping</span>
              <span>${shippingCost === 0 ? '<span style="color:#10B981; font-weight:600;">FREE DELIVERY</span>' : `₹${shippingCost}`}</span>
            </div>

            ${this.activePaymentMethod === 'cod' ? `
              <div class="summary-row">
                <span>COD Convenience Charge</span>
                <span>₹150</span>
              </div>
            ` : ''}

            <div class="summary-row total">
              <span>Amount Payable</span>
              <span style="color:var(--primary-blue);">₹${Math.round(finalTotal + (this.activePaymentMethod==='cod'?150:0)).toLocaleString('en-IN')}</span>
            </div>

            <button class="btn-primary" style="width:100%; margin-top:30px; font-size:1rem;" onclick="CheckoutPage.completePurchase()">COMPLETE ORDER</button>
            <div style="margin-top:16px; font-size:0.7rem; color:var(--text-light); text-align:center; display:flex; align-items:center; justify-content:center; gap:6px;">
              <i data-lucide="lock" style="width:12px; height:12px;"></i> Secure Payment Powered by Ganpati sale's gateway encryption.
            </div>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
  },

  setPaymentMethod: function(method) {
    this.activePaymentMethod = method;
    this.render(document.getElementById('app-viewport'));
  },

  completePurchase: function() {
    // Form verification check
    const name = document.getElementById('checkout-name').value.trim();
    const email = document.getElementById('checkout-email').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const street = document.getElementById('checkout-street').value.trim();
    const city = document.getElementById('checkout-city').value.trim();
    const stateVal = document.getElementById('checkout-state').value.trim();
    const pin = document.getElementById('checkout-pincode').value.trim();

    if (!name || !email || !phone || !street || !city || !stateVal || !pin) {
      alert("Please fill in all the required fields marked with * before placing order.");
      return;
    }

    // Show simulated payment transaction spinner
    const viewport = document.getElementById('app-viewport');
    viewport.innerHTML = `
      <div class="container" style="padding: 120px 0; text-align:center;">
        <div style="width:60px; height:60px; border:6px solid var(--border-color); border-top-color:var(--primary-blue); border-radius:50%; margin:0 auto 30px; animation: spin 1s linear infinite;"></div>
        <h2>Processing Secure Payment...</h2>
        <p style="color:var(--text-light); margin-top:10px;">Please do not refresh the page or click back button.</p>
      </div>
      <style>
        @keyframes spin { to { transform: rotate(360deg); } }
      </style>
    `;

    // Process order simulation completion after 2 seconds
    setTimeout(() => {
      // Create order success receipt
      const orderId = "ORD-" + Math.floor(10000 + Math.random() * 90000);
      const trackingId = "BTX" + Math.floor(100000000 + Math.random() * 900000000) + "IN";
      const date = new Date().toISOString().split('T')[0];

      // Add order details to mock user profile history
      const orderItems = state.cart.map(item => ({ productId: item.productId, qty: item.qty }));
      const orderPrice = state.cart.reduce((tot, item) => {
        const p = getProductById(item.productId);
        const pCost = p.price * (1 - p.discount/100);
        return tot + pCost * item.qty;
      }, 0);
      
      const finalPriceWithTax = orderPrice * 1.18 + (orderPrice >= 9999 ? 0 : 750) + (this.activePaymentMethod==='cod'?150:0);

      state.user.orders.unshift({
        id: orderId,
        date: date,
        total: Math.round(finalPriceWithTax),
        status: "Pending Dispatch",
        items: orderItems
      });

      // Clear the Cart State
      state.cart = [];
      saveCart();
      window.CartPage.couponCode = '';
      window.CartPage.couponDiscountPct = 0;

      // Show Order Success View
      viewport.innerHTML = `
        <div class="container" style="margin-top:40px; padding-bottom:64px; text-align:center;">
          <div style="width:80px; height:80px; border-radius:50%; background-color:rgba(16, 185, 129, 0.1); color:#10B981; display:flex; justify-content:center; align-items:center; margin:0 auto 30px;">
            <i data-lucide="check" style="width:48px; height:48px;"></i>
          </div>
          <h1 style="font-size:2.5rem; font-weight:700;">Purchase Successful!</h1>
          <p style="color:var(--text-secondary); margin-top:10px; font-size:1.1rem;">Thank you for shopping at Ganpati sale's.</p>
          <p style="color:var(--text-light); margin-top:6px;">Your order has been logged and sent to dispatch processing.</p>

          <div style="max-width:550px; margin: 40px auto; background-color:var(--bg-secondary); border-radius:12px; border:1px solid var(--border-color); padding:30px; text-align:left;">
            <h3 style="border-bottom:1px solid var(--border-color); padding-bottom:10px; margin-bottom:20px; font-size:1.15rem;">Receipt Confirmation</h3>
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:0.9rem;">
              <span>Order ID Code</span>
              <strong>${orderId}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:0.9rem;">
              <span>Date Logged</span>
              <span>${date}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:0.9rem;">
              <span>Logistics Tracker</span>
              <strong style="color:var(--primary-blue);">${trackingId}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:10px; font-size:0.9rem;">
              <span>Shipping Destination</span>
              <span>${street}, ${city}, ${stateVal} - ${pin}</span>
            </div>
            <div style="display:flex; justify-content:space-between; border-top:1px solid var(--border-color); padding-top:12px; margin-top:15px; font-size:1.1rem;">
              <strong>Amount Charged</strong>
              <strong style="color:var(--primary-blue);">₹${Math.round(finalPriceWithTax).toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div style="display:flex; justify-content:center; gap:20px;">
            <a href="#dashboard?tab=orders" class="btn-primary">Track Your Order</a>
            <a href="#products" class="btn-secondary">Shop More Products</a>
          </div>
        </div>
      `;
      lucide.createIcons();
    }, 2000);
  }
};
