/* ==========================================
   BathLux Sanitary Store Dashboard Renderer
   ========================================== */

window.DashboardPage = {
  render: function(container, tabName = 'profile') {
    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:32px;">
        <!-- BREADCRUMB -->
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <span style="color:var(--text-primary);">My Account</span>
        </div>

        <h1 style="font-size:2rem; font-weight:700; margin-bottom:30px;">My Account</h1>

        <div class="dashboard-layout">
          <!-- DASHBOARD SIDEBAR -->
          <aside class="dashboard-sidebar">
            <div style="padding:0 24px 20px; border-bottom:1px solid var(--border-color); margin-bottom:20px;">
              <h3 style="font-size:1.1rem; line-height:1.2;">Hello, ${state.user.name.split(' ')[0]}</h3>
              <p style="font-size:0.75rem; color:var(--text-light); margin-top:2px;">Logged in customer</p>
            </div>
            <ul class="dashboard-menu">
              <li>
                <a href="#dashboard?tab=profile" class="${tabName==='profile'?'active':''}">
                  <i data-lucide="user" class="icon-sm"></i> Profile Details
                </a>
              </li>
              <li>
                <a href="#dashboard?tab=orders" class="${tabName==='orders'?'active':''}">
                  <i data-lucide="package" class="icon-sm"></i> Order History
                </a>
              </li>
              <li>
                <a href="#dashboard?tab=wishlist" class="${tabName==='wishlist'?'active':''}">
                  <i data-lucide="heart" class="icon-sm"></i> My Wishlist
                </a>
              </li>
              <li>
                <a href="#dashboard?tab=addresses" class="${tabName==='addresses'?'active':''}">
                  <i data-lucide="map-pin" class="icon-sm"></i> Saved Addresses
                </a>
              </li>
              <li>
                <a href="#dashboard?tab=settings" class="${tabName==='settings'?'active':''}">
                  <i data-lucide="settings" class="icon-sm"></i> Account Settings
                </a>
              </li>
              <li style="border-top:1px solid var(--border-color); margin-top:15px; padding-top:10px;">
                <a href="#" onclick="event.preventDefault(); DashboardPage.logout()" style="color:#EF4444;">
                  <i data-lucide="log-out" class="icon-sm"></i> Logout
                </a>
              </li>
            </ul>
          </aside>

          <!-- DASHBOARD ACTIVE PANEL CONTENT -->
          <section class="dashboard-panel" id="dashboard-panel-content">
            <!-- Dynamic tab content renders here -->
          </section>
        </div>
      </div>
    `;

    this.renderTabContent(tabName);
    lucide.createIcons();
  },

  renderTabContent: function(tab) {
    const container = document.getElementById('dashboard-panel-content');
    if (!container) return;

    if (tab === 'profile') {
      // Profile Tab Content
      let recentlyHtml = '';
      if (state.recentlyViewed.length === 0) {
        recentlyHtml = `<p style="font-size:0.85rem; color:var(--text-light);">No recently viewed products.</p>`;
      } else {
        recentlyHtml = `<div class="products-grid" style="grid-template-columns: repeat(3, 1fr); gap:15px; margin-top:15px;">`;
        state.recentlyViewed.slice(0, 3).forEach(id => {
          const p = getProductById(id);
          if (!p) return;
          const fPrice = p.price * (1 - p.discount/100);
          recentlyHtml += `
            <div class="product-card" style="border-radius:8px; overflow:hidden; border:1px solid var(--border-color);">
              <img src="${p.images[0]}" alt="${p.name}" style="height:140px; width:100%; object-fit:cover; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">
              <div style="padding:10px; font-size:0.8rem;">
                <h5 style="display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; font-weight:600; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">${p.name}</h5>
                <strong style="color:var(--primary-blue); display:block; margin-top:4px;">₹${Math.round(fPrice).toLocaleString('en-IN')}</strong>
              </div>
            </div>
          `;
        });
        recentlyHtml += `</div>`;
      }

      container.innerHTML = `
        <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">Profile Details</h2>
        <div class="form-grid">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="profile-edit-name" value="${state.user.name}">
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="profile-edit-email" value="${state.user.email}">
          </div>
          <div class="form-group">
            <label>Contact Number</label>
            <input type="text" id="profile-edit-phone" value="${state.user.phone}">
          </div>
        </div>
        <button class="btn-primary" style="font-size:0.85rem; padding:10px 24px; margin-top:20px;" onclick="DashboardPage.saveProfile()">Save Profile Changes</button>

        <div style="border-top:1px solid var(--border-color); margin-top:40px; padding-top:20px;">
          <h3 style="font-size:1.1rem; margin-bottom:10px;">Recently Viewed Products</h3>
          ${recentlyHtml}
        </div>
      `;

    } else if (tab === 'orders') {
      // Orders Tab Content
      if (state.user.orders.length === 0) {
        container.innerHTML = `
          <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">Order History</h2>
          <div style="text-align:center; padding: 40px 0; color:var(--text-light);">
            <i data-lucide="package-open" style="width:48px; height:48px; margin-bottom:12px;"></i>
            <p>You haven't placed any orders yet.</p>
          </div>
        `;
        return;
      }

      let ordersHtml = '';
      state.user.orders.forEach(order => {
        let itemsHtml = '';
        order.items.forEach(item => {
          const p = getProductById(item.productId);
          if (!p) return;
          itemsHtml += `
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; margin-bottom:6px; color:var(--text-secondary);">
              <span>${p.name} <strong>x${item.qty}</strong></span>
              <span>${p.brand}</span>
            </div>
          `;
        });

        // Style status colors
        let badgeColor = '#EF4444'; // default pending red
        if (order.status === 'Delivered') badgeColor = '#10B981'; // Green
        else if (order.status === 'In Transit') badgeColor = '#F59E0B'; // Orange

        ordersHtml += `
          <div style="border:1px solid var(--border-color); border-radius:10px; margin-bottom:20px; padding:20px; background-color:var(--bg-secondary);">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:10px; margin-bottom:12px;">
              <div>
                <span style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase; font-weight:700;">Order ID</span>
                <h4 style="font-size:1rem; font-weight:700;">${order.id}</h4>
              </div>
              <div style="text-align:right;">
                <span style="font-size:0.75rem; color:var(--text-light); text-transform:uppercase; font-weight:700;">Status</span>
                <span style="display:block; font-size:0.75rem; font-weight:700; color:${badgeColor};">${order.status}</span>
              </div>
            </div>
            
            <div style="margin-bottom:12px;">
              ${itemsHtml}
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border-color); padding-top:10px; font-size:0.85rem;">
              <span style="color:var(--text-light);">Placed on ${order.date}</span>
              <strong>Charged Total: ₹${order.total.toLocaleString('en-IN')}</strong>
            </div>
          </div>
        `;
      });

      container.innerHTML = `
        <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">Order History</h2>
        ${ordersHtml}
      `;

    } else if (tab === 'wishlist') {
      // Wishlist Tab Content
      if (state.wishlist.length === 0) {
        container.innerHTML = `
          <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">My Wishlist</h2>
          <div style="text-align:center; padding: 40px 0; color:var(--text-light);">
            <i data-lucide="heart-off" style="width:48px; height:48px; margin-bottom:12px;"></i>
            <p>Your wishlist is empty.</p>
            <a href="#products" class="btn-primary" style="display:inline-block; margin-top:20px; font-size:0.8rem;">Go Browse Catalog</a>
          </div>
        `;
        return;
      }

      let wishlistHtml = `<div class="products-grid" style="grid-template-columns: repeat(3, 1fr); gap:20px;">`;
      state.wishlist.forEach(id => {
        const p = getProductById(id);
        if (!p) return;
        const fPrice = p.price * (1 - p.discount/100);

        wishlistHtml += `
          <div class="product-card" style="border-radius:10px; overflow:hidden; border:1px solid var(--border-color);">
            <div style="height:180px; position:relative;">
              <img src="${p.images[0]}" alt="${p.name}" style="height:100%; width:100%; object-fit:cover; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">
              <button onclick="toggleWishlist(${p.id}); window.DashboardPage.render(document.getElementById('app-viewport'), 'wishlist')" style="position:absolute; top:10px; right:10px; background-color:white; width:30px; height:30px; border-radius:50%; display:flex; justify-content:center; align-items:center; box-shadow:var(--card-shadow); color:#EF4444;"><i data-lucide="trash-2" style="width:16px;"></i></button>
            </div>
            <div style="padding:15px; display:flex; flex-direction:column; gap:8px;">
              <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-light); font-weight:700;">${p.brand}</span>
              <h4 style="font-size:0.9rem; font-weight:600; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; height:2.6em; cursor:pointer;" onclick="location.hash='#product-detail?id=${p.id}'">${p.name}</h4>
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:10px;">
                <strong style="color:var(--primary-blue); font-size:1.1rem;">₹${Math.round(fPrice).toLocaleString('en-IN')}</strong>
              </div>
            </div>
            <button class="btn-card-add-cart" onclick="addToCart(${p.id}, 1, true)" style="font-size:0.75rem; padding:8px 0;">ADD TO BAG</button>
          </div>
        `;
      });
      wishlistHtml += `</div>`;

      container.innerHTML = `
        <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">My Wishlist</h2>
        ${wishlistHtml}
      `;

    } else if (tab === 'addresses') {
      // Saved Addresses Tab
      let addressesHtml = '';
      state.user.addresses.forEach(addr => {
        addressesHtml += `
          <div style="border:1px solid var(--border-color); border-radius:8px; padding:20px; margin-bottom:15px; position:relative; background-color:var(--bg-secondary);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <strong style="font-size:0.95rem; text-transform:uppercase; color:var(--primary-blue);">${addr.label} ${addr.default?'(Default Shipping)':''}</strong>
            </div>
            <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">${addr.street}<br>${addr.city}, ${addr.state} - ${addr.pincode}<br>India</p>
          </div>
        `;
      });

      container.innerHTML = `
        <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">Saved Addresses</h2>
        ${addressesHtml}
        
        <!-- Add mock address form -->
        <div style="margin-top:30px; background-color:var(--bg-secondary); border-radius:10px; border:1px solid var(--border-color); padding:24px;">
          <h3 style="font-size:1.1rem; margin-bottom:15px;">Add New Address</h3>
          <div class="form-grid">
            <div class="form-group">
              <label>Address Label (e.g. Home / Office)</label>
              <input type="text" placeholder="e.g. Office">
            </div>
            <div class="form-group">
              <label>Street Address</label>
              <input type="text" placeholder="123 Luxury Lane">
            </div>
            <div class="form-group">
              <label>City</label>
              <input type="text" placeholder="Mumbai">
            </div>
            <div class="form-group">
              <label>State</label>
              <input type="text" placeholder="Maharashtra">
            </div>
            <div class="form-group">
              <label>Pin Code</label>
              <input type="text" placeholder="400001">
            </div>
          </div>
          <button class="btn-primary" style="font-size:0.85rem; padding:10px 20px; margin-top:20px;" onclick="alert('Success! Custom address saved to account registry.')">Add Address</button>
        </div>
      `;

    } else if (tab === 'settings') {
      // Account Settings Tab
      container.innerHTML = `
        <h2 style="font-size:1.4rem; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">Account Settings</h2>
        <div style="max-width:480px; display:flex; flex-direction:column; gap:20px;">
          
          <div>
            <h3 style="font-size:1rem; margin-bottom:12px;">Change Password</h3>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <input type="password" placeholder="Current Password" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
              <input type="password" placeholder="New Password" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
              <input type="password" placeholder="Confirm New Password" style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
            </div>
            <button class="btn-primary" style="font-size:0.8rem; padding:10px 20px; margin-top:12px;" onclick="alert('Success! Password updated securely.')">Update Password</button>
          </div>

          <div style="border-top:1px solid var(--border-color); padding-top:20px; margin-top:20px;">
            <h3 style="font-size:1rem; margin-bottom:10px; color:#EF4444;">Danger Zone</h3>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:12px;">Deleting your account registry will permanently clear all orders history and profile logins details.</p>
            <button class="btn-secondary" style="border-color:#EF4444; color:#EF4444; font-size:0.8rem; padding:10px 20px;" onclick="alert('Mock request: account deletion initialized.')">Delete Account</button>
          </div>
        </div>
      `;
    }
  },

  saveProfile: function() {
    const name = document.getElementById('profile-edit-name').value.trim();
    const email = document.getElementById('profile-edit-email').value.trim();
    const phone = document.getElementById('profile-edit-phone').value.trim();

    if (!name || !email || !phone) {
      alert("Fields cannot be left blank.");
      return;
    }

    state.user.name = name;
    state.user.email = email;
    state.user.phone = phone;
    
    // Update labels in navigation
    const labels = document.querySelectorAll('#account-label');
    labels.forEach(lbl => lbl.innerText = name.split(' ')[0]);

    alert("Success! Profile details updated successfully.");
    this.render(document.getElementById('app-viewport'), 'profile');
  },

  logout: function() {
    const conf = confirm("Are you sure you want to sign out of your luxury showroom account?");
    if (conf) {
      const viewport = document.getElementById('app-viewport');
      viewport.innerHTML = `
        <div class="container" style="padding:120px 0; text-align:center;">
          <i data-lucide="log-out" style="width:72px; height:72px; margin-bottom:24px; color:var(--text-light);"></i>
          <h2>Signed Out Successfully</h2>
          <p style="color:var(--text-secondary); margin-top:10px;">Thank you for visiting Ganpati sale's. We hope to see you again soon.</p>
          <a href="#landing" class="btn-primary" style="display:inline-block; margin-top:30px;">Return To Landing</a>
        </div>
      `;
      lucide.createIcons();
    }
  }
};
